# Changed — Bundle Modifications Report (Part 036 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `36 / 73` (**422** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 035](part-035.md) · [Part 037 →](part-037.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/controller.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/controller.js` (839 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2)

#### 114. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1539` → after: `L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1804) · [Before (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1539)

```diff
-           this.setFocus(null !== Ek && void 0 !== Ek ? Ek : Ck)
+           this.setFocus(null !== LE && void 0 !== LE ? LE : cE)
```

#### 115. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1546` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1811) · [Before (L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1546)

```diff
-           } = this.getTargets(), ck = this.pointer, yk = !ck && this.focusTarget && JR(this.focusTarget) ? this.focusTarget.scrollContainer : null, Uk = ck && (null === (Rk = Tk.find((kk => kk.clip && BR(kk.clip, ck)))) || void 0 === Rk ? void 0 : Rk.scrollContainer), Ak = null ! … [truncated]
+           } = this.getTargets(), DE = this.pointer, qE = !DE && this.focusTarget && gm(this.focusTarget) ? this.focusTarget.scrollContainer : null, CE = DE && (null === (mE = UE.find((EE => EE.clip && Pm(EE.clip, DE)))) || void 0 === mE ? void 0 : mE.scrollContainer), IE = null ! … [truncated]
```

#### 116. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1582` → after: `L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1847) · [Before (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1582)

```diff
-               const Qk = (0, Uk.k)(Yk);
+               const pE = (0, CE.g)(OE);
```

#### 117. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1595-L1596` → after: `L1860-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1860-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1860-L1861) · [Before (L1595-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1595-L1596)

```diff
-           const rk = kk.wasPressed((0, Uk.k)("inventoryPrimary")) || kk.wasPressed((0, Uk.k)("inventoryHotbarSwap"));
-           if (!rk && !kk.wasPressed((0, Uk.k)("inventoryClose")) && !Rk.isHolding()) return !(kk.wasPressed((0, Uk.k)("inventory")) && Rj());
+           const uE = EE.wasPressed((0, CE.g)("inventoryPrimary")) || EE.wasPressed((0, CE.g)("inventoryHotbarSwap"));
+           if (!uE && !EE.wasPressed((0, CE.g)("inventoryClose")) && !mE.isHolding()) return !(EE.wasPressed((0, CE.g)("inventory")) && mX());
```

#### 118. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1607` → after: `L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1872) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1607)

```diff
-           } = this.getTargets(), Yk = document.querySelector(gR), Qk = null !== (Rk = Yk && rk.get(Yk)) && void 0 !== Rk ? Rk : jk.find((kk => "hotbar" === kk.panel));
+           } = this.getTargets(), OE = document.querySelector(rm), pE = null !== (mE = OE && uE.get(OE)) && void 0 !== mE ? mE : XE.find((EE => "hotbar" === EE.panel));
```

#### 119. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1617` → after: `L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1882) · [Before (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1617)

```diff
-           const rk = (0, Uk.k)("inventoryDrop");
+           const uE = (0, CE.g)("inventoryDrop");
```

#### 120. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1625` → after: `L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1890) · [Before (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1625)

```diff
-             return void(kk && (this.dropFrom(kk, !1, jk), this.dropLatch.press(kk, this.focusKey(), Rk, Dk.b[(0, Ck.j)().tapHoldTime].dropStackMs), this.afterAction()))
+             return void(EE && (this.dropFrom(EE, !1, XE), this.dropLatch.press(EE, this.focusKey(), mE, AE.b[(0, cE.i)().tapHoldTime].dropStackMs), this.afterAction()))
```

#### 121. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1629` → after: `L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1894) · [Before (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1629)

```diff
-           Qk && ((kk, Rk, jk) => "held" === kk.kind ? Rk : !Rk && jk(kk.idx))(Qk, jk.isHolding(), jk.hasItemAt) && (this.dropFrom(Qk, !0, jk), this.afterAction())
+           pE && ((EE, mE, XE) => "held" === EE.kind ? mE : !mE && XE(EE.idx))(pE, XE.isHolding(), XE.hasItemAt) && (this.dropFrom(pE, !0, XE), this.afterAction())
```

#### 122. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1652` → after: `L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1917) · [Before (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1652)

```diff
-           switch (Qk && jj.has(kk) && (0, bk.s)(Qk), kk) {
+           switch (pE && XX.has(EE) && (0, PE.x)(pE), EE) {
```

#### 123. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1670` → after: `L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1935) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1670)

```diff
-               (0, Pk.k)(Qk, (0, Pk.A)(Qk));
+               (0, nE.p)(pE, (0, nE.D)(pE));
```

#### 124. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1673` → after: `L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1938) · [Before (L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1673)

```diff
-               (0, Pk.Q)(Qk) && (0, Pk.M)(Qk);
+               (0, nE.R)(pE) && (0, nE.P)(pE);
```

#### 125. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1704` → after: `L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1969) · [Before (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1704)

```diff
-           })(kk, this.state) || (this.state = kk, yk.l.EA(vR.g, kk))
+           })(EE, this.state) || (this.state = EE, qE.n.DI(xm.c, EE))
```

#### 126. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1708-L1716` → after: `L1973-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1973-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1973-L1981) · [Before (L1708-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1708-L1716)

```diff
-     var Tj = jk(12547),
-       cj = jk(460),
-       yj = jk(2194),
-       Uj = jk(1386),
-       Aj = jk(1397),
-       Cj = jk(2633),
-       Ej = jk(12554),
-       Gj = jk(4343),
-       Lj = jk(11985);
+     var UX = XE(12513),
+       DX = XE(452),
+       qX = XE(2200),
+       CX = XE(1394),
+       IX = XE(1401),
+       cX = XE(2656),
+       LX = XE(4300),
+       MX = XE(4274),
+       eX = XE(12004);
```

#### 127. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1718` → after: `L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1983) · [Before (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1718)

```diff
-       bj = kk => kk instanceof HTMLElement && (0, Mk.v)(kk) && !(0, Mk.D)(kk),
+       PX = EE => EE instanceof HTMLElement && (0, aE.p)(EE) && !(0, aE.t)(EE),
```

#### 128. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1722` → after: `L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L1987) · [Before (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1722)

```diff
-         for (const Yk of null !== (jk = null === (rk = kk.parentElement) || void 0 === rk ? void 0 : rk.children) && void 0 !== jk ? jk : []) {
+         for (const OE of null !== (XE = null === (uE = EE.parentElement) || void 0 === uE ? void 0 : uE.children) && void 0 !== XE ? XE : []) {
```

#### 129. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1781` → after: `L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2046) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1781)

```diff
-           rk[jk] && !(Yk ? Qk : wk) || Tk.add(jk)
+           uE[XE] && !(OE ? pE : lE) || UE.add(XE)
```

#### 130. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1850-L1852` → after: `L2115-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2115-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2115-L2117) · [Before (L1850-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1850-L1852)

```diff
-     var tj = jk(2310),
-       Xj = jk(12561),
-       xj = jk(12569);
+     var fX = XE(2312),
+       KX = XE(12517),
+       gX = XE(12525);
```

#### 131. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1854-L1861` → after: `L2119-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2119-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2119-L2126) · [Before (L1854-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1854-L1861)

```diff
-         if ("death" !== kk || "inGame" !== ck.c.get("gameState") || "off" === (0, Ck.j)().quickChat || null === (0, tj.d)()) return !1;
-         const Rk = (0, Uk.k)("chat");
-         return Rk !== (0, Uk.k)("menuConfirm") && Rk !== (0, Uk.k)("menuBack")
-       },
-       Nj = new Xj.c;
-     var vj = jk(6651),
-       fj = jk(12575),
-       ij = jk(12577);
+         if ("death" !== EE || "inGame" !== DE.e.get("gameState") || "off" === (0, cE.i)().quickChat || null === (0, fX.c)()) return !1;
+         const mE = (0, CE.g)("chat");
+         return mE !== (0, CE.g)("menuConfirm") && mE !== (0, CE.g)("menuBack")
+       },
+       xX = new KX.b;
+     var NX = XE(6655),
+       FX = XE(12529),
+       wX = XE(12535);
```

#### 132. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1864` → after: `L2129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2129) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1864)

```diff
-         for (const jk of kk.querySelectorAll("[data-pad-tabs]"))(0, Mk.v)(jk) && (!Rk || Number(jk.dataset.padTabs) < Number(Rk.dataset.padTabs)) && (Rk = jk);
+         for (const XE of EE.querySelectorAll("[data-pad-tabs]"))(0, aE.p)(XE) && (!mE || Number(XE.dataset.padTabs) < Number(mE.dataset.padTabs)) && (mE = XE);
```

#### 133. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1873` → after: `L2138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2138) · [Before (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1873)

```diff
-               for (const rk of (0, Mk.j)(Rk)) {
+               for (const uE of (0, aE.h)(mE)) {
```

#### 134. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1889` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2154) · [Before (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1889)

```diff
-         })([...jk.querySelectorAll("[data-pad-tab]")].filter((kk => (0, Mk.v)(kk) && !(0, Mk.D)(kk))), rk);
+         })([...XE.querySelectorAll("[data-pad-tab]")].filter((EE => (0, aE.p)(EE) && !(0, aE.t)(EE))), uE);
```

#### 135. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1891` → after: `L2156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2156) · [Before (L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1891)

```diff
-         const wk = null !== (Yk = null === kk || void 0 === kk ? void 0 : kk.getFocused()) && void 0 !== Yk ? Yk : null,
+         const lE = null !== (OE = null === EE || void 0 === EE ? void 0 : EE.getFocused()) && void 0 !== OE ? OE : null,
```

#### 136. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1894` → after: `L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2159) · [Before (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1894)

```diff
-         (0, Pk.c)(Qk), kk && (ck ? sj(kk, Rk, ck, jk) : kk.setFocus(Qk, {
+         (0, nE.d)(pE), EE && (DE ? vX(EE, mE, DE, XE) : EE.setFocus(pE, {
```

#### 137. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1900-L1901` → after: `L2165-L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2165-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2165-L2166) · [Before (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1900-L1901)

```diff
-         const jk = Xk(null !== (Rk = pk(kk, "x")) && void 0 !== Rk ? Rk : kk),
-           rk = (0, Mk.h)(kk).filter((kk => !(0, Mk.D)(kk))),
+         const XE = fE(null !== (mE = QE(EE, "x")) && void 0 !== mE ? mE : EE),
+           uE = (0, aE.d)(EE).filter((EE => !(0, aE.t)(EE))),
```

#### 138. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1903` → after: `L2168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2168) · [Before (L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1903)

```diff
-         return (Yk.length > 0 ? Yk : rk).sort(((kk, Rk) => Zj(kk.getBoundingClientRect(), Rk.getBoundingClientRect())))
+         return (OE.length > 0 ? OE : uE).sort(((EE, mE) => RX(EE.getBoundingClientRect(), mE.getBoundingClientRect())))
```

#### 139. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1906` → after: `L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2171) · [Before (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1906)

```diff
-         const rk = [...Rk.querySelectorAll("[data-pad-row]")].filter(Mk.v),
+         const uE = [...mE.querySelectorAll("[data-pad-row]")].filter(aE.p),
```

#### 140. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1929` → after: `L2194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2194) · [Before (L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1929)

```diff
-         const Qk = null !== (rk = null === kk || void 0 === kk ? void 0 : kk.getFocused()) && void 0 !== rk ? rk : null,
+         const pE = null !== (uE = null === EE || void 0 === EE ? void 0 : EE.getFocused()) && void 0 !== uE ? uE : null,
```

#### 141. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1931` → after: `L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2196) · [Before (L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1931)

```diff
-           Tk = null !== (Yk = Qk ? pk(Qk, wk, Rk) : null) && void 0 !== Yk ? Yk : Fk(Rk, wk);
+           UE = null !== (OE = pE ? QE(pE, lE, mE) : null) && void 0 !== OE ? OE : iE(mE, lE);
```

#### 142. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1933` → after: `L2198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2198) · [Before (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1933)

```diff
-         const ck = Qk ? (0, Pk.A)(Qk) : null;
+         const DE = pE ? (0, nE.D)(pE) : null;
```

#### 143. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1950` → after: `L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2215) · [Before (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1950)

```diff
-           Tk = Hj((0, Pk.A)(Qk), wk.map((kk => kk.getBoundingClientRect()))),
+           UE = sX((0, nE.D)(pE), lE.map((EE => EE.getBoundingClientRect()))),
```

#### 144. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1952` → after: `L2217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2217) · [Before (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1952)

```diff
-         return kk.setFocus(null !== ck && void 0 !== ck && ck.isConnected ? ck : null !== (rk = wk[Tk]) && void 0 !== rk ? rk : null, {
+         return EE.setFocus(null !== DE && void 0 !== DE && DE.isConnected ? DE : null !== (uE = lE[UE]) && void 0 !== uE ? uE : null, {
```

#### 145. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1957-L1958` → after: `L2222-L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2222-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2222-L2223) · [Before (L1957-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1957-L1958)

```diff
-         const Rk = (0, Uk.k)(kk);
-         return (0, Gk.A)(Rk) || Lj.t.some((kk => (0, Uk.k)(kk) === Rk)) ? null : Rk
+         const mE = (0, CE.g)(EE);
+         return (0, ME.B)(mE) || eX.z.some((EE => (0, CE.g)(EE) === mE)) ? null : mE
```

#### 146. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1964-L1967` → after: `L2229-L2232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2229-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2229-L2232) · [Before (L1964-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1964-L1967)

```diff
-       Mj = () => ((0, Tj.e)(), (0, ij.e)("padMenuShortcut")),
-       kr = () => (0, Ej.f)(ck.c.get("gameState"), {
-         lobbyLeaderboardInfo: Cj.c.get("lobbyLeaderboardInfo"),
-         lobbyManage: Cj.c.get("lobbyManage")
+       tX = () => ((0, UX.c)(), (0, wX.c)("padMenuShortcut")),
+       Eu = () => (0, LX.e)(DE.e.get("gameState"), {
+         lobbyLeaderboardInfo: cX.d.get("lobbyLeaderboardInfo"),
+         lobbyManage: cX.d.get("lobbyManage")
```

#### 147. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1970-L1972` → after: `L2235-L2237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2235-L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2235-L2237) · [Before (L1970-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1970-L1972)

```diff
-       jr = kk => null !== (0, fj.d)() && "popup" !== kk.layer.kind && !Vj(kk.root) && !Rr(kk.root),
-       rr = (0, Lk.b)(Gk.W),
-       Yr = (0, Lk.b)(Gk.W),
+       Xu = EE => null !== (0, FX.e)() && "popup" !== EE.layer.kind && !GX(EE.root) && !mu(EE.root),
+       uu = (0, eE.d)(ME.V),
+       Ou = (0, eE.d)(ME.V),
```

#### 148. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1975-L1976` → after: `L2240-L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2240-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2240-L2241) · [Before (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1975-L1976)

```diff
-             const jk = (0, Uk.k)("chat");
-             return Jj(Rk) && kk.isHeld(jk) ? "hold" === Nj.update(kk.wasPressed(jk), kk.isHeld(jk), performance.now(), Dk.b[(0, Ck.j)().tapHoldTime].wheelMs) && (Ak.b.consumeButton(jk), yk.l.EA(xj.l), !0) : (Nj.release(), !1)
+             const XE = (0, CE.g)("chat");
+             return WX(mE) && EE.isHeld(XE) ? "hold" === xX.update(EE.wasPressed(XE), EE.isHeld(XE), performance.now(), AE.b[(0, cE.i)().tapHoldTime].wheelMs) && (IE.e.consumeButton(XE), qE.n.DI(gX.o), !0) : (xX.release(), !1)
```

#### 149. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1983` → after: `L2248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2248) · [Before (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1983)

```diff
-           if (Rk.wasPressed((0, Uk.k)(wk))) {
+           if (mE.wasPressed((0, CE.g)(lE))) {
```

#### 150. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1989` → after: `L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2254) · [Before (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1989)

```diff
-               null !== (Yk = (0, fj.d)()) && void 0 !== Yk && Yk(Tk) && kk && Rk && sj(kk, rk, Rk, null)
+               null !== (OE = (0, FX.e)()) && void 0 !== OE && OE(UE) && EE && mE && vX(EE, uE, mE, null)
```

#### 151. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L1996` → after: `L2261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2261) · [Before (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L1996)

```diff
-           const jk = (0, Uk.k)(wk);
+           const XE = (0, CE.g)(lE);
```

#### 152. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2000` → after: `L2265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2265) · [Before (L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2000)

```diff
-         if (Oj(Rk, "pause")) return Qk || (0, yj.z)() && "menu" !== jk.layer.kind || (0, vj.e)(Mj()), !0;
+         if (aX(mE, "pause")) return pE || (0, qX.y)() && "menu" !== XE.layer.kind || (0, NX.g)(tX()), !0;
```

#### 153. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2003-L2004` → after: `L2268-L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2268-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2268-L2269) · [Before (L2003-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2003-L2004)

```diff
-             const Rk = [...kk.querySelectorAll("[data-pad-notifications]")].find(Mk.v);
-             Rk && (0, Pk.c)(Rk)
+             const mE = [...EE.querySelectorAll("[data-pad-notifications]")].find(aE.p);
+             mE && (0, nE.d)(mE)
```

#### 154. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2008-L2010` → after: `L2273-L2275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2273-L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2273-L2275) · [Before (L2008-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2008-L2010)

```diff
-               jk = Rk ? (0, Gj.v)() : null,
-               Yk = kk && Rk && null === jk && (0, Aj.j)(Uj.g.stack()) ? new Set(kk.getEnabledCandidates(rk)) : null;
-             (0, yj.bb)(Mj(), Rk, jk), kk && Yk && sj(kk, rk, Yk, null)
+               XE = mE ? (0, MX.w)() : null,
+               OE = EE && mE && null === XE && (0, IX.p)(CX.f.stack()) ? new Set(EE.getEnabledCandidates(uE)) : null;
+             (0, qX.W)(tX(), mE, XE), EE && OE && vX(EE, uE, OE, null)
```

#### 155. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2019` → after: `L2284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2284) · [Before (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2019)

```diff
-         if (Rk.wasPressed((0, Uk.k)("menuSecondary"))) {
+         if (mE.wasPressed((0, CE.g)("menuSecondary"))) {
```

