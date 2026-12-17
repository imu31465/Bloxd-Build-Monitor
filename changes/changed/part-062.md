# Changed — Bundle Modifications Report (Part 062 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `62 / 106` (**403** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 061](part-061.md) · [Part 063 →](part-063.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/controller.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/controller.js` (827 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a)

#### 120. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1959-L1972` → after: `L1950-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1950-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1950-L1957) · [Before (L1959-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L1959-L1972)

```diff
-         if ("death" !== II || "inGame" !== wI.d.get("gameState") || "off" === (0, kI.i)().quickChat || null === (0, oi.d)()) return !1;
-         const JI = (0, uI.j)("chat");
-         return JI !== (0, uI.j)("menuConfirm") && JI !== (0, uI.j)("menuBack")
-       },
-       Si = new fi.b;
-     var Ti = iI(6703);
-     const di = (II, JI, iI, pI, rI) => {
-       var mI, EI;
-       const gI = null !== (mI = null === (EI = Yi(JI)) || void 0 === EI ? void 0 : EI.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== mI ? mI : null,
-         wI = II && gI ? new Set(II.getEnabledCandidates(JI)) : null;
-       pI === wi.r.SETTINGS && (0, xi.f)((0, xi.r)(ui.b.stack())) ? ui.b.openPage(pI) : (0, Mi.S)(iI, pI, rI), II && wI && gI && Ri(II, JI, wI, gI.closest("[data-pad-tabs]"))
-     };
-     var ai = iI(12267),
-       Oi = iI(12275);
+         if ("death" !== OO || "inGame" !== kO.e.get("gameState") || "off" === (0, gO.i)().quickChat || null === (0, WM.c)()) return !1;
+         const DO = (0, QO.i)("chat");
+         return DO !== (0, QO.i)("menuConfirm") && DO !== (0, QO.i)("menuBack")
+       },
+       dM = new fM.d;
+     var qM = MO(6623),
+       hM = MO(12540),
+       rM = MO(12542);
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1975` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1960) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L1975)