#### 156. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2022` → after: `L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2287) · [Before (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2022)

```diff
-           if (Yk) return (0, Pk.c)(Yk), !0;
+           if (OE) return (0, nE.d)(OE), !0;
```

#### 157. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2025` → after: `L2290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2290) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2025)

```diff
-             return Rk && (0, Mk.z)(Rk, jk.root) ? (kk.setFocus(Rk, {
+             return mE && (0, aE.r)(mE, XE.root) ? (EE.setFocus(mE, {
```

#### 158. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2027` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2292) · [Before (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2027)

```diff
-             }), (0, Pk.c)(Rk)) : ck.c.set({
+             }), (0, nE.d)(mE)) : DE.e.set({
```

#### 159. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2035` → after: `L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2300) · [Before (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2035)

```diff
-           if (!Yk || !(0, Mk.v)(Yk)) return void(0, yj._)((0, ij.e)("padMenuShortcut"), cj.r.SOCIAL);
+           if (!OE || !(0, aE.p)(OE)) return void(0, qX.T)((0, wX.c)("padMenuShortcut"), DX.o.SOCIAL);
```

#### 160. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2037` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2302) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2037)

```diff
-           const Qk = null !== (jk = null === (rk = Yk.querySelector("[data-pad-friends-start]")) || void 0 === rk ? void 0 : rk.getBoundingClientRect().top) && void 0 !== jk ? jk : -1 / 0,
+           const pE = null !== (XE = null === (uE = OE.querySelector("[data-pad-friends-start]")) || void 0 === uE ? void 0 : uE.getBoundingClientRect().top) && void 0 !== XE ? XE : -1 / 0,
```

#### 161. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2040` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2305) · [Before (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2040)

```diff
-             ck = Tk.length > 0 ? Tk : wk,
+             DE = UE.length > 0 ? UE : lE,
```

#### 162. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2049` → after: `L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2314) · [Before (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2049)

```diff
-         const Yk = (0, Pk.D)(kk);
+         const OE = (0, nE.F)(EE);
```

#### 163. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2051-L2052` → after: `L2316-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2316-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2316-L2317) · [Before (L2051-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2051-L2052)

```diff
-         const Qk = (null !== (Rk = null !== (jk = null !== (rk = kk.getAttribute("aria-label")) && void 0 !== rk ? rk : kk.getAttribute("title")) && void 0 !== jk ? jk : kk.textContent) && void 0 !== Rk ? Rk : "").replace(/\s+/g, " ").trim();
-         return Qk ? `${kk.tagName}:${Qk.slice(0,100)}` : null
+         const pE = (null !== (mE = null !== (XE = null !== (uE = EE.getAttribute("aria-label")) && void 0 !== uE ? uE : EE.getAttribute("title")) && void 0 !== XE ? XE : EE.textContent) && void 0 !== mE ? mE : "").replace(/\s+/g, " ").trim();
+         return pE ? `${EE.tagName}:${pE.slice(0,100)}` : null
```

#### 164. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2073` → after: `L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2338) · [Before (L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2073)

```diff
-           Qk = (0, Pk.D)(Rk),
+           pE = (0, nE.F)(mE),
```

#### 165. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2097` → after: `L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2362) · [Before (L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2097)

```diff
-         return null !== (jk = null !== (rk = wk[Yk.ordinal]) && void 0 !== rk ? rk : wk[0]) && void 0 !== jk ? jk : null
+         return null !== (XE = null !== (uE = lE[OE.ordinal]) && void 0 !== uE ? uE : lE[0]) && void 0 !== XE ? XE : null
```

#### 166. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2103` → after: `L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2368) · [Before (L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2103)

```diff
-     var yr = jk(12584);
+     var qu = XE(12544);
```

#### 167. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2106` → after: `L2371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2371) · [Before (L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2106)

```diff
-         return null !== (kk = null === (Rk = (0, yr.d)()) || void 0 === Rk ? void 0 : Rk.root) && void 0 !== kk ? kk : null
+         return null !== (EE = null === (mE = (0, qu.d)()) || void 0 === mE ? void 0 : mE.root) && void 0 !== EE ? EE : null
```

#### 168. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2114` → after: `L2379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2379) · [Before (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2114)

```diff
-       Gr = (0, Ck.j)().menuNavigation,
+       Mu = (0, cE.i)().menuNavigation,
```

#### 169. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2118-L2119` → after: `L2383-L2384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2383-L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2383-L2384) · [Before (L2118-L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2118-L2119)

```diff
-     yk.l.subscribe(Ck.h, (() => {
-       const kk = (0, Ck.j)().menuNavigation;
+     qE.n.subscribe(cE.f, (() => {
+       const EE = (0, cE.i)().menuNavigation;
```

#### 170. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2124` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2389) · [Before (L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2124)

```diff
-         return null !== (kk = Cr) && void 0 !== kk ? kk : (0, Ck.j)().menuNavigation
+         return null !== (EE = cu) && void 0 !== EE ? EE : (0, cE.i)().menuNavigation
```

#### 171. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2151` → after: `L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2416) · [Before (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2151)

```diff
-           has: (0, Mk.n)(kk)
+           has: (0, aE.j)(EE)
```

#### 172. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2177-L2178` → after: `L2442-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2442-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2442-L2443) · [Before (L2177-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2177-L2178)

```diff
-     var pr = jk(6994),
-       zr = jk(10164);
+     var Qu = XE(7022),
+       Su = XE(10151);
```

#### 173. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2180` → after: `L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2445) · [Before (L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2180)

```diff
-       Hr = `${Fr}, [data-pad-back]`,
+       su = `${iu}, [data-pad-back]`,
```

#### 174. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2211-L2212` → after: `L2476-L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2476-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2476-L2477) · [Before (L2211-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2211-L2212)

```diff
-         const jk = kk.querySelector(`${xr}[data-pad-selected='true']`);
-         return jk && Rk.includes(jk) ? jk : null
+         const XE = EE.querySelector(`${gu}[data-pad-selected='true']`);
+         return XE && mE.includes(XE) ? XE : null
```

#### 175. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2229` → after: `L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2494) · [Before (L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2229)

```diff
-         if (Tk && Tk !== wk) return wk || (this.contentReturn = new WeakRef(kk)), null !== (ck = Jr(Tk, jk)) && void 0 !== ck ? ck : Rk;
+         if (UE && UE !== lE) return lE || (this.contentReturn = new WeakRef(EE)), null !== (DE = Wu(UE, XE)) && void 0 !== DE ? DE : mE;
```

#### 176. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2233` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2498) · [Before (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2233)

```diff
-         return Uk && yk.contains(Uk) && jk.includes(Uk) ? Uk : null !== (Qk = this.pickRegionStart(yk, pk(Rk, "y", rk), jk)) && void 0 !== Qk ? Qk : Rk
+         return CE && qE.contains(CE) && XE.includes(CE) ? CE : null !== (pE = this.pickRegionStart(qE, QE(mE, "y", uE), XE)) && void 0 !== pE ? pE : mE
```

#### 177. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2239` → after: `L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2504) · [Before (L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2239)

```diff
-         return null !== Yk && void 0 !== Yk && Yk.contains(Rk) ? Yk : null
+         return null !== OE && void 0 !== OE && OE.contains(mE) ? OE : null
```

#### 178. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2262` → after: `L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2527) · [Before (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2262)

```diff
-         for (const Qk of (0, Mk.j)(kk)) {
+         for (const pE of (0, aE.h)(EE)) {
```

#### 179. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2282-L2283` → after: `L2547-L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2547-L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2547-L2548) · [Before (L2282-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2282-L2283)

```diff
-           if (jk) return Rk === kk || Rk.querySelectorAll(Mk.e).length <= 1 ? jk : null;
-           if (Rk !== kk && Rk.querySelectorAll(Mk.e).length > 1) return null
+           if (XE) return mE === EE || mE.querySelectorAll(aE.b).length <= 1 ? XE : null;
+           if (mE !== EE && mE.querySelectorAll(aE.b).length > 1) return null
```

#### 180. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2288` → after: `L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2553) · [Before (L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2288)

```diff
-         (0, Pk.n)(kk, Rk, jk);
+         (0, nE.t)(EE, mE, XE);
```

#### 181. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2291` → after: `L2556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2556) · [Before (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2291)

```diff
-         rk !== Yk && (0, Pk.n)(rk, Yk, Yk ? (0, Pk.A)(Yk) : jk, {
+         uE !== OE && (0, nE.t)(uE, OE, OE ? (0, nE.D)(OE) : XE, {
```

#### 182. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2306` → after: `L2571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2571) · [Before (L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2306)

```diff
-         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new cr, this.tabStripNav = new vr, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
+         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Du, this.tabStripNav = new Nu, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
```

#### 183. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2312` → after: `L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2577) · [Before (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2312)

```diff
-         const kk = Ak.b.register({
+         const EE = IE.e.register({
```

#### 184. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2314` → after: `L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2579) · [Before (L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2314)

```diff
-             isActive: () => (0, Ek.l)() && "focus" === nr(),
+             isActive: () => (0, LE.m)() && "focus" === hu(),
```

#### 185. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2321` → after: `L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2586) · [Before (L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2321)

```diff
-             wakePressActs: kk => (0, Ak.e)(kk) || kk === (0, Uk.k)("menuConfirm") && (0, Pk.J)((0, Ek.c)())
+             wakePressActs: EE => (0, IE.h)(EE) || EE === (0, CE.g)("menuConfirm") && (0, nE.L)((0, LE.e)())
```

#### 186. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2323-L2324` → after: `L2588-L2589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2588-L2589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2588-L2589) · [Before (L2323-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2323-L2324)

```diff
-           Rk = (0, yr.h)((kk => {
-             const Rk = (0, yr.n)(kk);
+           mE = (0, qu.g)((EE => {
+             const mE = (0, qu.j)(EE);
```

#### 187. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2328-L2329` → after: `L2593-L2594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2593-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2593-L2594) · [Before (L2328-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2328-L2329)

```diff
-         const rk = wk.f.onFrame((kk => {
-             (0, Ek.l)() || kk.timestampMs - jk < 100 || (jk = kk.timestampMs, (0, yr.d)())
+         const uE = lE.d.onFrame((EE => {
+             (0, LE.m)() || EE.timestampMs - XE < 100 || (XE = EE.timestampMs, (0, qu.d)())
```

#### 188. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2332` → after: `L2597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2597) · [Before (L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2332)

```diff
-             kk.isTrusted && kk.target instanceof Element && wk.f.getActivePad() && this.noteChosenStop(kk.target)
+             EE.isTrusted && EE.target instanceof Element && lE.d.getActivePad() && this.noteChosenStop(EE.target)
```

#### 189. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2342` → after: `L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2607) · [Before (L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2342)

```diff
-         const Yk = null !== (Rk = null === (jk = kk.closest(".Dropdown-root")) || void 0 === jk ? void 0 : jk.querySelector(".Dropdown-control")) && void 0 !== Rk ? Rk : kk,
+         const OE = null !== (mE = null === (XE = EE.closest(".Dropdown-root")) || void 0 === XE ? void 0 : XE.querySelector(".Dropdown-control")) && void 0 !== mE ? mE : EE,
```

#### 190. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2345` → after: `L2610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2610) · [Before (L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2345)

```diff
-         const wk = (0, yr.n)(rk.layer);
+         const lE = (0, qu.j)(uE.layer);
```

#### 191. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2349` → after: `L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2614) · [Before (L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2349)

```diff
-         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Qk, this.lastFocusedCentre = (0, Pk.A)(Qk), this.rememberFocus(Qk), this.notify())
+         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = pE, this.lastFocusedCentre = (0, nE.D)(pE), this.rememberFocus(pE), this.notify())
```

#### 192. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2370` → after: `L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2635) · [Before (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2370)

```diff
-           this.stickRepeat.reset(), null !== (kk = this.focused) && void 0 !== kk && kk.isConnected && mr(this.focused, null, (0, Pk.A)(this.focused)), this.notify()
+           this.stickRepeat.reset(), null !== (EE = this.focused) && void 0 !== EE && EE.isConnected && Yu(this.focused, null, (0, nE.D)(this.focused)), this.notify()
```

#### 193. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2390-L2392` → after: `L2655-L2657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2655-L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2655-L2657) · [Before (L2390-L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2390-L2392)

```diff
-           const Rk = (0, Pk.A)(kk);
-           this.lastFocusedCentre = Rk, this.movedInLayer && this.rememberFocus(kk), mr(Yk, kk, Rk), "false" === kk.getAttribute("aria-pressed") && kk.closest("[data-pad-select-on-focus]") && (0, Pk.c)(kk)
-         } else Yk && mr(Yk, null, (0, Pk.A)(Yk));
+           const mE = (0, nE.D)(EE);
+           this.lastFocusedCentre = mE, this.movedInLayer && this.rememberFocus(EE), Yu(OE, EE, mE), "false" === EE.getAttribute("aria-pressed") && EE.closest("[data-pad-select-on-focus]") && (0, nE.d)(EE)
+         } else OE && Yu(OE, null, (0, nE.D)(OE));
```

#### 194. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2407` → after: `L2672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2672) · [Before (L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2407)

```diff
-         const Qk = (0, yr.n)(Rk.layer);
+         const pE = (0, qu.j)(mE.layer);
```

#### 195. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2426` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2691) · [Before (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2426)

```diff
-         return (0, Mk.h)(kk).filter((kk => !(0, Mk.D)(kk)))
+         return (0, aE.d)(EE).filter((EE => !(0, aE.t)(EE)))
```

#### 196. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2432` → after: `L2697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2697) · [Before (L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2432)

```diff
-         const rk = null !== (Rk = this.findOpenDropdown(jk)) && void 0 !== Rk ? Rk : jk,
+         const uE = null !== (mE = this.findOpenDropdown(XE)) && void 0 !== mE ? mE : XE,
```

#### 197. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2434` → after: `L2699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2699) · [Before (L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2434)

```diff
-           Qk = (0, yr.n)(rk.layer);
+           pE = (0, qu.j)(uE.layer);
```

#### 198. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2437` → after: `L2702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2702) · [Before (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2437)

```diff
-           if (null !== this.layerKey && rk.root === this.layerRoot && Rk && (0, Mk.z)(Rk, rk.root)) this.continueLayer(Qk, Rk), this.wasActive || this.resume(rk.root, Yk);
+           if (null !== this.layerKey && uE.root === this.layerRoot && mE && (0, aE.r)(mE, uE.root)) this.continueLayer(pE, mE), this.wasActive || this.resume(uE.root, OE);
```

#### 199. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2442` → after: `L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2707) · [Before (L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2442)

```diff
-             "popup" !== rk.layer.kind || rk !== jk || Tk ? "menu" === rk.layer.kind && wk && "inGame" === ck.c.get("gameState") && !(0, Tj.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Yk + pr.b) : (this.pressGuardExtends = Rk, this.pressGuardUntilMs = Yk + (R … [truncated]
+             "popup" !== uE.layer.kind || uE !== XE || UE ? "menu" === uE.layer.kind && lE && "inGame" === DE.e.get("gameState") && !(0, UX.d)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = OE + Qu.c) : (this.pressGuardExtends = mE, this.pressGuardUntilMs = OE + (m … [truncated]
```

#### 200. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2445` → after: `L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2710) · [Before (L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2445)

```diff
-         if (this.layerKind = rk.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), kk.wokeDevice && this.focusPointedStop(rk.root), this.validateFocus(rk, Yk), Yk < this.pressGuardUntilMs && this.pressGuardExtends && (kk.wasPressed((0, Uk.k)("menuConfirm")) || kk … [truncated]
+         if (this.layerKind = uE.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), EE.wokeDevice && this.focusPointedStop(uE.root), this.validateFocus(uE, OE), OE < this.pressGuardUntilMs && this.pressGuardExtends && (EE.wasPressed((0, CE.g)("menuConfirm")) || EE … [truncated]
```

#### 201. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2449-L2450` → after: `L2714-L2715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2714-L2715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2714-L2715) · [Before (L2449-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2449-L2450)

```diff
-             return Rk !== br && (br = Rk, Dr.lock()), Dr.update(kk, (0, Ck.j)().moveDeadzone)
-           })(kk.leftStick)) return Tk = this.getHandoff(), Lr = Ar(Tk), Er = Ur(), void Ak.b.handOffHeldInput();
+             return mE !== Pu && (Pu = mE, Au.lock()), Au.update(EE, (0, cE.i)().moveDeadzone)
+           })(EE.leftStick)) return UE = this.getHandoff(), eu = Iu(UE), Lu = Cu(), void IE.e.handOffHeldInput();
```

#### 202. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2456` → after: `L2721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2721) · [Before (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2456)

```diff
-         if (!Rk || !(0, Mk.v)(Rk)) return null;
+         if (!mE || !(0, aE.p)(mE)) return null;
```

#### 203. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2463` → after: `L2728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2728) · [Before (L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2463)

```diff
-             (0, Pk.i)(Rk)
+             (0, nE.m)(mE)
```

#### 204. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2473` → after: `L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2738) · [Before (L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2473)

```diff
-         const Rk = (0, Ek.c)(),
+         const mE = (0, LE.e)(),
```

#### 205. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2492` → after: `L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2757) · [Before (L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2492)

```diff
-         this.restoredFromMemory = null !== jk, this.setFocus(null !== jk && void 0 !== jk ? jk : this.pickInitial(kk, {
+         this.restoredFromMemory = null !== XE, this.setFocus(null !== XE && void 0 !== XE ? XE : this.pickInitial(EE, {
```

#### 206. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2504` → after: `L2769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2769) · [Before (L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2504)

```diff
-         rk && er(rk, kk) ? this.takeOver(kk, rk, Rk) : null !== (jk = this.focused) && void 0 !== jk && jk.isConnected && mr(null, this.focused, (0, Pk.A)(this.focused))
+         uE && Zu(uE, EE) ? this.takeOver(EE, uE, mE) : null !== (XE = this.focused) && void 0 !== XE && XE.isConnected && Yu(null, this.focused, (0, nE.D)(this.focused))
```

#### 207. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2508` → after: `L2773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2773) · [Before (L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2508)

```diff
-         return null !== (Rk = this.layerKey ? this.findRemembered(kk, this.layerKey) : null) && void 0 !== Rk ? Rk : this.pickInitial(kk, {
+         return null !== (mE = this.layerKey ? this.findRemembered(EE, this.layerKey) : null) && void 0 !== mE ? mE : this.pickInitial(EE, {
```

#### 208. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2520` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2785) · [Before (L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2520)

```diff
-           point: rk ? (0, Pk.A)(rk) : null !== (jk = this.lastFocusedCentre) && void 0 !== jk ? jk : this.getLayerStartPoint(Yk),
+           point: uE ? (0, nE.D)(uE) : null !== (XE = this.lastFocusedCentre) && void 0 !== XE ? XE : this.getLayerStartPoint(OE),
```

#### 209. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2533` → after: `L2798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2798) · [Before (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2533)

```diff
-         return (0, Pk.A)(null !== Rk && void 0 !== Rk ? Rk : kk)
+         return (0, nE.D)(null !== mE && void 0 !== mE ? mE : EE)
```

#### 210. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2540` → after: `L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2805) · [Before (L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2540)

```diff
-         } = Rk, wk = rk instanceof HTMLElement && (0, Mk.z)(rk, kk) ? rk : null;
+         } = mE, lE = uE instanceof HTMLElement && (0, aE.r)(uE, EE) ? uE : null;
```

#### 211. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2546` → after: `L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2811) · [Before (L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2546)

```diff
-           }) : this.focusNearest(kk, Qk), void(this.focused && this.focused === Rk && this.focused.isConnected && mr(null, this.focused, (0, Pk.A)(this.focused)))
+           }) : this.focusNearest(EE, pE), void(this.focused && this.focused === mE && this.focused.isConnected && Yu(null, this.focused, (0, nE.D)(this.focused)))
```

#### 212. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2555` → after: `L2820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2820) · [Before (L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2555)

```diff
-           Uk = yk >= 0 ? yk : Hj(Qk, ck);
+           CE = qE >= 0 ? qE : sX(pE, DE);
```

#### 213. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2572` → after: `L2837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2837) · [Before (L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2572)

```diff
-         const rk = [...kk.querySelectorAll(fr)].filter((rk => (null === jk || void 0 === jk || !jk.has(rk)) && (Rk ? (0, Mk.F)(rk, kk) : (0, Mk.z)(rk, kk)))),
+         const uE = [...EE.querySelectorAll(Fu)].filter((uE => (null === XE || void 0 === XE || !XE.has(uE)) && (mE ? (0, aE.x)(uE, EE) : (0, aE.r)(uE, EE)))),
```

#### 214. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2577-L2578` → after: `L2842-L2843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2842-L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2842-L2843) · [Before (L2577-L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2577-L2578)

```diff
-         const jk = [...kk.querySelectorAll(ur)].filter(Mk.v);
-         for (const rk of [...(0, Mk.j)(kk), ...jk]) {
+         const XE = [...EE.querySelectorAll(nu)].filter(aE.p);
+         for (const uE of [...(0, aE.h)(EE), ...XE]) {
```

#### 215. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2596` → after: `L2861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2861) · [Before (L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2596)

```diff
-         const Qk = kk => Rk ? (0, Mk.h)(kk) : this.getEnabledCandidates(kk);
+         const pE = EE => mE ? (0, aE.d)(EE) : this.getEnabledCandidates(EE);
```

#### 216. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2598` → after: `L2863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2863) · [Before (L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2598)

```diff
-         for (const Ck of (0, Mk.j)(kk))
+         for (const cE of (0, aE.h)(EE))
```

#### 217. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2601` → after: `L2866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2866) · [Before (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2601)

```diff
-           if (jk && performance.now() - rk < 1e4 && (0, Mk.r)(kk)) return null;
+           if (XE && performance.now() - uE < 1e4 && (0, aE.m)(EE)) return null;
```

#### 218. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2607` → after: `L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2872) · [Before (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2607)

```diff
-           Uk = yk.length > 0 ? yk : wk,
+           CE = qE.length > 0 ? qE : lE,
```

#### 219. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2615` → after: `L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2880) · [Before (L2615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2615)

```diff
-           if (Yk && (0, Mk.z)(Yk, kk.root)) return this.pendingFocus = null, void this.setFocus(Yk, {
+           if (OE && (0, aE.r)(OE, EE.root)) return this.pendingFocus = null, void this.setFocus(OE, {
```

#### 220. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2621-L2622` → after: `L2886-L2887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2886-L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2886-L2887) · [Before (L2621-L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2621-L2622)

```diff
-           Qk = !!Yk && (0, Mk.z)(Yk, kk.root);
-         if (!(!Qk && Yk && Yk === this.lastActivated && Rk - this.lastActivatedAtMs < 5e3 && kk.root.contains(Yk) && (0, Mk.v)(Yk) && (0, Mk.D)(Yk))) {
+           pE = !!OE && (0, aE.r)(OE, EE.root);
+         if (!(!pE && OE && OE === this.lastActivated && mE - this.lastActivatedAtMs < 5e3 && EE.root.contains(OE) && (0, aE.p)(OE) && (0, aE.t)(OE))) {
```

#### 221. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2627` → after: `L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2892) · [Before (L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2627)

```diff
-                 rk = null !== jk && void 0 !== jk ? jk : this.restoredFromMemory ? null : this.pickDefault(kk.root);
+                 uE = null !== XE && void 0 !== XE ? XE : this.restoredFromMemory ? null : this.pickDefault(EE.root);
```

#### 222. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2639-L2641` → after: `L2904-L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2904-L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2904-L2906) · [Before (L2639-L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2639-L2641)

```diff
-         if (kk.wasPressed((0, Uk.k)("menuToggleCursor"))) return Ir(this.getHandoff()), !0;
-         if (kk.wasPressed((0, Uk.k)("menuBack"))) {
-           const kk = (0, Pk.i)(Rk.root);
+         if (EE.wasPressed((0, CE.g)("menuToggleCursor"))) return Ju(this.getHandoff()), !0;
+         if (EE.wasPressed((0, CE.g)("menuBack"))) {
+           const EE = (0, nE.m)(mE.root);
```

#### 223. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2644` → after: `L2909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2909) · [Before (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2644)

```diff
-           }) : ej(this, Rk.root) || ((0, Pk.f)(Rk.root) ? this.returnToOpener(Rk.root) : this.backToStrip(Rk.root) || (0, yr.b)()), !0
+           }) : ZX(this, mE.root) || ((0, nE.h)(mE.root) ? this.returnToOpener(mE.root) : this.backToStrip(mE.root) || (0, qu.c)()), !0
```

#### 224. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2646` → after: `L2911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2911) · [Before (L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2646)

```diff
-         const jk = (0, Uk.k)("menuConfirm");
+         const XE = (0, CE.g)("menuConfirm");
```

#### 225. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2648` → after: `L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2913) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2648)

```diff
-         kk.wasPressed(jk) && (this.confirmPressedOn = null !== (rk = this.focused) && void 0 !== rk && rk.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (Yk = null === (Qk = this.focused) || void 0 === Qk ? void 0 : Qk.getAttribute("data-pad- … [truncated]
+         EE.wasPressed(XE) && (this.confirmPressedOn = null !== (uE = this.focused) && void 0 !== uE && uE.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (OE = null === (pE = this.focused) || void 0 === pE ? void 0 : pE.getAttribute("data-pad- … [truncated]
```

#### 226. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2651` → after: `L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2916) · [Before (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2651)

```diff
-           if (this.confirmPressedOn = null, kk && !this.confirmRepeated && kk === this.focused && kk.isConnected && !(0, Mk.D)(kk)) {
+           if (this.confirmPressedOn = null, EE && !this.confirmRepeated && EE === this.focused && EE.isConnected && !(0, aE.t)(EE)) {
```

#### 227. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2661` → after: `L2926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2926) · [Before (L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2661)

```diff
-         jk && null !== this.confirmRepeatKey && kk.isHeld(Rk) && (jk === this.focused && jk.isConnected && !(0, Mk.D)(jk) && jk.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? jk.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
+         XE && null !== this.confirmRepeatKey && EE.isHeld(mE) && (XE === this.focused && XE.isConnected && !(0, aE.t)(XE) && XE.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? XE.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
```

#### 228. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2665` → after: `L2930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2930) · [Before (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2665)

```diff
-         if (!(0, Ck.j)().menuBackToCategories) return !1;
+         if (!(0, cE.i)().menuBackToCategories) return !1;
```

#### 229. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2675` → after: `L2940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2940) · [Before (L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2675)

```diff
-           return null !== (jk = this.getEnabledCandidates(kk).find((kk => (0, Pk.D)(kk) === Rk))) && void 0 !== jk ? jk : null
+           return null !== (XE = this.getEnabledCandidates(EE).find((EE => (0, nE.F)(EE) === mE))) && void 0 !== XE ? XE : null
```

#### 230. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2680-L2681` → after: `L2945-L2946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2945-L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2945-L2946) · [Before (L2680-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2680-L2681)

```diff
-         if ((0, zr.b)(kk) || (0, Pk.G)(kk)) return;
-         this.lastActivatedKey = null !== (Rk = (0, Pk.D)(kk)) && void 0 !== Rk ? Rk : this.lastActivatedKey, this.lastActivated = kk, this.lastActivatedAtMs = performance.now(), this.rememberFocus(kk);
+         if ((0, Su.d)(EE) || (0, nE.J)(EE)) return;
+         this.lastActivatedKey = null !== (mE = (0, nE.F)(EE)) && void 0 !== mE ? mE : this.lastActivatedKey, this.lastActivated = EE, this.lastActivatedAtMs = performance.now(), this.rememberFocus(EE);
```

#### 231. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2685` → after: `L2950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2950) · [Before (L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2685)

```diff
-             rk = new Set(jk.querySelectorAll(`[data-pad-initial-area], ${ur}`)),
+             uE = new Set(XE.querySelectorAll(`[data-pad-initial-area], ${nu}`)),
```

#### 232. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2689` → after: `L2954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2954) · [Before (L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2689)

```diff
-             return (0, Mk.z)(kk, jk) ? null : null !== (Yk = this.pickDefault(jk, {
+             return (0, aE.r)(EE, XE) ? null : null !== (OE = this.pickDefault(XE, {
```

#### 233. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2691-L2693` → after: `L2956-L2958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2956-L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2956-L2958) · [Before (L2691-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2691-L2693)

```diff
-             })) && void 0 !== Yk ? Yk : this.pickNewAreaStart(jk, rk)
-           }), 5e3, (() => kk.isConnected && (0, Mk.D)(kk) && performance.now() - Yk < 6e4))
-         }(0, Pk.c)(kk), (0, Pk.g)(kk)
+             })) && void 0 !== OE ? OE : this.pickNewAreaStart(XE, uE)
+           }), 5e3, (() => EE.isConnected && (0, aE.t)(EE) && performance.now() - OE < 6e4))
+         }(0, nE.d)(EE), (0, nE.i)(EE)
```

#### 234. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2696-L2697` → after: `L2961-L2962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2961-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2961-L2962) · [Before (L2696-L2697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2696-L2697)

```diff
-         const Yk = Jj(Rk.layer.kind) ? (0, Uk.k)("chat") : null;
-         for (const Tk of Gk.v) {
+         const OE = WX(mE.layer.kind) ? (0, CE.g)("chat") : null;
+         for (const UE of ME.u) {
```

#### 235. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2700` → after: `L2965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2965) · [Before (L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2700)

```diff
-         const Qk = rk ? (0, Gk.f)(kk.leftStick, (0, Ck.j)().moveDeadzone) : {
+         const pE = uE ? (0, ME.g)(EE.leftStick, (0, cE.i)().moveDeadzone) : {
```

#### 236. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2704` → after: `L2969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2969) · [Before (L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2704)

```diff
-           wk = this.stickRepeat.update((0, Gk.cb)(Qk), jk);
+           lE = this.stickRepeat.update((0, ME._)(pE), XE);
```

#### 237. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2725` → after: `L2990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L2990) · [Before (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2725)

```diff
-           ck = Tk ? (0, zr.b)(wk) : null;
+           DE = UE ? (0, Su.d)(lE) : null;
```

#### 238. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2818` → after: `L3083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3083) · [Before (L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2818)

```diff
-         (0, Pk.c)(kk), this.focusWhenFound((() => "true" !== kk.dataset.padSelected ? null : this.tabStripNav.pickContentStart(Rk, this.getEnabledCandidates(jk), jk)), 3e3), this.tabOpenWait = {
+         (0, nE.d)(EE), this.focusWhenFound((() => "true" !== EE.dataset.padSelected ? null : this.tabStripNav.pickContentStart(mE, this.getEnabledCandidates(XE), XE)), 3e3), this.tabOpenWait = {
```

#### 239. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2836` → after: `L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3101) · [Before (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2836)

```diff
-         const jk = (0, Gk.f)(kk.rightStick, .2);
+         const XE = (0, ME.g)(EE.rightStick, .2);
```

#### 240. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2846` → after: `L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3111) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2846)

```diff
-           const wk = null !== (Yk = pk(this.focused, Qk, Rk.root)) && void 0 !== Yk ? Yk : Fk(Rk.root, Qk);
+           const lE = null !== (OE = QE(this.focused, pE, mE.root)) && void 0 !== OE ? OE : iE(mE.root, pE);
```

#### 241. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2854-L2856` → after: `L3119-L3121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3119-L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3119-L3121) · [Before (L2854-L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2854-L2856)

```diff
-     var Or = jk(12019);
-     var Mr = jk(12591),
-       kY = jk(12598);
+     var au = XE(12044);
+     var tu = XE(12553),
+       EO = XE(12558);
```

#### 242. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2927-L2930` → after: `L3192-L3195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3192-L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3192-L3195) · [Before (L2927-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2927-L2930)

```diff
-           return "function" === typeof(null === Rk || void 0 === Rk ? void 0 : Rk.playEffect) ? Rk : null
-         })(wk.f.getActiveGamepad()),
-         isVibrationOn: () => (0, Ck.j)().vibration,
-         isPadInUse: Ek.l
+           return "function" === typeof(null === mE || void 0 === mE ? void 0 : mE.playEffect) ? mE : null
+         })(lE.d.getActiveGamepad()),
+         isVibrationOn: () => (0, cE.i)().vibration,
+         isPadInUse: LE.m
```

#### 243. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2935-L2939` → after: `L3200-L3204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3200-L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3200-L3204) · [Before (L2935-L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2935-L2939)

```diff
-     var QY = jk(12028),
-       wY = jk(5890),
-       TY = jk(796),
-       cY = jk(39),
-       yY = jk(1245);
+     var pO = XE(12046),
+       lO = XE(5875),
+       UO = XE(799),
+       DO = XE(51),
+       qO = XE(1246);
```

#### 244. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2949` → after: `L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3214) · [Before (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2949)

```diff
-         return null === jk || this.deps.readReportedVisitId() === jk ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(jk), this.deps.lA(Rk, this.deps.getInputType()), "reported") : "notReady"
+         return null === XE || this.deps.readReportedVisitId() === XE ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(XE), this.deps.AI(mE, this.deps.getInputType()), "reported") : "notReady"
```

#### 245. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2953-L2956` → after: `L3218-L3221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3218-L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3218-L3221) · [Before (L2953-L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2953-L2956)

```diff
-     var CY = jk(1828),
-       EY = jk(2375),
-       GY = jk(1963),
-       LY = jk(1583);
+     var cO = XE(1850),
+       LO = XE(2391),
+       MO = XE(1979),
+       eO = XE(1580);
```

#### 246. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2958` → after: `L3223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3223) · [Before (L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L2958)

```diff
-         translationKey: `controller:${kk}`
+         translationKey: `controller:${EE}`
```

#### 247. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3020-L3021` → after: `L3285-L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3285-L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3285-L3286) · [Before (L3020-L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3020-L3021)

```diff
-         const rk = null !== (jk = BY[kk][Rk]) && void 0 !== jk ? jk : bY[Rk];
-         return "string" === typeof rk ? rk : (0, Yk.v)(LY.i.get().getCurrentLanguageCode(), rk.translationKey)
+         const uE = null !== (XE = oO[EE][mE]) && void 0 !== XE ? XE : PO[mE];
+         return "string" === typeof uE ? uE : (0, OE.A)(eO.c.get().getCurrentLanguageCode(), uE.translationKey)
```

#### 248. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3029-L3031` → after: `L3294-L3296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3294-L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3294-L3296) · [Before (L3029-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3029-L3031)

```diff
-         const Yk = (0, Ek.C)(),
-           Qk = null !== jk && void 0 !== jk ? jk : Yk,
-           wk = (0, QY.e)(Qk, Rk);
+         const OE = (0, LE.D)(),
+           pE = null !== XE && void 0 !== XE ? XE : OE,
+           lE = (0, pO.c)(pE, mE);
```

#### 249. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3037-L3038` → after: `L3302-L3303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3302-L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3302-L3303) · [Before (L3037-L3038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3037-L3038)

```diff
-             "--pad-glyph-mask": `url(${wk})`,
-             "--pad-glyph-aspect": (0, QY.c)(Qk, Rk)
+             "--pad-glyph-mask": `url(${lE})`,
+             "--pad-glyph-aspect": (0, pO.b)(pE, mE)
```

#### 250. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3042` → after: `L3307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3307) · [Before (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3042)

```diff
-     var lY = jk(2571);
+     var yO = XE(2599);
```

#### 251. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3049` → after: `L3314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3314) · [Before (L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3049)

```diff
-       } = (0, Yk.D)();
+       } = (0, OE.F)();
```

#### 252. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3058` → after: `L3323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3323) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3058)

```diff
-           return (0, fk.jsx)(lY.e, {
+           return (0, NE.jsx)(yO.c, {
```

#### 253. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3061` → after: `L3326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3326) · [Before (L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3061)

```diff
-             }, ` ${Rk.description}`] : [{
+             }, ` ${mE.description}`] : [{
```

#### 254. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3066` → after: `L3331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3331) · [Before (L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3066)

```diff
-           return (0, fk.jsx)(lY.e, {
+           return (0, NE.jsx)(yO.c, {
```

#### 255. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3071` → after: `L3336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3336) · [Before (L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3071)

```diff
-     var qY = jk(12604);
+     var HO = XE(12562);
```

#### 256. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3079` → after: `L3344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3344) · [Before (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3079)

```diff
-           "--pad-drop-stack-hold": `${Rk.holdMs}ms`
+           "--pad-drop-stack-hold": `${mE.holdMs}ms`
```