```diff
-         for (const iI of II.querySelectorAll("[data-pad-tabs]"))(0, zI.q)(iI) && (!JI || Number(iI.dataset.padTabs) < Number(JI.dataset.padTabs)) && (JI = iI);
+         for (const MO of OO.querySelectorAll("[data-pad-tabs]"))(0, GO.r)(MO) && (!DO || Number(MO.dataset.padTabs) < Number(DO.dataset.padTabs)) && (DO = MO);
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1984` → after: `L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1969) · [Before (L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L1984)

```diff
-               for (const pI of (0, zI.j)(JI)) {
+               for (const TO of (0, GO.i)(DO)) {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2000` → after: `L1985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1985) · [Before (L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2000)

```diff
-         })([...iI.querySelectorAll("[data-pad-tab]")].filter((II => (0, zI.q)(II) && !(0, zI.t)(II))), pI);
+         })([...MO.querySelectorAll("[data-pad-tab]")].filter((OO => (0, GO.r)(OO) && !(0, GO.w)(OO))), TO);
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2002` → after: `L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1987) · [Before (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2002)

```diff
-         const EI = null !== (rI = null === II || void 0 === II ? void 0 : II.getFocused()) && void 0 !== rI ? rI : null,
+         const IO = null !== (SO = null === OO || void 0 === OO ? void 0 : OO.getFocused()) && void 0 !== SO ? SO : null,
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2005` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1990) · [Before (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2005)

```diff
-         (0, OI.d)(mI), II && (wI ? Ri(II, JI, wI, iI) : II.setFocus(mI, {
+         (0, mO.c)(HO), OO && (kO ? JM(OO, DO, kO, MO) : OO.setFocus(HO, {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2011-L2012` → after: `L1996-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1996-L1997) · [Before (L2011-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2011-L2012)

```diff
-         const iI = GI(null !== (JI = FI(II, "x")) && void 0 !== JI ? JI : II),
-           pI = (0, zI.f)(II).filter((II => !(0, zI.t)(II))),
+         const MO = fO(null !== (DO = jO(OO, "x")) && void 0 !== DO ? DO : OO),
+           TO = (0, GO.f)(OO).filter((OO => !(0, GO.w)(OO))),
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2014` → after: `L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L1999) · [Before (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2014)

```diff
-         return (rI.length > 0 ? rI : pI).sort(((II, JI) => Gi(II.getBoundingClientRect(), JI.getBoundingClientRect())))
+         return (SO.length > 0 ? SO : TO).sort(((OO, DO) => iM(OO.getBoundingClientRect(), DO.getBoundingClientRect())))
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2017` → after: `L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2002) · [Before (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2017)

```diff
-         const pI = [...JI.querySelectorAll("[data-pad-row]")].filter(zI.q),
+         const TO = [...DO.querySelectorAll("[data-pad-row]")].filter(GO.r),
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2040` → after: `L2025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2025) · [Before (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2040)

```diff
-         const mI = null !== (pI = null === II || void 0 === II ? void 0 : II.getFocused()) && void 0 !== pI ? pI : null,
+         const HO = null !== (TO = null === OO || void 0 === OO ? void 0 : OO.getFocused()) && void 0 !== TO ? TO : null,
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2042` → after: `L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2027) · [Before (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2042)

```diff
-           gI = null !== (rI = mI ? FI(mI, EI, JI) : null) && void 0 !== rI ? rI : AI(JI, EI);
+           uO = null !== (SO = HO ? jO(HO, IO, DO) : null) && void 0 !== SO ? SO : yO(DO, IO);
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2063` → after: `L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2048) · [Before (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2063)

```diff
-         return II.setFocus(null !== wI && void 0 !== wI && wI.isConnected ? wI : null !== (pI = EI[gI]) && void 0 !== pI ? pI : null, {
+         return OO.setFocus(null !== kO && void 0 !== kO && kO.isConnected ? kO : null !== (TO = IO[uO]) && void 0 !== TO ? TO : null, {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2068-L2069` → after: `L2053-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2053-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2053-L2054) · [Before (L2068-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2068-L2069)

```diff
-         const JI = (0, uI.j)(II);
-         return (0, PI.A)(JI) || Li.v.some((II => (0, uI.j)(II) === JI)) ? null : JI
+         const DO = (0, QO.i)(OO);
+         return (0, EO.D)(DO) || EM.t.some((OO => (0, QO.i)(OO) === DO)) ? null : DO
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2075-L2078` → after: `L2060-L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2060-L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2060-L2063) · [Before (L2075-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2075-L2078)

```diff
-       ip = () => ((0, gi.d)(), (0, Oi.c)("padMenuShortcut")),
-       pp = () => "inGame" === wI.d.get("gameState") && (0, Pi.b)({
-         lobbyLeaderboardInfo: ei.d.get("lobbyLeaderboardInfo"),
-         lobbyManage: ei.d.get("lobbyManage")
+       GM = () => ((0, IM.d)(), (0, rM.d)("padMenuShortcut")),
+       nM = () => (0, gM.d)(kO.e.get("gameState"), {
+         lobbyLeaderboardInfo: LM.c.get("lobbyLeaderboardInfo"),
+         lobbyManage: LM.c.get("lobbyManage")
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2081-L2083` → after: `L2066-L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2066-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2066-L2068) · [Before (L2081-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2081-L2083)

```diff
-       mp = II => null !== (0, ai.e)() && "popup" !== II.layer.kind && !Yi(II.root) && !rp(II.root),
-       Ep = (0, DI.d)(PI.T),
-       gp = (0, DI.d)(PI.T),
+       DT = OO => null !== (0, hM.c)() && "popup" !== OO.layer.kind && !cM(OO.root) && !OT(OO.root),
+       MT = (0, PO.b)(EO.S),
+       TT = (0, PO.b)(EO.S),
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2086-L2087` → after: `L2071-L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2071-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2071-L2072) · [Before (L2086-L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2086-L2087)

```diff
-             const iI = (0, uI.j)("chat");
-             return ti(JI) && II.isHeld(iI) ? "hold" === Si.update(II.wasPressed(iI), II.isHeld(iI), performance.now(), LI.d[(0, kI.i)().tapHoldTime].wheelMs) && (xI.b.consumeButton(iI), MI.p.Mx(si.o), !0) : (Si.release(), !1)
+             const MO = (0, QO.i)("chat");
+             return lM(DO) && OO.isHeld(MO) ? "hold" === dM.update(OO.wasPressed(MO), OO.isHeld(MO), performance.now(), xO.b[(0, gO.i)().tapHoldTime].wheelMs) && (LO.c.consumeButton(MO), aO.k.kL(NM.o), !0) : (dM.release(), !1)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2094` → after: `L2079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2079) · [Before (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2094)

```diff
-           if (JI.wasPressed((0, uI.j)(EI))) {
+           if (DO.wasPressed((0, QO.i)(IO))) {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2100` → after: `L2085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2085) · [Before (L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2100)

```diff
-               null !== (rI = (0, ai.e)()) && void 0 !== rI && rI(gI) && II && JI && Ri(II, pI, JI, null)
+               null !== (SO = (0, hM.c)()) && void 0 !== SO && SO(uO) && OO && DO && JM(OO, TO, DO, null)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2107` → after: `L2092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2092) · [Before (L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2107)

```diff
-           const iI = (0, uI.j)(EI);
+           const MO = (0, QO.i)(IO);
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2111-L2113` → after: `L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2096) · [Before (L2111-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2111-L2113)

```diff
-         if (Jp(JI, "pause")) return mI || (0, Mi.w)() && "menu" !== iI.layer.kind || (ki.b ? (0, Ti.g)(ip()) : ((II, JI, iI) => {
-           di(II, JI, iI, (0, Mi.w)() ? wi.r.SETTINGS : (0, Ti.b)(), !0)
-         })(II, pI, ip())), !0;
+         if (bM(DO, "pause")) return HO || (0, kM.w)() && "menu" !== MO.layer.kind || (0, qM.h)(GM()), !0;
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2116-L2117` → after: `L2099-L2100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2099-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2099-L2100) · [Before (L2116-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2116-L2117)

```diff
-             const JI = [...II.querySelectorAll("[data-pad-notifications]")].find(zI.q);
-             JI && (0, OI.d)(JI)
+             const DO = [...OO.querySelectorAll("[data-pad-notifications]")].find(GO.r);
+             DO && (0, mO.c)(DO)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2119-L2128` → after: `L2102-L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2102-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2102-L2107) · [Before (L2119-L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2119-L2128)

```diff
-           else if (mI || ki.b) {
-             if (!mI) {
-               const JI = pp(),
-                 iI = JI ? (0, Di.t)() : null,
-                 rI = II && JI && null === iI && (0, xi.l)(ui.b.stack()) ? new Set(II.getEnabledCandidates(pI)) : null;
-               (0, Mi.T)(ip(), JI, iI), II && rI && Ri(II, pI, rI, null)
-             }
-           } else((II, JI, iI) => {
-             di(II, JI, iI, wi.r.LOBBY_LEADERBOARD, "inGame" === wI.d.get("gameState"))
-           })(II, pI, ip());
+           else if (!HO) {
+             const DO = nM(),
+               MO = DO ? (0, zM.s)() : null,
+               SO = OO && DO && null === MO && (0, QM.j)(aM.i.stack()) ? new Set(OO.getEnabledCandidates(TO)) : null;
+             (0, kM.V)(GM(), DO, MO), OO && SO && JM(OO, TO, SO, null)
+           }
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2136` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2115) · [Before (L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2136)

```diff
-         if (JI.wasPressed((0, uI.j)("menuSecondary"))) {
+         if (DO.wasPressed((0, QO.i)("menuSecondary"))) {
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2139` → after: `L2118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2118) · [Before (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2139)

```diff
-           if (rI) return (0, OI.d)(rI), !0;
+           if (SO) return (0, mO.c)(SO), !0;
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2142` → after: `L2121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2121) · [Before (L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2142)

```diff
-             return JI && (0, zI.r)(JI, iI.root) ? (II.setFocus(JI, {
+             return DO && (0, GO.v)(DO, MO.root) ? (OO.setFocus(DO, {
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2144` → after: `L2123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2123) · [Before (L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2144)

```diff
-             }), (0, OI.d)(JI)) : wI.d.set({
+             }), (0, mO.c)(DO)) : kO.e.set({
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2152` → after: `L2131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2131) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2152)

```diff
-           if (!rI || !(0, zI.q)(rI)) return void(0, Mi.S)((0, Oi.c)("padMenuShortcut"), wi.r.SOCIAL);
+           if (!SO || !(0, GO.r)(SO)) return void(0, kM.R)((0, rM.d)("padMenuShortcut"), uM.s.SOCIAL);
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2154` → after: `L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2133) · [Before (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2154)

```diff
-           const mI = null !== (iI = null === (pI = rI.querySelector("[data-pad-friends-start]")) || void 0 === pI ? void 0 : pI.getBoundingClientRect().top) && void 0 !== iI ? iI : -1 / 0,
+           const HO = null !== (MO = null === (TO = SO.querySelector("[data-pad-friends-start]")) || void 0 === TO ? void 0 : TO.getBoundingClientRect().top) && void 0 !== MO ? MO : -1 / 0,
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2157` → after: `L2136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2136) · [Before (L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2157)

```diff
-             wI = gI.length > 0 ? gI : EI,
+             kO = uO.length > 0 ? uO : IO,
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2166` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2145) · [Before (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2166)

```diff
-         const rI = (0, OI.C)(II);
+         const SO = (0, mO.E)(OO);
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2168-L2169` → after: `L2147-L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2147-L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2147-L2148) · [Before (L2168-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2168-L2169)

```diff
-         const mI = (null !== (JI = null !== (iI = null !== (pI = II.getAttribute("aria-label")) && void 0 !== pI ? pI : II.getAttribute("title")) && void 0 !== iI ? iI : II.textContent) && void 0 !== JI ? JI : "").replace(/\s+/g, " ").trim();
-         return mI ? `${II.tagName}:${mI.slice(0,100)}` : null
+         const HO = (null !== (DO = null !== (MO = null !== (TO = OO.getAttribute("aria-label")) && void 0 !== TO ? TO : OO.getAttribute("title")) && void 0 !== MO ? MO : OO.textContent) && void 0 !== DO ? DO : "").replace(/\s+/g, " ").trim();
+         return HO ? `${OO.tagName}:${HO.slice(0,100)}` : null
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2190` → after: `L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2169) · [Before (L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2190)

```diff
-           mI = (0, OI.C)(JI),
+           HO = (0, mO.E)(DO),
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2214` → after: `L2193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2193) · [Before (L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2214)

```diff
-         return null !== (iI = null !== (pI = EI[rI.ordinal]) && void 0 !== pI ? pI : EI[0]) && void 0 !== iI ? iI : null
+         return null !== (MO = null !== (TO = IO[SO.ordinal]) && void 0 !== TO ? TO : IO[0]) && void 0 !== MO ? MO : null
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2220` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2199) · [Before (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2220)

```diff
-     var ep = iI(12277);
+     var kT = MO(12551);
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2223` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2202) · [Before (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2223)

```diff
-         return null !== (II = null === (JI = (0, ep.f)()) || void 0 === JI ? void 0 : JI.root) && void 0 !== II ? II : null
+         return null !== (OO = null === (DO = (0, kT.g)()) || void 0 === DO ? void 0 : DO.root) && void 0 !== OO ? OO : null
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2235` → after: `L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2214) · [Before (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2235)

```diff
-     MI.p.subscribe(kI.g, (() => {
+     aO.k.subscribe(gO.g, (() => {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2241` → after: `L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2220) · [Before (L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2241)

```diff
-         return null !== (II = Lp) && void 0 !== II ? II : (0, kI.i)().menuNavigation
+         return null !== (OO = LT) && void 0 !== OO ? OO : (0, gO.i)().menuNavigation
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2268` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2247) · [Before (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2268)

```diff
-           has: (0, zI.k)(II)
+           has: (0, GO.l)(OO)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2276` → after: `L2255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2255) · [Before (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2276)

```diff
-         const II = (0, ep.f)();
+         const OO = (0, kT.g)();
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2294-L2295` → after: `L2273-L2274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2273-L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2273-L2274) · [Before (L2294-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2294-L2295)

```diff
-     var bp = iI(7088),
-       Wp = iI(9924);
+     var RT = MO(6979),
+       jT = MO(10116);
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2297` → after: `L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2276) · [Before (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2297)

```diff
-       jp = `${Gp}, [data-pad-back]`,
+       yT = `${eT}, [data-pad-back]`,
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2328-L2329` → after: `L2307-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2307-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2307-L2308) · [Before (L2328-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2328-L2329)

```diff
-         const iI = II.querySelector(`${Sp}[data-pad-selected='true']`);
-         return iI && JI.includes(iI) ? iI : null
+         const MO = OO.querySelector(`${NT}[data-pad-selected='true']`);
+         return MO && DO.includes(MO) ? MO : null
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2332-L2334` → after: `L2311-L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2311-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2311-L2314) · [Before (L2332-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2332-L2334)

```diff
-         let iI = JI;
-         for (let pI = JI.parentElement; pI && !pI.contains(II); pI = pI.parentElement) iI = pI;
-         return iI
+         for (let MO = OO.parentElement; MO && DO.contains(MO); MO = MO.parentElement)
+           for (const DO of MO.querySelectorAll("[data-pad-tab-panel]"))
+             if (!DO.contains(OO)) return DO;
+         return null
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2345-L2349` → after: `L2325-L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2325-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2325-L2329) · [Before (L2345-L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2345-L2349)

```diff
-         if (gI && gI !== EI) return EI || (this.contentReturn = new WeakRef(II)), null !== (wI = Tp(gI, iI)) && void 0 !== wI ? wI : JI;
-         if (!EI || gI) return JI;
-         const MI = dp(II, JI),
-           uI = null === (rI = this.contentReturn) || void 0 === rI ? void 0 : rI.deref();
-         return uI && MI.contains(uI) && iI.includes(uI) ? uI : null !== (mI = this.pickRegionStart(MI, FI(JI, "y", pI), iI)) && void 0 !== mI ? mI : JI
+         if (uO && uO !== IO) return IO || (this.contentReturn = new WeakRef(OO)), null !== (kO = lT(uO, MO)) && void 0 !== kO ? kO : DO;
+         const aO = IO && !uO ? dT(IO, TO) : null;
+         if (null === aO || void 0 === aO || !aO.contains(DO)) return DO;
+         const QO = null === (SO = this.contentReturn) || void 0 === SO ? void 0 : SO.deref();
+         return QO && aO.contains(QO) && MO.includes(QO) ? QO : null !== (HO = this.pickRegionStart(aO, jO(DO, "y", TO), MO)) && void 0 !== HO ? HO : DO
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2357` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2335) · [Before (L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2357)

```diff
-         return iI.some((II => mI.contains(II) && !II.closest(jp))) || !JI.closest(jp) ? mI : null
+         return null !== SO && void 0 !== SO && SO.contains(DO) ? SO : null
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2373-L2375` → after: `L2346-L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2346-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2346-L2347) · [Before (L2373-L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2373-L2375)

```diff
-           const mI = Tp(rI, JI),
-             EI = mI ? dp(II, rI).parentElement : null;
-           if (mI && EI && EI !== iI && iI.contains(EI)) return this.contentReturn = new WeakRef(II), mI
+           const IO = lT(HO, DO);
+           if (IO && null !== (SO = dT(HO, MO)) && void 0 !== SO && SO.contains(OO)) return this.contentReturn = new WeakRef(OO), IO
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2386` → after: `L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2358) · [Before (L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2386)

```diff
-         for (const mI of (0, zI.j)(II)) {
+         for (const HO of (0, GO.i)(OO)) {
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2406-L2407` → after: `L2378-L2379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2378-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2378-L2379) · [Before (L2406-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2406-L2407)

```diff
-           if (iI) return JI === II || JI.querySelectorAll(zI.e).length <= 1 ? iI : null;
-           if (JI !== II && JI.querySelectorAll(zI.e).length > 1) return null
+           if (MO) return DO === OO || DO.querySelectorAll(GO.d).length <= 1 ? MO : null;
+           if (DO !== OO && DO.querySelectorAll(GO.d).length > 1) return null
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2430` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2402) · [Before (L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2430)

```diff
-         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new kp, this.tabStripNav = new ap, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
+         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new uT, this.tabStripNav = new qT, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2436` → after: `L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2408) · [Before (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2436)

```diff
-         const II = xI.b.register({
+         const OO = LO.c.register({
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2438` → after: `L2410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2410) · [Before (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2438)

```diff
-             isActive: () => (0, eI.n)() && "focus" === Np(),
+             isActive: () => (0, zO.j)() && "focus" === UT(),
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2445` → after: `L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2417) · [Before (L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2445)

```diff
-             wakePressActs: II => (0, xI.e)(II) || II === (0, uI.j)("menuConfirm") && (0, OI.G)((0, eI.e)())
+             wakePressActs: OO => (0, LO.f)(OO) || OO === (0, QO.i)("menuConfirm") && (0, mO.J)((0, zO.d)())
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2447-L2448` → after: `L2419-L2420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2419-L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2419-L2420) · [Before (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2447-L2448)

```diff
-           JI = (0, ep.g)((II => {
-             const JI = (0, ep.k)(II);
+           DO = (0, kT.h)((OO => {
+             const DO = (0, kT.o)(OO);
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2452-L2453` → after: `L2424-L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2424-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2424-L2425) · [Before (L2452-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2452-L2453)

```diff
-         const pI = EI.e.onFrame((II => {
-             (0, eI.n)() || II.timestampMs - iI < 100 || (iI = II.timestampMs, (0, ep.f)())
+         const TO = IO.g.onFrame((OO => {
+             (0, zO.j)() || OO.timestampMs - MO < 100 || (MO = OO.timestampMs, (0, kT.g)())
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2456` → after: `L2428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2428) · [Before (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2456)

```diff
-             II.isTrusted && II.target instanceof Element && EI.e.getActivePad() && this.noteChosenStop(II.target)
+             OO.isTrusted && OO.target instanceof Element && IO.g.getActivePad() && this.noteChosenStop(OO.target)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2464` → after: `L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2436) · [Before (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2464)

```diff
-         const pI = (0, ep.f)();
+         const TO = (0, kT.g)();
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2466` → after: `L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2438) · [Before (L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2466)

```diff
-         const rI = null !== (JI = null === (iI = II.closest(".Dropdown-root")) || void 0 === iI ? void 0 : iI.querySelector(".Dropdown-control")) && void 0 !== JI ? JI : II,
+         const SO = null !== (DO = null === (MO = OO.closest(".Dropdown-root")) || void 0 === MO ? void 0 : MO.querySelector(".Dropdown-control")) && void 0 !== DO ? DO : OO,
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2469` → after: `L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2441) · [Before (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2469)

```diff
-         const EI = (0, ep.k)(pI.layer);
+         const IO = (0, kT.o)(TO.layer);
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2515` → after: `L2487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2487) · [Before (L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2515)

```diff
-           this.lastFocusedCentre = JI, this.movedInLayer && this.rememberFocus(II), vp(rI, II, JI), "false" === II.getAttribute("aria-pressed") && II.closest("[data-pad-select-on-focus]") && (0, OI.d)(II)
+           this.lastFocusedCentre = DO, this.movedInLayer && this.rememberFocus(OO), FT(SO, OO, DO), "false" === OO.getAttribute("aria-pressed") && OO.closest("[data-pad-select-on-focus]") && (0, mO.c)(OO)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2524` → after: `L2496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2496) · [Before (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2524)

```diff
-         const JI = (0, ep.f)();
+         const DO = (0, kT.g)();
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2531` → after: `L2503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2503) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2531)

```diff
-         const mI = (0, ep.k)(JI.layer);
+         const HO = (0, kT.o)(DO.layer);
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2550` → after: `L2522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2522) · [Before (L2550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2550)

```diff
-         return (0, zI.f)(II).filter((II => !(0, zI.t)(II)))
+         return (0, GO.f)(OO).filter((OO => !(0, GO.w)(OO)))
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2554` → after: `L2526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2526) · [Before (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2554)

```diff
-         const iI = (0, ep.f)();
+         const MO = (0, kT.g)();
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2556` → after: `L2528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2528) · [Before (L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2556)

```diff
-         const pI = null !== (JI = this.findOpenDropdown(iI)) && void 0 !== JI ? JI : iI,
+         const TO = null !== (DO = this.findOpenDropdown(MO)) && void 0 !== DO ? DO : MO,
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2558` → after: `L2530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2530) · [Before (L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2558)

```diff
-           mI = (0, ep.k)(pI.layer);
+           HO = (0, kT.o)(TO.layer);
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2561` → after: `L2533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2533) · [Before (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2561)

```diff
-           if (null !== this.layerKey && pI.root === this.layerRoot && JI && (0, zI.r)(JI, pI.root)) this.continueLayer(mI, JI), this.wasActive || this.resume(pI.root, rI);
+           if (null !== this.layerKey && TO.root === this.layerRoot && DO && (0, GO.v)(DO, TO.root)) this.continueLayer(HO, DO), this.wasActive || this.resume(TO.root, SO);
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2566` → after: `L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2538) · [Before (L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2566)

```diff
-             "popup" !== pI.layer.kind || pI !== iI || gI ? "menu" === pI.layer.kind && EI && "inGame" === wI.d.get("gameState") && !(0, gi.g)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = rI + bp.d) : (this.pressGuardExtends = JI, this.pressGuardUntilMs = rI + (J … [truncated]
+             "popup" !== TO.layer.kind || TO !== MO || uO ? "menu" === TO.layer.kind && IO && "inGame" === kO.e.get("gameState") && !(0, IM.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = SO + RT.c) : (this.pressGuardExtends = DO, this.pressGuardUntilMs = SO + (D … [truncated]
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2569` → after: `L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2541) · [Before (L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2569)

```diff
-         if (this.layerKind = pI.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), II.wokeDevice && this.focusPointedStop(pI.root), this.validateFocus(pI, rI), rI < this.pressGuardUntilMs && this.pressGuardExtends && (II.wasPressed((0, uI.j)("menuConfirm")) || II … [truncated]
+         if (this.layerKind = TO.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), OO.wokeDevice && this.focusPointedStop(TO.root), this.validateFocus(TO, SO), SO < this.pressGuardUntilMs && this.pressGuardExtends && (OO.wasPressed((0, QO.i)("menuConfirm")) || OO … [truncated]
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2574` → after: `L2546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2546) · [Before (L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2574)

```diff
-           })(II.leftStick)) return gI = this.getHandoff(), qp = Dp(gI), Xp = Pp(), void xI.b.handOffHeldInput();
+           })(OO.leftStick)) return uO = this.getHandoff(), ET = QT(uO), gT = aT(), void LO.c.handOffHeldInput();
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2580` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2552) · [Before (L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2580)

```diff
-         if (!JI || !(0, zI.q)(JI)) return null;
+         if (!DO || !(0, GO.r)(DO)) return null;
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2587` → after: `L2559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2559) · [Before (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2587)

```diff
-             (0, OI.l)(JI)
+             (0, mO.m)(DO)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2597` → after: `L2569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2569) · [Before (L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2597)

```diff
-         const JI = (0, eI.e)(),
+         const DO = (0, zO.d)(),
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2616` → after: `L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2588) · [Before (L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2616)

```diff
-         this.restoredFromMemory = null !== iI, this.setFocus(null !== iI && void 0 !== iI ? iI : this.pickInitial(II, {
+         this.restoredFromMemory = null !== MO, this.setFocus(null !== MO && void 0 !== MO ? MO : this.pickInitial(OO, {
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2632` → after: `L2604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2604) · [Before (L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2632)

```diff
-         return null !== (JI = this.layerKey ? this.findRemembered(II, this.layerKey) : null) && void 0 !== JI ? JI : this.pickInitial(II, {
+         return null !== (DO = this.layerKey ? this.findRemembered(OO, this.layerKey) : null) && void 0 !== DO ? DO : this.pickInitial(OO, {
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2644` → after: `L2616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2616) · [Before (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2644)

```diff
-           point: pI ? (0, OI.B)(pI) : null !== (iI = this.lastFocusedCentre) && void 0 !== iI ? iI : this.getLayerStartPoint(rI),
+           point: TO ? (0, mO.B)(TO) : null !== (MO = this.lastFocusedCentre) && void 0 !== MO ? MO : this.getLayerStartPoint(SO),
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2657` → after: `L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2629) · [Before (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2657)

```diff
-         return (0, OI.B)(null !== JI && void 0 !== JI ? JI : II)
+         return (0, mO.B)(null !== DO && void 0 !== DO ? DO : OO)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2664` → after: `L2636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2636) · [Before (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2664)

```diff
-         } = JI, EI = pI instanceof HTMLElement && (0, zI.r)(pI, II) ? pI : null;
+         } = DO, IO = TO instanceof HTMLElement && (0, GO.v)(TO, OO) ? TO : null;
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2679` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2651) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2679)

```diff
-           uI = MI >= 0 ? MI : Wi(mI, wI);
+           QO = aO >= 0 ? aO : yM(HO, kO);
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2696` → after: `L2668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2668) · [Before (L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2696)

```diff
-         const pI = [...II.querySelectorAll(Op)].filter((pI => (null === iI || void 0 === iI || !iI.has(pI)) && (JI ? (0, zI.x)(pI, II) : (0, zI.r)(pI, II)))),
+         const TO = [...OO.querySelectorAll(hT)].filter((TO => (null === MO || void 0 === MO || !MO.has(TO)) && (DO ? (0, GO.A)(TO, OO) : (0, GO.v)(TO, OO)))),
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2701-L2702` → after: `L2673-L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2673-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2673-L2674) · [Before (L2701-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2701-L2702)

```diff
-         const iI = [...II.querySelectorAll(Up)].filter(zI.q);
-         for (const pI of [...(0, zI.j)(II), ...iI]) {
+         const MO = [...OO.querySelectorAll(BT)].filter(GO.r);
+         for (const TO of [...(0, GO.i)(OO), ...MO]) {
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2722` → after: `L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2694) · [Before (L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2722)

```diff
-         for (const kI of (0, zI.j)(II))
+         for (const gO of (0, GO.i)(OO))
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2725` → after: `L2697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2697) · [Before (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2725)

```diff
-           if (iI && performance.now() - pI < 1e4 && (0, zI.o)(II)) return null;
+           if (MO && performance.now() - TO < 1e4 && (0, GO.n)(OO)) return null;
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2731` → after: `L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2703) · [Before (L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2731)

```diff
-           uI = MI.length > 0 ? MI : EI,
+           QO = aO.length > 0 ? aO : IO,
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2739` → after: `L2711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2711) · [Before (L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2739)

```diff
-           if (rI && (0, zI.r)(rI, II.root)) return this.pendingFocus = null, void this.setFocus(rI, {
+           if (SO && (0, GO.v)(SO, OO.root)) return this.pendingFocus = null, void this.setFocus(SO, {
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2745-L2746` → after: `L2717-L2718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2717-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2717-L2718) · [Before (L2745-L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2745-L2746)

```diff
-           mI = !!rI && (0, zI.r)(rI, II.root);
-         if (!(!mI && rI && rI === this.lastActivated && JI - this.lastActivatedAtMs < 5e3 && II.root.contains(rI) && (0, zI.q)(rI) && (0, zI.t)(rI))) {
+           HO = !!SO && (0, GO.v)(SO, OO.root);
+         if (!(!HO && SO && SO === this.lastActivated && DO - this.lastActivatedAtMs < 5e3 && OO.root.contains(SO) && (0, GO.r)(SO) && (0, GO.w)(SO))) {
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2751` → after: `L2723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2723) · [Before (L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2751)

```diff
-                 pI = null !== iI && void 0 !== iI ? iI : this.restoredFromMemory ? null : this.pickDefault(II.root);
+                 TO = null !== MO && void 0 !== MO ? MO : this.restoredFromMemory ? null : this.pickDefault(OO.root);
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2763-L2765` → after: `L2735-L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2735-L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2735-L2737) · [Before (L2763-L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2763-L2765)

```diff
-         if (II.wasPressed((0, uI.j)("menuToggleCursor"))) return yp(this.getHandoff()), !0;
-         if (II.wasPressed((0, uI.j)("menuBack"))) {
-           const II = (0, OI.l)(JI.root);
+         if (OO.wasPressed((0, QO.i)("menuToggleCursor"))) return pT(this.getHandoff()), !0;
+         if (OO.wasPressed((0, QO.i)("menuBack"))) {
+           const OO = (0, mO.m)(DO.root);
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2768` → after: `L2740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2740) · [Before (L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2768)

```diff
-           }) : Bi(this, JI.root) || ((0, OI.f)(JI.root) ? this.returnToOpener(JI.root) : this.backToStrip(JI.root) || (0, ep.d)()), !0
+           }) : vM(this, DO.root) || ((0, mO.f)(DO.root) ? this.returnToOpener(DO.root) : this.backToStrip(DO.root) || (0, kT.c)()), !0
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2770-L2772` → after: `L2742-L2744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2742-L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2742-L2744) · [Before (L2770-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2770-L2772)

```diff
-         const iI = (0, uI.j)("menuConfirm");
-         var pI, rI;
-         II.wasPressed(iI) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (pI = null === (rI = this.focused) || void 0 === rI ? void 0 : rI.getAttribute("data-pad-repeat")) && void 0 !== pI ? pI : null, this.confirmRepeated = II.wokeDevice, this.confirm … [truncated]
+         const MO = (0, QO.i)("menuConfirm");
+         var TO, SO, HO;
+         OO.wasPressed(MO) && (this.confirmPressedOn = null !== (TO = this.focused) && void 0 !== TO && TO.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (SO = null === (HO = this.focused) || void 0 === HO ? void 0 : HO.getAttribute("data-pad- … [truncated]
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2775` → after: `L2747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2747) · [Before (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2775)

```diff
-           if (this.confirmPressedOn = null, II && !this.confirmRepeated && II === this.focused && II.isConnected && !(0, zI.t)(II)) {
+           if (this.confirmPressedOn = null, OO && !this.confirmRepeated && OO === this.focused && OO.isConnected && !(0, GO.w)(OO)) {
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2785` → after: `L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2757) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2785)

```diff
-         iI && null !== this.confirmRepeatKey && II.isHeld(JI) && (iI === this.focused && iI.isConnected && !(0, zI.t)(iI) && iI.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? iI.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
+         MO && null !== this.confirmRepeatKey && OO.isHeld(DO) && (MO === this.focused && MO.isConnected && !(0, GO.w)(MO) && MO.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? MO.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2799` → after: `L2771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2771) · [Before (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2799)

```diff
-           return null !== (iI = this.getEnabledCandidates(II).find((II => (0, OI.C)(II) === JI))) && void 0 !== iI ? iI : null
+           return null !== (MO = this.getEnabledCandidates(OO).find((OO => (0, mO.E)(OO) === DO))) && void 0 !== MO ? MO : null
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2804-L2805` → after: `L2776-L2777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2776-L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2776-L2777) · [Before (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2804-L2805)

```diff
-         if ((0, Wp.b)(II) || (0, OI.D)(II)) return;
-         this.lastActivatedKey = null !== (JI = (0, OI.C)(II)) && void 0 !== JI ? JI : this.lastActivatedKey, this.lastActivated = II, this.lastActivatedAtMs = performance.now(), this.rememberFocus(II);
+         if ((0, jT.e)(OO) || (0, mO.H)(OO)) return;
+         this.lastActivatedKey = null !== (DO = (0, mO.E)(OO)) && void 0 !== DO ? DO : this.lastActivatedKey, this.lastActivated = OO, this.lastActivatedAtMs = performance.now(), this.rememberFocus(OO);
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2809` → after: `L2781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2781) · [Before (L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2809)

```diff
-             pI = new Set(iI.querySelectorAll(`[data-pad-initial-area], ${Up}`)),
+             TO = new Set(MO.querySelectorAll(`[data-pad-initial-area], ${BT}`)),
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2813` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2785) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2813)

```diff
-             return (0, zI.r)(II, iI) ? null : null !== (rI = this.pickDefault(iI, {
+             return (0, GO.v)(OO, MO) ? null : null !== (SO = this.pickDefault(MO, {
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2815-L2817` → after: `L2787-L2789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2787-L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2787-L2789) · [Before (L2815-L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2815-L2817)

```diff
-             })) && void 0 !== rI ? rI : this.pickNewAreaStart(iI, pI)
-           }), 5e3, (() => II.isConnected && (0, zI.t)(II) && performance.now() - rI < 6e4))
-         }(0, OI.d)(II), (0, OI.j)(II)
+             })) && void 0 !== SO ? SO : this.pickNewAreaStart(MO, TO)
+           }), 5e3, (() => OO.isConnected && (0, GO.w)(OO) && performance.now() - SO < 6e4))
+         }(0, mO.c)(OO), (0, mO.i)(OO)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2820-L2821` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2792-L2793) · [Before (L2820-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2820-L2821)

```diff
-         const rI = ti(JI.layer.kind) ? (0, uI.j)("chat") : null;
-         for (const gI of PI.x) {
+         const SO = lM(DO.layer.kind) ? (0, QO.i)("chat") : null;
+         for (const uO of EO.y) {
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2824` → after: `L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2796) · [Before (L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2824)

```diff
-         const mI = pI ? (0, PI.h)(II.leftStick, (0, kI.i)().moveDeadzone) : {
+         const HO = TO ? (0, EO.k)(OO.leftStick, (0, gO.i)().moveDeadzone) : {
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2849` → after: `L2821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2821) · [Before (L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2849)

```diff
-           wI = gI ? (0, Wp.b)(EI) : null;
+           kO = uO ? (0, jT.e)(IO) : null;
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2942-L2943` → after: `L2914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2914) · [Before (L2942-L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2942-L2943)

```diff
-         const rI = JI.parentElement;
-         (0, OI.d)(II), this.focusWhenFound((() => "true" !== II.dataset.padSelected ? null : JI.isConnected ? this.tabStripNav.pickContentStart(JI, this.getEnabledCandidates(iI), iI) : rI ? this.tabStripNav.pickReplacedContentStart(II, rI, this.getEnabledCandidates(iI), iI) : nul … [truncated]
+         (0, mO.c)(OO), this.focusWhenFound((() => "true" !== OO.dataset.padSelected ? null : this.tabStripNav.pickContentStart(DO, this.getEnabledCandidates(MO), MO)), 3e3), this.tabOpenWait = {
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2961` → after: `L2932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2932) · [Before (L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2961)

```diff
-         const iI = (0, PI.h)(II.rightStick, .2);
+         const MO = (0, EO.k)(OO.rightStick, .2);
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2971` → after: `L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2942) · [Before (L2971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2971)

```diff
-           const EI = null !== (rI = FI(this.focused, mI, JI.root)) && void 0 !== rI ? rI : AI(JI.root, mI);
+           const IO = null !== (SO = jO(this.focused, HO, DO.root)) && void 0 !== SO ? SO : yO(DO.root, HO);
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2979-L2981` → after: `L2950-L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2950-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L2950-L2952) · [Before (L2979-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L2979-L2981)

```diff
-     var ir = iI(11755);
-     var pr = iI(12286),
-       rr = iI(12294);
+     var bT = MO(12022);
+     var GT = MO(12559),
+       nT = MO(12565);
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3052-L3053` → after: `L3023-L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3023-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3023-L3024) · [Before (L3052-L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3052-L3053)

```diff
-           return "function" === typeof(null === JI || void 0 === JI ? void 0 : JI.playEffect) ? JI : null
-         })(EI.e.getActiveGamepad()),
+           return "function" === typeof(null === DO || void 0 === DO ? void 0 : DO.playEffect) ? DO : null
+         })(IO.g.getActiveGamepad()),
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3055` → after: `L3026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3026) · [Before (L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3055)

```diff
-         isPadInUse: eI.n
+         isPadInUse: zO.j
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3060-L3064` → after: `L3031-L3035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3031-L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3031-L3035) · [Before (L3060-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3060-L3064)

```diff
-     var Mr = iI(11760),
-       ur = iI(5944),
-       xr = iI(822),
-       kr = iI(32),
-       er = iI(1259);
+     var SS = MO(12029),
+       HS = MO(5791),
+       IS = MO(718),
+       uS = MO(27),
+       kS = MO(1173);
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3074` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3045) · [Before (L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3074)

```diff
-         return null === iI || this.deps.readReportedVisitId() === iI ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(iI), this.deps.qx(JI, this.deps.getInputType()), "reported") : "notReady"
+         return null === MO || this.deps.readReportedVisitId() === MO ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(MO), this.deps.xL(DO, this.deps.getInputType()), "reported") : "notReady"
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3078-L3081` → after: `L3049-L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3049-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3049-L3052) · [Before (L3078-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3078-L3081)

```diff
-     var Lr = iI(1857),
-       Xr = iI(2421),
-       Hr = iI(2002),
-       qr = iI(1612);
+     var LS = MO(1804),
+       gS = MO(2341),
+       zS = MO(1926),
+       ES = MO(1540);
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3083` → after: `L3054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3054) · [Before (L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3083)

```diff
-         translationKey: `controller:${II}`
+         translationKey: `controller:${OO}`
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3145-L3146` → after: `L3116-L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3116-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3116-L3117) · [Before (L3145-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3145-L3146)

```diff
-         const pI = null !== (iI = Kr[II][JI]) && void 0 !== iI ? iI : Zr[JI];
-         return "string" === typeof pI ? pI : (0, rI.x)(qr.i.get().getCurrentLanguageCode(), pI.translationKey)
+         const TO = null !== (MO = XS[OO][DO]) && void 0 !== MO ? MO : xS[DO];
+         return "string" === typeof TO ? TO : (0, SO.z)(ES.d.get().getCurrentLanguageCode(), TO.translationKey)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3154-L3156` → after: `L3125-L3127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3125-L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3125-L3127) · [Before (L3154-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3154-L3156)

```diff
-         const rI = (0, eI.E)(),
-           mI = null !== iI && void 0 !== iI ? iI : rI,
-           EI = (0, Mr.f)(mI, JI);
+         const SO = (0, zO.I)(),
+           HO = null !== MO && void 0 !== MO ? MO : SO,
+           IO = (0, SS.g)(HO, DO);
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3162-L3163` → after: `L3133-L3134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3133-L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3133-L3134) · [Before (L3162-L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3162-L3163)

```diff
-             "--pad-glyph-mask": `url(${EI})`,
-             "--pad-glyph-aspect": (0, Mr.c)(mI, JI)
+             "--pad-glyph-mask": `url(${IO})`,
+             "--pad-glyph-aspect": (0, SS.e)(HO, DO)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3167` → after: `L3138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3138) · [Before (L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3167)

```diff
-     var nr = iI(2640);
+     var CS = MO(2558);
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3174` → after: `L3145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3145) · [Before (L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3174)

```diff
-       } = (0, rI.D)();
+       } = (0, SO.E)();
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3183` → after: `L3154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3154) · [Before (L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3183)

```diff
-           return (0, tI.jsx)(nr.c, {
+           return (0, hO.jsx)(CS.d, {
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3186` → after: `L3157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3157) · [Before (L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3186)

```diff
-             }, ` ${JI.description}`] : [{
+             }, ` ${DO.description}`] : [{
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3191` → after: `L3162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3162) · [Before (L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3191)

```diff
-           return (0, tI.jsx)(nr.c, {
+           return (0, hO.jsx)(CS.d, {
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3196` → after: `L3167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3167) · [Before (L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3196)

```diff
-     var Fr = iI(12296);
+     var KS = MO(12567);
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3204` → after: `L3175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3175) · [Before (L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3204)

```diff
-           "--pad-drop-stack-hold": `${JI.holdMs}ms`
+           "--pad-drop-stack-hold": `${DO.holdMs}ms`
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3211-L3214` → after: `L3182-L3185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3182-L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3182-L3185) · [Before (L3211-L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3211-L3214)

```diff
-     var Ar = iI(12325),
-       Vr = iI(12331),
-       br = iI(12335),
-       Wr = iI(12316);
+     var sS = MO(12587),
+       AS = MO(12596),
+       RS = MO(12602),
+       jS = MO(12585);
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3218` → after: `L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3189) · [Before (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3218)

```diff
-         } = (0, wI.o)(["gameState"]), JI = (0, eI.C)(), [pI, rI] = (0, oI.useState)(!1), [mI, EI] = (0, oI.useState)(!1);
+         } = (0, kO.n)(["gameState"]), DO = (0, zO.F)(), [TO, SO] = (0, lO.useState)(!1), [HO, IO] = (0, lO.useState)(!1);
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3225` → after: `L3196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3196) · [Before (L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3225)

```diff
-           return Promise.all([iI.e(103), iI.e(125), iI.e(349), iI.e(350), iI.e(114), iI.e(319), iI.e(168)]).then((() => iI(44178))).then((II => II.startWasmPadGameplay)).then((iI => {
+           return Promise.all([MO.e(104), MO.e(125), MO.e(350), MO.e(351), MO.e(115), MO.e(323), MO.e(170)]).then((() => MO(43777))).then((OO => OO.startWasmPadGameplay)).then((MO => {
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3251` → after: `L3222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3222) · [Before (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3251)

```diff
-         } = (0, rI.D)(), JI = (0, eI.C)(), {
+         } = (0, SO.E)(), DO = (0, zO.F)(), {
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3254` → after: `L3225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3225) · [Before (L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3254)

```diff
-         } = (0, wI.o)(["gameState", "isUiHidden"]), {
+         } = (0, kO.n)(["gameState", "isUiHidden"]), {
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3256-L3257` → after: `L3227-L3228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3227-L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3227-L3228) · [Before (L3256-L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3256-L3257)

```diff
-         } = (0, kI.o)(), EI = (0, Fr.h)(), gI = (0, Fr.l)(), [MI, xI] = (0, oI.useState)(br.b);
-         return (0, Hr.d)(Wr.m, xI), !JI || mI || pI || "inGame" !== iI || !EI && !MI ? null : (0, tI.jsxs)("div", {
+         } = (0, gO.p)(), IO = (0, KS.g)(), uO = (0, KS.j)(), [aO, LO] = (0, lO.useState)(RS.c);
+         return (0, zS.f)(jS.n, LO), !DO || HO || TO || "inGame" !== MO || !IO && !aO ? null : (0, hO.jsxs)("div", {
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3262` → after: `L3233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3233) · [Before (L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3262)

```diff
-               glyph: (0, uI.j)("actionButton")
+               glyph: (0, QO.i)("actionButton")
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3272` → after: `L3243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3243) · [Before (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3272)

```diff
-               glyph: (0, uI.j)("pickBlock")
+               glyph: (0, QO.i)("pickBlock")
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3282` → after: `L3253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3253) · [Before (L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3282)

```diff
-         } = (0, rI.D)(), JI = (0, eI.C)(), {
+         } = (0, SO.E)(), DO = (0, zO.F)(), {
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3285-L3286` → after: `L3256-L3257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3256-L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3256-L3257) · [Before (L3285-L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3285-L3286)

```diff
-         } = (0, wI.o)(["gameState", "isUiHidden"]), [mI, EI] = (0, oI.useState)(Ar.e);
-         return (0, Hr.d)(Wr.l, EI), JI && !pI && "inGame" === iI && mI ? (0, tI.jsxs)("div", {
+         } = (0, kO.n)(["gameState", "isUiHidden"]), [HO, IO] = (0, lO.useState)(sS.b);
+         return (0, zS.f)(jS.k, IO), DO && !TO && "inGame" === MO && HO ? (0, hO.jsxs)("div", {
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3298` → after: `L3269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3269) · [Before (L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3298)

```diff
-         } = (0, rI.D)(), JI = (0, eI.C)(), {
+         } = (0, SO.E)(), DO = (0, zO.F)(), {
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3301` → after: `L3272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3272) · [Before (L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3301)

```diff
-         } = (0, wI.o)(["gameState", "isUiHidden"]), {
+         } = (0, kO.n)(["gameState", "isUiHidden"]), {
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3303-L3304` → after: `L3274-L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3274-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3274-L3275) · [Before (L3303-L3304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3303-L3304)

```diff
-         } = (0, kI.o)(), [EI, gI] = (0, oI.useState)(Vr.d);
-         return (0, Hr.d)(Wr.k, gI), JI && !pI && "inGame" === iI && EI ? (0, tI.jsxs)("div", {
+         } = (0, gO.p)(), [IO, uO] = (0, lO.useState)(AS.d);
+         return (0, zS.f)(jS.i, uO), DO && !TO && "inGame" === MO && IO ? (0, hO.jsxs)("div", {
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3307` → after: `L3278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3278) · [Before (L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3307)

```diff
-             glyph: (0, uI.j)("attack")
+             glyph: (0, QO.i)("attack")
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3313-L3316` → after: `L3284-L3287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3284-L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3284-L3287) · [Before (L3313-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3313-L3316)

```diff
-     var sr = iI(12340),
-       tr = iI(4376),
-       Sr = iI(11739);
-     const Tr = II => II && !(0, sr.c)(ei.d.get("shopInfo")),
+     var WS = MO(12608),
+       fS = MO(4238),
+       NS = MO(12005);
+     const lS = OO => OO && !(0, WS.e)(LM.c.get("shopInfo")),
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3318-L3320` → after: `L3289-L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3289-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3289-L3291) · [Before (L3318-L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3318-L3320)

```diff
-         const II = "inGame" === (0, wI.o)(["gameState"]).gameState;
-         return (0, tr.i)("shopInfo", (() => {
-           (0, Sr.g)(Tr(II))
+         const OO = "inGame" === (0, kO.n)(["gameState"]).gameState;
+         return (0, fS.g)("shopInfo", (() => {
+           (0, NS.h)(lS(OO))
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3322` → after: `L3293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3293) · [Before (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3322)

```diff
-           (0, Sr.g)(Tr(II))
+           (0, NS.h)(lS(OO))
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3328` → after: `L3299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3299) · [Before (L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3328)

```diff
-         } = (0, rI.D)(), {
+         } = (0, SO.E)(), {
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3330-L3332` → after: `L3301-L3303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3301-L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3301-L3303) · [Before (L3330-L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3330-L3332)

```diff
-         } = (0, kI.o)();
-         (0, eI.E)();
-         const iI = (0, sJ.m)();
+         } = (0, gO.p)();
+         (0, zO.I)();
+         const MO = (0, qD.n)();
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3334` → after: `L3305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3305) · [Before (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3334)

```diff
-           const II = xI.b.register({
+           const OO = LO.c.register({
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3346` → after: `L3317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3317) · [Before (L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3346)

```diff
-               "inventory" !== xI.b.getActiveConsumerName() && mi.forgetSurface()
+               "inventory" !== LO.c.getActiveConsumerName() && SM.forgetSurface()
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3350` → after: `L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3321) · [Before (L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3350)

```diff
-               (0, eI.n)() && (0, QI.g)(JI) && JI.closest(ZJ) && (0, vI.l)() && (0, vI.s)(JI)
+               (0, zO.j)() && (0, oO.g)(DO) && DO.closest(ZD) && (0, bO.k)() && (0, bO.s)(DO)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3376` → after: `L3347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3347) · [Before (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3376)

```diff
-                   glyph: (0, uI.j)(II)
+                   glyph: (0, QO.i)(OO)
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3378` → after: `L3349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3349) · [Before (L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3378)

```diff
-                   children: II(`controller:${rI}`)
+                   children: OO(`controller:${SO}`)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3463` → after: `L3434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3434) · [Before (L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3463)

```diff
-         const iI = ((II, JI) => [...zr[II], JI ? Ur : Qr])(II, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
+         const MO = ((OO, DO) => [...tS[OO], DO ? BS : JS])(OO, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3506` → after: `L3477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3477) · [Before (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3506)

```diff
-         return 1 === pI.length ? pI : II
+         return 1 === TO.length ? TO : OO
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3508-L3509` → after: `L3479-L3480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3479-L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3479-L3480) · [Before (L3508-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3508-L3509)

```diff
-     var um = iI(12192),
-       xm = iI(12351);
+     var HH = MO(12455),
+       IH = MO(12624);
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3525` → after: `L3496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3496) · [Before (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3525)

```diff
-       em = ["gE", "nameTag"],
+       kH = ["pI", "nameTag"],
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3528` → after: `L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3499) · [Before (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3528)

```diff
-         return Jm(II.page, "chat" === II.kind ? xm.h.length : 0, JI)
+         return VS(OO.page, "chat" === OO.kind ? IH.f.length : 0, DO)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3541` → after: `L3512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3512) · [Before (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3541)

```diff
-         (0, oi.j)(II) ? (0, oi.d)().close(): (Jr.noteChosenStop(II), II.blur())
+         (0, WM.g)(OO) ? (0, WM.c)().close(): (VT.noteChosenStop(OO), OO.blur())
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3567` → after: `L3538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3538) · [Before (L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3567)

```diff
-             (0, QI.c)(JI.target, " ");
+             (0, oO.e)(DO.target, " ");
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3570` → after: `L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3541) · [Before (L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3570)

```diff
-             (0, QI.c)(JI.target, "\n");
+             (0, oO.e)(DO.target, "\n");
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3573` → after: `L3544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3544) · [Before (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3573)

```diff
-             (0, QI.j)(JI.target, -1);
+             (0, oO.h)(DO.target, -1);
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3576` → after: `L3547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3547) · [Before (L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3576)

```diff
-             (0, QI.j)(JI.target, 1);
+             (0, oO.h)(DO.target, 1);
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3606` → after: `L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3577) · [Before (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3606)

```diff
-             (0, oi.j)(JI.target) && (0, oi.d)().selectNextChannel()
+             (0, WM.g)(DO.target) && (0, WM.c)().selectNextChannel()
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3614` → after: `L3585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3585) · [Before (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3614)

```diff
-         this.host.hide(), (0, oi.j)(iI) ? (0, oi.d)().submit() : (Jr.noteChosenStop(iI), null === (II = (JI = (0, oi.g)(iI)).submit) || void 0 === II || II.call(JI), document.activeElement === iI && iI.blur())
+         this.host.hide(), (0, WM.g)(MO) ? (0, WM.c)().submit() : (VT.noteChosenStop(MO), null === (OO = (DO = (0, WM.d)(MO)).submit) || void 0 === OO || OO.call(DO), document.activeElement === MO && MO.blur())
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3628` → after: `L3599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3599) · [Before (L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3628)

```diff
-         (0, QI.c)(JI, Mm(II, iI, pI)), this.host.setState({
+         (0, oO.e)(DO, SH(OO, MO, TO)), this.host.setState({
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3638-L3639` → after: `L3609-L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3609-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3609-L3610) · [Before (L3638-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3638-L3639)

```diff
-           iI && (JI.setSelectionRange(0, JI.value.length), (0, QI.c)(JI, iI))
-         } else xm.j.claim(performance.now()) && (this.host.hide(), (0, oi.d)().sendLine(this.phraseTexts[II]))
+           MO && (DO.setSelectionRange(0, DO.value.length), (0, oO.e)(DO, MO))
+         } else IH.i.claim(performance.now()) && (this.host.hide(), (0, WM.c)().sendLine(this.phraseTexts[OO]))
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3642` → after: `L3613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3613) · [Before (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3642)

```diff
-     var Hm = iI(12222);
+     var zH = MO(12477);
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3653` → after: `L3624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3624) · [Before (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3653)

```diff
-         this.host = II, this.editor = JI, this.lastDirection = null, this.navRepeat = new PI.c((0, DI.d)(qm)), this.commandRepeats = new Map(Or.filter((II => {
+         this.host = OO, this.editor = DO, this.lastDirection = null, this.navRepeat = new EO.b((0, PO.b)(EH)), this.commandRepeats = new Map(hS.filter((OO => {
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3662` → after: `L3633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3633) · [Before (L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3662)

```diff
-           return [JI, (0, DI.d)(hm)]
+           return [DO, (0, PO.b)(PH)]
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3676` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3647) · [Before (L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3676)

```diff
-           const iI = (0, uI.j)(mI),
+           const MO = (0, QO.i)(HO),
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3680` → after: `L3651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3651) · [Before (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3680)

```diff
-         if (II.wasPressed((0, uI.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
+         if (OO.wasPressed((0, QO.i)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3688-L3690` → after: `L3659-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3659-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3659-L3661) · [Before (L3688-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3688-L3690)

```diff
-         if (II.wasPressed((0, uI.j)("keyboardClose"))) return void Lm(JI);
-         const pI = (0, uI.j)("keyboardType");
-         if (II.wasPressed(pI)) return xI.b.consumeButton(pI), void this.host.open(JI);
+         if (OO.wasPressed((0, QO.i)("keyboardClose"))) return void LH(DO);
+         const TO = (0, QO.i)("keyboardType");
+         if (OO.wasPressed(TO)) return LO.c.consumeButton(TO), void this.host.open(DO);
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3693-L3695` → after: `L3664-L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3664-L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3664-L3666) · [Before (L3693-L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3693-L3695)

```diff
-         if (this.lastDirection = rI, !mI || (0, oi.j)(JI)) return;
-         const EI = (null === (iI = (0, ep.f)()) || void 0 === iI ? void 0 : iI.root.contains(JI)) || null !== JI.closest(".EntireInventoryWrapper");
-         Lm(JI), EI && xI.b.handOffHeldInput()
+         if (this.lastDirection = SO, !HO || (0, WM.g)(DO)) return;
+         const IO = (null === (MO = (0, kT.g)()) || void 0 === MO ? void 0 : MO.root.contains(DO)) || null !== DO.closest(".EntireInventoryWrapper");
+         LH(DO), IO && LO.c.handOffHeldInput()
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3699` → after: `L3670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3670) · [Before (L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3699)

```diff
-         if ("Up" === II && 0 === JI.focus.row && "chat" === JI.kind) return (0, oi.d)().stepHistory(), void this.host.setState({
+         if ("Up" === OO && 0 === DO.focus.row && "chat" === DO.kind) return (0, WM.c)().stepHistory(), void this.host.setState({
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3731` → after: `L3702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3702) · [Before (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3731)

```diff
-         for (const JI of PI.x)
+         for (const DO of EO.y)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3733` → after: `L3704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3704) · [Before (L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3733)

```diff
-         return (0, PI.bb)((0, PI.h)(II.leftStick, (0, kI.i)().moveDeadzone))
+         return (0, EO.bb)((0, EO.k)(OO.leftStick, (0, gO.i)().moveDeadzone))
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3749` → after: `L3720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3720) · [Before (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3749)

```diff
-         JI && MI.p.Mx(Hm.d, II.visible)
+         DO && aO.k.kL(zH.e, OO.visible)
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3757` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3728) · [Before (L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3757)

```diff
-         const II = xI.b.register({
+         const OO = LO.c.register({
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3766` → after: `L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3737) · [Before (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3766)

```diff
-             wakePressActs: II => Km.includes(II) || !this.state.visible && II === (0, uI.j)("keyboardType")
+             wakePressActs: OO => XH.includes(OO) || !this.state.visible && OO === (0, QO.i)("keyboardType")
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3770` → after: `L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3741) · [Before (L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3770)

```diff
-             (0, QI.g)(JI) && (JI === this.pendingChatInput || (0, eI.n)() ? this.open(JI) : this.state.visible && JI !== this.state.target && (this.ownedField = null, this.hide()))
+             (0, oO.g)(DO) && (DO === this.pendingChatInput || (0, zO.j)() ? this.open(DO) : this.state.visible && DO !== this.state.target && (this.ownedField = null, this.hide()))
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3778` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3749) · [Before (L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3778)

```diff
-             II.isTrusted && this.state.visible && (II => !II.repeat && !ym.has(II.key) && !(0, um.b)(II.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(II.key))(II) && this.hide()
+             OO.isTrusted && this.state.visible && (OO => !OO.repeat && !pH.has(OO.key) && !(0, HH.e)(OO.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(OO.key))(OO) && this.hide()
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3787` → after: `L3758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3758) · [Before (L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3787)

```diff
-         const mI = MI.p.subscribe(Wr.c, (() => {
+         const HO = aO.k.subscribe(jS.c, (() => {
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3790` → after: `L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3761) · [Before (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3790)

```diff
-           EI = MI.p.subscribe(Hm.h, (II => {
+           IO = aO.k.subscribe(zH.h, (OO => {
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3794` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3765) · [Before (L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3794)

```diff
-           II(), document.removeEventListener("focusin", JI, !0), document.removeEventListener("focusout", iI, !0), window.removeEventListener("keydown", pI, !0), window.removeEventListener("resize", rI), MI.p.unsubscribe(mI), MI.p.unsubscribe(EI), this.clearPendingChat(), this.hi … [truncated]
+           OO(), document.removeEventListener("focusin", DO, !0), document.removeEventListener("focusout", MO, !0), window.removeEventListener("keydown", TO, !0), window.removeEventListener("resize", SO), aO.k.unsubscribe(HO), aO.k.unsubscribe(IO), this.clearPendingChat(), this.hi … [truncated]
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3798` → after: `L3769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3769) · [Before (L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3798)

```diff
-         const II = (0, oi.d)();
+         const OO = (0, WM.c)();
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3809` → after: `L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3780) · [Before (L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3809)

```diff
-         this.restoreInputMode(), (0, QI.n)(II), this.savedInputMode = II.getAttribute("inputmode"), II.setAttribute("inputmode", "none");
+         this.restoreInputMode(), (0, oO.l)(OO), this.savedInputMode = OO.getAttribute("inputmode"), OO.setAttribute("inputmode", "none");
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3814-L3815` → after: `L3785-L3786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3785-L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3785-L3786) · [Before (L3814-L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3814-L3815)

```diff
-           kind: (0, oi.j)(II) ? "chat" : null !== (JI = (0, oi.g)(II).kind) && void 0 !== JI ? JI : null,
-           accentsFirst: (pI = qr.i.get().getCurrentLanguageCode(), Br.has(pI)),
+           kind: (0, WM.g)(OO) ? "chat" : null !== (DO = (0, WM.d)(OO).kind) && void 0 !== DO ? DO : null,
+           accentsFirst: (TO = ES.d.get().getCurrentLanguageCode(), oS.has(TO)),
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3858-L3860` → after: `L3829-L3831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3829-L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3829-L3831) · [Before (L3858-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3858-L3860)

```diff
-     var nm = iI(12353),
-       Cm = iI(5678),
-       Fm = iI(1639);
+     var CH = MO(12627),
+       ZH = MO(5492),
+       KH = MO(1564);
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3878` → after: `L3849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3849) · [Before (L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3878)

```diff
-         gE: "controller:keyboardTargetBookTitle"
+         pI: "controller:keyboardTargetBookTitle"
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3910` → after: `L3881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3881) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3910)

```diff
-         } = (0, rI.D)(), iI = (() => {
+         } = (0, SO.E)(), MO = (() => {
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3915-L3916` → after: `L3886-L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3886-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3886-L3887) · [Before (L3915-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3915-L3916)

```diff
-         })(), pI = (0, eI.C)(), mI = (0, oI.useRef)(null);
-         (0, kI.o)(), (0, eI.E)(), (0, oI.useEffect)((() => {
+         })(), TO = (0, zO.F)(), HO = (0, lO.useRef)(null);
+         (0, gO.p)(), (0, zO.I)(), (0, lO.useEffect)((() => {
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3923` → after: `L3894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3894) · [Before (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3923)

```diff
-         const EI = (0, nm.t)(),
+         const IO = (0, CH.n)(),
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3926-L3927` → after: `L3897-L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3897-L3898) · [Before (L3926-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3926-L3927)

```diff
-         const wI = null !== (II = null === gI || void 0 === gI ? void 0 : gI.value) && void 0 !== II ? II : "",
-           MI = (0, xm.d)(wI, wI.startsWith("/") ? (0, Cm.e)() : [], xm.h.length),
+         const kO = null !== (OO = null === uO || void 0 === uO ? void 0 : uO.value) && void 0 !== OO ? OO : "",
+           aO = (0, IH.d)(kO, kO.startsWith("/") ? (0, ZH.h)() : [], IH.f.length),
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3929` → after: `L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3900) · [Before (L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3929)

```diff
-           PI = xI ? xm.h.map(((II, JI) => {
+           EO = LO ? IH.f.map(((OO, DO) => {
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3931` → after: `L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3902) · [Before (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3931)

```diff
-             return null !== (iI = MI[JI]) && void 0 !== iI ? iI : ""
+             return null !== (MO = aO[DO]) && void 0 !== MO ? MO : ""
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3973` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3944) · [Before (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3973)

```diff
-         return (0, tI.jsxs)(Fm.d, {
+         return (0, hO.jsxs)(KH.b, {
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3976` → after: `L3947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3947) · [Before (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3976)

```diff
-           className: sI()(oi.p, "top" === iI.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
+           className: qO()(WM.o, "top" === MO.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3981` → after: `L3952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3952) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L3981)

```diff
-             "--pad-keyboard-height": `${iI.maxHeightPx}px`
+             "--pad-keyboard-height": `${MO.maxHeightPx}px`
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4002` → after: `L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L3973) · [Before (L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4002)

```diff
-                   children: (0, tI.jsxs)(Fm.d, {
+                   children: (0, hO.jsxs)(KH.b, {
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4030` → after: `L4001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4001) · [Before (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4030)

```diff
-                       glyph: (0, uI.j)(EI)
+                       glyph: (0, QO.i)(IO)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4057-L4058` → after: `L4028-L4029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4028-L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4028-L4029) · [Before (L4057-L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4057-L4058)

```diff
-         } = (0, QI.r)(JI), MI = "password" === JI.type ? "\u2022".repeat(EI.length) : EI;
-         return (0, tI.jsxs)(Fm.d, {
+         } = (0, oO.n)(DO), aO = "password" === DO.type ? "\u2022".repeat(IO.length) : IO;
+         return (0, hO.jsxs)(KH.b, {
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4086-L4087` → after: `L4057-L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4057-L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4057-L4058) · [Before (L4086-L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4086-L4087)

```diff
-     var fm = iI(1928),
-       sm = iI(6454);
+     var YH = MO(1856),
+       WH = MO(6353);
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4090` → after: `L4061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4061) · [Before (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4090)

```diff
-         return JI.map(uI.j)
+         return DO.map(QO.i)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4110` → after: `L4075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4075) · [Before (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4110)

```diff
-         for (const iI of II)(0, zI.q)(iI) && JI.push(iI.getBoundingClientRect());
+         for (const MO of OO)(0, GO.r)(MO) && DO.push(MO.getBoundingClientRect());
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4115` → after: `L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4080) · [Before (L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4115)

```diff
-         const JI = (0, ep.f)(),
+         const DO = (0, kT.g)(),
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4121` → after: `L4086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4086) · [Before (L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4121)

```diff
-         if (((0, sm.h)(null === JI || void 0 === JI ? void 0 : JI.layer.kind, (0, sm.k)()) || pI) && iI.push(...Ym(document.querySelectorAll(dm.join(",")))), 0 === iI.length) return null;
+         if (((0, WH.j)(null === DO || void 0 === DO ? void 0 : DO.layer.kind, (0, WH.l)()) || TO) && MO.push(...hH(document.querySelectorAll(lH.join(",")))), 0 === MO.length) return null;
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4125` → after: `L4090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4090) · [Before (L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4125)

```diff
-         } = II.getBoundingClientRect(), EI = window.innerHeight - 8, gI = (0, sm.r)(EI, {
+         } = OO.getBoundingClientRect(), IO = window.innerHeight - 8, uO = (0, WH.o)(IO, {
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4133` → after: `L4098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4098) · [Before (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4133)

```diff
-           iI = II ? `${Math.round(window.innerHeight-II.getBoundingClientRect().top)}px` : "";
+           MO = OO ? `${Math.round(window.innerHeight-OO.getBoundingClientRect().top)}px` : "";
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4139` → after: `L4104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4104) · [Before (L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4139)

```diff
-         } = (0, rI.D)(), {
+         } = (0, SO.E)(), {
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4141-L4142` → after: `L4106-L4107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4106-L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4106-L4107) · [Before (L4141-L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4141-L4142)

```diff
-         } = (0, kI.o)(), iI = (0, eI.C)(), [pI, mI] = (0, oI.useState)(!1), [EI, MI] = (0, oI.useState)([]), [DI, LI] = (0, oI.useState)(null), XI = (0, oI.useRef)(null), HI = (0, oI.useRef)(null);
-         (0, Hr.d)(Hm.d, (II => {
+         } = (0, gO.p)(), MO = (0, zO.F)(), [TO, HO] = (0, lO.useState)(!1), [IO, aO] = (0, lO.useState)([]), [PO, xO] = (0, lO.useState)(null), XO = (0, lO.useRef)(null), pO = (0, lO.useRef)(null);
+         (0, zS.f)(zH.e, (OO => {
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4144` → after: `L4109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4109) · [Before (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4144)

```diff
-         })), (0, Hr.d)(sm.n, (() => {
+         })), (0, zS.f)(WH.n, (() => {
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4155-L4156` → after: `L4120-L4121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4120-L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4120-L4121) · [Before (L4155-L4156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4155-L4156)

```diff
-                 const JI = xI.b.getActiveConsumerName(),
-                   iI = (0, sm.e)();
+                 const DO = LO.c.getActiveConsumerName(),
+                   MO = (0, WH.g)();
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4158-L4159` → after: `L4123-L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4123-L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4123-L4124) · [Before (L4158-L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4158-L4159)

```diff
-                   const II = (0, uI.j)(iI),
-                     JI = "emoteWheel" === iI && "wheel" === (0, kI.i)().emoteButton || !(0, PI.C)(xI.b.getLastFrame().values, II) ? {
+                   const OO = (0, QO.i)(MO),
+                     DO = "emoteWheel" === MO && "wheel" === (0, gO.i)().emoteButton || !(0, EO.F)(LO.c.getLastFrame().values, OO) ? {
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4174-L4175` → after: `L4139-L4140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4139-L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4139-L4140) · [Before (L4174-L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4174-L4175)

```diff
-                 const pI = (0, ep.f)();
-                 if (!pI || "focus" !== JI && "cursor" !== JI) return (0, sm.b)(uI.j);
+                 const TO = (0, kT.g)();
+                 if (!TO || "focus" !== DO && "cursor" !== DO) return (0, WH.c)(QO.i);
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4181-L4182` → after: `L4146-L4147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4146-L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4146-L4147) · [Before (L4181-L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4181-L4182)

```diff
-                   EI = (0, OI.x)(pI.root),
-                   gI = EI ? !(0, zI.t)(EI) : Boolean(pI.layer.close),
+                   IO = (0, mO.A)(TO.root),
+                   uO = IO ? !(0, GO.w)(IO) : Boolean(TO.layer.close),
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4206` → after: `L4171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4171) · [Before (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4206)

```diff
-                 LI && (0, Wp.b)(LI) ? rI.push({
+                 xO && (0, jT.e)(xO) ? SO.push({
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4209` → after: `L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4174) · [Before (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4209)

```diff
-                 }) : LI && (0, OI.D)(LI) ? rI.push({
+                 }) : xO && (0, mO.H)(xO) ? SO.push({
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4222-L4231` → after: `L4187-L4200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4187-L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4187-L4200) · [Before (L4222-L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4222-L4231)

```diff
-                 return rp(pI.root) || !Yi(pI.root) && !mp(pI) ? HI && rI.push({
-                   glyphs: tm("menuTabPrevious", "menuTabNext"),
-                   labelKey: "controller:menusRows"
-                 }) : rI.push({
-                   glyphs: tm("menuTabPrevious", "menuTabNext"),
-                   labelKey: "controller:menusTabs"
-                 }), HI && (rI.push(...Sm("inventory", "controller:menusFriends")), XI || rI.push({
-                   glyphs: tm("menuSecondary"),
-                   labelKey: "controller:menusSearch"
-                 }), rI.push(...Sm("pause", ki.b ? "general:menu" : "controller:menusSettings")), rI.push(...Sm("leaderboard", "controller:menusNotifications"))), "inGame" === wI.d.get("gameState") && "popup" !== pI.layer.kind && (0, Mi.w)() && rI.push(...Tm()), rI.push({
+                 if (OT(TO.root) || !cM(TO.root) && !DT(TO) ? pO && SO.push({
+                     glyphs: fH("menuTabPrevious", "menuTabNext"),
+                     labelKey: "controller:menusRows"
+                   }) : SO.push({
+                     glyphs: fH("menuTabPrevious", "menuTabNext"),
+                     labelKey: "controller:menusTabs"
+                   }), pO && (SO.push(...NH("inventory", "controller:menusFriends")), XO || SO.push({
+                     glyphs: fH("menuSecondary"),
+                     labelKey: "controller:menusSearch"
+                   }), SO.push(...NH("pause", "general:menu")), SO.push(...NH("leaderboard", "controller:menusNotifications"))), "inGame" === kO.e.get("gameState") && "popup" !== TO.layer.kind && (0, kM.w)()) {
+                   const OO = (0, QM.j)(aM.i.stack()) && nM();
+                   SO.push(...NH("leaderboard", OO ? "controller:menusLobby" : "controller:menusClose"))
+                 }
+                 return SO.push({
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4237` → after: `L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4206) · [Before (L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4237)

```diff
-               pI = ((II, JI) => `${II.map((II=>`${II.glyphs.join("+")}:${II.labelKey}`)).join("|")}@${JI}`)(JI, iI);
+               TO = ((OO, DO) => `${OO.map((OO=>`${OO.glyphs.join("+")}:${OO.labelKey}`)).join("|")}@${DO}`)(DO, MO);
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4271-L4272` → after: `L4240-L4241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4240-L4241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4240-L4241) · [Before (L4271-L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4271-L4272)

```diff
-     var lm = iI(2424);
-     const zm = [zI.e, "label", "[data-pad-slider]"].join(","),
+     var BH = MO(2345);
+     const mH = [GO.d, "label", "[data-pad-slider]"].join(","),
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4279` → after: `L4248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4248) · [Before (L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4279)

```diff
-           const iI = document.documentElement.classList.contains(eI.u) ? JI[JI.length - 1] : void 0;
+           const MO = document.documentElement.classList.contains(zO.t) ? DO[DO.length - 1] : void 0;
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4307` → after: `L4276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4276) · [Before (L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4307)

```diff
-           })) && bI(iI, II, JI) ? iI : null
+           })) && YO(MO, OO, DO) ? MO : null
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4316` → after: `L4285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4285) · [Before (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4316)

```diff
-           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
+           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4322` → after: `L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4291) · [Before (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4322)

```diff
-           const II = xI.b.register({
+           const OO = LO.c.register({
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4331` → after: `L4300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4300) · [Before (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4331)

```diff
-               wakePressActs: II => (0, xI.e)(II) || II === (0, uI.j)("menuConfirm") && (0, OI.G)((0, eI.e)())
+               wakePressActs: OO => (0, LO.f)(OO) || OO === (0, QO.i)("menuConfirm") && (0, mO.J)((0, zO.d)())
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4333` → after: `L4302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4302) · [Before (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4333)

```diff
-             JI = (0, ep.g)((II => {
+             DO = (0, kT.h)((OO => {
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4337` → after: `L4306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4306) · [Before (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4337)

```diff
-             iI = MI.p.subscribe("appManagerUpdated|activeInputDevice", (II => {
+             MO = aO.k.subscribe("appManagerUpdated|activeInputDevice", (OO => {
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4341` → after: `L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4310) · [Before (L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4341)

```diff
-             II(), JI(), MI.p.unsubscribe(iI), this.deactivate()
+             OO(), DO(), aO.k.unsubscribe(MO), this.deactivate()
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4348` → after: `L4317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4317) · [Before (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4348)

```diff
-           return this.active && !this.hidden && (0, eI.n)()
+           return this.active && !this.hidden && (0, zO.j)()
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4357` → after: `L4326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4326) · [Before (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4357)

```diff
-           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Mx()
+           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.kL()
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4378` → after: `L4347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4347) · [Before (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4378)

```diff
-           }, this.Mx())
+           }, this.kL())
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4381` → after: `L4350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4350) · [Before (L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4381)

```diff
-           const JI = (0, ep.f)();
+           const DO = (0, kT.g)();
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4385-L4388` → after: `L4354-L4357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4354-L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4354-L4357) · [Before (L4385-L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4385-L4388)

```diff
-           const iI = II.wokeDevice ? (0, eI.e)() : null;
-           if (iI && this.jumpTo(iI), !(0, eI.n)()) return void this.hide();
-           const pI = (0, uI.j)("menuToggleCursor");
-           if (II.wasPressed(pI)) return xI.b.consumeButton(pI), void yp(this.getHandoff(null));
+           const MO = OO.wokeDevice ? (0, zO.d)() : null;
+           if (MO && this.jumpTo(MO), !(0, zO.j)()) return void this.hide();
+           const TO = (0, QO.i)("menuToggleCursor");
+           if (OO.wasPressed(TO)) return LO.c.consumeButton(TO), void pT(this.getHandoff(null));
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4390-L4393` → after: `L4359-L4362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4359-L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4359-L4362) · [Before (L4390-L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4390-L4393)

```diff
-           const rI = (0, uI.j)("menuConfirm"),
-             mI = (0, uI.j)("menuSecondary");
-           if (II.wasPressed((0, uI.j)("menuBack"))) return (0, OI.l)(JI.root) || (0, OI.f)(JI.root) || (0, ep.d)(), void this.Mx();
-           if (wp(null, II, JI)) return II.wasReleased(rI) && this.press && (this.updateHit(!1), this.updateConfirm(II, rI)), void this.Mx();
+           const SO = (0, QO.i)("menuConfirm"),
+             HO = (0, QO.i)("menuSecondary");
+           if (OO.wasPressed((0, QO.i)("menuBack"))) return (0, mO.m)(DO.root) || (0, mO.f)(DO.root) || (0, kT.c)(), void this.kL();
+           if (ST(null, OO, DO)) return OO.wasReleased(SO) && this.press && (this.updateHit(!1), this.updateConfirm(OO, SO)), void this.kL();
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4407` → after: `L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4376) · [Before (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4407)

```diff
-               const iI = (0, PI.h)(II, hI(JI));
+               const MO = (0, EO.k)(OO, CO(DO));
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4413` → after: `L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4382) · [Before (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4413)

```diff
-             if (!wI && !yI(II.rightStick) && !JI && !iI && !II.wokeDevice) return void this.Mx();
+             if (!kO && !UO(OO.rightStick) && !DO && !MO && !OO.wokeDevice) return void this.kL();
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4416` → after: `L4385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4385) · [Before (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4416)

```diff
-             }, II.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Mx()
+             }, OO.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.kL()
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4434` → after: `L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4403) · [Before (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4434)

```diff
-           (DI || LI || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(DI), this.updateConfirm(II, rI), this.updateSecondary(II, mI), this.updateScroll(II, JI), this.Mx()
+           (PO || xO || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(PO), this.updateConfirm(OO, SO), this.updateSecondary(OO, HO), this.updateScroll(OO, DO), this.kL()
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4440` → after: `L4409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4409) · [Before (L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4440)

```diff
-               key: (0, ep.k)(II.layer),
+               key: (0, kT.o)(OO.layer),
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4460` → after: `L4429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4429) · [Before (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4460)

```diff
-           const pI = null !== iI && void 0 !== iI ? iI : Jr.pickInitial(JI.root, {
+           const TO = null !== MO && void 0 !== MO ? MO : VT.pickInitial(DO.root, {
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4475` → after: `L4444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4444) · [Before (L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4475)

```diff
-             pI = iI && II.order <= this.layerOrder ? iI : Jr.getLayerStartPoint(II.root);
+             TO = MO && OO.order <= this.layerOrder ? MO : VT.getLayerStartPoint(OO.root);
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4482` → after: `L4451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4451) · [Before (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4482)

```diff
-             element: null !== (JI = this.interactive) && void 0 !== JI ? JI : this.findDraggedSliderNearby(),
+             element: null !== (DO = this.interactive) && void 0 !== DO ? DO : this.findDraggedSliderNearby(),
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4493` → after: `L4462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4462) · [Before (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4493)

```diff
-           return iI >= JI.top - 40 && iI <= JI.bottom + 40 ? II : null
+           return MO >= DO.top - 40 && MO <= DO.bottom + 40 ? OO : null
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4497-L4498` → after: `L4466-L4467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4466-L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4466-L4467) · [Before (L4497-L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4497-L4498)

```diff
-           const JI = PI.x.find((JI => II.wasPressed(JI)));
-           return !!JI && (iI = this.getHandoff(JI), qp = Dp(iI), Xp = null, hp.lock(), xI.b.handOffHeldInput(), !0);
+           const DO = EO.y.find((DO => OO.wasPressed(DO)));
+           return !!DO && (MO = this.getHandoff(DO), ET = QT(MO), gT = null, PT.lock(), LO.c.handOffHeldInput(), !0);
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4512` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4481) · [Before (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4512)

```diff
-           const iI = (0, kI.i)().cursorMagnetism && !(0, lm.g)(II) && !II.closest("[data-pad-slider]"),
+           const MO = (0, gO.i)().cursorMagnetism && !(0, BH.d)(OO) && !OO.closest("[data-pad-slider]"),
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4526` → after: `L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4495) · [Before (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4526)

```diff
-             pI = iI && !(0, XI.p)(iI) && (II => {
+             TO = MO && !(0, XO.o)(MO) && (OO => {
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4528` → after: `L4497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4497) · [Before (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4528)

```diff
-               const iI = (0, ep.f)();
+               const MO = (0, kT.g)();
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4530` → after: `L4499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4499) · [Before (L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4530)

```diff
-             })(iI) ? iI : null;
+             })(MO) ? MO : null;
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4535-L4536` → after: `L4504-L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4504-L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4504-L4505) · [Before (L4535-L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4535-L4536)

```diff
-               const II = null !== (iI = null === (pI = JI.parentElement) || void 0 === pI ? void 0 : pI.closest("[data-pad-focusable]")) && void 0 !== iI ? iI : JI;
-               return (0, zI.t)(II) ? {
+               const OO = null !== (MO = null === (TO = DO.parentElement) || void 0 === TO ? void 0 : TO.closest("[data-pad-focusable]")) && void 0 !== MO ? MO : DO;
+               return (0, GO.w)(OO) ? {
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4570` → after: `L4539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4539) · [Before (L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4570)

```diff
-           if (!II || (0, OI.D)(II)) return {
+           if (!OO || (0, mO.H)(OO)) return {
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4573` → after: `L4542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4542) · [Before (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4573)

```diff
-           const JI = (0, Wp.b)(II),
+           const DO = (0, jT.e)(OO),
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4579` → after: `L4548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4548) · [Before (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4579)

```diff
-           } : ((0, OI.v)(II, this.getPoint()), {
+           } : ((0, mO.u)(OO, this.getPoint()), {
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4608-L4609` → after: `L4577-L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4577-L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4577-L4578) · [Before (L4608-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4608-L4609)

```diff
-             const II = null !== mI && void 0 !== mI ? mI : iI.target.isConnected ? iI.target : null;
-             II && (0, OI.w)(II, rI);
+             const OO = null !== HO && void 0 !== HO ? HO : MO.target.isConnected ? MO.target : null;
+             OO && (0, mO.y)(OO, SO);
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4615` → after: `L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4584) · [Before (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4615)

```diff
-             JI && (Jr.noteCursorActivation(JI), (0, XI.d)(JI, new MouseEvent("click", (0, OI.Q)(rI, 0, 0))), (0, OI.j)(JI), (0, OI.M)(JI) && (0, OI.K)(JI))
+             DO && (VT.noteCursorActivation(DO), (0, XO.e)(DO, new MouseEvent("click", (0, mO.R)(SO, 0, 0))), (0, mO.i)(DO), (0, mO.O)(DO) && (0, mO.L)(DO))
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4620-L4621` → after: `L4589-L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4589-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4589-L4590) · [Before (L4620-L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4620-L4621)

```diff
-           const pI = null !== (II = null === (JI = this.hit) || void 0 === JI ? void 0 : JI.closest("[data-pad-repeat]")) && void 0 !== II ? II : null;
-           this.repeatStop = pI, this.repeatKey = null !== (iI = null === pI || void 0 === pI ? void 0 : pI.getAttribute("data-pad-repeat")) && void 0 !== iI ? iI : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
+           const TO = null !== (OO = null === (DO = this.hit) || void 0 === DO ? void 0 : DO.closest("[data-pad-repeat]")) && void 0 !== OO ? OO : null;
+           this.repeatStop = TO, this.repeatKey = null !== (MO = null === TO || void 0 === TO ? void 0 : TO.getAttribute("data-pad-repeat")) && void 0 !== MO ? MO : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4627` → after: `L4596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4596) · [Before (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4627)

```diff
-           II.isConnected && !(0, zI.t)(II) && II.getAttribute("data-pad-repeat") === this.repeatKey && JI && II.contains(JI) ? II.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Jr.noteCursorActivation(II), (0, XI.d … [truncated]
+           OO.isConnected && !(0, GO.w)(OO) && OO.getAttribute("data-pad-repeat") === this.repeatKey && DO && OO.contains(DO) ? OO.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, VT.noteCursorActivation(OO), (0, XO.e … [truncated]
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4633` → after: `L4602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4602) · [Before (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4633)

```diff
-           "slider" === II.kind && II.adjuster.endDrag(), "pointer" === II.kind && II.target.isConnected && (0, OI.w)(II.target, this.getPoint())
+           "slider" === OO.kind && OO.adjuster.endDrag(), "pointer" === OO.kind && OO.target.isConnected && (0, mO.y)(OO.target, this.getPoint())
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4639` → after: `L4608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4608) · [Before (L4639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4639)

```diff
-           II.wasPressed(JI) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !II.isHeld(JI) && (this.secondaryArmed = !1, II.wasReleased(JI) && this.hit && (0, OI.p)(this.hit, this.getPoint(), 2))
+           OO.wasPressed(DO) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !OO.isHeld(DO) && (this.secondaryArmed = !1, OO.wasReleased(DO) && this.hit && (0, mO.q)(this.hit, this.getPoint(), 2))
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4687` → after: `L4656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4656) · [Before (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4687)

```diff
-           JI = (0, eI.C)();
+           DO = (0, zO.F)();
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4707` → after: `L4676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4676) · [Before (L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4707)

```diff
-                 return null !== JI && void 0 !== JI && JI.isConnected ? JI : null
+                 return null !== DO && void 0 !== DO && DO.isConnected ? DO : null
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4710` → after: `L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4679) · [Before (L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4710)

```diff
-               const gI = null !== (JI = null === rI || void 0 === rI ? void 0 : rI.closest("[data-pad-reticle-box]")) && void 0 !== JI ? JI : rI;
+               const uO = null !== (DO = null === SO || void 0 === SO ? void 0 : SO.closest("[data-pad-reticle-box]")) && void 0 !== DO ? DO : SO;
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4745` → after: `L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4714) · [Before (L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4745)

```diff
-         II.style.transform = `translate3d(${JI.x}px, ${JI.y}px, 0)`, II.classList.toggle("Visible", JI.visible), II.classList.toggle("Pressed", JI.pressed)
+         OO.style.transform = `translate3d(${DO.x}px, ${DO.y}px, 0)`, OO.classList.toggle("Visible", DO.visible), OO.classList.toggle("Pressed", DO.pressed)
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4778` → after: `L4747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4747) · [Before (L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4778)

```diff
-             return (0, ep.h)({
+             return (0, kT.k)({
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4789` → after: `L4758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4758) · [Before (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4789)

```diff
-                     return null !== (iI = [...II.querySelectorAll("button")].find((II => !II.matches(".fc-cta-consent")))) && void 0 !== iI ? iI : null
+                     return null !== (MO = [...OO.querySelectorAll("button")].find((OO => !OO.matches(".fc-cta-consent")))) && void 0 !== MO ? MO : null
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4807-L4808` → after: `L4776-L4777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4776-L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4776-L4777) · [Before (L4807-L4808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4807-L4808)

```diff
-           iI = EI.e.onFrame((() => {
-             const II = (0, eI.n)() ? (0, ep.f)() : null,
+           MO = IO.g.onFrame((() => {
+             const OO = (0, zO.j)() ? (0, kT.g)() : null,
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4821` → after: `L4790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4790) · [Before (L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4821)

```diff
-           const II = (0, XI.l)(document.body),
+           const OO = (0, XO.k)(document.body),
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4831` → after: `L4800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4800) · [Before (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4831)

```diff
-         } = (0, kI.o)(), JI = (0, fm.D)() && II;
+         } = (0, gO.p)(), DO = (0, YH.u)() && OO;
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4840-L4843` → after: `L4809-L4812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4809-L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4809-L4812) · [Before (L4840-L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4840-L4843)

```diff
-     var kE = iI(12358),
-       eE = iI(12385),
-       PE = iI(12363);
-     iI(12420);
+     var HI = MO(12632),
+       II = MO(12667),
+       uI = MO(12642);
+     MO(12711);
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4852` → after: `L4821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4821) · [Before (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4852)

```diff
-           gI((0, PE.D)(II, JI, EI.current))
+           uO((0, uI.G)(OO, DO, IO.current))
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4854-L4856` → after: `L4823-L4825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4823-L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4823-L4825) · [Before (L4854-L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4854-L4856)

```diff
-         return (0, oI.useLayoutEffect)((() => (JI(iI), (0, sm.t)(II, iI), MI.p.Mx(sm.n), () => {
-           JI(!1), (0, sm.t)(II, !1), MI.p.Mx(sm.n)
-         })), [iI, II, JI]), (0, Hr.d)("appManagerUpdated|activeInputDevice", (II => {
+         return (0, lO.useLayoutEffect)((() => (DO(MO), (0, WH.t)(OO, MO), aO.k.kL(WH.n), () => {
+           DO(!1), (0, WH.t)(OO, !1), aO.k.kL(WH.n)
+         })), [MO, OO, DO]), (0, zS.f)("appManagerUpdated|activeInputDevice", (OO => {
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4858` → after: `L4827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4827) · [Before (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4858)

```diff
-         })), (0, Hr.d)("appManagerUpdated|gameState", (II => {
+         })), (0, zS.f)("appManagerUpdated|gameState", (OO => {
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4860` → after: `L4829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4829) · [Before (L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4860)

```diff
-         })), (0, Hr.d)("appManagerUpdated|menuStack", (() => {
+         })), (0, zS.f)("appManagerUpdated|menuStack", (() => {
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4889-L4890` → after: `L4858-L4859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4858-L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4858-L4859) · [Before (L4889-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4889-L4890)

```diff
-               width: 2 * PE.s + "rem",
-               height: 2 * PE.s + "rem"
+               width: 2 * uI.t + "rem",
+               height: 2 * uI.t + "rem"
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4894` → after: `L4863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4863) · [Before (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4894)

```diff
-               viewBox: `0 0 ${PE.m} ${PE.m}`,
+               viewBox: `0 0 ${uI.p} ${uI.p}`,
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4896` → after: `L4865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4865) · [Before (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4896)

```diff
-                 d: (0, PE.u)(II, iI, PE.d, PE.h, PE.i),
+                 d: (0, uI.x)(OO, MO, uI.i, uI.l, uI.o),
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4904-L4906` → after: `L4873-L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4873-L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4873-L4875) · [Before (L4904-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4904-L4906)

```diff
-                 cx: PE.d,
-                 cy: PE.d,
-                 r: PE.i
+                 cx: uI.i,
+                 cy: uI.i,
+                 r: uI.o
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4909-L4911` → after: `L4878-L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4878-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4878-L4880) · [Before (L4909-L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4909-L4911)

```diff
-                 cx: PE.d,
-                 cy: PE.d,
-                 r: PE.h
+                 cx: uI.i,
+                 cy: uI.i,
+                 r: uI.l
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4914` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4883) · [Before (L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4914)

```diff
-                 d: (0, PE.u)(pI, iI, PE.d, PE.h, PE.i)
+                 d: (0, uI.x)(TO, MO, uI.i, uI.l, uI.o)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4917` → after: `L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4886) · [Before (L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4917)

```diff
-               const JI = (0, PE.y)(II, iI);
+               const DO = (0, uI.C)(OO, MO);
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4923-L4924` → after: `L4892-L4893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4892-L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4892-L4893) · [Before (L4923-L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4923-L4924)

```diff
-                   left: `calc(50% + ${PE.b*Math.cos(JI)}rem)`,
-                   top: `calc(50% + ${PE.b*Math.sin(JI)}rem)`
+                   left: `calc(50% + ${uI.e*Math.cos(DO)}rem)`,
+                   top: `calc(50% + ${uI.e*Math.sin(DO)}rem)`
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4937` → after: `L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4906) · [Before (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4937)

```diff
-       XE = xm.h.length,
+       QI = IH.f.length,
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4941-L4944` → after: `L4910-L4913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4910-L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4910-L4913) · [Before (L4941-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4941-L4944)

```diff
-         } = (0, rI.D)(), JI = DE("chat", si.r), iI = (0, nm.t)(), pI = (0, nm.s)(), mI = II => void 0 !== pI[xm.h[II]];
-         return (0, Hr.d)(si.o, (() => {
-           JI.open || (0, kE.g)() || (0, eE.r)() || "inGame" !== wI.d.get("gameState") || (0, Mi.v)() || !(0, oi.d)() || JI.show()
-         })), (0, Hr.d)(si.h, (II => {
+         } = (0, SO.E)(), DO = kI("chat", NM.p), MO = (0, CH.n)(), TO = (0, CH.k)(), HO = OO => void 0 !== TO[IH.f[OO]];
+         return (0, zS.f)(NM.o, (() => {
+           DO.open || (0, HI.g)() || (0, II.r)() || "inGame" !== kO.e.get("gameState") || (0, kM.v)() || !(0, WM.c)() || DO.show()
+         })), (0, zS.f)(NM.g, (OO => {
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4946` → after: `L4915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4915) · [Before (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4946)

```diff
-         })), (0, Hr.d)(si.n, (() => {
+         })), (0, zS.f)(NM.m, (() => {
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4950-L4951` → after: `L4919-L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4919-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4919-L4920) · [Before (L4950-L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4950-L4951)

```diff
-           null !== pI ? xm.j.claim(performance.now()) && (JI.close(), null === (II = (0, oi.d)()) || void 0 === II || II.sendLine(iI[pI])) : JI.close()
-         })), (0, Hr.d)(si.k, JI.close), JI.open ? (0, tI.jsx)(LE, {
+           null !== TO ? IH.i.claim(performance.now()) && (DO.close(), null === (OO = (0, WM.c)()) || void 0 === OO || OO.sendLine(MO[TO])) : DO.close()
+         })), (0, zS.f)(NM.k, DO.close), DO.open ? (0, hO.jsx)(aI, {
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4967-L4970` → after: `L4936-L4939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4936-L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4936-L4939) · [Before (L4967-L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4967-L4970)

```diff
-         } = (0, rI.D)(), JI = DE("actionButton", eE.t), [iI, pI] = (0, oI.useState)([]);
-         if ((0, Hr.d)(eE.l, (II => {
-             JI.open || (0, kE.g)() || (0, si.e)() || "inGame" !== wI.d.get("gameState") || (0, Mi.v)() || (pI(II), JI.show())
-           })), (0, Hr.d)(eE.c, (II => {
+         } = (0, SO.E)(), DO = kI("actionButton", II.t), [MO, TO] = (0, lO.useState)([]);
+         if ((0, zS.f)(II.m, (OO => {
+             DO.open || (0, HI.g)() || (0, NM.c)() || "inGame" !== kO.e.get("gameState") || (0, kM.v)() || (TO(OO), DO.show())
+           })), (0, zS.f)(II.d, (OO => {
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4972` → after: `L4941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4941) · [Before (L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4972)

```diff
-           })), (0, Hr.d)(eE.h, (() => {
+           })), (0, zS.f)(II.i, (() => {
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4975-L4976` → after: `L4944-L4945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4944-L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4944-L4945) · [Before (L4975-L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4975-L4976)

```diff
-             JI.close(), null !== II && MI.p.Mx(eE.n, iI[II])
-           })), (0, Hr.d)(eE.g, JI.close), !JI.open) return null;
+             DO.close(), null !== OO && aO.k.kL(II.n, MO[OO])
+           })), (0, zS.f)(II.g, DO.close), !DO.open) return null;
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4994` → after: `L4963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4963) · [Before (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4994)

```diff
-     var hE = iI(114);
+     var zI = MO(96);
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4997-L4998` → after: `L4966-L4967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4966-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4966-L4967) · [Before (L4997-L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L4997-L4998)

```diff
-         const iI = (0, XI.l)(document.getElementById("root")),
-           pI = (0, eI.i)(),
+         const MO = (0, XO.k)(document.getElementById("root")),
+           TO = (0, zO.f)(),
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5000` → after: `L4969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4969) · [Before (L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5000)

```diff
-             const II = [MI.p.subscribe(rr.f, (() => {
+             const OO = [aO.k.subscribe(nT.g, (() => {
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5002` → after: `L4971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4971) · [Before (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5002)

```diff
-               })), MI.p.subscribe("damagedByOtherPlayer", (0, pr.j)((() => {
+               })), aO.k.subscribe("damagedByOtherPlayer", (0, GT.h)((() => {
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5004` → after: `L4973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4973) · [Before (L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5004)

```diff
-               }))), MI.p.subscribe("yourAttackHit", (0, pr.j)((II => {
+               }))), aO.k.subscribe("yourAttackHit", (0, GT.h)((OO => {
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5010` → after: `L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4979) · [Before (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5010)

```diff
-               JI = EI.e.onActivePadChanged((II => {
+               DO = IO.g.onActivePadChanged((OO => {
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5014` → after: `L4983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4983) · [Before (L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5014)

```diff
-               for (const JI of II) MI.p.unsubscribe(JI);
+               for (const DO of OO) aO.k.unsubscribe(DO);
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5023-L5024` → after: `L4992-L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4992-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4992-L4993) · [Before (L5023-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5023-L5024)

```diff
-                 const II = kr.k.getItem(Dr);
-                 return "string" === typeof II ? II : null
+                 const OO = uS.i.getItem(QS);
+                 return "string" === typeof OO ? OO : null
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5027` → after: `L4996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4996) · [Before (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5027)

```diff
-                 kr.k.setItem(Dr, II)
+                 uS.i.setItem(QS, OO)
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5029` → after: `L4998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L4998) · [Before (L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5029)

```diff
-               isPadActive: eI.n,
+               isPadActive: zO.j,
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5032` → after: `L5001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5001) · [Before (L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5032)

```diff
-                 return null !== (II = null === (JI = EI.e.getActivePad()) || void 0 === JI ? void 0 : JI.family) && void 0 !== II ? II : null
+                 return null !== (OO = null === (DO = IO.g.getActivePad()) || void 0 === DO ? void 0 : DO.family) && void 0 !== OO ? OO : null
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5035-L5036` → after: `L5004-L5005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5004-L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5004-L5005) · [Before (L5035-L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5035-L5036)

```diff
-               getInputType: xr.b,
-               qx: ur.logControllerUsedToGtag
+               getInputType: IS.c,
+               xL: HS.logControllerUsedToGtag
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5045` → after: `L5014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5014) · [Before (L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5045)

```diff
-               rI = MI.p.subscribe("appManagerUpdated|activeInputDevice", (() => {
+               SO = aO.k.subscribe("appManagerUpdated|activeInputDevice", (() => {
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5052` → after: `L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5021) · [Before (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5052)

```diff
-               MI.p.unsubscribe(rI), mI(), null !== iI && clearTimeout(iI)
+               aO.k.unsubscribe(SO), HO(), null !== MO && clearTimeout(MO)
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5055` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5024) · [Before (L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5055)

```diff
-           gI = EI.e.onFrame(((II, JI, iI) => {
+           uO = IO.g.onFrame(((OO, DO, MO) => {
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5057` → after: `L5026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5026) · [Before (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5057)

```diff
-             xI.b.dispatch(II, JI, pI)
+             LO.c.dispatch(OO, DO, TO)
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5059-L5060` → after: `L5028-L5029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5028-L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5028-L5029) · [Before (L5059-L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5059-L5060)

```diff
-         let uI = null !== (II = null === (JI = EI.e.getActivePad()) || void 0 === JI ? void 0 : JI.family) && void 0 !== II ? II : null;
-         const PI = EI.e.onActivePadChanged((II => {
+         let QO = null !== (OO = null === (DO = IO.g.getActivePad()) || void 0 === DO ? void 0 : DO.family) && void 0 !== OO ? OO : null;
+         const EO = IO.g.onActivePadChanged((OO => {
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5062-L5063` → after: `L5031-L5032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5031-L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5031-L5032) · [Before (L5062-L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5062-L5063)

```diff
-             (xI.b.reset(), (0, eI.y)(), MI.p.Mx(EI.d, II), (null !== (JI = null === II || void 0 === II ? void 0 : II.family) && void 0 !== JI ? JI : null) !== uI) && (uI = null !== (iI = null === II || void 0 === II ? void 0 : II.family) && void 0 !== iI ? iI : null, MI.p.Mx(kI. … [truncated]
-             !II && (0, eI.n)() && (0, eI.B)(wI.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
+             (LO.c.reset(), (0, zO.x)(), aO.k.kL(IO.c, OO), (null !== (DO = null === OO || void 0 === OO ? void 0 : OO.family) && void 0 !== DO ? DO : null) !== QO) && (QO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.family) && void 0 !== MO ? MO : null, aO.k.kL(gO. … [truncated]
+             !OO && (0, zO.j)() && (0, zO.B)(kO.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5066` → after: `L5035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5035) · [Before (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5066)

```diff
-             "visible" !== document.visibilityState && xI.b.clear()
+             "visible" !== document.visibilityState && LO.c.clear()
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5069` → after: `L5038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5038) · [Before (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5069)

```diff
-             xI.b.clear()
+             LO.c.clear()
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5071` → after: `L5040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5040) · [Before (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5071)

```diff
-         document.addEventListener("visibilitychange", DI), window.addEventListener("blur", LI), EI.e.start(), (0, Mr.n)();
+         document.addEventListener("visibilitychange", PO), window.addEventListener("blur", xO), IO.g.start(), (0, SS.l)();
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5074` → after: `L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5043) · [Before (L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5074)

```diff
-           iI(), pI(), rI(), mI(), gI(), PI(), document.removeEventListener("visibilitychange", DI), window.removeEventListener("blur", LI), EI.e.stop(), null === HI || void 0 === HI || HI()
+           MO(), TO(), SO(), HO(), uO(), EO(), document.removeEventListener("visibilitychange", PO), window.removeEventListener("blur", xO), IO.g.stop(), null === pO || void 0 === pO || pO()
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5081-L5082` → after: `L5050-L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5050-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5050-L5051) · [Before (L5081-L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5081-L5082)

```diff
-     var yE = iI(11732),
-       cE = iI(12428);
+     var xI = MO(11996),
+       XI = MO(12715);
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5084` → after: `L5053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5053) · [Before (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5084)

```diff
-       CE = II => `${cE.i}${(0,kI.k)()}/${II}`,
+       wI = OO => `${XI.e}${(0,gO.k)()}/${OO}`,
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5086-L5088` → after: `L5055-L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5055-L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5055-L5057) · [Before (L5086-L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5086-L5088)

```diff
-         if (!(0, cE.g)(II)) return null;
-         const [JI, iI] = II.slice(cE.i.length).split("/");
-         return (0, yE.c)(JI) && nE.has(iI) ? (0, Mr.f)(JI, iI) : null
+         if (!(0, XI.d)(OO)) return null;
+         const [DO, MO] = OO.slice(XI.e.length).split("/");
+         return (0, xI.f)(DO) && pI.has(MO) ? (0, SS.g)(DO, MO) : null
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5090` → after: `L5059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5059) · [Before (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5090)

```diff
-     var NE = iI(12436);
+     var ZI = MO(12719);
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5094` → after: `L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5063) · [Before (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5094)

```diff
-         } = (0, rI.D)(), JI = (0, eI.C)(), {
+         } = (0, SO.E)(), DO = (0, zO.F)(), {
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5097` → after: `L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5066) · [Before (L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5097)

```diff
-         } = (0, wI.o)(["gameState", "isUiHidden"]), {
+         } = (0, kO.n)(["gameState", "isUiHidden"]), {
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5100-L5101` → after: `L5069-L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5069-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5069-L5070) · [Before (L5100-L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5100-L5101)

```diff
-         } = (0, kI.o)(), [gI, MI] = (0, oI.useState)(NE.e);
-         return (0, Hr.d)(Wr.q, MI), JI && !pI && "inGame" === iI && gI ? (0, tI.jsxs)("div", {
+         } = (0, gO.p)(), [uO, aO] = (0, lO.useState)(ZI.d);
+         return (0, zS.f)(jS.p, aO), DO && !TO && "inGame" === MO && uO ? (0, hO.jsxs)("div", {
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5104` → after: `L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5073) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5104)

```diff
-             glyph: (0, uI.j)("toggle" === EI ? "sneak" : "sneakToggle")
+             glyph: (0, QO.i)("toggle" === IO ? "sneak" : "sneakToggle")
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5154` → after: `L5123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5123) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5154)

```diff
-               mI.style.transform = `translate3d(${Math.round(EI)}px, ${Math.round(gI)}px, 0)`, mI.style.visibility = "visible"
+               HO.style.transform = `translate3d(${Math.round(IO)}px, ${Math.round(uO)}px, 0)`, HO.style.visibility = "visible"
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5171-L5176` → after: `L5140-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5140-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5140-L5145) · [Before (L5171-L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5171-L5176)

```diff
-     var WE = iI(1908),
-       GE = iI(12442),
-       jE = iI(2008),
-       oE = iI(4429),
-       fE = iI(12451),
-       sE = iI(12454);
+     var AI = MO(1844),
+       RI = MO(12726),
+       jI = MO(1940),
+       eI = MO(4272),
+       yI = MO(12731),
+       iI = MO(12736);
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5198` → after: `L5167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5167) · [Before (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5198)

```diff
-         } = (0, rI.D)(), JI = (0, eI.C)(), iI = (0, GE.c)(), pI = (0, tr.m)("_tasks"), mI = (0, tr.m)("_availableLeaderboards");
+         } = (0, SO.E)(), DO = (0, zO.F)(), MO = (0, RI.c)(), TO = (0, fS.i)("_tasks"), HO = (0, fS.i)("_availableLeaderboards");
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5211` → after: `L5180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5180) · [Before (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5211)

```diff
-           canInvite: (0, oE.d)()
+           canInvite: (0, eI.b)()
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5219` → after: `L5188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5188) · [Before (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5219)

```diff
-             } = tE[JI], rI = "leave" === JI ? jE.Q : jE.g;
+             } = YI[DO], SO = "leave" === DO ? jI.R : jI.f;
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5226` → after: `L5195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5195) · [Before (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5226)

```diff
-                       return MI.p.Mx(sE.l), void ui.b.openPage(wi.r.SHOP);
+                       return aO.k.kL(iI.l), void aM.i.openPage(uM.s.SHOP);
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5228` → after: `L5197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5197) · [Before (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5228)

```diff
-                       return void ui.b.toggleDialog("retentionFeatures");
+                       return void aM.i.toggleDialog("retentionFeatures");
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5230` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5199) · [Before (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5230)

```diff
-                       return void(0, oE.i)();
+                       return void(0, eI.g)();
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5238` → after: `L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5207) · [Before (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5238)

```diff
-                 children: [(0, tI.jsx)(WE.d, {
+                 children: [(0, hO.jsx)(AI.b, {
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5248-L5249` → after: `L5217-L5218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5217-L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5217-L5218) · [Before (L5248-L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5248-L5249)

```diff
-     var TE = iI(2651);
-     const dE = PI.t,
+     var fI = MO(2573);
+     const NI = EO.x,
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5254` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5223) · [Before (L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5254)

```diff
-         this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(PI.M).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
+         this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(EO.Q).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5279` → after: `L5248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5248) · [Before (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5279)

```diff
-           continues: (0, eI.m)(II)
+           continues: (0, zO.h)(OO)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5292-L5293` → after: `L5261-L5262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5261-L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5261-L5262) · [Before (L5292-L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5292-L5293)

```diff
-         const rI = (0, PI.p)(II.values, this.previousHeld),
-           mI = null === iI ? -1 : (0, PI.k)(iI),
+         const SO = (0, EO.r)(OO.values, this.previousHeld),
+           HO = null === MO ? -1 : (0, EO.o)(MO),
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5314` → after: `L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5283) · [Before (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5314)

```diff
-     const RE = new Set([...TE.j, ...TE.F]),
+     const hI = new Set([...fI.l, ...fI.D]),
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5318` → after: `L5287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5287) · [Before (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5318)

```diff
-       })(II, TE.B, RE),
+       })(OO, fI.w, hI),
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5326` → after: `L5295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5295) · [Before (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5326)

```diff
-             } = pI.onKeyDown(II, !(0, eI.G)(II) || (0, ir.k)() || (0, Mi.v)(), QE(II.code));
+             } = TO.onKeyDown(OO, !(0, zO.M)(OO) || (0, bT.j)() || (0, kM.v)(), rI(OO.code));
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5336-L5337` → after: `L5305-L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5305-L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5305-L5306) · [Before (L5336-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5336-L5337)

```diff
-         const wI = EI.e.onFrame((II => {
-             const rI = xI.b.getActiveConsumerName(),
+         const kO = IO.g.onFrame((OO => {
+             const SO = LO.c.getActiveConsumerName(),
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5339` → after: `L5308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5308) · [Before (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5339)

```diff
-               EI = mI ? (0, uI.j)("menuBack") : null,
+               IO = HO ? (0, QO.i)("menuBack") : null,
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5345` → after: `L5314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5314) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5345)

```diff
-               } = pI.onPadFrame(II, gI, EI, (0, eI.q)(II));
+               } = TO.onPadFrame(OO, uO, IO, (0, zO.n)(OO));
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5348` → after: `L5317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5317) · [Before (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5348)

```diff
-               xI.b.consumeAllHeld(pI.consumeLeavesMoveStick() ? II : null)
+               LO.c.consumeAllHeld(TO.consumeLeavesMoveStick() ? OO : null)
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5352` → after: `L5321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5321) · [Before (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5352)

```diff
-           MI = (0, ir.o)(`pressToContinue:${II}`, (() => pI.blocksGameplay()));
+           aO = (0, bT.m)(`pressToContinue:${OO}`, (() => TO.blocksGameplay()));
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5362-L5365` → after: `L5331-L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5331-L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5331-L5334) · [Before (L5362-L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5362-L5365)

```diff
-     var lE = iI(9932),
-       vE = iI(6457),
-       zE = iI(5349),
-       BE = iI(11734);
+     var JI = MO(10125),
+       BI = MO(6362),
+       mI = MO(5173),
+       FI = MO(12002);
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5385` → after: `L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5354) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5385)

```diff
-         } = (0, rI.D)();
+         } = (0, SO.E)();
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5399` → after: `L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5368) · [Before (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5399)

```diff
-             }), (0, tI.jsx)(zE.e, {
+             }), (0, hO.jsx)(mI.d, {
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5419-L5420` → after: `L5388-L5389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5388-L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5388-L5389) · [Before (L5419-L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5419-L5420)

```diff
-         const mI = (0, kI.o)();
-         return (0, tI.jsx)(lE.j, {
+         const HO = (0, gO.p)();
+         return (0, hO.jsx)(JI.g, {
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5430` → after: `L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5399) · [Before (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5430)

```diff
-               [JI]: (0, BE.v)(II, pI)
+               [DO]: (0, FI.y)(OO, TO)
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5435-L5436` → after: `L5404-L5405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5404-L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5404-L5405) · [Before (L5435-L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5435-L5436)

```diff
-     var pg = iI(12463),
-       rg = iI(12468);
+     var VI = MO(12744),
+       bI = MO(12746);
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5439-L5440` → after: `L5408-L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5408-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5408-L5409) · [Before (L5439-L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5439-L5440)

```diff
-         const [JI] = [...II.controllers].sort(((II, JI) => rg.p[II] - rg.p[JI]));
-         return rg.l[JI]
+         const [DO] = [...OO.controllers].sort(((OO, DO) => bI.o[OO] - bI.o[DO]));
+         return bI.m[DO]
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5443` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5412) · [Before (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5443)

```diff
-         (0, pg.e)().allowPhoneMotion().catch((JI => {
+         (0, VI.b)().allowPhoneMotion().catch((DO => {
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5459` → after: `L5428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5428) · [Before (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5459)

```diff
-         } = (0, rI.D)(), [pI, mI] = (0, oI.useState)(null), EI = `${JI.controllers.join(",")}|${JI.phoneMotion}`;
+         } = (0, SO.E)(), [TO, HO] = (0, lO.useState)(null), IO = `${DO.controllers.join(",")}|${DO.phoneMotion}`;
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5464` → after: `L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5433) · [Before (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5464)

```diff
-           (0, pg.e)().connectController().then((II => {
+           (0, VI.b)().connectController().then((OO => {
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5481` → after: `L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5450) · [Before (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5481)

```diff
-               }), (0, tI.jsx)(jE.g, {
+               }), (0, hO.jsx)(jI.f, {
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5495` → after: `L5464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5464) · [Before (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5495)

```diff
-             }), (0, tI.jsx)(jE.g, {
+             }), (0, hO.jsx)(jI.f, {
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5514` → after: `L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5483) · [Before (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5514)

```diff
-         } = (0, rI.D)(), JI = (0, kI.o)(), iI = (0, pg.g)(), pI = (0, eI.E)(), mI = !iI.hidSupported && iI.phoneSupported && !iI.padConnected, EI = (iI.hidSupported || iI.phoneSupported) && !mI, gI = (0, uI.j)("pause");
+         } = (0, SO.E)(), DO = (0, gO.p)(), MO = (0, VI.e)(), TO = (0, zO.I)(), HO = !MO.hidSupported && MO.phoneSupported && !MO.padConnected, IO = (MO.hidSupported || MO.phoneSupported) && !HO, uO = (0, QO.i)("pause");
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5524` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5493) · [Before (L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5524)

```diff
-           }), EI && (0, tI.jsx)(lE.e, {
+           }), IO && (0, hO.jsx)(JI.b, {
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5534` → after: `L5503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5503) · [Before (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5534)

```diff
-               const rI = (0, pg.e)(),
+               const SO = (0, VI.b)(),
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5550-L5551` → after: `L5519-L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5519-L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5519-L5520) · [Before (L5550-L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5550-L5551)

```diff
-               range: BE.N,
-               format: BE.F
+               range: FI.P,
+               format: FI.I
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5554` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5523) · [Before (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5554)

```diff
-               hint: "aiming" === JI.gyroActivation && (0, tI.jsx)(vE.d, {
+               hint: "aiming" === DO.gyroActivation && (0, hO.jsx)(BI.e, {
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5558` → after: `L5527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5527) · [Before (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5558)

```diff
-                 glyph: (0, uI.j)("use")
+                 glyph: (0, QO.i)("use")
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5560` → after: `L5529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5529) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5560)

```diff
-               options: BE.L,
+               options: FI.M,
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5570` → after: `L5539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5539) · [Before (L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5570)

```diff
-               options: BE.t.filter((II => II !== gI || II === JI.gyroButton)).map((II => ({
+               options: FI.s.filter((OO => OO !== uO || OO === DO.gyroButton)).map((OO => ({
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5584` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5553) · [Before (L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5584)

```diff
-     var xg = iI(2253);
+     var Su = MO(2160);
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5588` → after: `L5557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5557) · [Before (L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5588)

```diff
-       } = (0, rI.D)(), JI = (0, kI.o)(), iI = (0, eI.E)();
+       } = (0, SO.E)(), DO = (0, gO.p)(), MO = (0, zO.I)();
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5592` → after: `L5561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5561) · [Before (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5592)

```diff
-         }), (0, tI.jsx)(lE.e, {
+         }), (0, hO.jsx)(JI.b, {
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5594` → after: `L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5563) · [Before (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5594)

```diff
-           checked: (0, uI.I)(JI.swapConfirmBack, iI),
+           checked: (0, QO.G)(DO.swapConfirmBack, MO),
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5597-L5598` → after: `L5566-L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5566-L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5566-L5567) · [Before (L5597-L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5597-L5598)

```diff
-               swapConfirmBack: II === (0, uI.I)(null, iI) ? null : II
-             }), xg.k.showMessage({
+               swapConfirmBack: OO === (0, QO.G)(null, MO) ? null : OO
+             }), Su.g.showMessage({
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5606` → after: `L5575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5575) · [Before (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5606)

```diff
-           options: BE.q,
+           options: FI.r,
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5616` → after: `L5585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5585) · [Before (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5616)

```diff
-           options: BE.kb,
+           options: FI.rb,
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5626` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5595) · [Before (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5626)

```diff
-           options: BE.C,
+           options: FI.F,
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5636` → after: `L5605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5605) · [Before (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5636)

```diff
-           options: BE.m,
+           options: FI.n,
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5643` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5612) · [Before (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5643)

```diff
-         }), (0, tI.jsx)(lE.e, {
+         }), (0, hO.jsx)(JI.b, {
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5655` → after: `L5624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5624) · [Before (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5655)

```diff
-     var eg = iI(12477);
+     var Iu = MO(12755);
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5675` → after: `L5644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5644) · [Before (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5675)

```diff
-       }(xI.b),
+       }(LO.c),
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5710-L5711` → after: `L5679-L5680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5679-L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5679-L5680) · [Before (L5710-L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5710-L5711)

```diff
-         } = (0, rI.D)();
-         if ("fixed" === JI.kind) return (0, tI.jsx)(Fm.d, {
+         } = (0, SO.E)();
+         if ("fixed" === DO.kind) return (0, hO.jsx)(KH.b, {
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5727` → after: `L5696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5696) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5727)

```diff
-                     glyph: "move" === JI.stick ? (0, uI.s)() : (0, uI.p)()
+                     glyph: "move" === DO.stick ? (0, QO.t)() : (0, QO.r)()
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5736-L5737` → after: `L5705-L5706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5705-L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5705-L5706) · [Before (L5736-L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5736-L5737)

```diff
-         } = JI, xI = (0, uI.j)(MI), kI = (0, uI.n)(MI), eI = xI !== kI && (0, uI.d)(MI, kI);
-         return (0, tI.jsxs)(Fm.d, {
+         } = DO, LO = (0, QO.i)(aO), gO = (0, QO.m)(aO), zO = LO !== gO && (0, QO.d)(aO, gO);
+         return (0, hO.jsxs)(KH.b, {
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5747` → after: `L5716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5716) · [Before (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5747)

```diff
-               children: wI(BE.g[MI])
+               children: kO(FI.f[aO])
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5768` → after: `L5737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5737) · [Before (L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5768)

```diff
-                   children: (0, tI.jsx)(WE.d, {
+                   children: (0, hO.jsx)(AI.b, {
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5792-L5793` → after: `L5761-L5762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5761-L5762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5761-L5762) · [Before (L5792-L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5792-L5793)

```diff
-                 children: (0, tI.jsx)(vE.d, {
-                   text: wI((0, uI.d)(MI, (0, uI.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
+                 children: (0, hO.jsx)(BI.e, {
+                   text: kO((0, QO.d)(aO, (0, QO.i)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5796` → after: `L5765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5765) · [Before (L5796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5796)

```diff
-                   glyph: (0, uI.j)("menuBack")
+                   glyph: (0, QO.i)("menuBack")
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5802` → after: `L5771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5771) · [Before (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5802)

```diff
-             children: (0, tI.jsx)(vE.d, {
+             children: (0, hO.jsx)(BI.e, {
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5804` → after: `L5773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5773) · [Before (L5804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5804)

```diff
-                 action: wI(BE.g[II]),
+                 action: kO(FI.f[OO]),
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5807` → after: `L5776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5776) · [Before (L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5807)

```diff
-               glyph: (0, uI.j)(II)
+               glyph: (0, QO.i)(OO)
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5812` → after: `L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5781) · [Before (L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5812)

```diff
-               animationDuration: `${BE.u}ms`
+               animationDuration: `${FI.u}ms`
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5824-L5825` → after: `L5793-L5794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5793-L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5793-L5794) · [Before (L5824-L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5824-L5825)

```diff
-         } = (0, rI.D)(), pI = (0, kI.o)();
-         (0, eI.E)();
+         } = (0, SO.E)(), TO = (0, gO.p)();
+         (0, zO.I)();
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5830` → after: `L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5799) · [Before (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5830)

```diff
-             (0, uI.E)(II, JI);
+             (0, QO.C)(OO, DO);
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5839-L5840` → after: `L5808-L5809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5808-L5809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5808-L5809) · [Before (L5839-L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5839-L5840)

```diff
-               const rI = (0, uI.j)("menuBack"),
-                 mI = new BE.b(rI, (0, uI.j)("menuConfirm"), (II => (0, uI.d)(iI, II)));
+               const SO = (0, QO.i)("menuBack"),
+                 HO = new FI.c(SO, (0, QO.i)("menuConfirm"), (OO => (0, QO.d)(MO, OO)));
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5847` → after: `L5816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5816) · [Before (L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5847)

```diff
-                       isDown: II => (0, PI.C)(pI.frame.values, II)
+                       isDown: OO => (0, EO.F)(TO.frame.values, OO)
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5849` → after: `L5818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5818) · [Before (L5849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5849)

```diff
-                   null === (gI = II.current) || void 0 === gI || gI.style.setProperty("width", 100 * mI.getBindHoldProgress(wI) + "%"), MI && ("bind" === MI.kind ? (xI.b.consumeButton(MI.button), JI(iI, MI.button)) : xI.b.consumeButton(rI), EI())
+                   null === (uO = OO.current) || void 0 === uO || uO.style.setProperty("width", 100 * HO.getBindHoldProgress(kO) + "%"), aO && ("bind" === aO.kind ? (LO.c.consumeButton(aO.button), DO(MO, aO.button)) : LO.c.consumeButton(SO), IO())
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5866` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5835) · [Before (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5866)

```diff
-           }), BE.ib);
+           }), FI.nb);
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5880` → after: `L5849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5849) · [Before (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5880)

```diff
-           }), (0, tI.jsx)(jE.Q, {
+           }), (0, hO.jsx)(jI.R, {
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5884` → after: `L5853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5853) · [Before (L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5884)

```diff
-               LI(null), gI(null), (0, uI.H)()
+               xO(null), uO(null), (0, QO.D)()
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5887` → after: `L5856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5856) · [Before (L5887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5887)

```diff
-           }), JI, BE.cb.map(((II, JI) => (0, tI.jsx)(eg.d, {
+           }), DO, FI.eb.map(((OO, DO) => (0, hO.jsx)(Iu.c, {
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5909` → after: `L5878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5878) · [Before (L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5909)

```diff
-         } = (0, rI.D)();
+         } = (0, SO.E)();
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5954-L5957` → after: `L5923-L5926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5923-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5923-L5926) · [Before (L5954-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5954-L5957)

```diff
-         } = (0, rI.D)(), JI = (() => {
-           const [II, JI] = (0, oI.useState)((() => EI.e.getActivePad()));
-           return (0, Hr.d)(EI.d, (() => {
-             JI(EI.e.getActivePad())
+         } = (0, SO.E)(), DO = (() => {
+           const [OO, DO] = (0, lO.useState)((() => IO.g.getActivePad()));
+           return (0, zS.f)(IO.c, (() => {
+             DO(IO.g.getActivePad())
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5959` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5928) · [Before (L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5959)

```diff
-         })(), iI = Zg((0, kI.o)()), pI = (0, oI.useRef)(null), mI = (0, oI.useRef)(null), gI = (0, oI.useRef)([]), wI = (0, oI.useRef)(null), MI = (0, oI.useRef)(null), [eI, DI] = (II => {
+         })(), MO = Eu((0, gO.p)()), TO = (0, lO.useRef)(null), HO = (0, lO.useRef)(null), uO = (0, lO.useRef)([]), kO = (0, lO.useRef)(null), aO = (0, lO.useRef)(null), [zO, PO] = (OO => {
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5961-L5962` → after: `L5930-L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5930-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5930-L5931) · [Before (L5961-L5962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5961-L5962)

```diff
-             const JI = (0, uI.j)("menuBack"),
-               pI = new BE.d;
+             const DO = (0, QO.i)("menuBack"),
+               TO = new FI.e;
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5970` → after: `L5939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5939) · [Before (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5970)

```diff
-                 null === (mI = II.current) || void 0 === mI || mI.style.setProperty("width", 100 * EI + "%"), EI >= 1 && (xI.b.consumeButton(JI), rI())
+                 null === (HO = OO.current) || void 0 === HO || HO.style.setProperty("width", 100 * IO + "%"), IO >= 1 && (LO.c.consumeButton(DO), SO())
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5981-L5982` → after: `L5950-L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5950-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5950-L5951) · [Before (L5981-L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5981-L5982)

```diff
-             for (const iI of PI.Q) {
-               const JI = (0, PI.k)(iI),
+             for (const MO of EO.R) {
+               const DO = (0, EO.o)(MO),
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5986` → after: `L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5955) · [Before (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5986)

```diff
-               pI.classList.toggle("Pressed", rI >= PI.t), (0, PI.D)(JI) && pI.style.setProperty("--trigger-fill", `${Math.round(100*rI)}%`)
+               TO.classList.toggle("Pressed", SO >= EO.x), (0, EO.J)(DO) && TO.style.setProperty("--trigger-fill", `${Math.round(100*SO)}%`)
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5989` → after: `L5958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5958) · [Before (L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5989)

```diff
-             hg(wI.current, II.leftStick, JI.left.deadzone, II.values[(0, PI.k)("LS")] >= PI.t), hg(MI.current, II.rightStick, JI.right.deadzone, II.values[(0, PI.k)("RS")] >= PI.t)
+             zu(kO.current, OO.leftStick, DO.left.deadzone, OO.values[(0, EO.o)("LS")] >= EO.x), zu(aO.current, OO.rightStick, DO.right.deadzone, OO.values[(0, EO.o)("RS")] >= EO.x)
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5991` → after: `L5960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5960) · [Before (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L5991)

```diff
-           return JI || II((0, PI.r)()), EI.e.onFrame(II)
+           return DO || OO((0, EO.v)()), IO.g.onFrame(OO)
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6000` → after: `L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5969) · [Before (L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L6000)

```diff
-         const LI = BE.Y.find((II => II.value === (null === JI || void 0 === JI ? void 0 : JI.family)));
+         const xO = FI.ab.find((OO => OO.value === (null === DO || void 0 === DO ? void 0 : DO.family)));
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6020` → after: `L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L5989) · [Before (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L6020)

```diff
-             }), (JI || eI) && (0, tI.jsx)(jE.g, {
+             }), (DO || zO) && (0, hO.jsx)(jI.f, {
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6032` → after: `L6001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L6001) · [Before (L6032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L6032)

```diff
-             children: [(0, tI.jsx)(vE.d, {
+             children: [(0, hO.jsx)(BI.e, {
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6036` → after: `L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L6005) · [Before (L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L6036)

```diff
-               glyph: (0, uI.j)("menuBack")
+               glyph: (0, QO.i)("menuBack")
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6049-L6051` → after: `L6018-L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6018-L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L6018-L6020) · [Before (L6049-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L6049-L6051)

```diff
-               children: PI.Q.map((II => {
-                 const iI = (0, PI.k)(II);
-                 return (0, tI.jsx)(Fm.d, {
+               children: EO.R.map((OO => {
+                 const MO = (0, EO.o)(OO);
+                 return (0, hO.jsx)(KH.b, {
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6056` → after: `L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L6025) · [Before (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L6056)

```diff
-                   className: (0, PI.D)(iI) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
+                   className: (0, EO.J)(MO) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6074` → after: `L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L6043) · [Before (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L6074)

```diff
-         } = (0, rI.D)(), JI = (0, kI.o)(), [iI, pI] = (0, oI.useState)(!1);
+         } = (0, SO.E)(), DO = (0, gO.p)(), [MO, TO] = (0, lO.useState)(!1);
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6079` → after: `L6048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L6048) · [Before (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L6079)

```diff
-           }), BE.ib);
+           }), FI.nb);
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6090-L6091` → after: `L6059-L6060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6059-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L6059-L6060) · [Before (L6090-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L6090-L6091)

```diff
-             range: BE.gb,
-             format: BE.I
+             range: FI.hb,
+             format: FI.K
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6095-L6096` → after: `L6064-L6065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6064-L6065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L6064-L6065) · [Before (L6095-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L6095-L6096)

```diff
-             range: BE.gb,
-             format: BE.I
+             range: FI.hb,
+             format: FI.K
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6100-L6101` → after: `L6069-L6070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6069-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L6069-L6070) · [Before (L6100-L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L6100-L6101)

```diff
-             range: BE.k,
-             format: BE.I
+             range: FI.j,
+             format: FI.K
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6105` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L6074) · [Before (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L6105)

```diff
-             options: BE.W,
+             options: FI.X,
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6112` → after: `L6081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/controller.js#L6081) · [Before (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/controller.js#L6112)

```diff
-           }), (0, tI.jsx)(lE.e, {
+           }), (0, hO.jsx)(JI.b, {
```