#### 257. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3086-L3089` → after: `L3351-L3354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3351-L3354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3351-L3354) · [Before (L3086-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3086-L3089)

```diff
-     var KY = jk(12627),
-       aY = jk(12632),
-       pY = jk(12635),
-       zY = jk(12621);
+     var jO = XE(12583),
+       zO = XE(12592),
+       QO = XE(12597),
+       SO = XE(12580);
```

#### 258. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3093` → after: `L3358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3358) · [Before (L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3093)

```diff
-         } = (0, ck.p)(["gameState"]), Rk = (0, Ek.z)(), [rk, Yk] = (0, Jk.useState)(!1), [Qk, wk] = (0, Jk.useState)(!1);
+         } = (0, DE.m)(["gameState"]), mE = (0, LE.A)(), [uE, OE] = (0, gE.useState)(!1), [pE, lE] = (0, gE.useState)(!1);
```

#### 259. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3100` → after: `L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3365) · [Before (L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3100)

```diff
-           return Promise.all([jk.e(104), jk.e(125), jk.e(351), jk.e(352), jk.e(115), jk.e(323), jk.e(170)]).then((() => jk(43850))).then((kk => kk.startWasmPadGameplay)).then((jk => {
+           return Promise.all([XE.e(100), XE.e(119), XE.e(337), XE.e(338), XE.e(109), XE.e(304), XE.e(322)]).then((() => XE(43520))).then((EE => EE.startWasmPadGameplay)).then((XE => {
```

#### 260. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3126` → after: `L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3391) · [Before (L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3126)

```diff
-         } = (0, Yk.D)(), Rk = (0, Ek.z)(), {
+         } = (0, OE.F)(), mE = (0, LE.A)(), {
```

#### 261. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3129` → after: `L3394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3394) · [Before (L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3129)

```diff
-         } = (0, ck.p)(["gameState", "isUiHidden"]), {
+         } = (0, DE.m)(["gameState", "isUiHidden"]), {
```

#### 262. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3131-L3132` → after: `L3396-L3397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3396-L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3396-L3397) · [Before (L3131-L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3131-L3132)

```diff
-         } = (0, Ck.p)(), wk = (0, qY.h)(), Tk = (0, qY.i)(), [yk, Ak] = (0, Jk.useState)(pY.d);
-         return (0, GY.e)(zY.x, Ak), !Rk || Qk || rk || "inGame" !== jk || !wk && !yk ? null : (0, fk.jsxs)("div", {
+         } = (0, cE.p)(), lE = (0, HO.h)(), UE = (0, HO.j)(), [qE, IE] = (0, gE.useState)(QO.c);
+         return (0, MO.c)(SO.r, IE), !mE || pE || uE || "inGame" !== XE || !lE && !qE ? null : (0, NE.jsxs)("div", {
```

#### 263. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3137` → after: `L3402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3402) · [Before (L3137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3137)

```diff
-               glyph: (0, Uk.k)("actionButton")
+               glyph: (0, CE.g)("actionButton")
```

#### 264. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3147` → after: `L3412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3412) · [Before (L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3147)

```diff
-               glyph: (0, Uk.k)("pickBlock")
+               glyph: (0, CE.g)("pickBlock")
```

#### 265. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3157` → after: `L3422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3422) · [Before (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3157)

```diff
-         } = (0, Yk.D)(), Rk = (0, Ek.z)(), {
+         } = (0, OE.F)(), mE = (0, LE.A)(), {
```

#### 266. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3160-L3161` → after: `L3425-L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3425-L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3425-L3426) · [Before (L3160-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3160-L3161)

```diff
-         } = (0, ck.p)(["gameState", "isUiHidden"]), [Qk, wk] = (0, Jk.useState)(KY.d);
-         return (0, GY.e)(zY.t, wk), Rk && !rk && "inGame" === jk && Qk ? (0, fk.jsxs)("div", {
+         } = (0, DE.m)(["gameState", "isUiHidden"]), [pE, lE] = (0, gE.useState)(jO.b);
+         return (0, MO.c)(SO.n, lE), mE && !uE && "inGame" === XE && pE ? (0, NE.jsxs)("div", {
```

#### 267. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3173` → after: `L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3438) · [Before (L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3173)

```diff
-         } = (0, Yk.D)(), Rk = (0, Ek.z)(), {
+         } = (0, OE.F)(), mE = (0, LE.A)(), {
```

#### 268. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3176` → after: `L3441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3441) · [Before (L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3176)

```diff
-         } = (0, ck.p)(["gameState", "isUiHidden"]), {
+         } = (0, DE.m)(["gameState", "isUiHidden"]), {
```

#### 269. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3178-L3179` → after: `L3443-L3444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3443-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3443-L3444) · [Before (L3178-L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3178-L3179)

```diff
-         } = (0, Ck.p)(), [wk, Tk] = (0, Jk.useState)(aY.d);
-         return (0, GY.e)(zY.p, Tk), Rk && !rk && "inGame" === jk && wk ? (0, fk.jsxs)("div", {
+         } = (0, cE.p)(), [lE, UE] = (0, gE.useState)(zO.e);
+         return (0, MO.c)(SO.j, UE), mE && !uE && "inGame" === XE && lE ? (0, NE.jsxs)("div", {
```

#### 270. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3182` → after: `L3447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3447) · [Before (L3182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3182)

```diff
-             glyph: (0, Uk.k)("attack")
+             glyph: (0, CE.g)("attack")
```

#### 271. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3188-L3191` → after: `L3453-L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3453-L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3453-L3456) · [Before (L3188-L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3188-L3191)

```diff
-     var tY = jk(12639),
-       XY = jk(4311),
-       xY = jk(12001);
-     const JY = kk => kk && !(0, tY.b)(Cj.c.get("shopInfo")),
+     var fO = XE(12604),
+       KO = XE(4247),
+       gO = XE(12028);
+     const WO = EE => EE && !(0, fO.e)(cX.d.get("shopInfo")),
```

#### 272. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3193` → after: `L3458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3458) · [Before (L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3193)

```diff
-         const kk = "inGame" === (0, ck.p)(["gameState"]).gameState;
+         const EE = "inGame" === (0, DE.m)(["gameState"]).gameState;
```

#### 273. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3195` → after: `L3460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3460) · [Before (L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3195)

```diff
-           (0, xY.j)(JY(kk))
+           (0, gO.h)(WO(EE))
```

#### 274. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3197` → after: `L3462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3462) · [Before (L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3197)

```diff
-           (0, xY.j)(JY(kk))
+           (0, gO.h)(WO(EE))
```

#### 275. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3203` → after: `L3468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3468) · [Before (L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3203)

```diff
-         } = (0, Yk.D)(), {
+         } = (0, OE.F)(), {
```

#### 276. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3206-L3207` → after: `L3471-L3472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3471-L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3471-L3472) · [Before (L3206-L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3206-L3207)

```diff
-         (0, Ek.C)();
-         const jk = (0, vR.m)();
+         (0, LE.D)();
+         const XE = (0, xm.j)();
```

#### 277. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3209` → after: `L3474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3474) · [Before (L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3209)

```diff
-           const kk = Ak.b.register({
+           const EE = IE.e.register({
```

#### 278. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3221` → after: `L3486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3486) · [Before (L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3221)

```diff
-               "inventory" !== Ak.b.getActiveConsumerName() && Qj.forgetSurface()
+               "inventory" !== IE.e.getActiveConsumerName() && pX.forgetSurface()
```

#### 279. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3225` → after: `L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3490) · [Before (L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3225)

```diff
-               (0, Ek.l)() && (0, gk.d)(Rk) && Rk.closest(SR) && (0, Ok.h)() && (0, Ok.q)(Rk)
+               (0, LE.m)() && (0, kE.g)(mE) && mE.closest(ym) && (0, dE.i)() && (0, dE.q)(mE)
```

#### 280. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3251` → after: `L3516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3516) · [Before (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3251)

```diff
-                   glyph: (0, Uk.k)(kk)
+                   glyph: (0, CE.g)(EE)
```

#### 281. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3253` → after: `L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3518) · [Before (L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3253)

```diff
-                   children: kk(`controller:${Yk}`)
+                   children: EE(`controller:${OE}`)
```

#### 282. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3338` → after: `L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3603) · [Before (L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3338)

```diff
-         const jk = ((kk, Rk) => [...hY[kk], Rk ? uY : sY])(kk, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
+         const XE = ((EE, mE) => [...kO[EE], mE ? nO : vO])(EE, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
```

#### 283. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3381` → after: `L3646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3646) · [Before (L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3381)

```diff
-         return 1 === rk.length ? rk : kk
+         return 1 === uE.length ? uE : EE
```

#### 284. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3383-L3384` → after: `L3648-L3649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3648-L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3648-L3649) · [Before (L3383-L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3383-L3384)

```diff
-     var wQ = jk(12496),
-       TQ = jk(12654);
+     var Up = XE(12463),
+       Dp = XE(12621);
```

#### 285. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3400` → after: `L3665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3665) · [Before (L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3400)

```diff
-       yQ = ["YA", "nameTag"],
+       Cp = ["PD", "nameTag"],
```

#### 286. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3403` → after: `L3668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3668) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3403)

```diff
-         return WY(kk.page, "chat" === kk.kind ? TQ.i.length : 0, Rk)
+         return dO(EE.page, "chat" === EE.kind ? Dp.g.length : 0, mE)
```

#### 287. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3416` → after: `L3681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3681) · [Before (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3416)

```diff
-         (0, tj.j)(kk) ? (0, tj.d)().close(): (Wr.noteChosenStop(kk), kk.blur())
+         (0, fX.i)(EE) ? (0, fX.c)().close(): (du.noteChosenStop(EE), EE.blur())
```

#### 288. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3439` → after: `L3704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3704) · [Before (L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3439)

```diff
-             (0, gk.b)(Rk.target);
+             (0, kE.c)(mE.target);
```

#### 289. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3442` → after: `L3707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3707) · [Before (L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3442)

```diff
-             (0, gk.c)(Rk.target, " ");
+             (0, kE.f)(mE.target, " ");
```

#### 290. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3445` → after: `L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3710) · [Before (L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3445)

```diff
-             (0, gk.c)(Rk.target, "\n");
+             (0, kE.f)(mE.target, "\n");
```

#### 291. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3448` → after: `L3713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3713) · [Before (L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3448)

```diff
-             (0, gk.g)(Rk.target, -1);
+             (0, kE.i)(mE.target, -1);
```

#### 292. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3451` → after: `L3716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3716) · [Before (L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3451)

```diff
-             (0, gk.g)(Rk.target, 1);
+             (0, kE.i)(mE.target, 1);
```

#### 293. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3481` → after: `L3746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3746) · [Before (L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3481)

```diff
-             (0, tj.j)(Rk.target) && (0, tj.d)().selectNextChannel()
+             (0, fX.i)(mE.target) && (0, fX.c)().selectNextChannel()
```

#### 294. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3489` → after: `L3754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3754) · [Before (L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3489)

```diff
-         this.host.hide(), (0, tj.j)(jk) ? (0, tj.d)().submit() : (Wr.noteChosenStop(jk), null === (kk = (Rk = (0, tj.f)(jk)).submit) || void 0 === kk || kk.call(Rk), document.activeElement === jk && jk.blur())
+         this.host.hide(), (0, fX.i)(XE) ? (0, fX.c)().submit() : (du.noteChosenStop(XE), null === (EE = (mE = (0, fX.e)(XE)).submit) || void 0 === EE || EE.call(mE), document.activeElement === XE && XE.blur())
```

#### 295. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3503` → after: `L3768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3768) · [Before (L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3503)

```diff
-         (0, gk.c)(Rk, QQ(kk, jk, rk)), this.host.setState({
+         (0, kE.f)(mE, lp(EE, XE, uE)), this.host.setState({
```

#### 296. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3513-L3514` → after: `L3778-L3779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3778-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3778-L3779) · [Before (L3513-L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3513-L3514)

```diff
-           jk && (Rk.setSelectionRange(0, Rk.value.length), (0, gk.c)(Rk, jk))
-         } else TQ.l.claim(performance.now()) && (this.host.hide(), (0, tj.d)().sendLine(this.phraseTexts[kk]))
+           XE && (mE.setSelectionRange(0, mE.value.length), (0, kE.f)(mE, XE))
+         } else Dp.j.claim(performance.now()) && (this.host.hide(), (0, fX.c)().sendLine(this.phraseTexts[EE]))
```

#### 297. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3517` → after: `L3782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3782) · [Before (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3517)

```diff
-     var GQ = jk(12524);
+     var ep = XE(12491);
```

#### 298. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3528` → after: `L3793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3793) · [Before (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3528)

```diff
-         this.host = kk, this.editor = Rk, this.lastDirection = null, this.navRepeat = new Gk.b((0, Lk.b)(LQ)), this.commandRepeats = new Map(fY.filter((kk => {
+         this.host = EE, this.editor = mE, this.lastDirection = null, this.navRepeat = new ME.d((0, eE.d)(Ap)), this.commandRepeats = new Map(FO.filter((EE => {
```

#### 299. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3537` → after: `L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3802) · [Before (L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3537)

```diff
-           return [Rk, (0, Lk.b)(DQ)]
+           return [mE, (0, eE.d)(Pp)]
```

#### 300. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3551` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3816) · [Before (L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3551)

```diff
-           const jk = (0, Uk.k)(Qk),
+           const XE = (0, CE.g)(pE),
```

#### 301. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3555` → after: `L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3820) · [Before (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3555)

```diff
-         if (kk.wasPressed((0, Uk.k)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
+         if (EE.wasPressed((0, CE.g)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
```

#### 302. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3563-L3565` → after: `L3828-L3830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3828-L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3828-L3830) · [Before (L3563-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3563-L3565)

```diff
-         if (kk.wasPressed((0, Uk.k)("keyboardClose"))) return void CQ(Rk);
-         const rk = (0, Uk.k)("keyboardType");
-         if (kk.wasPressed(rk)) return Ak.b.consumeButton(rk), void this.host.open(Rk);
+         if (EE.wasPressed((0, CE.g)("keyboardClose"))) return void Lp(mE);
+         const uE = (0, CE.g)("keyboardType");
+         if (EE.wasPressed(uE)) return IE.e.consumeButton(uE), void this.host.open(mE);
```

#### 303. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3568` → after: `L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3833) · [Before (L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3568)

```diff
-         if (this.lastDirection = Yk, !Qk || (0, tj.j)(Rk)) return;
+         if (this.lastDirection = OE, !pE || (0, fX.i)(mE)) return;
```

#### 304. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3570` → after: `L3835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3835) · [Before (L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3570)

```diff
-         CQ(Rk), wk && Ak.b.handOffHeldInput()
+         Lp(mE), lE && IE.e.handOffHeldInput()
```

#### 305. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3574` → after: `L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3839) · [Before (L3574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3574)

```diff
-         if ("Up" === kk && 0 === Rk.focus.row && "chat" === Rk.kind) return (0, tj.d)().stepHistory(), void this.host.setState({
+         if ("Up" === EE && 0 === mE.focus.row && "chat" === mE.kind) return (0, fX.c)().stepHistory(), void this.host.setState({
```

#### 306. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3606` → after: `L3871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3871) · [Before (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3606)

```diff
-         for (const Rk of Gk.v)
+         for (const mE of ME.u)
```

#### 307. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3608` → after: `L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3873) · [Before (L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3608)

```diff
-         return (0, Gk.cb)((0, Gk.f)(kk.leftStick, (0, Ck.j)().moveDeadzone))
+         return (0, ME._)((0, ME.g)(EE.leftStick, (0, cE.i)().moveDeadzone))
```

#### 308. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3624` → after: `L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3889) · [Before (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3624)

```diff
-         Rk && yk.l.EA(GQ.e, kk.visible)
+         mE && qE.n.DI(ep.e, EE.visible)
```

#### 309. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3632` → after: `L3897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3897) · [Before (L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3632)

```diff
-         const kk = Ak.b.register({
+         const EE = IE.e.register({
```

#### 310. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3634` → after: `L3899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3899) · [Before (L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3634)

```diff
-             isActive: () => this.state.visible || (0, gk.d)(document.activeElement),
+             isActive: () => this.state.visible || (0, kE.g)(document.activeElement),
```

#### 311. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3641` → after: `L3906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3906) · [Before (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3641)

```diff
-             wakePressActs: kk => BQ.includes(kk) || !this.state.visible && kk === (0, Uk.k)("keyboardType")
+             wakePressActs: EE => Jp.includes(EE) || !this.state.visible && EE === (0, CE.g)("keyboardType")
```

#### 312. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3645` → after: `L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3910) · [Before (L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3645)

```diff
-             (0, gk.d)(Rk) && (Rk === this.pendingChatInput || (0, Ek.l)() ? this.open(Rk) : this.state.visible && Rk !== this.state.target && (this.ownedField = null, this.hide()))
+             (0, kE.g)(mE) && (mE === this.pendingChatInput || (0, LE.m)() ? this.open(mE) : this.state.visible && mE !== this.state.target && (this.ownedField = null, this.hide()))
```

#### 313. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3653` → after: `L3918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3918) · [Before (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3653)

```diff
-             kk.isTrusted && this.state.visible && (kk => !kk.repeat && !IQ.has(kk.key) && !(0, wQ.d)(kk.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(kk.key))(kk) && this.hide()
+             EE.isTrusted && this.state.visible && (EE => !EE.repeat && !Tp.has(EE.key) && !(0, Up.c)(EE.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(EE.key))(EE) && this.hide()
```

#### 314. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3662` → after: `L3927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3927) · [Before (L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3662)

```diff
-         const Qk = yk.l.subscribe(zY.e, (() => {
+         const pE = qE.n.subscribe(SO.b, (() => {
```

#### 315. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3665` → after: `L3930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3930) · [Before (L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3665)

```diff
-           wk = yk.l.subscribe(GQ.i, (kk => {
+           lE = qE.n.subscribe(ep.h, (EE => {
```

#### 316. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3669` → after: `L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3934) · [Before (L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3669)

```diff
-           kk(), document.removeEventListener("focusin", Rk, !0), document.removeEventListener("focusout", jk, !0), window.removeEventListener("keydown", rk, !0), window.removeEventListener("resize", Yk), yk.l.unsubscribe(Qk), yk.l.unsubscribe(wk), this.clearPendingChat(), this.hi … [truncated]
+           EE(), document.removeEventListener("focusin", mE, !0), document.removeEventListener("focusout", XE, !0), window.removeEventListener("keydown", uE, !0), window.removeEventListener("resize", OE), qE.n.unsubscribe(pE), qE.n.unsubscribe(lE), this.clearPendingChat(), this.hi … [truncated]
```

#### 317. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3673` → after: `L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3938) · [Before (L3673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3673)

```diff
-         const kk = (0, tj.d)();
+         const EE = (0, fX.c)();
```

#### 318. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3679` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3944) · [Before (L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3679)

```diff
-         (0, gk.d)(kk) ? (document.activeElement !== kk && kk.focus(), document.activeElement === kk && this.open(kk)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", kk)
+         (0, kE.g)(EE) ? (document.activeElement !== EE && EE.focus(), document.activeElement === EE && this.open(EE)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", EE)
```

#### 319. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3684` → after: `L3949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3949) · [Before (L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3684)

```diff
-         this.restoreInputMode(), (0, gk.i)(kk), this.savedInputMode = kk.getAttribute("inputmode"), kk.setAttribute("inputmode", "none");
+         this.restoreInputMode(), (0, kE.j)(EE), this.savedInputMode = EE.getAttribute("inputmode"), EE.setAttribute("inputmode", "none");
```

#### 320. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3689-L3690` → after: `L3954-L3955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3954-L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3954-L3955) · [Before (L3689-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3689-L3690)

```diff
-           kind: (0, tj.j)(kk) ? "chat" : null !== (Rk = (0, tj.f)(kk).kind) && void 0 !== Rk ? Rk : null,
-           accentsFirst: (rk = LY.i.get().getCurrentLanguageCode(), gY.has(rk)),
+           kind: (0, fX.i)(EE) ? "chat" : null !== (mE = (0, fX.e)(EE).kind) && void 0 !== mE ? mE : null,
+           accentsFirst: (uE = eO.c.get().getCurrentLanguageCode(), rO.has(uE)),
```

#### 321. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3717` → after: `L3982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3982) · [Before (L3717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3717)

```diff
-         this.state.visible ? this.padInput.onVisibleFrame(kk) : (0, gk.d)(Rk) && this.padInput.onHiddenFrame(kk, Rk)
+         this.state.visible ? this.padInput.onVisibleFrame(EE) : (0, kE.g)(mE) && this.padInput.onHiddenFrame(EE, mE)
```

#### 322. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3733-L3735` → after: `L3998-L4000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3998-L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L3998-L4000) · [Before (L3733-L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3733-L3735)

```diff
-     var lQ = jk(12663),
-       SQ = jk(5554),
-       qQ = jk(1606);
+     var bp = XE(12630),
+       Hp = XE(5582),
+       hp = XE(1607);
```

#### 323. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3753` → after: `L4018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4018) · [Before (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3753)

```diff
-         YA: "controller:keyboardTargetBookTitle"
+         PD: "controller:keyboardTargetBookTitle"
```

#### 324. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3785` → after: `L4050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4050) · [Before (L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3785)

```diff
-         } = (0, Yk.D)(), jk = (() => {
+         } = (0, OE.F)(), XE = (() => {
```

#### 325. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3790-L3791` → after: `L4055-L4056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4055-L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4055-L4056) · [Before (L3790-L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3790-L3791)

```diff
-         })(), rk = (0, Ek.z)(), Qk = (0, Jk.useRef)(null);
-         (0, Ck.p)(), (0, Ek.C)(), (0, Jk.useEffect)((() => {
+         })(), uE = (0, LE.A)(), pE = (0, gE.useRef)(null);
+         (0, cE.p)(), (0, LE.D)(), (0, gE.useEffect)((() => {
```

#### 326. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3798` → after: `L4063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4063) · [Before (L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3798)

```diff
-         const wk = (0, lQ.s)(),
+         const lE = (0, bp.q)(),
```

#### 327. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3801-L3802` → after: `L4066-L4067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4066-L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4066-L4067) · [Before (L3801-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3801-L3802)

```diff
-         const ck = null !== (kk = null === Tk || void 0 === Tk ? void 0 : Tk.value) && void 0 !== kk ? kk : "",
-           yk = (0, TQ.e)(ck, ck.startsWith("/") ? (0, SQ.h)() : [], TQ.i.length),
+         const DE = null !== (EE = null === UE || void 0 === UE ? void 0 : UE.value) && void 0 !== EE ? EE : "",
+           qE = (0, Dp.c)(DE, DE.startsWith("/") ? (0, Hp.e)() : [], Dp.g.length),
```

#### 328. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3804` → after: `L4069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4069) · [Before (L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3804)

```diff
-           Gk = Ak ? TQ.i.map(((kk, Rk) => {
+           ME = IE ? Dp.g.map(((EE, mE) => {
```

#### 329. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3806` → after: `L4071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4071) · [Before (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3806)

```diff
-             return null !== (jk = yk[Rk]) && void 0 !== jk ? jk : ""
+             return null !== (XE = qE[mE]) && void 0 !== XE ? XE : ""
```

#### 330. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3848` → after: `L4113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4113) · [Before (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3848)

```diff
-         return (0, fk.jsxs)(qQ.b, {
+         return (0, NE.jsxs)(hp.e, {
```

#### 331. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3851` → after: `L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4116) · [Before (L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3851)

```diff
-           className: vk()(tj.m, "top" === jk.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
+           className: xE()(fX.p, "top" === XE.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
```

#### 332. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3856` → after: `L4121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4121) · [Before (L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3856)

```diff
-             "--pad-keyboard-height": `${jk.maxHeightPx}px`
+             "--pad-keyboard-height": `${XE.maxHeightPx}px`
```

#### 333. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3877` → after: `L4142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4142) · [Before (L3877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3877)

```diff
-                   children: (0, fk.jsxs)(qQ.b, {
+                   children: (0, NE.jsxs)(hp.e, {
```

#### 334. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3905` → after: `L4170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4170) · [Before (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3905)

```diff
-                       glyph: (0, Uk.k)(wk)
+                       glyph: (0, CE.g)(lE)
```

#### 335. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3932-L3933` → after: `L4197-L4198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4197-L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4197-L4198) · [Before (L3932-L3933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3932-L3933)

```diff
-         } = (0, gk.m)(Rk), yk = "password" === Rk.type ? "\u2022".repeat(wk.length) : wk;
-         return (0, fk.jsxs)(qQ.b, {
+         } = (0, kE.k)(mE), qE = "password" === mE.type ? "\u2022".repeat(lE.length) : lE;
+         return (0, NE.jsxs)(hp.e, {
```

#### 336. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3961-L3962` → after: `L4226-L4227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4226-L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4226-L4227) · [Before (L3961-L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3961-L3962)

```diff
-     var oQ = jk(1888),
-       tQ = jk(6433);
+     var fp = XE(1912),
+       Kp = XE(6464);
```

#### 337. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3965` → after: `L4230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4230) · [Before (L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3965)

```diff
-         return Rk.map(Uk.k)
+         return mE.map(CE.g)
```

#### 338. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3979` → after: `L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4244) · [Before (L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3979)

```diff
-         for (const jk of kk)(0, Mk.v)(jk) && Rk.push(jk.getBoundingClientRect());
+         for (const XE of EE)(0, aE.p)(XE) && mE.push(XE.getBoundingClientRect());
```

#### 339. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3990` → after: `L4255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4255) · [Before (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3990)

```diff
-         if (((0, tQ.h)(null === Rk || void 0 === Rk ? void 0 : Rk.layer.kind, (0, tQ.i)()) || rk) && jk.push(...fQ(document.querySelectorAll(JQ.join(",")))), 0 === jk.length) return null;
+         if (((0, Kp.i)(null === mE || void 0 === mE ? void 0 : mE.layer.kind, (0, Kp.m)()) || uE) && XE.push(...wp(document.querySelectorAll(xp.join(",")))), 0 === XE.length) return null;
```

#### 340. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3994` → after: `L4259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4259) · [Before (L3994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L3994)

```diff
-         } = kk.getBoundingClientRect(), wk = window.innerHeight - 8, Tk = (0, tQ.n)(wk, {
+         } = EE.getBoundingClientRect(), lE = window.innerHeight - 8, UE = (0, Kp.p)(lE, {
```

#### 341. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4002` → after: `L4267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4267) · [Before (L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4002)

```diff
-           jk = kk ? `${Math.round(window.innerHeight-kk.getBoundingClientRect().top)}px` : "";
+           XE = EE ? `${Math.round(window.innerHeight-EE.getBoundingClientRect().top)}px` : "";
```

#### 342. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4008` → after: `L4273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4273) · [Before (L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4008)

```diff
-         } = (0, Yk.D)(), {
+         } = (0, OE.F)(), {
```

#### 343. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4010-L4011` → after: `L4275-L4276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4275-L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4275-L4276) · [Before (L4010-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4010-L4011)

```diff
-         } = (0, Ck.p)(), jk = (0, Ek.z)(), [rk, Qk] = (0, Jk.useState)(!1), [wk, yk] = (0, Jk.useState)([]), [Lk, Dk] = (0, Jk.useState)(null), bk = (0, Jk.useRef)(null), Bk = (0, Jk.useRef)(null);
-         (0, GY.e)(GQ.e, (kk => {
+         } = (0, cE.p)(), XE = (0, LE.A)(), [uE, pE] = (0, gE.useState)(!1), [lE, qE] = (0, gE.useState)([]), [eE, AE] = (0, gE.useState)(null), PE = (0, gE.useRef)(null), oE = (0, gE.useRef)(null);
+         (0, MO.c)(ep.e, (EE => {
```

#### 344. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4013` → after: `L4278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4278) · [Before (L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4013)

```diff
-         })), (0, GY.e)(tQ.j, (() => {
+         })), (0, MO.c)(Kp.n, (() => {
```

#### 345. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4024-L4025` → after: `L4289-L4290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4289-L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4289-L4290) · [Before (L4024-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4024-L4025)

```diff
-                 const Rk = Ak.b.getActiveConsumerName(),
-                   jk = (0, tQ.g)();
+                 const mE = IE.e.getActiveConsumerName(),
+                   XE = (0, Kp.h)();
```

#### 346. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4027-L4028` → after: `L4292-L4293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4292-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4292-L4293) · [Before (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4027-L4028)

```diff
-                   const kk = (0, Uk.k)(jk),
-                     Rk = "emoteWheel" === jk && "wheel" === (0, Ck.j)().emoteButton || !(0, Gk.E)(Ak.b.getLastFrame().values, kk) ? {
+                   const EE = (0, CE.g)(XE),
+                     mE = "emoteWheel" === XE && "wheel" === (0, cE.i)().emoteButton || !(0, ME.D)(IE.e.getLastFrame().values, EE) ? {
```

#### 347. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4036` → after: `L4301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4301) · [Before (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4036)

```diff
-                     glyphs: [(0, Uk.B)(kk)],
+                     glyphs: [(0, CE.t)(EE)],
```

#### 348. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4044` → after: `L4309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4309) · [Before (L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4044)

```diff
-                 if (!rk || "focus" !== Rk && "cursor" !== Rk) return (0, tQ.d)(Uk.k);
+                 if (!uE || "focus" !== mE && "cursor" !== mE) return (0, Kp.e)(CE.g);
```

#### 349. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4050-L4051` → after: `L4315-L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4315-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4315-L4316) · [Before (L4050-L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4050-L4051)

```diff
-                   wk = (0, Pk.x)(rk.root),
-                   Tk = wk ? !(0, Mk.D)(wk) : Boolean(rk.layer.close),
+                   lE = (0, nE.B)(uE.root),
+                   UE = lE ? !(0, aE.t)(lE) : Boolean(uE.layer.close),
```

#### 350. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4075` → after: `L4340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4340) · [Before (L4075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4075)

```diff
-                 Dk && (0, zr.b)(Dk) ? Yk.push({
+                 AE && (0, Su.d)(AE) ? OE.push({
```

#### 351. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4078` → after: `L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4343) · [Before (L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4078)

```diff
-                 }) : Dk && (0, Pk.G)(Dk) ? Yk.push({
+                 }) : AE && (0, nE.J)(AE) ? OE.push({
```

#### 352. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4100-L4101` → after: `L4365-L4366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4365-L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4365-L4366) · [Before (L4100-L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4100-L4101)

```diff
-                   }), Yk.push(...xQ("pause", "general:menu")), Yk.push(...xQ("leaderboard", "controller:menusNotifications"))), "inGame" === ck.c.get("gameState") && "popup" !== rk.layer.kind && (0, yj.z)()) {
-                   const kk = (0, Aj.j)(Uj.g.stack()) && kr();
+                   }), OE.push(...Wp("pause", "general:menu")), OE.push(...Wp("leaderboard", "controller:menusNotifications"))), "inGame" === DE.e.get("gameState") && "popup" !== uE.layer.kind && (0, qX.y)()) {
+                   const EE = (0, IX.p)(CX.f.stack()) && Eu();
```

#### 353. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4110` → after: `L4375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4375) · [Before (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4110)

```diff
-               rk = ((kk, Rk) => `${kk.map((kk=>`${kk.glyphs.join("+")}:${kk.labelKey}`)).join("|")}@${Rk}`)(Rk, jk);
+               uE = ((EE, mE) => `${EE.map((EE=>`${EE.glyphs.join("+")}:${EE.labelKey}`)).join("|")}@${mE}`)(mE, XE);
```

#### 354. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4144-L4145` → after: `L4409-L4410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4409-L4410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4409-L4410) · [Before (L4144-L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4144-L4145)

```diff
-     var uQ = jk(2378);
-     const PQ = [Mk.e, "label", "[data-pad-slider]"].join(","),
+     var Vp = XE(2394);
+     const Yp = [aE.b, "label", "[data-pad-slider]"].join(","),
```

#### 355. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4180` → after: `L4445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4445) · [Before (L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4180)

```diff
-           })) && Zk(jk, kk, Rk) ? jk : null
+           })) && RE(XE, EE, mE) ? XE : null
```

#### 356. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4189` → after: `L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4454) · [Before (L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4189)

```diff
-           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
+           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
```

#### 357. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4195` → after: `L4460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4460) · [Before (L4195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4195)

```diff
-           const kk = Ak.b.register({
+           const EE = IE.e.register({
```

#### 358. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4204` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4469) · [Before (L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4204)

```diff
-               wakePressActs: kk => (0, Ak.e)(kk) || kk === (0, Uk.k)("menuConfirm") && (0, Pk.J)((0, Ek.c)())
+               wakePressActs: EE => (0, IE.h)(EE) || EE === (0, CE.g)("menuConfirm") && (0, nE.L)((0, LE.e)())
```

#### 359. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4206` → after: `L4471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4471) · [Before (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4206)

```diff
-             Rk = (0, yr.h)((kk => {
+             mE = (0, qu.g)((EE => {
```

#### 360. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4210` → after: `L4475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4475) · [Before (L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4210)

```diff
-             jk = yk.l.subscribe("appManagerUpdated|activeInputDevice", (kk => {
+             XE = qE.n.subscribe("appManagerUpdated|activeInputDevice", (EE => {
```

#### 361. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4214` → after: `L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4479) · [Before (L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4214)

```diff
-             kk(), Rk(), yk.l.unsubscribe(jk), this.deactivate()
+             EE(), mE(), qE.n.unsubscribe(XE), this.deactivate()
```

#### 362. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4221` → after: `L4486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4486) · [Before (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4221)

```diff
-           return this.active && !this.hidden && (0, Ek.l)()
+           return this.active && !this.hidden && (0, LE.m)()
```

#### 363. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4230` → after: `L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4495) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4230)

```diff
-           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.EA()
+           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.DI()
```

#### 364. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4251` → after: `L4516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4516) · [Before (L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4251)

```diff
-           }, this.EA())
+           }, this.DI())
```

#### 365. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4258-L4261` → after: `L4523-L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4523-L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4523-L4526) · [Before (L4258-L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4258-L4261)

```diff
-           const jk = kk.wokeDevice ? (0, Ek.c)() : null;
-           if (jk && this.jumpTo(jk), !(0, Ek.l)()) return void this.hide();
-           const rk = (0, Uk.k)("menuToggleCursor");
-           if (kk.wasPressed(rk)) return Ak.b.consumeButton(rk), void Ir(this.getHandoff(null));
+           const XE = EE.wokeDevice ? (0, LE.e)() : null;
+           if (XE && this.jumpTo(XE), !(0, LE.m)()) return void this.hide();
+           const uE = (0, CE.g)("menuToggleCursor");
+           if (EE.wasPressed(uE)) return IE.e.consumeButton(uE), void Ju(this.getHandoff(null));
```

#### 366. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4263-L4266` → after: `L4528-L4531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4528-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4528-L4531) · [Before (L4263-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4263-L4266)

```diff
-           const Yk = (0, Uk.k)("menuConfirm"),
-             Qk = (0, Uk.k)("menuSecondary");
-           if (kk.wasPressed((0, Uk.k)("menuBack"))) return (0, Pk.i)(Rk.root) || (0, Pk.f)(Rk.root) || (0, yr.b)(), void this.EA();
-           if (Qr(null, kk, Rk)) return kk.wasReleased(Yk) && this.press && (this.updateHit(!1), this.updateConfirm(kk, Yk)), void this.EA();
+           const OE = (0, CE.g)("menuConfirm"),
+             pE = (0, CE.g)("menuSecondary");
+           if (EE.wasPressed((0, CE.g)("menuBack"))) return (0, nE.m)(mE.root) || (0, nE.h)(mE.root) || (0, qu.c)(), void this.DI();
+           if (pu(null, EE, mE)) return EE.wasReleased(OE) && this.press && (this.updateHit(!1), this.updateConfirm(EE, OE)), void this.DI();
```

#### 367. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4278` → after: `L4543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4543) · [Before (L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4278)

```diff
-             Tk = (0, Ck.j)().moveDeadzone,
+             UE = (0, cE.i)().moveDeadzone,
```

#### 368. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4280` → after: `L4545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4545) · [Before (L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4280)

```diff
-               const jk = (0, Gk.f)(kk, dk(Rk));
+               const XE = (0, ME.g)(EE, TE(mE));
```

#### 369. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4286` → after: `L4551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4551) · [Before (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4286)

```diff
-             if (!ck && !qk(kk.rightStick) && !Rk && !jk && !kk.wokeDevice) return void this.EA();
+             if (!DE && !HE(EE.rightStick) && !mE && !XE && !EE.wokeDevice) return void this.DI();
```

#### 370. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4289` → after: `L4554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4554) · [Before (L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4289)

```diff
-             }, kk.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.EA()
+             }, EE.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.DI()
```

#### 371. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4298` → after: `L4563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4563) · [Before (L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4298)

```diff
-             cursorSpeedPercent: (0, Ck.j)().cursorSpeed,
+             cursorSpeedPercent: (0, cE.i)().cursorSpeed,
```

#### 372. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4307` → after: `L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4572) · [Before (L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4307)

```diff
-           (Lk || Dk || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Lk), this.updateConfirm(kk, Yk), this.updateSecondary(kk, Qk), this.updateScroll(kk, Rk), this.EA()
+           (eE || AE || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(eE), this.updateConfirm(EE, OE), this.updateSecondary(EE, pE), this.updateScroll(EE, mE), this.DI()
```

#### 373. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4313` → after: `L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4578) · [Before (L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4313)

```diff
-               key: (0, yr.n)(kk.layer),
+               key: (0, qu.j)(EE.layer),
```

#### 374. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4333` → after: `L4598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4598) · [Before (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4333)

```diff
-           const rk = null !== jk && void 0 !== jk ? jk : Wr.pickInitial(Rk.root, {
+           const uE = null !== XE && void 0 !== XE ? XE : du.pickInitial(mE.root, {
```

#### 375. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4338` → after: `L4603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4603) · [Before (L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4338)

```diff
-           rk && (this.pendingPageStart = null, this.jumpTo((0, Pk.A)(rk)))
+           uE && (this.pendingPageStart = null, this.jumpTo((0, nE.D)(uE)))
```

#### 376. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4348` → after: `L4613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4613) · [Before (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4348)

```diff
-             rk = jk && kk.order <= this.layerOrder ? jk : Wr.getLayerStartPoint(kk.root);
+             uE = XE && EE.order <= this.layerOrder ? XE : du.getLayerStartPoint(EE.root);
```

#### 377. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4355` → after: `L4620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4620) · [Before (L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4355)

```diff
-             element: null !== (Rk = this.interactive) && void 0 !== Rk ? Rk : this.findDraggedSliderNearby(),
+             element: null !== (mE = this.interactive) && void 0 !== mE ? mE : this.findDraggedSliderNearby(),
```

#### 378. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4366` → after: `L4631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4631) · [Before (L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4366)

```diff
-           return jk >= Rk.top - 40 && jk <= Rk.bottom + 40 ? kk : null
+           return XE >= mE.top - 40 && XE <= mE.bottom + 40 ? EE : null
```

#### 379. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4370-L4371` → after: `L4635-L4636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4635-L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4635-L4636) · [Before (L4370-L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4370-L4371)

```diff
-           const Rk = Gk.v.find((Rk => kk.wasPressed(Rk)));
-           return !!Rk && (jk = this.getHandoff(Rk), Lr = Ar(jk), Er = null, Dr.lock(), Ak.b.handOffHeldInput(), !0);
+           const mE = ME.u.find((mE => EE.wasPressed(mE)));
+           return !!mE && (XE = this.getHandoff(mE), eu = Iu(XE), Lu = null, Au.lock(), IE.e.handOffHeldInput(), !0);
```

#### 380. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4385` → after: `L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4650) · [Before (L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4385)

```diff
-           const jk = (0, Ck.j)().cursorMagnetism && !(0, uQ.f)(kk) && !kk.closest("[data-pad-slider]"),
+           const XE = (0, cE.i)().cursorMagnetism && !(0, Vp.f)(EE) && !EE.closest("[data-pad-slider]"),
```

#### 381. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4399` → after: `L4664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4664) · [Before (L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4399)

```diff
-             rk = jk && !(0, bk.m)(jk) && (kk => {
+             uE = XE && !(0, PE.n)(XE) && (EE => {
```

#### 382. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4403-L4404` → after: `L4668-L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4668-L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4668-L4669) · [Before (L4403-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4403-L4404)

```diff
-             })(jk) ? jk : null;
-           if (rk !== this.hit) return (0, Pk.n)(this.hit, rk, Rk), this.hit = rk, void this.setInteractive(rk ? (kk => {
+             })(XE) ? XE : null;
+           if (uE !== this.hit) return (0, nE.t)(this.hit, uE, mE), this.hit = uE, void this.setInteractive(uE ? (EE => {
```

#### 383. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4408-L4409` → after: `L4673-L4674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4673-L4674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4673-L4674) · [Before (L4408-L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4408-L4409)

```diff
-               const kk = null !== (jk = null === (rk = Rk.parentElement) || void 0 === rk ? void 0 : rk.closest("[data-pad-focusable]")) && void 0 !== jk ? jk : Rk;
-               return (0, Mk.D)(kk) ? {
+               const EE = null !== (XE = null === (uE = mE.parentElement) || void 0 === uE ? void 0 : uE.closest("[data-pad-focusable]")) && void 0 !== XE ? XE : mE;
+               return (0, aE.t)(EE) ? {
```

#### 384. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4426` → after: `L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4691) · [Before (L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4426)

```diff
-           kk && rk && (0, Pk.n)(rk, rk, Rk)
+           EE && uE && (0, nE.t)(uE, uE, mE)
```

#### 385. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4436` → after: `L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4701) · [Before (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4436)

```diff
-           this.hit && (0, Pk.n)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
+           this.hit && (0, nE.t)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
```

#### 386. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4443` → after: `L4708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4708) · [Before (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4443)

```diff
-           if (!kk || (0, Pk.G)(kk)) return {
+           if (!EE || (0, nE.J)(EE)) return {
```

#### 387. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4446` → after: `L4711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4711) · [Before (L4446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4446)

```diff
-           const Rk = (0, zr.b)(kk),
+           const mE = (0, Su.d)(EE),
```

#### 388. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4452` → after: `L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4717) · [Before (L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4452)

```diff
-           } : ((0, Pk.p)(kk, this.getPoint()), {
+           } : ((0, nE.v)(EE, this.getPoint()), {
```

#### 389. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4481-L4482` → after: `L4746-L4747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4746-L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4746-L4747) · [Before (L4481-L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4481-L4482)

```diff
-             const kk = null !== Qk && void 0 !== Qk ? Qk : jk.target.isConnected ? jk.target : null;
-             kk && (0, Pk.t)(kk, Yk);
+             const EE = null !== pE && void 0 !== pE ? pE : XE.target.isConnected ? XE.target : null;
+             EE && (0, nE.x)(EE, OE);
```

#### 390. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4488` → after: `L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4753) · [Before (L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4488)

```diff
-             Rk && (Wr.noteCursorActivation(Rk), (0, bk.f)(Rk, new MouseEvent("click", (0, Pk.S)(Yk, 0, 0))), (0, Pk.g)(Rk), (0, Pk.Q)(Rk) && (0, Pk.M)(Rk))
+             mE && (du.noteCursorActivation(mE), (0, PE.e)(mE, new MouseEvent("click", (0, nE.V)(OE, 0, 0))), (0, nE.i)(mE), (0, nE.R)(mE) && (0, nE.P)(mE))
```

#### 391. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4493-L4494` → after: `L4758-L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4758-L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4758-L4759) · [Before (L4493-L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4493-L4494)

```diff
-           const rk = null !== (kk = null === (Rk = this.hit) || void 0 === Rk ? void 0 : Rk.closest("[data-pad-repeat]")) && void 0 !== kk ? kk : null;
-           this.repeatStop = rk, this.repeatKey = null !== (jk = null === rk || void 0 === rk ? void 0 : rk.getAttribute("data-pad-repeat")) && void 0 !== jk ? jk : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
+           const uE = null !== (EE = null === (mE = this.hit) || void 0 === mE ? void 0 : mE.closest("[data-pad-repeat]")) && void 0 !== EE ? EE : null;
+           this.repeatStop = uE, this.repeatKey = null !== (XE = null === uE || void 0 === uE ? void 0 : uE.getAttribute("data-pad-repeat")) && void 0 !== XE ? XE : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
```

#### 392. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4500` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4765) · [Before (L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4500)

```diff
-           kk.isConnected && !(0, Mk.D)(kk) && kk.getAttribute("data-pad-repeat") === this.repeatKey && Rk && kk.contains(Rk) ? kk.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Wr.noteCursorActivation(kk), (0, bk.f … [truncated]
+           EE.isConnected && !(0, aE.t)(EE) && EE.getAttribute("data-pad-repeat") === this.repeatKey && mE && EE.contains(mE) ? EE.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, du.noteCursorActivation(EE), (0, PE.e … [truncated]
```

#### 393. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4506` → after: `L4771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4771) · [Before (L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4506)

```diff
-           "slider" === kk.kind && kk.adjuster.endDrag(), "pointer" === kk.kind && kk.target.isConnected && (0, Pk.t)(kk.target, this.getPoint())
+           "slider" === EE.kind && EE.adjuster.endDrag(), "pointer" === EE.kind && EE.target.isConnected && (0, nE.x)(EE.target, this.getPoint())
```

#### 394. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4512` → after: `L4777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4777) · [Before (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4512)

```diff
-           kk.wasPressed(Rk) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !kk.isHeld(Rk) && (this.secondaryArmed = !1, kk.wasReleased(Rk) && this.hit && (0, Pk.k)(this.hit, this.getPoint(), 2))
+           EE.wasPressed(mE) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !EE.isHeld(mE) && (this.secondaryArmed = !1, EE.wasReleased(mE) && this.hit && (0, nE.p)(this.hit, this.getPoint(), 2))
```

#### 395. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4560` → after: `L4825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4825) · [Before (L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4560)

```diff
-           Rk = (0, Ek.z)();
+           mE = (0, LE.A)();
```

#### 396. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4580` → after: `L4845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4845) · [Before (L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4580)

```diff
-                 return null !== Rk && void 0 !== Rk && Rk.isConnected ? Rk : null
+                 return null !== mE && void 0 !== mE && mE.isConnected ? mE : null
```

#### 397. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4583` → after: `L4848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4848) · [Before (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4583)

```diff
-               const Tk = null !== (Rk = null === Yk || void 0 === Yk ? void 0 : Yk.closest("[data-pad-reticle-box]")) && void 0 !== Rk ? Rk : Yk;
+               const UE = null !== (mE = null === OE || void 0 === OE ? void 0 : OE.closest("[data-pad-reticle-box]")) && void 0 !== mE ? mE : OE;
```

#### 398. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4618` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4883) · [Before (L4618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4618)

```diff
-         kk.style.transform = `translate3d(${Rk.x}px, ${Rk.y}px, 0)`, kk.classList.toggle("Visible", Rk.visible), kk.classList.toggle("Pressed", Rk.pressed)
+         EE.style.transform = `translate3d(${mE.x}px, ${mE.y}px, 0)`, EE.classList.toggle("Visible", mE.visible), EE.classList.toggle("Pressed", mE.pressed)
```

#### 399. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4651` → after: `L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4916) · [Before (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4651)

```diff
-             return (0, yr.j)({
+             return (0, qu.i)({
```

#### 400. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4662` → after: `L4927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4927) · [Before (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4662)

```diff
-                     return null !== (jk = [...kk.querySelectorAll("button")].find((kk => !kk.matches(".fc-cta-consent")))) && void 0 !== jk ? jk : null
+                     return null !== (XE = [...EE.querySelectorAll("button")].find((EE => !EE.matches(".fc-cta-consent")))) && void 0 !== XE ? XE : null
```

#### 401. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4680-L4681` → after: `L4945-L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4945-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4945-L4946) · [Before (L4680-L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4680-L4681)

```diff
-           jk = wk.f.onFrame((() => {
-             const kk = (0, Ek.l)() ? (0, yr.d)() : null,
+           XE = lE.d.onFrame((() => {
+             const EE = (0, LE.m)() ? (0, qu.d)() : null,
```

#### 402. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4694` → after: `L4959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4959) · [Before (L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4694)

```diff
-           const kk = (0, bk.i)(document.body),
+           const EE = (0, PE.l)(document.body),
```

#### 403. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4704` → after: `L4969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4969) · [Before (L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4704)

```diff
-         } = (0, Ck.p)(), Rk = (0, oQ.z)() && kk;
+         } = (0, cE.p)(), mE = (0, fp.w)() && EE;
```

#### 404. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4713-L4716` → after: `L4978-L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4978-L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4978-L4981) · [Before (L4713-L4716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4713-L4716)

```diff
-     var ww = jk(12669),
-       Tw = jk(12697),
-       yw = jk(12678);
-     jk(12734);
+     var Ul = XE(12636),
+       Dl = XE(12667),
+       ql = XE(12642);
+     XE(12706);
```

#### 405. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4725` → after: `L4990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4990) · [Before (L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4725)

```diff
-           Tk((0, yw.E)(kk, Rk, wk.current))
+           UE((0, ql.F)(EE, mE, lE.current))
```

#### 406. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4727-L4729` → after: `L4992-L4994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4992-L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4992-L4994) · [Before (L4727-L4729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4727-L4729)

```diff
-         return (0, Jk.useLayoutEffect)((() => (Rk(jk), (0, tQ.v)(kk, jk), yk.l.EA(tQ.j), () => {
-           Rk(!1), (0, tQ.v)(kk, !1), yk.l.EA(tQ.j)
-         })), [jk, kk, Rk]), (0, GY.e)("appManagerUpdated|activeInputDevice", (kk => {
+         return (0, gE.useLayoutEffect)((() => (mE(XE), (0, Kp.u)(EE, XE), qE.n.DI(Kp.n), () => {
+           mE(!1), (0, Kp.u)(EE, !1), qE.n.DI(Kp.n)
+         })), [XE, EE, mE]), (0, MO.c)("appManagerUpdated|activeInputDevice", (EE => {
```

#### 407. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4731` → after: `L4996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4996) · [Before (L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4731)

```diff
-         })), (0, GY.e)("appManagerUpdated|gameState", (kk => {
+         })), (0, MO.c)("appManagerUpdated|gameState", (EE => {
```

#### 408. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4733-L4734` → after: `L4998-L4999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4998-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L4998-L4999) · [Before (L4733-L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4733-L4734)

```diff
-         })), (0, GY.e)("appManagerUpdated|menuStack", (() => {
-           (0, yj.w)() && ck()
+         })), (0, MO.c)("appManagerUpdated|menuStack", (() => {
+           (0, qX.v)() && DE()
```

#### 409. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4762-L4763` → after: `L5027-L5028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5027-L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5027-L5028) · [Before (L4762-L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4762-L4763)

```diff
-               width: 2 * yw.r + "rem",
-               height: 2 * yw.r + "rem"
+               width: 2 * ql.q + "rem",
+               height: 2 * ql.q + "rem"
```

#### 410. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4767` → after: `L5032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5032) · [Before (L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4767)

```diff
-               viewBox: `0 0 ${yw.p} ${yw.p}`,
+               viewBox: `0 0 ${ql.m} ${ql.m}`,
```

#### 411. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4769` → after: `L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5034) · [Before (L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4769)

```diff
-                 d: (0, yw.u)(kk, jk, yw.f, yw.j, yw.l),
+                 d: (0, ql.u)(EE, XE, ql.d, ql.g, ql.i),
```

#### 412. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4777-L4779` → after: `L5042-L5044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5042-L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5042-L5044) · [Before (L4777-L4779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4777-L4779)

```diff
-                 cx: yw.f,
-                 cy: yw.f,
-                 r: yw.l
+                 cx: ql.d,
+                 cy: ql.d,
+                 r: ql.i
```

#### 413. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4782-L4784` → after: `L5047-L5049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5047-L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5047-L5049) · [Before (L4782-L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4782-L4784)

```diff
-                 cx: yw.f,
-                 cy: yw.f,
-                 r: yw.j
+                 cx: ql.d,
+                 cy: ql.d,
+                 r: ql.g
```

#### 414. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4787` → after: `L5052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5052) · [Before (L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4787)

```diff
-                 d: (0, yw.u)(rk, jk, yw.f, yw.j, yw.l)
+                 d: (0, ql.u)(uE, XE, ql.d, ql.g, ql.i)
```

#### 415. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4790` → after: `L5055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5055) · [Before (L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4790)

```diff
-               const Rk = (0, yw.B)(kk, jk);
+               const mE = (0, ql.x)(EE, XE);
```

#### 416. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4796-L4797` → after: `L5061-L5062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5061-L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5061-L5062) · [Before (L4796-L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4796-L4797)

```diff
-                   left: `calc(50% + ${yw.e*Math.cos(Rk)}rem)`,
-                   top: `calc(50% + ${yw.e*Math.sin(Rk)}rem)`
+                   left: `calc(50% + ${ql.c*Math.cos(mE)}rem)`,
+                   top: `calc(50% + ${ql.c*Math.sin(mE)}rem)`
```

#### 417. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4810` → after: `L5075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5075) · [Before (L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4810)

```diff
-       Cw = TQ.i.length,
+       cl = Dp.g.length,
```

#### 418. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4814-L4817` → after: `L5079-L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5079-L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5079-L5082) · [Before (L4814-L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4814-L4817)

```diff
-         } = (0, Yk.D)(), Rk = Uw("chat", xj.m), jk = (0, lQ.s)(), rk = (0, lQ.r)(), Qk = kk => void 0 !== rk[TQ.i[kk]];
-         return (0, GY.e)(xj.l, (() => {
-           Rk.open || (0, ww.f)() || (0, Tw.l)() || "inGame" !== ck.c.get("gameState") || (0, yj.w)() || !(0, tj.d)() || Rk.show()
-         })), (0, GY.e)(xj.f, (kk => {
+         } = (0, OE.F)(), mE = Cl("chat", gX.r), XE = (0, bp.q)(), uE = (0, bp.m)(), pE = EE => void 0 !== uE[Dp.g[EE]];
+         return (0, MO.c)(gX.o, (() => {
+           mE.open || (0, Ul.e)() || (0, Dl.s)() || "inGame" !== DE.e.get("gameState") || (0, qX.v)() || !(0, fX.c)() || mE.show()
+         })), (0, MO.c)(gX.f, (EE => {
```

#### 419. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4819` → after: `L5084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5084) · [Before (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4819)

```diff
-         })), (0, GY.e)(xj.k, (() => {
+         })), (0, MO.c)(gX.l, (() => {
```

#### 420. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4823-L4824` → after: `L5088-L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5088-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5088-L5089) · [Before (L4823-L4824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4823-L4824)

```diff
-           null !== rk ? TQ.l.claim(performance.now()) && (Rk.close(), null === (kk = (0, tj.d)()) || void 0 === kk || kk.sendLine(jk[rk])) : Rk.close()
-         })), (0, GY.e)(xj.i, Rk.close), Rk.open ? (0, fk.jsx)(Aw, {
+           null !== uE ? Dp.j.claim(performance.now()) && (mE.close(), null === (EE = (0, fX.c)()) || void 0 === EE || EE.sendLine(XE[uE])) : mE.close()
+         })), (0, MO.c)(gX.i, mE.close), mE.open ? (0, NE.jsx)(Il, {
```

#### 421. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4840-L4843` → after: `L5105-L5108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5105-L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5105-L5108) · [Before (L4840-L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4840-L4843)

```diff
-         } = (0, Yk.D)(), Rk = Uw("actionButton", Tw.o), [jk, rk] = (0, Jk.useState)([]);
-         if ((0, GY.e)(Tw.g, (kk => {
-             Rk.open || (0, ww.f)() || (0, xj.c)() || "inGame" !== ck.c.get("gameState") || (0, yj.w)() || (rk(kk), Rk.show())
-           })), (0, GY.e)(Tw.c, (kk => {
+         } = (0, OE.F)(), mE = Cl("actionButton", Dl.u), [XE, uE] = (0, gE.useState)([]);
+         if ((0, MO.c)(Dl.m, (EE => {
+             mE.open || (0, Ul.e)() || (0, gX.d)() || "inGame" !== DE.e.get("gameState") || (0, qX.v)() || (uE(EE), mE.show())
+           })), (0, MO.c)(Dl.e, (EE => {
```

#### 422. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4845` → after: `L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5110) · [Before (L4845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4845)

```diff
-           })), (0, GY.e)(Tw.f, (() => {
+           })), (0, MO.c)(Dl.i, (() => {
```

#### 423. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4848-L4849` → after: `L5113-L5114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5113-L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5113-L5114) · [Before (L4848-L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4848-L4849)

```diff
-             Rk.close(), null !== kk && yk.l.EA(Tw.k, jk[kk])
-           })), (0, GY.e)(Tw.e, Rk.close), !Rk.open) return null;
+             mE.close(), null !== EE && qE.n.DI(Dl.p, XE[EE])
+           })), (0, MO.c)(Dl.g, mE.close), !mE.open) return null;
```

#### 424. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4867` → after: `L5132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5132) · [Before (L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4867)

```diff
-     var Lw = jk(117);
+     var el = XE(129);
```

#### 425. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4870-L4871` → after: `L5135-L5136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5135-L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5135-L5136) · [Before (L4870-L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4870-L4871)

```diff
-         const jk = (0, bk.i)(document.getElementById("root")),
-           rk = (0, Ek.e)(),
+         const XE = (0, PE.l)(document.getElementById("root")),
+           uE = (0, LE.h)(),
```

#### 426. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4873` → after: `L5138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5138) · [Before (L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4873)

```diff
-             const kk = [yk.l.subscribe(kY.e, (() => {
+             const EE = [qE.n.subscribe(EO.d, (() => {
```

#### 427. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4875` → after: `L5140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5140) · [Before (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4875)

```diff
-               })), yk.l.subscribe("damagedByOtherPlayer", (0, Mr.l)((() => {
+               })), qE.n.subscribe("damagedByOtherPlayer", (0, tu.f)((() => {
```

#### 428. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4877` → after: `L5142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5142) · [Before (L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4877)

```diff
-               }))), yk.l.subscribe("yourAttackHit", (0, Mr.l)((kk => {
+               }))), qE.n.subscribe("yourAttackHit", (0, tu.f)((EE => {
```

#### 429. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4883` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5148) · [Before (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4883)

```diff
-               Rk = wk.f.onActivePadChanged((kk => {
+               mE = lE.d.onActivePadChanged((EE => {
```

#### 430. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4887` → after: `L5152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5152) · [Before (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4887)

```diff
-               for (const Rk of kk) yk.l.unsubscribe(Rk);
+               for (const mE of EE) qE.n.unsubscribe(mE);
```

#### 431. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4896-L4897` → after: `L5161-L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5161-L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5161-L5162) · [Before (L4896-L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4896-L4897)

```diff
-                 const kk = cY.m.getItem(AY);
-                 return "string" === typeof kk ? kk : null
+                 const EE = DO.j.getItem(IO);
+                 return "string" === typeof EE ? EE : null
```

#### 432. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4900` → after: `L5165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5165) · [Before (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4900)

```diff
-                 cY.m.setItem(AY, kk)
+                 DO.j.setItem(IO, EE)
```

#### 433. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4902` → after: `L5167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5167) · [Before (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4902)

```diff
-               isPadActive: Ek.l,
+               isPadActive: LE.m,
```

#### 434. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4905` → after: `L5170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5170) · [Before (L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4905)

```diff
-                 return null !== (kk = null === (Rk = wk.f.getActivePad()) || void 0 === Rk ? void 0 : Rk.family) && void 0 !== kk ? kk : null
+                 return null !== (EE = null === (mE = lE.d.getActivePad()) || void 0 === mE ? void 0 : mE.family) && void 0 !== EE ? EE : null
```

#### 435. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4908-L4909` → after: `L5173-L5174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5173-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5173-L5174) · [Before (L4908-L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4908-L4909)

```diff
-               getInputType: TY.b,
-               lA: wY.logControllerUsedToGtag
+               getInputType: UO.d,
+               AI: lO.logControllerUsedToGtag
```

#### 436. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4918` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5183) · [Before (L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4918)

```diff
-               Yk = yk.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
+               OE = qE.n.subscribe("appManagerUpdated|activeInputDevice", (() => {
```

#### 437. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4925` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5190) · [Before (L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4925)

```diff
-               yk.l.unsubscribe(Yk), Qk(), null !== jk && clearTimeout(jk)
+               qE.n.unsubscribe(OE), pE(), null !== XE && clearTimeout(XE)
```

#### 438. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4928` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5193) · [Before (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4928)

```diff
-           Tk = wk.f.onFrame(((kk, Rk, jk) => {
+           UE = lE.d.onFrame(((EE, mE, XE) => {
```

#### 439. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4930` → after: `L5195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5195) · [Before (L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4930)

```diff
-             Ak.b.dispatch(kk, Rk, rk)
+             IE.e.dispatch(EE, mE, uE)
```

#### 440. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4932-L4933` → after: `L5197-L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5197-L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5197-L5198) · [Before (L4932-L4933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4932-L4933)

```diff
-         let Uk = null !== (kk = null === (Rk = wk.f.getActivePad()) || void 0 === Rk ? void 0 : Rk.family) && void 0 !== kk ? kk : null;
-         const Gk = wk.f.onActivePadChanged((kk => {
+         let CE = null !== (EE = null === (mE = lE.d.getActivePad()) || void 0 === mE ? void 0 : mE.family) && void 0 !== EE ? EE : null;
+         const ME = lE.d.onActivePadChanged((EE => {
```

#### 441. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4935-L4936` → after: `L5200-L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5200-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5200-L5201) · [Before (L4935-L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4935-L4936)

```diff
-             (Ak.b.reset(), (0, Ek.v)(), yk.l.EA(wk.d, kk), (null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.family) && void 0 !== Rk ? Rk : null) !== Uk) && (Uk = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.family) && void 0 !== jk ? jk : null, yk.l.EA(Ck. … [truncated]
-             !kk && (0, Ek.l)() && (0, Ek.y)(ck.c.get("isTouchScreen") ? "touch" : "keyboardMouse")
+             (IE.e.reset(), (0, LE.x)(), qE.n.DI(lE.c, EE), (null !== (mE = null === EE || void 0 === EE ? void 0 : EE.family) && void 0 !== mE ? mE : null) !== CE) && (CE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.family) && void 0 !== XE ? XE : null, qE.n.DI(cE. … [truncated]
+             !EE && (0, LE.m)() && (0, LE.z)(DE.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
```

#### 442. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4939` → after: `L5204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5204) · [Before (L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4939)

```diff
-             "visible" !== document.visibilityState && Ak.b.clear()
+             "visible" !== document.visibilityState && IE.e.clear()
```

#### 443. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4942` → after: `L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5207) · [Before (L4942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4942)

```diff
-             Ak.b.clear()
+             IE.e.clear()
```

#### 444. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4944` → after: `L5209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5209) · [Before (L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4944)

```diff
-         document.addEventListener("visibilitychange", Lk), window.addEventListener("blur", Dk), wk.f.start(), (0, QY.h)();
+         document.addEventListener("visibilitychange", eE), window.addEventListener("blur", AE), lE.d.start(), (0, pO.e)();
```

#### 445. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4947` → after: `L5212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5212) · [Before (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4947)

```diff
-           jk(), rk(), Yk(), Qk(), Tk(), Gk(), document.removeEventListener("visibilitychange", Lk), window.removeEventListener("blur", Dk), wk.f.stop(), null === Bk || void 0 === Bk || Bk()
+           XE(), uE(), OE(), pE(), UE(), ME(), document.removeEventListener("visibilitychange", eE), window.removeEventListener("blur", AE), lE.d.stop(), null === oE || void 0 === oE || oE()
```

#### 446. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4954-L4957` → after: `L5219-L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5219-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5219-L5222) · [Before (L4954-L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4954-L4957)

```diff
-     var Bw = jk(11991),
-       Iw = jk(12741);
-     const dw = new Set(QY.g),
-       lw = kk => `${Iw.h}${(0,Ck.l)()}/${kk}`,
+     var ol = XE(12013),
+       Jl = XE(12713);
+     const Tl = new Set(pO.d),
+       yl = EE => `${Jl.i}${(0,cE.k)()}/${EE}`,
```

#### 447. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4959-L4961` → after: `L5224-L5226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5224-L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5224-L5226) · [Before (L4959-L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4959-L4961)

```diff
-         if (!(0, Iw.e)(kk)) return null;
-         const [Rk, jk] = kk.slice(Iw.h.length).split("/");
-         return (0, Bw.d)(Rk) && dw.has(jk) ? (0, QY.e)(Rk, jk) : null
+         if (!(0, Jl.g)(EE)) return null;
+         const [mE, XE] = EE.slice(Jl.i.length).split("/");
+         return (0, ol.e)(mE) && Tl.has(XE) ? (0, pO.c)(mE, XE) : null
```

#### 448. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4963` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5228) · [Before (L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4963)

```diff
-     var qw = jk(12750);
+     var Hl = XE(12720);
```

#### 449. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4967` → after: `L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5232) · [Before (L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4967)

```diff
-         } = (0, Yk.D)(), Rk = (0, Ek.z)(), {
+         } = (0, OE.F)(), mE = (0, LE.A)(), {
```

#### 450. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4970` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5235) · [Before (L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4970)

```diff
-         } = (0, ck.p)(["gameState", "isUiHidden"]), {
+         } = (0, DE.m)(["gameState", "isUiHidden"]), {
```

#### 451. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4973-L4974` → after: `L5238-L5239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5238-L5239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5238-L5239) · [Before (L4973-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4973-L4974)

```diff
-         } = (0, Ck.p)(), [Tk, yk] = (0, Jk.useState)(qw.c);
-         return (0, GY.e)(zY.A, yk), Rk && !rk && "inGame" === jk && Tk ? (0, fk.jsxs)("div", {
+         } = (0, cE.p)(), [UE, qE] = (0, gE.useState)(Hl.b);
+         return (0, MO.c)(SO.t, qE), mE && !uE && "inGame" === XE && UE ? (0, NE.jsxs)("div", {
```

#### 452. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4977` → after: `L5242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5242) · [Before (L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L4977)

```diff
-             glyph: (0, Uk.k)("toggle" === wk ? "sneak" : "sneakToggle")
+             glyph: (0, CE.g)("toggle" === lE ? "sneak" : "sneakToggle")
```

#### 453. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5027` → after: `L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5292) · [Before (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5027)

```diff
-               Qk.style.transform = `translate3d(${Math.round(wk)}px, ${Math.round(Tk)}px, 0)`, Qk.style.visibility = "visible"
+               pE.style.transform = `translate3d(${Math.round(lE)}px, ${Math.round(UE)}px, 0)`, pE.style.visibility = "visible"
```

#### 454. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5044-L5049` → after: `L5309-L5314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5309-L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5309-L5314) · [Before (L5044-L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5044-L5049)

```diff
-     var pw = jk(1867),
-       zw = jk(12758),
-       Fw = jk(1970),
-       Hw = jk(4357),
-       Zw = jk(12762),
-       ow = jk(12764);
+     var Ql = XE(1897),
+       Sl = XE(12726),
+       il = XE(1991),
+       sl = XE(4282),
+       Rl = XE(12735),
+       Bl = XE(12742);
```

#### 455. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5071` → after: `L5336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5336) · [Before (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5071)

```diff
-         } = (0, Yk.D)(), Rk = (0, Ek.z)(), jk = (0, zw.c)(), rk = (0, XY.i)("_tasks"), Qk = (0, XY.i)("_availableLeaderboards");
+         } = (0, OE.F)(), mE = (0, LE.A)(), XE = (0, Sl.b)(), uE = (0, KO.l)("_tasks"), pE = (0, KO.l)("_availableLeaderboards");
```

#### 456. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5084` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5349) · [Before (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5084)

```diff
-           canInvite: (0, Hw.c)()
+           canInvite: (0, sl.e)()
```

#### 457. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5092` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5357) · [Before (L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5092)

```diff
-             } = tw[Rk], Yk = "leave" === Rk ? Fw.T : Fw.d;
+             } = fl[mE], OE = "leave" === mE ? il.P : il.f;
```

#### 458. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5099` → after: `L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5364) · [Before (L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5099)

```diff
-                       return yk.l.EA(ow.i), void Uj.g.openPage(cj.r.SHOP);
+                       return qE.n.DI(Bl.p), void CX.f.openPage(DX.o.SHOP);
```

#### 459. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5101` → after: `L5366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5366) · [Before (L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5101)

```diff
-                       return void Uj.g.toggleDialog("retentionFeatures");
+                       return void CX.f.toggleDialog("retentionFeatures");
```

#### 460. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5103` → after: `L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5368) · [Before (L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5103)

```diff
-                       return void(0, Hw.f)();
+                       return void(0, sl.i)();
```

#### 461. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5105` → after: `L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5370) · [Before (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5105)

```diff
-                       (0, Zw.c)()
+                       (0, Rl.d)()
```

#### 462. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5111` → after: `L5376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5376) · [Before (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5111)

```diff
-                 children: [(0, fk.jsx)(pw.e, {
+                 children: [(0, NE.jsx)(Ql.d, {
```

#### 463. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5121-L5122` → after: `L5386-L5387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5386-L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5386-L5387) · [Before (L5121-L5122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5121-L5122)

```diff
-     var xw = jk(2584);
-     const Jw = Gk.s,
+     var gl = XE(2605);
+     const Wl = ME.r,
```

#### 464. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5127` → after: `L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5392) · [Before (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5127)

```diff
-         this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Gk.Q).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
+         this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(ME.P).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
```

#### 465. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5165-L5166` → after: `L5430-L5431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5430-L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5430-L5431) · [Before (L5165-L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5165-L5166)

```diff
-         const Yk = (0, Gk.l)(kk.values, this.previousHeld),
-           Qk = null === jk ? -1 : (0, Gk.g)(jk),
+         const OE = (0, ME.n)(EE.values, this.previousHeld),
+           pE = null === XE ? -1 : (0, ME.k)(XE),
```

#### 466. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5187` → after: `L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5452) · [Before (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5187)

```diff
-     const iw = new Set([...xw.m, ...xw.C]),
+     const wl = new Set([...gl.k, ...gl.C]),
```

#### 467. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5191` → after: `L5456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5456) · [Before (L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5191)

```diff
-       })(kk, xw.x, iw),
+       })(EE, gl.v, wl),
```

#### 468. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5199-L5200` → after: `L5464-L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5464-L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5464-L5465) · [Before (L5199-L5200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5199-L5200)

```diff
-             } = rk.onKeyDown(kk, !(0, Ek.G)(kk) || (0, Or.j)() || (0, yj.w)(), Vw(kk.code));
-             jk && (kk.stopImmediatePropagation(), vw(kk) && kk.preventDefault()), Yk && ((0, Ek.y)("keyboardMouse"), Rk())
+             } = uE.onKeyDown(EE, !(0, LE.E)(EE) || (0, au.g)() || (0, qX.v)(), Gl(EE.code));
+             XE && (EE.stopImmediatePropagation(), Nl(EE) && EE.preventDefault()), OE && ((0, LE.z)("keyboardMouse"), mE())
```

#### 469. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5209-L5210` → after: `L5474-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5474-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5474-L5475) · [Before (L5209-L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5209-L5210)

```diff
-         const ck = wk.f.onFrame((kk => {
-             const Yk = Ak.b.getActiveConsumerName(),
+         const DE = lE.d.onFrame((EE => {
+             const OE = IE.e.getActiveConsumerName(),
```

#### 470. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5212` → after: `L5477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5477) · [Before (L5212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5212)

```diff
-               wk = Qk ? (0, Uk.k)("menuBack") : null,
+               lE = pE ? (0, CE.g)("menuBack") : null,
```

#### 471. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5220-L5221` → after: `L5485-L5486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5485-L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5485-L5486) · [Before (L5220-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5220-L5221)

```diff
-               const kk = (0, Ck.j)().swapSticks ? "right" : "left";
-               Ak.b.consumeAllHeld(rk.consumeLeavesMoveStick() ? kk : null)
+               const EE = (0, cE.i)().swapSticks ? "right" : "left";
+               IE.e.consumeAllHeld(uE.consumeLeavesMoveStick() ? EE : null)
```

#### 472. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5225` → after: `L5490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5490) · [Before (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5225)

```diff
-           yk = (0, Or.n)(`pressToContinue:${kk}`, (() => rk.blocksGameplay()));
+           qE = (0, au.j)(`pressToContinue:${EE}`, (() => uE.blocksGameplay()));
```

#### 473. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5235-L5238` → after: `L5500-L5503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5500-L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5500-L5503) · [Before (L5235-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5235-L5238)

```diff
-     var uw = jk(10170),
-       Pw = jk(6442),
-       mw = jk(5237),
-       hw = jk(11994);
+     var nl = XE(10156),
+       Vl = XE(6466),
+       Yl = XE(5262),
+       kl = XE(12021);
```

#### 474. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5258` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5523) · [Before (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5258)

```diff
-         } = (0, Yk.D)();
+         } = (0, OE.F)();
```

#### 475. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5272` → after: `L5537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5537) · [Before (L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5272)

```diff
-             }), (0, fk.jsx)(mw.c, {
+             }), (0, NE.jsx)(Yl.e, {
```

#### 476. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5293` → after: `L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5558) · [Before (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5293)

```diff
-         return (0, fk.jsx)(uw.g, {
+         return (0, NE.jsx)(nl.j, {
```

#### 477. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5303` → after: `L5568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5568) · [Before (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5303)

```diff
-               [Rk]: (0, hw.x)(kk, rk)
+               [mE]: (0, kl.u)(EE, uE)
```

#### 478. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5308-L5309` → after: `L5573-L5574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5573-L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5573-L5574) · [Before (L5308-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5308-L5309)

```diff
-     var Ow = jk(12767),
-       Mw = jk(12770);
+     var al = XE(12746),
+       tl = XE(12749);
```

#### 479. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5312-L5313` → after: `L5577-L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5577-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5577-L5578) · [Before (L5312-L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5312-L5313)

```diff
-         const [Rk] = [...kk.controllers].sort(((kk, Rk) => Mw.q[kk] - Mw.q[Rk]));
-         return Mw.o[Rk]
+         const [mE] = [...EE.controllers].sort(((EE, mE) => tl.p[EE] - tl.p[mE]));
+         return tl.n[mE]
```

#### 480. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5332` → after: `L5597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5597) · [Before (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5332)

```diff
-         } = (0, Yk.D)(), [rk, Qk] = (0, Jk.useState)(null), wk = `${Rk.controllers.join(",")}|${Rk.phoneMotion}`;
+         } = (0, OE.F)(), [uE, pE] = (0, gE.useState)(null), lE = `${mE.controllers.join(",")}|${mE.phoneMotion}`;
```

#### 481. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5354` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5619) · [Before (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5354)

```diff
-               }), (0, fk.jsx)(Fw.d, {
+               }), (0, NE.jsx)(il.f, {
```

#### 482. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5368` → after: `L5633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5633) · [Before (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5368)

```diff
-             }), (0, fk.jsx)(Fw.d, {
+             }), (0, NE.jsx)(il.f, {
```

#### 483. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5387` → after: `L5652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5652) · [Before (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5387)

```diff
-         } = (0, Yk.D)(), Rk = (0, Ck.p)(), jk = (0, Ow.h)(), rk = (0, Ek.C)(), Qk = !jk.hidSupported && jk.phoneSupported && !jk.padConnected, wk = (jk.hidSupported || jk.phoneSupported) && !Qk, Tk = (0, Uk.k)("pause");
+         } = (0, OE.F)(), mE = (0, cE.p)(), XE = (0, al.f)(), uE = (0, LE.D)(), pE = !XE.hidSupported && XE.phoneSupported && !XE.padConnected, lE = (XE.hidSupported || XE.phoneSupported) && !pE, UE = (0, CE.g)("pause");
```

#### 484. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5423-L5424` → after: `L5688-L5689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5688-L5689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5688-L5689) · [Before (L5423-L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5423-L5424)

```diff
-               range: hw.J,
-               format: hw.F
+               range: kl.P,
+               format: kl.I
```

#### 485. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5427` → after: `L5692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5692) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5427)

```diff
-               hint: "aiming" === Rk.gyroActivation && (0, fk.jsx)(Pw.e, {
+               hint: "aiming" === mE.gyroActivation && (0, NE.jsx)(Vl.b, {
```

#### 486. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5431` → after: `L5696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5696) · [Before (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5431)

```diff
-                 glyph: (0, Uk.k)("use")
+                 glyph: (0, CE.g)("use")
```

#### 487. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5433` → after: `L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5698) · [Before (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5433)

```diff
-               options: hw.I,
+               options: kl.M,
```

#### 488. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5443` → after: `L5708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5708) · [Before (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5443)

```diff
-               options: hw.p.filter((kk => kk !== Tk || kk === Rk.gyroButton)).map((kk => ({
+               options: kl.o.filter((EE => EE !== UE || EE === mE.gyroButton)).map((EE => ({
```

#### 489. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5457` → after: `L5722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5722) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5457)

```diff
-     var wT = jk(2220);
+     var lU = XE(2219);
```

#### 490. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5461` → after: `L5726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5726) · [Before (L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5461)

```diff
-       } = (0, Yk.D)(), Rk = (0, Ck.p)(), jk = (0, Ek.C)();
+       } = (0, OE.F)(), mE = (0, cE.p)(), XE = (0, LE.D)();
```

#### 491. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5467` → after: `L5732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5732) · [Before (L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5467)

```diff
-           checked: (0, Uk.K)(Rk.swapConfirmBack, jk),
+           checked: (0, CE.z)(mE.swapConfirmBack, XE),
```

#### 492. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5470-L5471` → after: `L5735-L5736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5735-L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5735-L5736) · [Before (L5470-L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5470-L5471)

```diff
-               swapConfirmBack: kk === (0, Uk.K)(null, jk) ? null : kk
-             }), wT.e.showMessage({
+               swapConfirmBack: EE === (0, CE.z)(null, XE) ? null : EE
+             }), lU.g.showMessage({
```

#### 493. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5489` → after: `L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5754) · [Before (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5489)

```diff
-           options: hw.mb,
+           options: kl.nb,
```

#### 494. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5499` → after: `L5764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5764) · [Before (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5499)

```diff
-           options: hw.A,
+           options: kl.D,
```

#### 495. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5528` → after: `L5793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5793) · [Before (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5528)

```diff
-     var cT = jk(12772);
+     var DU = XE(12752);
```

#### 496. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5548` → after: `L5813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5813) · [Before (L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5548)

```diff
-       }(Ak.b),
+       }(IE.e),
```

#### 497. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5583-L5584` → after: `L5848-L5849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5848-L5849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5848-L5849) · [Before (L5583-L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5583-L5584)

```diff
-         } = (0, Yk.D)();
-         if ("fixed" === Rk.kind) return (0, fk.jsx)(qQ.b, {
+         } = (0, OE.F)();
+         if ("fixed" === mE.kind) return (0, NE.jsx)(hp.e, {
```

#### 498. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5600` → after: `L5865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5865) · [Before (L5600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5600)

```diff
-                     glyph: "move" === Rk.stick ? (0, Uk.u)() : (0, Uk.r)()
+                     glyph: "move" === mE.stick ? (0, CE.o)() : (0, CE.m)()
```

#### 499. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5609-L5610` → after: `L5874-L5875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5874-L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5874-L5875) · [Before (L5609-L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5609-L5610)

```diff
-         } = Rk, Ak = (0, Uk.k)(yk), Ck = (0, Uk.m)(yk), Ek = Ak !== Ck && (0, Uk.d)(yk, Ck);
-         return (0, fk.jsxs)(qQ.b, {
+         } = mE, IE = (0, CE.g)(qE), cE = (0, CE.h)(qE), LE = IE !== cE && (0, CE.d)(qE, cE);
+         return (0, NE.jsxs)(hp.e, {
```

#### 500. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5620` → after: `L5885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5885) · [Before (L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5620)

```diff
-               children: ck(hw.g[yk])
+               children: DE(kl.i[qE])
```

#### 501. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5641` → after: `L5906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5906) · [Before (L5641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5641)

```diff
-                   children: (0, fk.jsx)(pw.e, {
+                   children: (0, NE.jsx)(Ql.d, {
```

#### 502. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5665-L5666` → after: `L5930-L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5930-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5930-L5931) · [Before (L5665-L5666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5665-L5666)

```diff
-                 children: (0, fk.jsx)(Pw.e, {
-                   text: ck((0, Uk.d)(yk, (0, Uk.k)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
+                 children: (0, NE.jsx)(Vl.b, {
+                   text: DE((0, CE.d)(qE, (0, CE.g)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
```

#### 503. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5669` → after: `L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5934) · [Before (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5669)

```diff
-                   glyph: (0, Uk.k)("menuBack")
+                   glyph: (0, CE.g)("menuBack")
```

#### 504. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5675` → after: `L5940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5940) · [Before (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5675)

```diff
-             children: (0, fk.jsx)(Pw.e, {
+             children: (0, NE.jsx)(Vl.b, {
```

#### 505. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5677` → after: `L5942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5942) · [Before (L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5677)

```diff
-                 action: ck(hw.g[kk]),
+                 action: DE(kl.i[EE]),
```

#### 506. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5680` → after: `L5945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5945) · [Before (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5680)

```diff
-               glyph: (0, Uk.k)(kk)
+               glyph: (0, CE.g)(EE)
```

#### 507. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5685` → after: `L5950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5950) · [Before (L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5685)

```diff
-               animationDuration: `${hw.t}ms`
+               animationDuration: `${kl.s}ms`
```

#### 508. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5697-L5698` → after: `L5962-L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5962-L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5962-L5963) · [Before (L5697-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5697-L5698)

```diff
-         } = (0, Yk.D)(), rk = (0, Ck.p)();
-         (0, Ek.C)();
+         } = (0, OE.F)(), uE = (0, cE.p)();
+         (0, LE.D)();
```

#### 509. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5702-L5704` → after: `L5967-L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5967-L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5967-L5969) · [Before (L5702-L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5702-L5704)

```diff
-             const jk = (0, Ck.j)().bindings;
-             (0, Uk.H)(kk, Rk);
-             const rk = (0, Uk.y)(jk, kk);
+             const XE = (0, cE.i)().bindings;
+             (0, CE.w)(EE, mE);
+             const uE = (0, CE.p)(XE, EE);
```

#### 510. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5712-L5713` → after: `L5977-L5978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5977-L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5977-L5978) · [Before (L5712-L5713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5712-L5713)

```diff
-               const Yk = (0, Uk.k)("menuBack"),
-                 Qk = new hw.b(Yk, (0, Uk.k)("menuConfirm"), (kk => (0, Uk.d)(jk, kk)));
+               const OE = (0, CE.g)("menuBack"),
+                 pE = new kl.b(OE, (0, CE.g)("menuConfirm"), (EE => (0, CE.d)(XE, EE)));
```

#### 511. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5720` → after: `L5985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5985) · [Before (L5720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5720)

```diff
-                       isDown: kk => (0, Gk.E)(rk.frame.values, kk)
+                       isDown: EE => (0, ME.D)(uE.frame.values, EE)
```

#### 512. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5722` → after: `L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5987) · [Before (L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5722)

```diff
-                   null === (Tk = kk.current) || void 0 === Tk || Tk.style.setProperty("width", 100 * Qk.getBindHoldProgress(ck) + "%"), yk && ("bind" === yk.kind ? (Ak.b.consumeButton(yk.button), Rk(jk, yk.button)) : Ak.b.consumeButton(Yk), wk())
+                   null === (UE = EE.current) || void 0 === UE || UE.style.setProperty("width", 100 * pE.getBindHoldProgress(DE) + "%"), qE && ("bind" === qE.kind ? (IE.e.consumeButton(qE.button), mE(XE, qE.button)) : IE.e.consumeButton(OE), lE())
```

#### 513. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5727` → after: `L5992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L5992) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5727)

```diff
-                 timeoutMs: hw.t
+                 timeoutMs: kl.s
```

#### 514. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5739` → after: `L6004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6004) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5739)

```diff
-           }), hw.lb);
+           }), kl.mb);
```

#### 515. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5753` → after: `L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6018) · [Before (L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5753)

```diff
-           }), (0, fk.jsx)(Fw.T, {
+           }), (0, NE.jsx)(il.P, {
```

#### 516. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5757` → after: `L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6022) · [Before (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5757)

```diff
-               Dk(null), Tk(null), (0, Uk.I)()
+               AE(null), UE(null), (0, CE.y)()
```

#### 517. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5760` → after: `L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6025) · [Before (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5760)

```diff
-           }), Rk, hw.db.map(((kk, Rk) => (0, fk.jsx)(cT.c, {
+           }), mE, kl.fb.map(((EE, mE) => (0, NE.jsx)(DU.e, {
```

#### 518. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5782` → after: `L6047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6047) · [Before (L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5782)

```diff
-         } = (0, Yk.D)();
+         } = (0, OE.F)();
```

#### 519. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5827-L5830` → after: `L6092-L6095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6092-L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6092-L6095) · [Before (L5827-L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5827-L5830)

```diff
-         } = (0, Yk.D)(), Rk = (() => {
-           const [kk, Rk] = (0, Jk.useState)((() => wk.f.getActivePad()));
-           return (0, GY.e)(wk.d, (() => {
-             Rk(wk.f.getActivePad())
+         } = (0, OE.F)(), mE = (() => {
+           const [EE, mE] = (0, gE.useState)((() => lE.d.getActivePad()));
+           return (0, MO.c)(lE.c, (() => {
+             mE(lE.d.getActivePad())
```

#### 520. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5834` → after: `L6099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6099) · [Before (L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5834)

```diff
-             const Rk = (0, Uk.k)("menuBack"),
+             const mE = (0, CE.g)("menuBack"),
```

#### 521. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5843` → after: `L6108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6108) · [Before (L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5843)

```diff
-                 null === (Qk = kk.current) || void 0 === Qk || Qk.style.setProperty("width", 100 * wk + "%"), wk >= 1 && (Ak.b.consumeButton(Rk), Yk())
+                 null === (pE = EE.current) || void 0 === pE || pE.style.setProperty("width", 100 * lE + "%"), lE >= 1 && (IE.e.consumeButton(mE), OE())
```

#### 522. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5854-L5855` → after: `L6119-L6120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6119-L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6119-L6120) · [Before (L5854-L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5854-L5855)

```diff
-             for (const jk of Gk.U) {
-               const Rk = (0, Gk.g)(jk),
+             for (const XE of ME.T) {
+               const mE = (0, ME.k)(XE),
```

#### 523. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5859` → after: `L6124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6124) · [Before (L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5859)

```diff
-               rk.classList.toggle("Pressed", Yk >= Gk.s), (0, Gk.F)(Rk) && rk.style.setProperty("--trigger-fill", `${Math.round(100*Yk)}%`)
+               uE.classList.toggle("Pressed", OE >= ME.r), (0, ME.F)(mE) && uE.style.setProperty("--trigger-fill", `${Math.round(100*OE)}%`)
```

#### 524. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5861-L5862` → after: `L6126-L6127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6126-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6126-L6127) · [Before (L5861-L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5861-L5862)

```diff
-             const Rk = DT((0, Ck.j)());
-             LT(ck.current, kk.leftStick, Rk.left.deadzone, kk.values[(0, Gk.g)("LS")] >= Gk.s), LT(yk.current, kk.rightStick, Rk.right.deadzone, kk.values[(0, Gk.g)("RS")] >= Gk.s)
+             const mE = AU((0, cE.i)());
+             eU(DE.current, EE.leftStick, mE.left.deadzone, EE.values[(0, ME.k)("LS")] >= ME.r), eU(qE.current, EE.rightStick, mE.right.deadzone, EE.values[(0, ME.k)("RS")] >= ME.r)
```

#### 525. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5864` → after: `L6129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6129) · [Before (L5864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5864)

```diff
-           return Rk || kk((0, Gk.q)()), wk.f.onFrame(kk)
+           return mE || EE((0, ME.p)()), lE.d.onFrame(EE)
```

#### 526. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5873` → after: `L6138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6138) · [Before (L5873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5873)

```diff
-         const Dk = hw._.find((kk => kk.value === (null === Rk || void 0 === Rk ? void 0 : Rk.family)));
+         const AE = kl.cb.find((EE => EE.value === (null === mE || void 0 === mE ? void 0 : mE.family)));
```

#### 527. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5893` → after: `L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6158) · [Before (L5893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5893)

```diff
-             }), (Rk || Ek) && (0, fk.jsx)(Fw.d, {
+             }), (mE || LE) && (0, NE.jsx)(il.f, {
```

#### 528. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5905` → after: `L6170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6170) · [Before (L5905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5905)

```diff
-             children: [(0, fk.jsx)(Pw.e, {
+             children: [(0, NE.jsx)(Vl.b, {
```

#### 529. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5909` → after: `L6174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6174) · [Before (L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5909)

```diff
-               glyph: (0, Uk.k)("menuBack")
+               glyph: (0, CE.g)("menuBack")
```

#### 530. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5922-L5924` → after: `L6187-L6189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6187-L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6187-L6189) · [Before (L5922-L5924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5922-L5924)

```diff
-               children: Gk.U.map((kk => {
-                 const jk = (0, Gk.g)(kk);
-                 return (0, fk.jsx)(qQ.b, {
+               children: ME.T.map((EE => {
+                 const XE = (0, ME.k)(EE);
+                 return (0, NE.jsx)(hp.e, {
```

#### 531. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5947` → after: `L6212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6212) · [Before (L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5947)

```diff
-         } = (0, Yk.D)(), Rk = (0, Ck.p)(), [jk, rk] = (0, Jk.useState)(!1);
+         } = (0, OE.F)(), mE = (0, cE.p)(), [XE, uE] = (0, gE.useState)(!1);
```

#### 532. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5952` → after: `L6217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6217) · [Before (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5952)

```diff
-           }), hw.lb);
+           }), kl.mb);
```

#### 533. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5963-L5964` → after: `L6228-L6229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6228-L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6228-L6229) · [Before (L5963-L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5963-L5964)

```diff
-             range: hw.fb,
-             format: hw.H
+             range: kl.gb,
+             format: kl.L
```

#### 534. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5968-L5969` → after: `L6233-L6234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6233-L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6233-L6234) · [Before (L5968-L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5968-L5969)

```diff
-             range: hw.fb,
-             format: hw.H
+             range: kl.gb,
+             format: kl.L
```

#### 535. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5973-L5974` → after: `L6238-L6239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6238-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/controller.js#L6238-L6239) · [Before (L5973-L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/controller.js#L5973-L5974)

```diff
-             range: hw.i,
-             format: hw.H
+             range: kl.k,
+             format: kl.L
```
