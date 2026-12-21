# Changed — Bundle Modifications Report (Part 008 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `8 / 73` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L77` → after: `L119-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L119-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L119-L195) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L77)

```diff
-       return (kk / Yk).toFixed(1)
+       var mE;
+       let {
+         onRenamed: XE,
+         passEscape: LE = !1,
+         autoFocus: ME = !1
+       } = EE;
+       const {
+         t: eE
+       } = (0, pE.F)(), {
+         userContext: AE
+       } = (0, DE.d)(), [PE, oE] = (0, uE.useState)(null !== (mE = AE.getPlayerName()) && void 0 !== mE ? mE : ""), [JE, TE] = (0, uE.useState)(null), [yE, bE] = (0, uE.useState)(!1), HE = (0, uE.useRef)(null), hE = (0, uE.useRef)(XE);
+       hE.current = XE;
+       const jE = (0, uE.useRef)(!0);
+ 
+       function zE(EE) {
+         EE !== PE && ((0, OE.l)(EE) ? (EE = (0, OE.p)(EE), TE(eE("homePage:nameCharacters"))) : TE(null), HE.current && (HE.current.value = EE), oE(EE))
+ ... (61 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L80` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L198) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L80)

```diff
-   41625: (kk, Rk, jk) => {
+   38382: (EE, mE, XE) => {
```

#### 13. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L82-L87` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L200-L201) · [Before (L82-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L82-L87)

```diff
-       e: () => Qk,
-       i: () => ck,
-       k: () => Tk,
-       o: () => wk,
-       s: () => yk,
-       t: () => Uk
+       b: () => IE,
+       e: () => CE
```

#### 14. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L89-L99` → after: `L203-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L203-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L203-L209) · [Before (L89-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L89-L99)

```diff
-     var rk = jk(933);
-     const Yk = 32 * jk(41349).d,
-       Qk = 6144,
-       wk = 4608,
-       Tk = 512,
-       ck = function() {
-         const kk = Ck(rk.e.maxChunkHorizAddDistance + 1, rk.e.maxChunkVertAddDistance + 1);
-         let Rk = kk;
-         for (; Ak(Rk) < kk;) Rk++;
-         return Rk
-       }();
+     var uE = XE(1530),
+       OE = XE(129),
+       pE = XE(7252),
+       lE = XE(1441),
+       UE = XE(1991),
+       DE = XE(1897),
+       qE = XE(1412);
```

#### 15. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L102` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L212) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L102)

```diff
-       return Math.floor(Yk * kk / Qk)
+       return OE.featureFlags.useLogin && (null !== EE.loggedInInfo || EE.isLoggedIn())
```

#### 16. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L106-L114` → after: `L216-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L216-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L216-L236) · [Before (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L106-L114)

```diff
-       const Rk = Ak(kk);
-       let jk = rk.e.maxChunkHorizAddDistance,
-         Yk = rk.e.maxChunkVertAddDistance;
-       if (Ck(jk + 1, Yk + 1) <= Rk) return null;
-       for (; Ck(jk + 1, Yk + 1) > Rk && (jk > 0 || Yk > 0);) jk > Yk ? jk-- : Yk--;
-       return {
-         horizontal: jk,
-         vertical: Yk
-       }
+       let {
+         className: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, uE.F)(), {
+         userContext: OE
+       } = (0, lE.d)();
+       return CE(OE) ? (0, qE.jsxs)(UE.P, {
+         onClick: () => {
+           (0, pE.d)(OE.whamm)
+         },
+         analyticsClick: {
+           id: "auth.sign_out",
+           value: OE.type
+         },
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L118` → after: `L269-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L269-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L269-L290) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L118)

```diff
-       return kk - Math.floor(kk / 6)
+       let {
+         status: mE,
+         shownName: XE,
+         onRetry: uE
+       } = EE;
+       const {
+         t: OE
+       } = (0, HE.F)();
+       return (0, zE.jsxs)("div", {
+         className: "PlayerProfileCentredMessage PlayerProfileError",
+         children: [(0, zE.jsx)(hE.d, {
+           name: "face-dizzy"
+         }), (0, zE.jsx)("div", {
+           className: "PlayerProfileErrorText",
+           children: "notFound" === mE ? OE("socialBar:playerNotFound", {
+             playerName: XE
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L121-L128` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L296-L297) · [Before (L121-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L121-L128)

```diff
-     function Ck(kk, Rk) {
-       const jk = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Rk >= 2 && kk >= 2.5,
-         rk = Math.max(kk, Rk);
-       let Yk = 0;
-       for (let Qk = -rk; Qk <= rk; Qk++)
-         for (let wk = -rk; wk <= rk; wk++)
-           for (let Tk = -rk; Tk <= rk; Tk++) Ek(kk, Rk, Qk, jk && 1 === Math.abs(wk) ? 0 : wk, Tk) && Yk++;
-       return Yk
+     function RE(EE, mE, XE) {
+       return iE.b.setProfileVisibility(EE, mE, XE)
```

#### 19. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L131-L133` → after: `L306-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L306-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L306-L344) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L131-L133)

```diff
-     function Ek(kk, Rk, jk, rk, Yk) {
-       const Qk = jk * jk + Yk * Yk;
-       return kk === Rk ? Qk + rk * rk <= kk * kk : kk > Rk ? Math.abs(rk) <= Rk && Qk + rk * rk <= kk * kk : Qk <= kk * kk && Qk + rk * rk <= Rk * Rk
+     function NE(EE) {
+       let {
+         player: mE,
+         isEditing: XE,
+         onEdit: uE,
+         onClose: OE,
+         onRenamed: pE
+       } = EE;
+       const {
+         t: lE
+       } = (0, HE.F)();
+       if (XE) return (0, zE.jsxs)("div", {
+         className: "PlayerProfileNameEditor",
+         children: [(0, zE.jsx)(xE.d, {
+           onRenamed: pE,
+           passEscape: !0,
+ ... (23 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L135-L152` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L346-L349) · [Before (L135-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L135-L152)

```diff
-   },
-   41631: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => ak,
-       i: () => Sk,
-       l: () => Ik,
-       m: () => nk,
-       p: () => Ek
-     });
-     var rk = jk(41349),
-       Yk = jk(41625);
-     const Qk = 64 * rk.b,
-       wk = 40 * rk.d,
-       Tk = 36 * rk.d,
-       ck = 20 * rk.d,
-       yk = 2 * rk.d,
- ... (2 more removed lines; see GitHub link above)
+     var FE = XE(1394),
+       wE = XE(4124),
+       GE = XE(38375),
+       vE = XE(2219);
```

#### 21. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L155` → after: `L352-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L352-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L352-L377) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L155)

```diff
-       return "footprint" !== kk && "gcPressure" !== kk
+       let {
+         previewRef: mE,
+         onClosed: XE
+       } = EE;
+       const {
+         t: OE
+       } = (0, HE.F)(), {
+         userContext: pE
+       } = (0, LE.d)(), lE = (0, FE.i)(), UE = (0, uE.useRef)(null);
+       return (0, uE.useEffect)((() => {
+         var EE;
+         const uE = UE.current;
+         !lE && uE && (UE.current = null, null !== (EE = mE.current) && void 0 !== EE && EE.isReady() && mE.current.setAllCosmetics(pE.getPlayerCosmetics()), uE.whenSaved().then((EE => {
+           "saved" === EE ? XE() : "failed" === EE && vE.g.showMessage({
+             translationKey: "homePage:saveOutfitFailed"
+           })
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L159` → after: `L385-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L385-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L385-L514) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L159)

```diff
-       return Ck(kk) ? "wasm memory was refused" : "gcPressure" === kk ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+       let {
+         mode: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, HE.F)(), [OE, pE] = (0, uE.useState)(!1);
+       return "prominent" === mE ? (0, zE.jsxs)(rE.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         className: "PlayerProfileLogin PlayerProfileLoginProminent",
+         children: [(0, zE.jsxs)("div", {
+           className: "PlayerProfileLoginHeadline",
+           children: [(0, zE.jsx)(hE.d, {
+             name: "triangle-exclamation",
+             className: "PlayerProfileLoginHeadlineIcon"
+ ... (114 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L168-L169` → after: `L518-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L518-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L518-L540) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L168-L169)

```diff
-       const Rk = bk + (0, Yk.s)(kk) + kk * Bk;
-       return Math.ceil((2 * Dk + Rk) / Qk) * Qk
+       let {
+         icon: mE,
+         label: XE,
+         value: uE,
+         tone: OE
+       } = EE;
+       return (0, zE.jsxs)(rE.e, {
+         level: 3,
+         className: `PlayerProfileStat PlayerProfileStat--${OE}`,
+         children: [(0, zE.jsx)(hE.d, {
+           name: mE,
+           className: "PlayerProfileStatIcon"
+         }), (0, zE.jsxs)("div", {
+           className: "PlayerProfileStatText",
+           children: [(0, zE.jsx)("div", {
+             className: "PlayerProfileStatLabel SmallTextLight",
+ ... (7 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L171-L179` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L542) · [Before (L171-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L171-L179)

```diff
-     Ik(Yk.e), rk.d, rk.d, rk.d;
-     const dk = {
-         targetBytes: wk,
-         leastBytes: ck
-       },
-       lk = {
-         targetBytes: Tk,
-         leastBytes: ck
-       };
+     var Cm = XE(5145);
```

#### 25. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L182` → after: `L545-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L545-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L545-L590) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L182)

```diff
-       return kk >= Yk.e ? dk : lk
+       var mE;
+       let {
+         profile: XE
+       } = EE;
+       const {
+         t: uE,
+         selectedLanguage: OE
+       } = (0, HE.F)();
+       let pE = uE("homePage:profileUnknown");
+       if (XE.lastOnline) {
+         const EE = (0, HE.q)(OE.code, "homePage:profileTimeAgo");
+         pE = uE("homePage:profileTimeAgo", {
+           time: (0, aE.O)(EE, XE.lastOnline, Date.now())
+         })
+       }
+       let lE = uE("homePage:profileUnknown");
+ ... (30 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L184` → after: `L592-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L592-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L592-L629) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L184)

```diff
-     const qk = 2 * Qk;
+     var cm = XE(6525);
+ 
+     function Lm(EE) {
+       let {
+         releasedGames: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, HE.F)();
+       return (0, zE.jsxs)("div", {
+         className: "PlayerProfileGames",
+         children: [(0, zE.jsx)("div", {
+           className: "PlayerProfileSectionTitle SmallTextBold",
+           children: XE("homePage:profileReleasedGames")
+         }), 0 === mE.length && (0, zE.jsx)("div", {
+           className: "PlayerProfileNoGames",
+ ... (22 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L187` → after: `L632-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L632-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L632-L644) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L187)

```diff
-       return kk + Rk + qk > jk
+       const uE = [];
+       for (let OE = XE - (0, em.q)(XE); OE + em.d > mE; OE -= em.d) {
+         const pE = [];
+         for (let uE = OE; uE < OE + em.d; uE++) pE.push(uE < mE || uE > XE ? null : {
+           day: uE,
+           played: EE.has(uE)
+         });
+         uE.push({
+           start: OE,
+           days: pE
+         })
+       }
+       return uE
```

#### 28. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L190-L193` → after: `L647-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L647-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L647-L649) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L190-L193)

```diff
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? kk => {
-         requestIdleCallback(kk)
-       } : null
+       anyone: "homePage:profileVisibilityAnyone",
+       friends: "homePage:profileVisibilityFriends",
+       self: "homePage:profileVisibilitySelf"
```

#### 29. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L195-L207` → after: `L651-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L651-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L651-L917) · [Before (L195-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L195-L207)

```diff
-     class ak {
-       constructor(kk, Rk, jk) {
-         let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kk;
-         this.memory = kk, this.readPeakStoredChunks = Rk, this.onError = jk, this.clock = rk, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(kk, Rk, jk) {
-         this.shedding = {
-           shed: kk,
-           lA: Rk,
-           readDistanceInUse: jk
+ 
+     function bm(EE) {
+       return EE instanceof HTMLElement && void 0 !== EE.dataset.day ? {
+         element: EE,
+         day: Number(EE.dataset.day)
+       } : null
+     }
+     const Hm = (0, uE.memo)((function(EE) {
+         var mE, XE, OE, pE;
+         let {
+           playDays: lE,
+           hidden: UE,
+           extraPlayedDay: DE,
+           visibility: qE,
+           onVisibilityChange: CE,
+           userContext: IE,
+ ... (251 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L210-L217` → after: `L935-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L935-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L935-L972) · [Before (L210-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L210-L217)

```diff
-       setShedUntilBallast() {
-         this.shedUntilBallast = !0
-       }
-       get shedCount() {
-         return this.sheds
-       }
-       shedDistanceInUse() {
-         return this.distanceInUse
+     }
+ 
+     function Qm(EE) {
+       return null !== zm(EE)
+     }
+ 
+     function Sm(EE) {
+       return hm[zm(EE).family]
+     }
+ 
+     function im(EE) {
+       const [mE, XE] = EE.split("-").map(Number);
+       return Date.UTC(mE, XE - 1, 1)
+     }
+     var sm = XE(1850),
+       Rm = XE(4960);
+ ... (22 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L219-L220` → after: `L974-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L974-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L974-L1022) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L219-L220)

```diff
-       setFootprint(kk) {
-         this.footprint = kk
+     }
+ 
+     function Km(EE) {
+       var mE;
+       let {
+         profileTags: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, HE.F)(), OE = fm(), pE = null !== (mE = null === XE || void 0 === XE ? void 0 : XE.tags.filter(Qm)) && void 0 !== mE ? mE : [];
+       return XE && 0 !== pE.length ? (0, zE.jsxs)("div", {
+         className: "PlayerProfileTags",
+         children: [(0, zE.jsx)("div", {
+           className: "PlayerProfileTagsTitle SmallTextBold",
+           children: uE("homePage:profileTagsTitle")
+         }), (0, zE.jsx)("div", {
+ ... (33 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L222-L226` → after: `L1024-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1024-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L1024-L1360) · [Before (L222-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L222-L226)

```diff
-       setGcPressure(kk) {
-         this.gcPressure = {
-           highEpisode: kk,
-           shedEpisode: null,
-           nextAt: null
+     };
+ 
+     function Wm(EE) {
+       let {
+         tag: mE,
+         holders: XE,
+         detail: uE
+       } = EE;
+       const {
+         t: OE
+       } = (0, HE.F)(), pE = fm(), {
+         rarity: lE,
+         descriptionKey: UE
+       } = Sm(mE), DE = function(EE) {
+         const {
+           t: mE
+ ... (321 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L228-L234` → after: `L1362-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1362-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L1362-L1368) · [Before (L228-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L228-L234)

```diff
-       }
-       setCeiling(kk) {
-         this.ceilingBytes = kk, this.call((() => {
-           this.memory.setCeiling(kk)
-         }), void 0)
-       }
-       ceilingMayRefuse(kk, Rk) {
+       })), [Om, pm] = (0, uE.useState)(0);
+       (0, uE.useEffect)(PE.f, []), (0, cE.d)();
+       const [lm] = (0, uE.useState)(JE.j), {
+         isOwnPath: Um,
+         ownNamePlayer: Dm,
+         ownAchievementsPlayer: qm
+       } = function(EE, mE, XE) {
```

#### 34. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L236-L250` → after: `L1370-L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1370-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L1370-L1390) · [Before (L236-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L236-L250)

```diff
-         return nk(this.memory.memoryBytes(), kk, null !== (jk = this.ceilingBytes) && void 0 !== jk ? jk : Rk)
-       }
-       reserveAtJoin(kk) {
-         let {
-           targetBytes: Rk,
-           leastBytes: jk
-         } = kk;
-         const rk = this.memory.memoryBytes(),
-           Yk = rk + jk,
-           Qk = Math.max(Rk + (this.ballastOn() ? Uk : 0), Yk),
-           wk = this.call((() => this.memory.reserveUpFront(Qk) ? "target" : Qk > Yk && this.memory.reserveUpFront(Yk) ? "least" : "none"), "none");
-         if (this.stopped) return !1;
-         if ("target" !== wk) {
-           const kk = "least" === wk ? `took ${Yk} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Qk} bytes was refused at ${rk} bytes; ${kk}`)
+         const pE = mE.getPlayerName(),
+           lE = !XE && null !== EE && "lowerCaseName" in EE && "" !== pE && EE.lowerCaseName === pE.toLowerCase(),
+           UE = (0, uE.useMemo)((() => ({
+             name: pE
+           })), [pE]);
+         (0, uE.useEffect)((() => {
+           lE && (null === tE || void 0 === tE || tE.prefetch(mE, UE))
+         }), [lE, mE]);
+         const DE = null !== (OE = mE.getPlayerCosmetics().nameColour) && void 0 !== OE ? OE : dE.e,
+           qE = (0, uE.useMemo)((() => {
+             const EE = mE.getPlayerRanks();
+             return {
+               name: pE,
+               ranks: EE,
+               nameColour: (0, aE.Sb)(EE, DE)
+             }
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L252-L262` → after: `L1392-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1392-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L1392-L1418) · [Before (L252-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L252-L262)

```diff
-         return this.joinReserveTaken = wk, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== wk && this.shedFor("joinReserve"), "none" !== wk
-       }
-       afterFrame() {
-         if (this.stopped) return;
-         const kk = this.clock.now(),
-           Rk = null !== this.stepsHeldUntil && kk >= this.stepsHeldUntil;
-         if (Rk && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
-         if (null === this.stepsHeldUntil && kk >= this.ballastCheckAt) {
-           const Rk = this.takeBallast(kk);
-           if (this.stopped) return;
-           if (0 === Rk && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(kk), this.stopped)) return
+       }(xE, GE, vE);
+       (0, uE.useEffect)((() => {
+         var EE, mE;
+         if (vE) return;
+         if (!xE) return void um({
+           status: "notFound",
+           playerKey: FE
+         });
+         const XE = "urlId" in xE && (null === (EE = kE.current) || void 0 === EE ? void 0 : EE.urlId) === xE.urlId && rE.current === GE;
+         if (XE && ZE.current) return;
+         const uE = XE ? null : oE.d.peek(GE, xE);
+         let OE = !1;
+         const pE = EE => "loaded" === EE.status && (EE.playerKey === FE || "urlId" in xE && EE.profile.urlId === xE.urlId);
+         uE ? (rE.current = GE, ZE.current = !1, um({
+           status: "loaded",
+           profile: uE,
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L264-L281` → after: `L1420-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1420-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L1420-L1692) · [Before (L264-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L264-L281)

```diff
-         const jk = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
-           rk = Rk && "now" === jk ? "none" : jk,
-           {
-             requestIdle: Yk
-           } = this.clock;
-         "now" === rk || null !== this.pendingSince && kk - this.pendingSince >= 500 ? this.step() : "idle" === rk && null === this.pendingSince && (null === Yk ? this.step() : (this.pendingSince = kk, Yk((() => {
-           null !== this.pendingSince && this.step()
-         })))), kk - this.statsAt >= 1e3 && (this.statsAt = kk, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(kk))
-       }
-       refreshStats() {
-         this.call((() => {
-           var kk, Rk;
-           (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Rk = this.shedding.readDistanceInUse()) && void 0 !== Rk ? Rk : this.distanceInUse);
-           null === (kk = this.footprint) || void 0 === kk || kk.read(this.memory.memoryBytes() + this.workersMemoryBytes())
-         }), void 0)
-       }
- ... (2 more removed lines; see GitHub link above)
+       }), [vE, FE, GE, Om]);
+       const Cm = "loading" === Xm.status || Xm.playerKey === FE || "loaded" === Xm.status && !!xE && "urlId" in xE && Xm.profile.urlId === xE.urlId ? Xm : {
+           status: "loading"
+         },
+         Im = "loaded" === Cm.status ? Cm.profile : null,
+         cm = "loading" === Cm.status ? null : (0, UE.e)(Cm),
+         Lm = null !== Im && void 0 !== Im && Im.urlId ? (0, pE.i)({
+           urlId: Im.urlId,
+           name: Im.player.name
+         }) : null;
+       (0, CE.j)(Lm);
+       const Mm = null !== Im && void 0 !== Im && Im.player.cosmetics.profileEffect ? TE.h[Im.player.cosmetics.profileEffect] : void 0,
+         em = null !== Im && !vE && GE.getPlayerName().toLowerCase() === Im.player.name.toLowerCase(),
+         Am = (0, fE.b)(null === Im || void 0 === Im ? void 0 : Im.player.name),
+         Pm = em || Um;
+       kE.current = Im;
+ ... (257 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L283-L284` → after: `L1694-L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1694-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L1694-L1752) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L283-L284)

```diff
-       noteMeshWorker(kk, Rk) {
-         this.noteWorker(`Mesh${kk}`, Rk)
+     };
+ 
+     function eE(EE) {
+       let {
+         platform: mE
+       } = EE;
+       const XE = "youtube" === mE;
+       return (0, LE.jsxs)("span", {
+         className: OE()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: XE
+         }),
+         children: [XE && (0, LE.jsx)(IE.d, {
+           variant: "white"
+         }), !XE && (0, LE.jsx)(UE.d, {
+           name: ME[mE].icon,
+           kit: "brands"
+ ... (43 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L286-L287` → after: `L1754-L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1754-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L1754-L1798) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L286-L287)

```diff
-       meshWorkerGone(kk) {
-         this.workerGone(`Mesh${kk}`)
+       if (XE) {
+         const EE = `@${XE.handle}`;
+         return (0, LE.jsxs)(cE.e, {
+           as: "a",
+           level: 3,
+           interactive: !0,
+           className: "PlayerProfileSocialLink",
+           style: {
+             "--boxBackground": PE.color
+           },
+           href: XE.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, LE.jsxs)("div", {
+             className: "PlayerProfileSocialLinkMain",
+             children: [(0, LE.jsx)(eE, {
+ ... (29 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L289-L290` → after: `L1800-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1800-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L1800-L1949) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L289-L290)

```diff
-       noteWorldgen(kk) {
-         this.noteWorker("Worldgen", kk)
+       return (0, LE.jsxs)(cE.e, {
+         as: "button",
+         level: 3,
+         interactive: !0,
+         type: "button",
+         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
+         style: {
+           "--boxBackground": PE.color
+         },
+         ...(0, DE.db)(),
+         onClick: () => {
+           oE()
+         },
+         children: [(0, LE.jsx)(eE, {
+           platform: mE
+         }), (0, LE.jsxs)("span", {
+ ... (134 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L292-L293` → after: `L1951-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1951-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L1951-L2028) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L292-L293)

```diff
-       worldgenGone() {
-         this.workerGone("Worldgen")
+     }
+   },
+   10015: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     var uE = XE(86),
+       OE = XE(1850);
+ 
+     function pE(EE, mE, XE) {
+       const uE = {
+         ...EE
+       };
+       return uE[mE] = XE, uE
+     }
+ 
+ ... (62 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L295-L299` → after: `L2030-L2047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2030-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L2030-L2047) · [Before (L295-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L295-L299)

```diff
-       noteWorker(kk, Rk) {
-         const jk = this.workers.get(kk);
-         null !== jk && void 0 !== jk && jk.gone && (this.replacedRefusals.reserves += jk.stats.reservesRefused, this.replacedRefusals.allocations += jk.stats.allocationsRefused), this.workers.set(kk, {
-           stats: Rk,
-           gone: !1
+     }
+   },
+   9916: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => UE
+     });
+     var uE = XE(86),
+       OE = XE(2059),
+       pE = XE(2630),
+       lE = XE(1394);
+ 
+     function UE() {
+       const EE = (0, OE.w)();
+       (0, uE.useEffect)((() => {
+         pE.gameBridge.send("leaveGame", {
+           reloadPath: null
+ ... (2 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L302-L304` → after: `L2063-L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2063-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L2063-L2072) · [Before (L302-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L302-L304)

```diff
-       workerGone(kk) {
-         const Rk = this.workers.get(kk);
-         Rk && (Rk.gone = !0)
+       save(EE, mE) {
+         EE !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = EE;
+         for (const [uE, OE] of mE) this.pending.set(uE, OE);
+         if (null !== this.timer) return;
+         const XE = this.lastSentAt + 1100 - Date.now();
+         XE <= 0 ? this.send(EE) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), XE), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 43. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L306-L326` → after: `L2074-L2075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2074-L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L2074-L2075) · [Before (L306-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L306-L326)

```diff
-       details() {
-         var kk, Rk;
-         const jk = this.memory.memoryBytes(),
-           Yk = {
-             wasmMemoryNow: `${(0,rk.f)(jk)} MiB`,
-             wasmMemoryMiB: String(Math.floor(jk / rk.d))
-           };
-         null !== this.joinReserveTaken && (Yk.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Yk.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
-         const Qk = this.main;
-         if (Qk) {
-           Yk.wasmMemoryMain = pk(Qk);
-           const kk = Math.max(0, Qk.peakLiveBytes - this.ballastPeakBytes),
-             Rk = 0 === this.peakStoredChunks ? "-" : (kk / this.peakStoredChunks / rk.b).toFixed(1);
-           Yk.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Rk} KiB`
-         }
-         for (const [rk, {
- ... (5 more removed lines; see GitHub link above)
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 44. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L328-L333` → after: `L2077-L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2077-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L2077-L2082) · [Before (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L328-L333)

```diff
-       pageKillSnapshot() {
-         var kk, Rk, jk, Yk, Qk;
-         let wk = (null !== (kk = null === (Rk = this.main) || void 0 === Rk ? void 0 : Rk.reservesRefused) && void 0 !== kk ? kk : 0) + this.replacedRefusals.reserves,
-           Tk = (null !== (jk = null === (Yk = this.main) || void 0 === Yk ? void 0 : Yk.allocationsRefused) && void 0 !== jk ? jk : 0) + this.replacedRefusals.allocations;
-         for (const {
-             stats: rk
+       send(EE) {
+         const mE = Array.from(this.pending, (EE => {
+           let [mE, XE] = EE;
+           return {
+             Vm: mE,
+             Ym: XE
```

#### 45. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L335-L347` → after: `L2084-L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2084-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L2084-L2086) · [Before (L335-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L335-L347)

```diff
-           of this.workers.values()) wk += rk.reservesRefused, Tk += rk.allocationsRefused;
-         return {
-           wasmMainMiB: Number((0, rk.f)(this.memory.memoryBytes())),
-           wasmWorkersMiB: Number((0, rk.f)(this.workersMemoryBytes())),
-           peakStoredChunks: this.peakStoredChunks,
-           refusedReserves: wk,
-           refusedAllocations: Tk,
-           sheds: this.sheds,
-           ...null === (Qk = this.footprint) || void 0 === Qk ? void 0 : Qk.snapshot()
-         }
-       }
-       workersMemoryBytes() {
-         let kk = 0;
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const XE = ++this.sends;
```

#### 46. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L349-L350` → after: `L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L2088) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L349-L350)

```diff
-             stats: Rk,
-             gone: jk
+             Vm: OE
```

#### 47. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L352-L383` → after: `L2090-L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2090-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L2090-L2106) · [Before (L352-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L352-L383)

```diff
-           of this.workers.values()) kk += jk ? 0 : Rk.memoryBytes;
-         return kk
-       }
-       checkFootprint() {
-         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
-       }
-       checkGcPressure(kk) {
-         const Rk = this.gcPressure;
-         if (null === Rk) return;
-         if (null !== Rk.nextAt || "undefined" !== typeof document && document.hidden || (Rk.nextAt = kk + 6e4), null === Rk.nextAt || kk < Rk.nextAt) return;
-         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
-         const jk = Rk.highEpisode();
-         null !== jk && jk !== Rk.shedEpisode && (Rk.shedEpisode = jk, Rk.nextAt = kk + 3e4, this.shedFor("gcPressure"))
-       }
-       step() {
-         this.reserveStep(yk, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
- ... (16 more removed lines; see GitHub link above)
+           of mE) this.latestSend.set(OE, XE);
+         const uE = EE => {
+             for (const {
+                 Vm: uE
+               }
+               of mE) this.latestSend.get(uE) === XE && (EE ? this.unsaved.delete(uE) : this.unsaved.set(uE, XE))
+           },
+           pE = this.heldWaiters;
+         this.heldWaiters = [];
+         const lE = OE.b.updateCosmetics(EE, mE).then((() => (uE(!0), !0)), (EE => (console.error("Failed to update cosmetics", EE), uE(!1), !1))),
+           UE = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([UE, lE]).then((EE => {
+           let [mE, XE] = EE;
+           return this.sendsInFlight--, mE && XE
+         })), this.inFlight.then((EE => {
+           for (const mE of pE) mE(EE)
+ ... (1 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L385-L386` → after: `L2108-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2108-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L2108-L2109) · [Before (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L385-L386)

```diff
-       takePressure() {
-         return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
+       get sendCount() {
+         return this.sends
```

#### 49. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L388-L389` → after: `L2111-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2111-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L2111-L2112) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L388-L389)

```diff
-       stopSteps(kk) {
-         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${kk}: frames grow on demand from here`)
+       failedSince(EE) {
+         return [...this.unsaved.values()].some((mE => mE > EE))
```

#### 50. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L391-L402` → after: `L2114-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2114-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L2114-L2117) · [Before (L391-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L391-L402)

```diff
-       shedFor(kk) {
-         const {
-           shedding: Rk
-         } = this;
-         if (null === Rk) return;
-         this.pendingSince = null;
-         const jk = this.call((() => Rk.shed(kk)), null);
-         if (this.stopped) return;
-         if (null === jk) return void(Ck(kk) && this.stopSteps("nothing is left to shed"));
-         this.sheds++, this.shedCap = jk, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
-         const rk = "gcPressure" === kk ? ++this.gcSheds : this.sheds - this.gcSheds;
-         Rk.lA(kk, rk, this.details())
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((EE => {
+           this.heldWaiters.push(EE)
+         }))
```

#### 51. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L404-L409` → after: `L2119-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2119-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L2119-L2126) · [Before (L404-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L404-L409)

```diff
-       call(kk, Rk) {
-         if (this.stopped) return Rk;
-         try {
-           return kk()
-         } catch (jk) {
-           return this.stop(), this.onError(jk), Rk
+     };
+ 
+     function lE() {
+       const EE = pE.sendCount;
+       return {
+         whenSaved: async () => {
+           const mE = await pE.whenSaved();
+           return pE.failedSince(EE) ? "failed" : mE ? "saved" : "unsaved"
```

#### 52. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L415-L416` → after: `L2178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L2178) · [Before (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L415-L416)

```diff
-       const Rk = (kk, Rk) => `${kk}/${(0,rk.f)(Rk)}`;
-       return `memory ${(0,rk.f)(kk.memoryBytes)} live ${(0,rk.f)(kk.liveBytes)} peak ${(0,rk.f)(kk.peakLiveBytes)} unused ${(0,rk.f)(kk.unusedBytes)} ceiling ${(0,rk.f)(kk.ceilingBytes)} MiB; grows upFront ${Rk(kk.grows.upFront,kk.grownBytes.upFront)} ahead ${Rk(kk.grows.ahead,kk … [truncated]
+       return "outcome" in EE && "failed" === EE.outcome
```

#### 53. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L418` → after: `L2180-L2236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L2180-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L2180-L2236) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L418)

```diff
-   }
+ 
+     function LE(EE) {
+       return console.error("Error when trying to get with new name from DB", EE), {
+         outcome: "refused",
+         message: EE
+       }
+     }
+     async function ME(EE) {
+       const mE = await IE(EE, "/index/name/random", {});
+       return cE(mE) ? mE : "err" in mE ? LE(mE.err) : (EE.setPlayerName(mE.name), {
+         outcome: "changed",
+         name: mE.name
+       })
+     }
+     async function eE(EE, mE) {
+       const XE = await IE(EE, "/index/name/update", {
+ ... (41 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L4)

```diff
-   42904: (kk, Rk, jk) => {
+   38557: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L6)

```diff
-       getShaderKitDownloads: () => Uk
+       MetaInventoryTutorial: () => BE
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L9` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L8-L24) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L8-L9)

```diff
-     var rk = jk(9569);
-     const Yk = "low high ultra".split(" ");
+     XE(9902);
+     var uE = XE(86),
+       OE = XE(105),
+       pE = XE(2059),
+       lE = XE(25),
+       UE = XE(12544),
+       DE = XE(1530),
+       qE = XE(1991),
+       CE = XE(1865),
+       IE = XE(38560),
+       cE = XE(1441),
+       LE = XE(6682),
+       ME = XE(452),
+       eE = XE(1394),
+       AE = XE(1401),
+       PE = XE(1850),
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L11-L20` → after: `L26-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L26-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L26-L67) · [Before (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L11-L20)

```diff
-     function Qk(kk, Rk) {
-       var jk, rk;
-       const Yk = null !== (jk = null === (rk = /^\/\/ ?(.*)$/m.exec(Rk)) || void 0 === rk ? void 0 : rk[1]) && void 0 !== jk ? jk : "";
-       return {
-         name: kk,
-         fileName: kk,
-         detail: /^[^.]*\.?/.exec(Yk)[0],
-         blob: () => new Blob([Rk], {
-           type: "text/plain"
-         })
+     function JE() {
+       const EE = (0, eE.j)();
+       if (function() {
+           const [EE, mE] = (0, uE.useState)((() => PE.NotificationProvider.hasPopup()));
+           return (0, uE.useEffect)((() => {
+             const EE = () => {
+               mE(PE.NotificationProvider.hasPopup())
+             };
+             return EE(), PE.NotificationProvider.subscribePopupChanges(EE)
+           }), []), EE
+         }()) return "other";
+       if (0 === EE.length) return null;
+       if ((0, AE.p)(EE)) return "hub";
+       const mE = (0, AE.x)(EE);
+       return mE === ME.o.SETTINGS ? "settings" : mE === ME.o.SEASON_PASS && (0, oE.L)() ? "blockPass" : "other"
+     }
+ ... (26 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L25-L26` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L199-L202) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L25-L26)

```diff
-       const Rk = Yk.indexOf(kk.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === Rk ? Yk.length : Rk
+       const [mE, XE] = (0, pE.useState)((() => (0, cE.p)(EE)));
+       return (0, pE.useEffect)((() => (XE((0, cE.p)(EE)), (0, cE.H)((() => {
+         XE((0, cE.p)(EE))
+       })))), [EE]), mE
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L30` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L206) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L30)

```diff
-       return kk.name.localeCompare(Rk.name)
+       "function" === typeof EE ? EE(mE) : EE && (EE.current = mE)
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L34-L41` → after: `L210-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L210-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L210-L381) · [Before (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L34-L41)

```diff
-       const Rk = new Map,
-         jk = [];
-       for (const [rk, wk] of kk) {
-         var Yk;
-         const kk = rk.indexOf("/");
-         if (-1 === kk) {
-           rk.endsWith(".wgsl") && jk.push(Qk(rk, wk));
-           continue
+       let {
+         tutorial: mE,
+         step: XE,
+         enabled: uE = !0
+       } = EE;
+       const OE = ME(mE);
+       return uE && OE === XE
+     }
+ 
+     function PE(EE, mE) {
+       const XE = (0, cE.s)(EE),
+         uE = XE.indexOf(mE);
+       return !XE.slice(uE + 1).some((mE => (0, cE.y)(EE, mE)))
+     }
+ 
+     function oE(EE, mE, XE, uE) {
+ ... (156 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L43-L77` → after: `L383-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L383-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L383-L407) · [Before (L43-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L43-L77)

```diff
-         const Tk = rk.slice(0, kk),
-           ck = null !== (Yk = Rk.get(Tk)) && void 0 !== Yk ? Yk : new Map;
-         ck.set(rk.slice(kk + 1), wk), Rk.set(Tk, ck)
-       }
-       const ck = [...Rk].map((kk => {
-           let [Rk, jk] = kk;
-           return function(kk, Rk) {
-             var jk;
-             const Yk = Rk.get("pack.json");
-             return {
-               name: Yk && null !== (jk = JSON.parse(Yk).name) && void 0 !== jk ? jk : kk,
-               fileName: `${kk}.zip`,
-               detail: [...Rk.keys()].join(", "),
-               blob: () => {
-                 const jk = (0, rk.b)([...Rk].map((Rk => {
-                   let [jk, rk] = Rk;
- ... (19 more removed lines; see GitHub link above)
+       }), [mE, CE, oE]), (0, pE.useEffect)((() => {
+         CE && (null === mE || void 0 === mE || mE.scrollIntoView({
+           block: "nearest",
+           inline: "nearest"
+         }))
+       }), [mE, CE]);
+       const bE = (0, pE.useCallback)((EE => {
+         AE(EE), uE && (uE.current = EE)
+       }), [AE, uE]);
+       return (0, lE.createPortal)((0, LE.jsxs)(LE.Fragment, {
+         children: [JE && (0, LE.jsx)(yE, {
+           rect: JE,
+           margin: IE
+         }), (0, LE.jsxs)("div", {
+           ref: bE,
+           ...eE({
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L79` → after: `L409-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L409-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L409-L434) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L79)

```diff
-     const yk = jk(42906);
+     const HE = (0, pE.forwardRef)((function(EE, mE) {
+       let {
+         placement: XE = "right",
+         children: uE,
+         ...OE
+       } = EE;
+       const lE = AE(OE),
+         UE = (0, pE.useRef)(null),
+         DE = (0, pE.useRef)(null);
+       oE(OE, lE, UE, DE);
+       const [qE, CE] = (0, pE.useState)(null), IE = uE.ref, cE = (0, pE.useCallback)((EE => {
+         DE.current = EE, CE(EE), eE(mE, EE), eE(IE, EE)
+       }), [mE, IE]);
+       return (0, LE.jsxs)(LE.Fragment, {
+         children: [(0, pE.cloneElement)(uE, {
+           ref: cE
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L81-L82` → after: `L436-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L436-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L436-L448) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L81-L82)

```diff
-     function Uk() {
-       return ck(new Map(yk.keys().filter((kk => kk.startsWith("./"))).sort().map((kk => [kk.slice(2), yk(kk)]))))
+     function hE(EE) {
+       const mE = AE(EE),
+         XE = (0, pE.useRef)(null);
+       return oE(EE, mE, XE, null), mE ? (0, lE.createPortal)((0, LE.jsx)("div", {
+         className: "TutorialCentreBackdrop",
+         children: (0, LE.jsx)("div", {
+           ref: XE,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, LE.jsx)(JE, {
+             ...EE
+           })
+         })
+       }), (0, qE.k)()) : null
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L85` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L451) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L85)

```diff
-   9569: (kk, Rk, jk) => {
+   12544: (EE, mE, XE) => {
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L87` → after: `L453-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L453-L458) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L87)

```diff
-       b: () => Qk
+       c: () => LE,
+       d: () => cE,
+       g: () => OE.k,
+       i: () => OE.m,
+       j: () => OE.n,
+       m: () => OE.q
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L89-L95` → after: `L460-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L460-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L460-L565) · [Before (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L89-L95)

```diff
-     const rk = Array.from({
-       length: 256
-     }, ((kk, Rk) => {
-       let jk = Rk;
-       for (let rk = 0; rk < 8; rk++) jk = 1 & jk ? 3988292384 ^ jk >>> 1 : jk >>> 1;
-       return jk >>> 0
-     }));
+     var uE = XE(3152),
+       OE = XE(1623);
+     const pE = EE => {
+         const mE = [];
+         let XE = EE;
+         for (; XE && XE !== document.body;) {
+           const EE = getComputedStyle(XE).zIndex;
+           "auto" !== EE && mE.push(Number(EE) || 0), XE = XE.parentElement
+         }
+         return mE.reverse()
+       },
+       lE = (EE, mE) => {
+         const XE = ((EE, mE) => {
+           const XE = Math.max(EE.length, mE.length);
+           for (let pE = 0; pE < XE; pE++) {
+             var uE, OE;
+ ... (90 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L97-L100` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L567-L570) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L97-L100)

```diff
-     function Yk(kk) {
-       let Rk = 4294967295;
-       for (const jk of kk) Rk = rk[255 & (Rk ^ jk)] ^ Rk >>> 8;
-       return (4294967295 ^ Rk) >>> 0
+     function JE() {
+       oE.forEach((EE => {
+         EE()
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L103-L105` → after: `L573-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L573-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L573-L575) · [Before (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L103-L105)

```diff
-     function Qk(kk) {
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const jk = new TextEncoder,
+     function TE() {
+       if (!cE) {
+         const EE = uE.f.getItem(qE);
```

#### 16. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L107-L121` → after: `L577-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L577-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L577-L583) · [Before (L107-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L107-L121)

```diff
-           time: (Qk = Rk).getHours() << 11 | Qk.getMinutes() << 5 | Math.floor(Qk.getSeconds() / 2),
-           date: Math.max(1980, Qk.getFullYear()) - 1980 << 9 | Qk.getMonth() + 1 << 5 | Qk.getDate()
-         };
-       var Qk;
-       const wk = [],
-         Tk = [];
-       let ck = 0;
-       for (const Ek of kk) {
-         const kk = jk.encode(Ek.name),
-           Rk = jk.encode(Ek.text),
-           Qk = Yk(Rk),
-           yk = new DataView(new ArrayBuffer(30));
-         yk.setUint32(0, 67324752, !0), yk.setUint16(4, 20, !0), yk.setUint16(6, 2048, !0), yk.setUint16(8, 0, !0), yk.setUint16(10, rk.time, !0), yk.setUint16(12, rk.date, !0), yk.setUint32(14, Qk, !0), yk.setUint32(18, Rk.length, !0), yk.setUint32(22, Rk.length, !0), yk.setUint1 … [truncated]
-         const Uk = new DataView(new ArrayBuffer(46));
-         Uk.setUint32(0, 33639248, !0), Uk.setUint16(4, 20, !0), Uk.setUint16(6, 20, !0), Uk.setUint16(8, 2048, !0), Uk.setUint16(10, 0, !0), Uk.setUint16(12, rk.time, !0), Uk.setUint16(14, rk.date, !0), Uk.setUint32(16, Qk, !0), Uk.setUint32(20, Rk.length, !0), Uk.setUint32(24, R … [truncated]
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof EE && null !== EE ? EE : {}
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L184-L185` → after: `L589-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L589-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L589-L650) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L184-L185)

```diff
-       var Rk = Qk(kk);
-       return jk(Rk)
+       const mE = TE();
+       mE[EE] || (cE = {
+         ...mE,
+         [EE]: !0
+       }, uE.f.setItem(qE, cE))
+     }
+ 
+     function bE(EE) {
+       return "docsOverview" === EE ? pE : "aiHelperOverview" === EE ? lE : LE ? OE[LE] : []
+     }
+ 
+     function HE(EE) {
+       return ("worldCodeButton" !== EE || !TE().worldCodeIntroShown) && !PE.has(EE)
+     }
+ 
+     function hE(EE) {
+ ... (46 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L189-L191` → after: `L654-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L654-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L654-L682) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L189-L191)

```diff
-       if (!jk.o(rk, kk)) {
-         var Rk = new Error("Cannot find module '" + kk + "'");
-         throw Rk.code = "MODULE_NOT_FOUND", Rk
+       QE(EE), "welcome" === EE && bE("welcome").forEach((EE => {
+         const mE = CE[EE];
+         mE && yE(mE)
+       })), JE()
+     }
+ 
+     function fE(EE) {
+       AE = {
+         name: EE,
+         stepsDone: new Set
+       }, JE()
+     }
+ 
+     function KE() {
+       (AE || 0 !== ME.size || 0 !== eE.size) && (AE = null, ME.clear(), eE.clear(), JE())
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L328-L330` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/173.js#L686) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/173.js#L328-L330)

```diff
-   43120: kk => {
-     kk.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
-   }
+   9902: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L4)

```diff
-   13096: (kk, Rk, jk) => {
+   9977: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L6)

```diff
-       e: () => dk
+       c: () => PE
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L8-L10` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L8) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L8-L10)

```diff
-     var rk = jk(1606),
-       Yk = jk(1377),
-       Qk = jk(1383),
+     var uE = XE(1392),
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L12-L26` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L10-L22) · [Before (L12-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L12-L26)

```diff
-       Tk = jk(76),
-       ck = jk(2015),
-       yk = jk(5e3),
-       Uk = jk(1528),
-       Ak = jk(4076),
-       Ck = jk(1982),
-       Ek = jk(4940),
-       Gk = jk(4641),
-       Lk = jk(5055),
-       Dk = jk(1454),
-       bk = jk(1413);
-     const Bk = 15e3,
-       Ik = 2500;
- 
-     function dk(kk) {
+       pE = XE(86),
+       lE = XE(2742),
+       UE = XE(769),
+       DE = XE(2078),
+       qE = XE(9945),
+       CE = XE(1530),
+       IE = XE(1850),
+       cE = XE(2050),
+       LE = XE(7961),
+       ME = XE(1991),
+       eE = XE(9980),
+       AE = XE(1412);
+     const PE = (0, pE.memo)((function(EE) {
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L29-L31` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L25-L26) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L29-L31)

```diff
-         eventName: jk,
-         inPlace: Qk = !1,
-         children: dk
+         delegation: XE,
+         compact: uE = !1
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L34-L65` → after: `L29-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L29-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L29-L55) · [Before (L34-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L34-L65)

```diff
-         t: Sk
-       } = (0, Uk.D)(), qk = Yk.f[jk], [nk, Kk] = (0, Tk.useState)((() => Date.now() >= qk.endsAt.getTime())), [ak, pk] = (0, Tk.useState)("overall"), zk = function(kk, Rk) {
-         const {
-           userContext: jk,
-           isUserContextUpdating: rk
-         } = (0, Dk.d)(), Yk = `${kk}:${Rk}`, [Qk, wk] = (0, Tk.useState)({
-           requestKey: Yk,
-           leaderboard: {
-             status: "loading"
-           }
-         });
-         return (0, Tk.useEffect)((() => {
-           if (rk) return;
-           let Qk, Tk = !1;
-           const yk = async () => {
-             if ("visible" === document.visibilityState) try {
- ... (16 more removed lines; see GitHub link above)
+         t: PE,
+         selectedLanguage: oE
+       } = (0, CE.F)(), [JE, TE] = (0, pE.useState)(!1), [yE, bE] = (0, pE.useState)(null), {
+         delegationId: HE,
+         game: hE,
+         membershipName: jE,
+         cores: zE,
+         lockedUntil: QE,
+         unlocked: SE
+       } = XE, iE = null !== (mE = null === hE || void 0 === hE ? void 0 : hE.name) && void 0 !== mE ? mE : PE("memberCores:unavailableGame"), sE = (0, lE.I)(zE), RE = SE || Date.now() >= QE, BE = EE => PE("memberCores:lockedUntil", {
+         date: (0, eE.d)(oE.code, "memberCores:lockedUntil", EE)
+       }), fE = async () => {
+         var EE;
+         if (await async function(EE, mE, XE) {
+             return !0 === await IE.NotificationProvider.showPromptPopup({
+               title: null === mE ? "memberCores:endTitle" : "memberCores:endTitleInGame",
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L67-L72` → after: `L57-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L57-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L57-L73) · [Before (L67-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L67-L72)

```diff
-               }))
-             }
-             Tk || (Qk = setTimeout(yk, Bk))
-           };
-           return yk(), () => {
-             Tk = !0, clearTimeout(Qk)
+               },
+               confirmText: "memberCores:end",
+               confirmTooltip: "",
+               cancelText: "memberCores:keep",
+               cancelTooltip: "",
+               tone: "destructive",
+               unlockPointerKey: "memberCoreEnd"
+             }).getResult()
+           }(jE, null !== (EE = null === hE || void 0 === hE ? void 0 : hE.name) && void 0 !== EE ? EE : null, sE)) {
+           TE(!0), bE(null);
+           try {
+             const EE = await qE.e.end(HE);
+             "locked" === EE.outcome && bE(BE(EE.lockedUntil))
+           } catch (mE) {
+             console.error("MemberCores: ending a delegation failed:", mE), bE(PE("memberCores:endFailed"))
+           } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L77-L114` → after: `L76-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L76-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L76-L79) · [Before (L77-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L77-L114)

```diff
-       }(jk, ak), Fk = function(kk) {
-         const Rk = (0, Tk.useRef)(null),
-           jk = (0, Tk.useRef)(0),
-           rk = (0, Tk.useRef)(),
-           [Yk, Qk] = (0, Tk.useState)({});
-         return (0, Tk.useEffect)((() => {
-           const Yk = null === kk || void 0 === kk ? void 0 : kk.entries;
-           if (!Yk) return;
-           const wk = new Map(Yk.map((kk => [kk.player.name, kk.value]))),
-             Tk = Rk.current;
-           if (Rk.current = wk, null === Tk) return;
-           const ck = {};
-           for (const [kk, Rk] of wk) {
-             const rk = Tk.get(kk);
-             void 0 !== rk && Rk > rk && (ck[kk] = {
-               amount: Rk - rk,
- ... (22 more removed lines; see GitHub link above)
+       };
+       return (0, AE.jsxs)("div", {
+         className: OE()("MemberCoreDelegation", {
+           MemberCoreDelegationCompact: uE
```

#### 9. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L116-L241` → after: `L81-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L81-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L81-L121) · [Before (L116-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L116-L241)

```diff
-         children: (0, bk.jsxs)(rk.b, {
-           level: 3,
-           size: "medium",
-           className: "GameEventPanelCard",
-           children: [(0, bk.jsxs)("div", {
-             className: "GameEventPanelInfo",
-             children: [(0, bk.jsxs)("div", {
-               className: "GameEventPanelStatus",
-               children: [(0, bk.jsxs)("span", {
-                 className: "GameEventPanelLive",
-                 children: [(0, bk.jsx)("span", {
-                   className: "GameEventPanelLiveDot"
-                 }), Sk("gameEvents:live")]
-               }), (0, bk.jsxs)("span", {
-                 className: "GameEventPanelEndsIn",
-                 children: [Sk("gameEvents:endsIn"), (0, bk.jsx)(Gk.d, {
- ... (110 more removed lines; see GitHub link above)
+         children: [!uE && null !== hE && (0, AE.jsx)(cE.LinkPreserveSearch, {
+           "aria-label": hE.name,
+           to: (0, DE.A)((0, UE.z)(hE.schematicId), null === hE.urlId ? null : {
+             urlId: hE.urlId,
+             name: hE.name
+           }),
+           children: (0, AE.jsx)("div", {
+             className: "MemberCoreDelegationImage",
+             children: (0, AE.jsx)(LE.c, {
+               game: hE
+             })
+           })
+         }), !uE && null === hE && (0, AE.jsx)("div", {
+           className: "MemberCoreDelegationImage"
+         }), (0, AE.jsxs)("div", {
+           className: "MemberCoreDelegationText",
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L243` → after: `L123-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L123-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L123-L135) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L243)

```diff
-     }
+     }))
+   },
+   9963: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => UE
+     });
+     var uE = XE(1530),
+       OE = XE(5105),
+       pE = XE(1412);
+     const lE = {
+       keepsUntil: "memberCores:cancelKeepsUntil",
+       endsNow: "memberCores:cancelEndsNow"
+     };
```

#### 11. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L247-L248` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L139-L140) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L247-L248)

```diff
-         event: Rk,
-         progress: jk
+         management: mE,
+         backsMemberships: XE
```

#### 12. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L252-L289` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L144-L148) · [Before (L252-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L252-L289)

```diff
-       } = (0, Uk.D)(), Yk = null !== jk && Rk.prizeGoals.some(((kk, Rk) => jk[Rk] >= kk.target));
-       let Qk = 1 === Rk.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return Yk && (Qk = "gameEvents:prizeEarned"), (0, bk.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, bk.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: rk(Qk)
-         }), (0, bk.jsx)("div", {
-           className: "GameEventPanelGoalRow",
-           children: Rk.prizeGoals.map(((kk, Rk) => {
-             const Yk = null === jk ? null : Math.min(jk[Rk], kk.target);
-             return (0, bk.jsxs)(Tk.Fragment, {
-               children: [Rk > 0 && (0, bk.jsx)("div", {
-                 className: "GameEventPanelGoalsOr",
-                 children: rk("gameEvents:goalsOr")
-               }), (0, bk.jsxs)("div", {
- ... (22 more removed lines; see GitHub link above)
+       } = (0, uE.F)();
+       return (0, pE.jsx)(OE.e, {
+         management: mE,
+         name: UE("memberCores:planName"),
+         cancelSubtitleKeys: XE ? lE : void 0
```

#### 13. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L293-L295` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L152-L154) · [Before (L293-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L293-L295)

```diff
-   13091: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => NR
+   9980: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => OE
```

#### 14. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L297-L324` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L156) · [Before (L297-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L297-L324)

```diff
-     var rk = jk(1606),
-       Yk = jk(460),
-       Qk = jk(5161),
-       wk = jk(5114),
-       Tk = jk(5184),
-       ck = jk(6556),
-       yk = jk(1528),
-       Uk = jk(39),
-       Ak = jk(2375),
-       Ck = jk(1842),
-       Ek = jk(1970),
-       Gk = jk(1383),
-       Lk = jk.n(Gk),
-       Dk = jk(2307),
-       bk = jk(76),
-       Bk = jk(94),
- ... (12 more removed lines; see GitHub link above)
+     var uE = XE(1530);
```

#### 15. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L326-L337` → after: `L158-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L158-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L158-L163) · [Before (L326-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L326-L337)

```diff
-     function Zk(kk) {
-       var Rk;
-       let {
-         leaderboard: jk,
-         children: rk
-       } = kk;
-       const Yk = null === (Rk = (0, Fk.n)()) || void 0 === Rk ? void 0 : Rk.gameSide;
-       return void 0 === Yk ? (0, Hk.jsx)(Hk.Fragment, {
-         children: rk
-       }) : (0, Hk.jsx)(Yk, {
-         leaderboard: jk,
-         children: rk
+     function OE(EE, mE, XE) {
+       return (0, uE.e)(EE, mE, function(EE) {
+         return 6e4 * Math.ceil(EE / 6e4)
+       }(XE), {
+         month: "short",
+         day: "numeric"
```

#### 16. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L340-L347` → after: `L166-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L166-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L166-L180) · [Before (L340-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L340-L347)

```diff
-     var tk = jk(2069),
-       Xk = jk(2131),
-       xk = jk(1363),
-       Jk = jk(2177),
-       Nk = jk(1251),
-       vk = jk(6534);
- 
-     function fk(kk) {
+   },
+   9966: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => LE
+     });
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(86),
+       lE = XE(769),
+       UE = XE(2078),
+       DE = XE(2018),
+       qE = XE(2050),
+       CE = XE(7961),
+       IE = XE(1412);
+     const cE = (0, pE.memo)((function(EE) {
```

#### 17. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L349` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L182-L184) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L349)

```diff
-         gameNameWithVariation: Rk
+         game: mE,
+         analyticsValue: XE,
+         onClick: uE
```

#### 18. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L351-L439` → after: `L186-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L186-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L186-L209) · [Before (L351-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L351-L439)

```diff
-       const jk = (0, tk.E)(Rk),
-         [rk, Yk] = (0, bk.useState)(null);
-       if ((0, bk.useEffect)((() => {
-           if (!jk) return;
-           let kk = !0;
-           return Promise.all([(0, Xk.f)(jk), (0, Jk.i)()]).then((Rk => {
-             let [jk] = Rk;
-             kk && Yk(jk)
-           })).catch((kk => {
-             console.error(`Failed to load the page copy for ${jk.name}`, kk)
-           })), () => {
-             kk = !1
-           }
-         }), [jk]), !jk || !rk || rk.name !== jk.name) return null;
-       const Qk = (0, Xk.d)(rk),
-         wk = new Set((0, xk.c)((0, Nk.m)()).map((kk => (0, tk.v)(kk)))),
- ... (73 more removed lines; see GitHub link above)
+       const {
+         schematicId: OE,
+         name: pE
+       } = mE;
+       return (0, IE.jsx)("li", {
+         className: "MemberCoresGameTile",
+         children: (0, IE.jsxs)(qE.LinkPreserveSearch, {
+           className: "MemberCoresGameTileLink",
+           to: (0, UE.A)((0, lE.z)(OE), mE),
+           showPress: !0,
+           title: pE,
+           ...(0, DE.getAnalyticsClickAttributes)({
+             id: "store.member_cores",
+             value: XE
+           }),
+           onClick: uE,
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L443-L473` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L213) · [Before (L443-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L443-L473)

```diff
-     }
-     var ik = jk(1982),
-       Vk = jk(1867),
-       sk = jk(117),
-       uk = jk(2015),
-       Pk = jk(1463),
-       mk = jk(7237),
-       hk = jk(2248),
-       gk = jk(2044),
-       ek = jk(2034),
-       Wk = jk(2149),
-       Ok = jk(1388),
-       Mk = jk(1828),
-       kR = jk(3085),
-       RR = jk(4940),
-       jR = jk(787),
- ... (15 more removed lines; see GitHub link above)
+     }));
```

#### 20. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L477-L478` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L217-L220) · [Before (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L477-L478)

```diff
-         preview: Rk,
-         isBroken: jk
+         games: mE,
+         layout: XE,
+         analyticsValue: uE,
+         onClick: pE
```

#### 21. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L480-L484` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L222-L224) · [Before (L480-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L480-L484)

```diff
-       const rk = null === Rk ? null : (0, wk.g)(Rk, "small"),
-         Yk = (0, Qk.f)(null !== rk && void 0 !== rk ? rk : wk.r);
-       return null === Rk ? (0, Hk.jsx)("div", {
-         className: Lk()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: jk
+       return (0, IE.jsx)("ul", {
+         className: OE()("MemberCoresGameTiles", {
+           MemberCoresGameTilesPage: "page" === XE
```

#### 22. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L486-L606` → after: `L226-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L226-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L226-L230) · [Before (L486-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L486-L606)

```diff
-         children: (0, Hk.jsx)(Vk.e, {
-           name: jk ? "triangle-exclamation" : "star"
-         })
-       }) : (0, Hk.jsx)("div", {
-         className: Lk()("FeaturedGamesPopupSlotThumbnail", ck.g),
-         style: (0, ck.f)(Yk),
-         role: "img",
-         "aria-label": Rk.name,
-         children: (0, Hk.jsx)(ck.b, {
-           image: Yk
-         })
-       })
-     }
- 
-     function IR(kk) {
-       let {
- ... (105 more removed lines; see GitHub link above)
+         children: mE.map((EE => (0, IE.jsx)(cE, {
+           game: EE,
+           analyticsValue: uE,
+           onClick: pE
+         }, EE.schematicId)))
```

#### 23. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L609-L613` → after: `L233-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L233-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L233-L248) · [Before (L609-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L609-L613)

```diff
-     var dR = jk(7344),
-       lR = jk(6600),
-       SR = jk(7057);
-     const qR = 8,
-       nR = 12;
+   },
+   9968: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => ME,
+       f: () => PE,
+       h: () => AE
+     });
+     var uE = XE(86),
+       OE = XE(2742),
+       pE = XE(2714),
+       lE = XE(9945),
+       UE = XE(9950),
+       DE = XE(4731),
+       qE = XE(2032),
+       CE = XE(1448),
+       IE = XE(2739);
```

#### 24. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L615-L650` → after: `L250-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L250-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L250-L296) · [Before (L615-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L615-L650)

```diff
-     function KR(kk) {
-       let {
-         customLobbies: Rk,
-         favouriteLobbies: jk,
-         toggleLikeLobby: rk,
-         showReport: Yk
-       } = kk;
-       const [Qk, wk] = (0, bk.useState)(qR);
-       return (0, bk.useEffect)((() => {
-         if (Qk >= Rk.length) return;
-         let kk = !0;
-         return (0, Jk.i)().then((() => {
-           kk && wk(Qk + nR)
-         })), () => {
-           kk = !1
-         }
- ... (20 more removed lines; see GitHub link above)
+     function cE(EE, mE) {
+       var XE;
+       const uE = null !== (XE = EE.settledGames) && void 0 !== XE ? XE : null;
+       if (null === uE) return null;
+       if (!mE) return EE.gamesOnly ??= {
+         games: uE,
+         plans: []
+       }, EE.gamesOnly;
+       const OE = EE.settledPlans;
+       return void 0 === OE ? null : (EE.withPlans ??= {
+         games: uE,
+         plans: OE
+       }, EE.withPlans)
+     }
+     const LE = new class {
+       constructor(EE, mE) {
+ ... (31 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L654-L700` → after: `L302-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L302-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L302-L305) · [Before (L654-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L654-L700)

```diff
-         gameNameWithVariation: kk
-       } = (0, gk.E)();
-       if ((0, bk.useEffect)(FR.w, []), kk && (0, jR.u)(kk)) return (0, Hk.jsx)(vR, {
-         urlId: kk
-       }, kk);
-       const Rk = kk && (0, rR.j)(kk) ? kk : "firstParty";
-       return (0, Hk.jsx)(iR, {}, Rk)
-     }
- 
-     function vR(kk) {
-       let {
-         urlId: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, yk.D)(), {
- ... (31 more removed lines; see GitHub link above)
+         data: EE,
+         failed: mE
+       } = lE.e.getState();
+       null !== EE || mE || lE.e.refreshUnlessFetching()
```

#### 26. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L704-L852` → after: `L309-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L309-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L309-L314) · [Before (L704-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L704-L852)

```diff
-       (0, ek.navigateToHomePage)(), (0, XR.f)(kk, Rk)
-     }
- 
-     function iR(kk) {
-       var Rk, jk, wk, Tk, Uk, Gk, Ik, Xk;
-       let {
-         gameNameWithVariation: xk,
-         knownCustomGame: Jk = null
-       } = kk;
-       const {
-         t: Nk
-       } = (0, yk.D)();
-       (0, UR.f)();
-       const vk = (0, UR.l)(),
-         {
-           userContext: ik,
- ... (133 more removed lines; see GitHub link above)
+       const [XE, OE] = (0, uE.useState)((() => EE ? LE.peek(mE) : null));
+       return (0, uE.useEffect)((() => {
+         if (!EE) return;
+         let XE = !1;
+         return LE.load(mE).then((EE => {
+           XE || OE(EE)
```

#### 27. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L854` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L316) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L854)

```diff
-           kk = !1
+           XE = !0
```

#### 28. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L856-L859` → after: `L318-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L318-L319) · [Before (L856-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L856-L859)

```diff
-       }), [vR, Pk, DR.gameNameWithVariation, Uj, ik]), (0, bk.useEffect)((() => {
-         null !== PR && fR(Nk, PR.ownGame)
-       }), [PR, Nk]);
-       const Sj = !vR && null === iR;
+       }), [EE, mE]), EE ? XE : null
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L861-L885` → after: `L321-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L321-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L321-L329) · [Before (L861-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L861-L885)

```diff
-       function qj(kk) {
-         (0, ZR.l)(DR.gameNameWithVariation, null !== kk && void 0 !== kk ? kk : null, "game_page", void 0 !== kk) || function(kk) {
-           (0, HR.e)();
-           const Rk = void 0 === kk ? (0, cR.j)() : null;
-           hk(null !== Rk && void 0 !== Rk ? Rk : (0, dk.e)(DR.gameNameWithVariation, kk))
-         }(kk)
-       }(0, bk.useEffect)((() => {
-         Sj && (0, ek.navigateToHomePage)()
-       }), [Sj]), (0, bk.useEffect)((() => {
-         if (!1 === eR.canCreateCustomLobbies) return;
-         let kk = !0;
-         return null !== eR.showWorldsInsteadOfCustomLobbies && !1 === Pk && (jj(!0), uk.d.getFavouriteLobbies(ik).then((kk => {
-           wj(kk)
-         })), uk.d.getOpenCustomLobbies(ik, {
-           gameNameWithVariation: eR.showWorldsInsteadOfCustomLobbies ? "classic" : DR.gameNameWithVariation,
-           onlyOwnedLobbies: "owned" === Tj,
- ... (9 more removed lines; see GitHub link above)
+     function AE() {
+       let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const mE = (0, pE.useMemberCorePlansSold)(),
+         XE = eE(EE && mE, !0);
+       return (0, uE.useMemo)((() => null === XE ? null : function(EE, mE) {
+         const [XE] = mE;
+         return 0 === EE.length || void 0 === XE ? null : {
+           games: EE,
+           smallestPlan: XE.pkg
```

#### 30. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L887-L1316` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L331) · [Before (L887-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L887-L1316)

```diff
-       }), [Pk, DR, Tj, eR.showWorldsInsteadOfCustomLobbies, eR.canCreateCustomLobbies, ik]);
-       const nj = (0, bk.useCallback)((async kk => {
-           try {
-             if (!Qj) return;
-             Qj.includes(kk) ? (uk.d.unfavouriteLobby(ik, kk), wj(Qj.filter((Rk => Rk !== kk)))) : (uk.d.favouriteLobby(ik, kk).catch((kk => {
-               console.error("Failed to favourite lobby", kk)
-             })), wj([...Qj, kk]))
-           } catch (Rk) {
-             console.error("Failed to like lobby", Rk)
-           }
-         }), [ik, Qj]),
-         Kj = (null === XR || void 0 === XR ? void 0 : XR.schematicId) === (0, rR.t)(ER.gameNameWithVariation) ? XR : null,
-         aj = Kj && (0, tk.G)(ER.gameNameWithVariation, (kk => Nk(kk)), Kj);
-       (0, Wk.h)(Kj && (0, tk.z)(ER.gameNameWithVariation, Kj));
-       const pj = sk.featureFlags.canUseCustomLobbies && !0 === eR.canCreateCustomLobbies;
-       (0, bk.useEffect)((() => {
- ... (414 more removed lines; see GitHub link above)
+       }(XE.games, XE.plans)), [XE])
```

#### 31. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1319-L1353` → after: `L334-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L334-L336) · [Before (L1319-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1319-L1353)

```diff
-     function VR(kk) {
-       let {
-         variation: Rk,
-         isSelected: jk,
-         children: Yk
-       } = kk;
-       const yk = CR.c[Rk],
-         Ak = (0, wk.j)(Rk, (0, wk.n)(yk)),
-         Ck = (0, Qk.f)(Ak),
-         Ek = (0, Tk.f)([(0, wk.i)(Rk, (0, wk.c)(yk))]);
-       return (0, Hk.jsxs)(rk.b, {
-         as: ek.LinkPreserveSearch,
-         level: 3,
-         surface: "raised",
-         to: (0, tk.z)(Rk),
-         replace: !0,
- ... (19 more removed lines; see GitHub link above)
+     function PE() {
+       var EE, mE;
+       return null !== (EE = null === (mE = eE(!0, !1)) || void 0 === mE ? void 0 : mE.games) && void 0 !== EE ? EE : null
```

#### 32. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1356` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L339) · [Before (L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1356)

```diff
-   9578: (kk, Rk, jk) => {
+   9945: (EE, mE, XE) => {
```

#### 33. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1358` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L341-L343) · [Before (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1358)

```diff
-       c: () => Ik
+       e: () => CE,
+       i: () => cE,
+       j: () => IE
```

#### 34. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1360-L1458` → after: `L345-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L345-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L345-L355) · [Before (L1360-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1360-L1458)

```diff
-     var rk = jk(76),
-       Yk = jk(1970),
-       Qk = jk(2015),
-       wk = jk(3014),
-       Tk = jk(1454),
-       ck = jk(1982),
-       yk = jk(1842),
-       Uk = jk(1867),
-       Ak = jk(1383),
-       Ck = jk.n(Ak),
-       Ek = jk(9572),
-       Gk = jk(1413);
- 
-     function Lk(kk) {
-       let {
-         info: Rk,
- ... (83 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(4642),
+       pE = XE(2032),
+       lE = XE(2210),
+       UE = XE(1441),
+       DE = XE(1448);
+     class qE extends OE.e {
+       constructor() {
+         super("MemberCore delegations", ((EE, mE) => pE.b.makeSocialApiRequest("/social/membercores/mine", EE, {}, {
+           retries: mE ? 0 : 1,
+           minTimeout: 3e3
```

#### 35. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1460-L1523` → after: `L357-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L357-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L357-L379) · [Before (L1460-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1460-L1523)

```diff
-       };
-       return (0, Gk.jsxs)("div", {
-         className: "ApprovalInfoPopupBody",
-         children: [(0, Gk.jsx)(Bk.c, {
-           role: "heading",
-           "aria-level": 1,
-           children: Ck("studio:approvalTitle")
-         }), !Ik && !lk && (0, Gk.jsx)("div", {
-           className: "ApprovalInfoPopupLoader",
-           children: (0, Gk.jsx)(ck.c, {})
-         }), lk && (0, Gk.jsx)("div", {
-           className: "ApprovalInfoPopupError",
-           children: lk
-         }), Ik && (0, Gk.jsxs)(Gk.Fragment, {
-           children: [(0, Gk.jsx)(Lk, {
-             info: Ik
- ... (48 more removed lines; see GitHub link above)
+       }
+       refetchWhileShown() {
+         return this.watchAccount(), this.refreshOnPush(lE.e, "memberships")
+       }
+       async end(EE) {
+         const mE = {
+             delegationId: EE
+           },
+           XE = await this.send("/social/membercores/end", mE);
+         return "ended" === XE.outcome && this.refresh(), XE
+       }
+       async endLockNow(EE) {
+         const mE = {
+           delegationId: EE
+         };
+         await this.send("/social/membercores/end-lock-now", mE), this.refresh()
+ ... (7 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1525-L1540` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L381) · [Before (L1525-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1525-L1540)

```diff
-   },
-   9572: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Tk,
-       d: () => wk
-     });
-     var rk = jk(472),
-       Yk = jk(1528);
-     const Qk = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
+     const CE = new qE;
```

#### 37. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1544-L1600` → after: `L385-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L385-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L385-L391) · [Before (L1544-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1544-L1600)

```diff
-         t: kk,
-         selectedLanguage: Rk
-       } = (0, Yk.D)();
-       return {
-         statusText: Rk => kk(Qk[Rk]),
-         rowText: jk => {
-           const Qk = (kk, jk) => (0, rk.ab)((0, Yk.n)(Rk.code, kk), 0, jk),
-             wk = (Rk, jk) => null === jk ? Rk : kk("studio:approvalWithMinDays", {
-               value: Rk,
-               days: jk
-             });
-           switch (jk.kind) {
-             case "ownerAccountAge": {
-               const Rk = jk.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
-               return {
-                 label: kk("studio:approvalAccountAgeLabel"),
- ... (41 more removed lines; see GitHub link above)
+         userContext: EE
+       } = (0, UE.d)();
+       (0, uE.useEffect)((() => CE.refetchWhileShown()), []);
+       const mE = (0, OE.h)(CE, !0);
+       return mE.accountId === EE.whamm ? mE : {
+         ...mE,
+         data: null
```

#### 38. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1604-L1605` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L395-L396) · [Before (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1604-L1605)

```diff
-     function Tk(kk) {
-       return null === kk.manualOverride && kk.rows.some((kk => "reportHold" === kk.kind && !kk.passed))
+     function cE(EE, mE) {
+       return null !== EE && 0 === EE.ownedCores && mE.loaded && null === mE.subscription
```

#### 39. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1608` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L399) · [Before (L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1608)

```diff
-   13105: (kk, Rk, jk) => {
+   9950: (EE, mE, XE) => {
```

#### 40. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1612-L1615` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L403-L405) · [Before (L1612-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1612-L1615)

```diff
-       l: () => Dk,
-       o: () => Ik,
-       s: () => Bk,
-       t: () => dk
+       j: () => pE,
+       m: () => lE,
+       p: () => OE
```

#### 41. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1617-L1669` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L407) · [Before (L1617-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1617-L1669)

```diff
-     var rk = jk(782),
-       Yk = jk(446),
-       Qk = jk(152),
-       wk = jk(13113),
-       Tk = jk(472);
-     const ck = {
-       skyblock: [wk.c]
-     };
-     var yk = jk(776),
-       Uk = jk(147),
-       Ak = jk(5114),
-       Ck = jk(39),
-       Ek = jk(2375),
-       Gk = jk(3109);
-     const Lk = {
-       listedVariations: null,
- ... (37 more removed lines; see GitHub link above)
+     var uE = XE(2742);
```

#### 42. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1694-L1716` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L411) · [Before (L1694-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1694-L1716)

```diff
-       const Tk = kk => {
-           const jk = (0, rk.t)(kk),
-             Yk = Rk.find((Rk => "custom" === Rk.type ? Rk.schematicId === jk : Rk.gameNameWithVariation === kk));
-           return Yk ? [...Yk.recentLobbies] : []
-         },
-         ck = (0, Ek.getRecentGameNameWithVariationLobbiesKey)(kk),
-         yk = null !== (wk = Ck.k.getItem(ck)) && void 0 !== wk ? wk : [],
-         Uk = [...Tk(kk), ...yk],
-         Ak = [];
-       for (const rk of Uk)(0, Yk.F)(rk) && !Ak.includes(rk) && Ak.push(rk);
-       let Gk = Uk;
-       if (jk) {
-         const kk = Tk("classic_worlds"),
-           Rk = Uk.filter((Rk => !kk.includes(Rk)));
-         Gk = [...kk, ...Rk]
-       }
- ... (7 more removed lines; see GitHub link above)
+       return null !== (XE = EE.find((EE => EE.cores >= mE))) && void 0 !== XE ? XE : null
```

#### 43. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1720-L1727` → after: `L415-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L415-L421) · [Before (L1720-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1720-L1727)

```diff
-       var Rk, jk, rk;
-       return null !== (Rk = null !== (jk = (0, Qk.i)() ? function(kk) {
-         for (const [Rk, jk] of Object.entries(ck)) {
-           const rk = [Rk, ...jk.map((kk => (0, Tk.Rb)(Rk, kk)))];
-           if (rk.includes(kk)) return rk
-         }
-         return null
-       }(kk) : null) && void 0 !== jk ? jk : null === (rk = Uk.c[kk]) || void 0 === rk ? void 0 : rk.listedVariations) && void 0 !== Rk ? Rk : null
+       return EE.flatMap((EE => {
+         const mE = (0, uE.K)(EE.productId);
+         return null === mE ? (console.warn(`Billing: the MemberCores placement sells ${EE.productId}, which is no MemberCore plan`), []) : [{
+           cores: mE,
+           pkg: EE
+         }]
+       })).sort(((EE, mE) => EE.cores - mE.cores))
```

#### 44. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1731-L1788` → after: `L429-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L429-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L429-L432) · [Before (L1731-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1731-L1788)

```diff
-       var Rk, jk;
-       const rk = Ik(kk);
-       if (!rk || 0 === rk.length || rk.includes(kk)) return kk;
-       const Yk = Ck.k.getItem((0, Gk.n)(kk));
-       return Yk && rk.includes(Yk) ? Yk : null !== (Rk = null === (jk = Uk.c[kk]) || void 0 === jk ? void 0 : jk.defaultListedVariation) && void 0 !== Rk ? Rk : rk[0]
-     }
-   },
-   12899: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Dk,
-       f: () => bk
-     });
-     var rk = jk(761),
-       Yk = jk(933),
-       Qk = jk(782),
-       wk = jk(1356),
- ... (42 more removed lines; see GitHub link above)
+       return EE.flatMap((EE => {
+         const mE = (0, uE.K)(EE);
+         return null === mE ? (console.warn(`Billing: a MemberCore subscription can change to ${EE}, which is no MemberCore plan`), []) : [mE]
+       }))
```

#### 45. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1792-L1823` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L436) · [Before (L1792-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1792-L1823)

```diff
-       !0 !== (null === Rk || void 0 === Rk ? void 0 : Rk.takenDown) ? lk(kk, kk("general:cantJoinThisGame"), Yk.c.customGameTakenDown.text) : Ik(kk, "lock", kk("studio:gameTakenDownTitle", {
-         game: Rk.name
-       }), kk("studio:viewInStudio"), Rk.schematicId)
-     }
- 
-     function Bk() {
-       return (0, Qk.t)(ck.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function Ik(kk, Rk, jk, rk, Yk) {
-       !0 === await Ak.NotificationProvider.showPromptPopup({
-         icon: Rk,
-         title: jk,
-         confirmText: rk,
-         cancelText: kk("general:cancel")
-       }).getResult() && (0, Gk.navigatePreserveSearch)((0, Lk.n)((0, wk.c)(Yk), "manage"))
-     }
- ... (16 more removed lines; see GitHub link above)
+       return EE.filter((EE => mE.includes(EE.cores)))
```

#### 46. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1826` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L439) · [Before (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1826)

```diff
-   12896: (kk, Rk, jk) => {
+   9958: (EE, mE, XE) => {
```

#### 47. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1829-L1834` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L442) · [Before (L1829-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1829-L1834)

```diff
-       f: () => ck,
-       g: () => wk,
-       k: () => Uk,
-       l: () => Ak,
-       p: () => Ek,
-       t: () => Ck
+       f: () => oE
```

#### 48. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1836-L1837` → after: `L444-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L444-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L444-L456) · [Before (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1836-L1837)

```diff
-     var rk = jk(933),
-       Yk = jk(7094);
+     var uE = XE(86),
+       OE = XE(4753),
+       pE = XE(4745),
+       lE = XE(170),
+       UE = XE(1441),
+       DE = XE(2210),
+       qE = XE(2714),
+       CE = XE(4803),
+       IE = XE(5088),
+       cE = XE(5096),
+       LE = XE(5080),
+       ME = XE(4731),
+       eE = XE(4735);
```

#### 49. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1839-L1854` → after: `L458-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L458-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L458-L466) · [Before (L1839-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1839-L1854)

```diff
-     function Qk(kk) {
-       return wk(kk) === rk.c.gameOrPluginOnPlayerAuthRejected.code
-     }
- 
-     function wk(kk) {
-       return "object" === typeof kk && null !== kk ? kk.code : void 0
-     }
-     const Tk = new Set([rk.c.failedConnectionArgs.code, rk.c.failedConnectionArgs2.code, rk.c.failedConnectionArgs4.code, rk.c.failedConnectionArgs5.code]);
- 
-     function ck(kk) {
-       return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && Tk.has(kk.code)
-     }
-     let yk = 0;
- 
-     function Uk() {
-       return yk++, 1 === yk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function AE(EE, mE) {
+       let {
+         customerInfo: XE
+       } = EE;
+       const uE = (0, lE.e)(XE.entitlements, mE);
+       if (void 0 !== uE) return Object.entries(XE.subscriptions).find((EE => {
+         let [, mE] = EE;
+         return mE.productId === uE.productId && mE.store === uE.store && !(0, OE.p)(mE.status)
+       }))
```

#### 50. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1859` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L471) · [Before (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1859)

```diff
-       return null !== (Rk = Object.keys(Yk.d).find((Rk => Yk.d[Rk] === kk))) && void 0 !== Rk ? Rk : null
+       return null !== (mE = EE.pendingProductId) && void 0 !== mE ? mE : EE.productId
```

#### 51. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1862-L1869` → after: `L474-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L474-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/174.js#L474-L573) · [Before (L1862-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/174.js#L1862-L1869)

```diff
-     function Ck(kk) {
-       return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const Ek = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+     function oE(EE, mE) {
+       var XE;
+       const {
+         userContext: OE
+       } = (0, UE.d)(), oE = (0, qE.usePurchasesAllowed)(), JE = mE && oE, TE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.placementId) && void 0 !== XE ? XE : null, yE = (0, uE.useRef)(EE);
+       yE.current = EE;
+       const [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(!1), [zE, QE] = (0, uE.useState)(!1), [SE, iE] = (0, uE.useState)(null), [sE, RE] = (0, uE.useState)(0);
+       (0, uE.useEffect)((() => {
+         if (!JE) return;
+         let EE = !1;
+         const mE = () => {
+           (async function(EE) {
+             var mE, XE;
+             const [uE, OE] = await Promise.all([(0, eE.getBillingClient)().getSubscriptions(), null === EE ? [] : (0, ME.h)(EE.placementId)]), pE = void 0 === (null === EE || void 0 === EE ? void 0 : EE.renewalPlacementIdOf) ? void 0 : AE(uE, EE.entitlementId), lE = void 0 === pE … [truncated]
+             return [uE, null === lE ? OE : await (0, ME.h)(lE)]
+           })(yE.current).then((mE => {
+ ... (84 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/175.js#L4-L21) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/175.js#L4)

```diff
-   38847: (kk, Rk, jk) => {
+   38322: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       prefetchStoreOffers: () => UE
+     });
+     var uE = XE(25),
+       OE = XE(4731),
+       pE = XE(2407),
+       lE = XE(9968);
+ 
+     function UE(EE) {
+       let mE = !1;
+       (0, pE.d)((() => {
+         (0, OE.k)();
+         (mE || void 0 === EE ? "landingPage" === uE.e.get("gameState") : EE) && (0, lE.c)()
+       })), mE = !0
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L661-L664` → after: `L194-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L194-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/175.js#L194-L199) · [Before (L661-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/175.js#L661-L664)

```diff
-     const rk = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       Yk = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       Qk = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       wk = 3;
+     var uE = XE(2742);
+ 
+     function OE(EE, mE) {
+       var XE;
+       return null !== (XE = EE.find((EE => EE.cores >= mE))) && void 0 !== XE ? XE : null
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L667-L688` → after: `L202-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L202-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/175.js#L202-L213) · [Before (L667-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/175.js#L667-L688)

```diff
-       return void 0 === kk ? -1 : Yk.indexOf(kk)
-     }
- 
-     function ck(kk, Rk) {
-       return Tk(Rk) > Tk(kk) ? Rk : kk
-     }
-   },
-   9602: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => rk,
-       f: () => Qk,
-       h: () => Tk,
-       k: () => yk
-     });
-     const rk = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((kk => `Key${kk}`)), ...Array.from({
-         length: 10
- ... (6 more removed lines; see GitHub link above)
+       return EE.flatMap((EE => {
+         const mE = (0, uE.K)(EE.productId);
+         return null === mE ? (console.warn(`Billing: the MemberCores placement sells ${EE.productId}, which is no MemberCore plan`), []) : [{
+           cores: mE,
+           pkg: EE
+         }]
+       })).sort(((EE, mE) => EE.cores - mE.cores))
+     }
+     const lE = {
+       entitlementId: uE.F,
+       placementId: uE.N
+     };
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L691-L702` → after: `L216-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L216-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/175.js#L216-L223) · [Before (L691-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/175.js#L691-L702)

```diff
-       var Rk;
-       return null !== (Rk = Yk.get(kk)) && void 0 !== Rk ? Rk : 0
-     }
-     const wk = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
- 
-     function Tk(kk) {
-       return /^Key[A-Z]$/.test(kk) ? "letter" : /^(Digit|Numpad)\d$/.test(kk) ? "digit" : wk.has(kk) ? "symbol" : null
-     }
-     const ck = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
- 
-     function yk(kk) {
-       return 1 << ck.indexOf(kk)
+       return EE.flatMap((EE => {
+         const mE = (0, uE.K)(EE);
+         return null === mE ? (console.warn(`Billing: a MemberCore subscription can change to ${EE}, which is no MemberCore plan`), []) : [mE]
+       }))
+     }
+ 
+     function DE(EE, mE) {
+       return EE.filter((EE => mE.includes(EE.cores)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L4)

```diff
-   55676: (kk, Rk, jk) => {
+   9985: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L6)

```diff
-       onCreatorPurchaseGameMessage: () => tR
+       default: () => TE
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L1388` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L8-L26) · [Before (L8-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L8-L1388)

```diff
-     var rk = jk(2604),
-       Yk = jk(3414),
-       Qk = jk(1828),
-       wk = jk(1995),
-       Tk = jk(4886),
-       ck = jk(3224),
-       yk = jk(5582),
-       Uk = (jk(4699), jk(1528)),
-       Ak = jk(4655),
-       Ck = jk(4277),
-       Ek = jk(76),
-       Gk = jk(1383),
-       Lk = jk.n(Gk),
-       Dk = jk(1970);
-     class bk {
-       constructor(kk, Rk) {
- ... (1365 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(2059),
+       pE = XE(780),
+       lE = XE(2630),
+       UE = XE(1394),
+       DE = XE(7593),
+       qE = XE(1530),
+       CE = XE(1897),
+       IE = XE(2001),
+       cE = XE(2050),
+       LE = XE(1991),
+       ME = XE(7050),
+       eE = XE(1441),
+       AE = XE(9992),
+       PE = XE(10007),
+       oE = XE(1412);
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1392-L1428` → after: `L30-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L30-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L30-L99) · [Before (L1392-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1392-L1428)

```diff
-         userContext: kk
-       } = (0, Tk.d)();
-       (0, rk.useEffect)((() => Uk.refetchWhileShown()), []);
-       const Rk = (0, Yk.m)(Uk, !0);
-       return Rk.accountId === kk.whamm ? Rk : {
-         ...Rk,
-         data: null
-       }
-     }
- 
-     function Ck(kk, Rk) {
-       return null !== kk && 0 === kk.ownedCores && Rk.loaded && null === Rk.subscription
-     }
-   },
-   9945: (kk, Rk, jk) => {
-     jk.d(Rk, {
- ... (21 more removed lines; see GitHub link above)
+         t: EE
+       } = (0, qE.F)(), mE = (0, cE.useNavigatePreserveSearch)(), XE = (0, OE.w)(), {
+         userContext: AE,
+         isUserContextUpdating: JE
+       } = (0, eE.d)(), {
+         feed: TE,
+         answer: bE,
+         refetch: HE
+       } = (0, PE.m)(AE, JE ? null : PE.i);
+       (0, uE.useEffect)((() => {
+         lE.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), UE.f.close({
+           gameState: "landingPage"
+         })
+       }), [XE.key]);
+ ... (54 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1436-L1443` → after: `L103-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L103-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L103-L114) · [Before (L1436-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1436-L1443)

```diff
-       return kk.flatMap((kk => {
-         const Rk = (0, rk.n)(kk);
-         return null === Rk ? (console.warn(`Billing: a MemberCore subscription can change to ${kk}, which is no MemberCore plan`), []) : [Rk]
-       }))
-     }
- 
-     function ck(kk, Rk) {
-       return kk.filter((kk => Rk.includes(kk.cores)))
+       let {
+         feed: mE
+       } = EE;
+       const XE = (0, uE.useMemo)((() => (0, AE.o)(mE.entries)), [mE]);
+       return (0, oE.jsx)(uE.Suspense, {
+         fallback: (0, oE.jsx)(IE.b, {}),
+         children: (0, oE.jsx)(JE, {
+           feed: mE,
+           entries: XE,
+           expanded: !0
+         })
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1446` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L117) · [Before (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1446)

```diff
-   9961: (kk, Rk, jk) => {
+   9992: (EE, mE, XE) => {
```

#### 7. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1451` → after: `L123-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L123-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L123-L126) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1451)

```diff
-       j: () => Tk
+       h: () => UE,
+       k: () => eE,
+       o: () => ME,
+       r: () => CE
```

#### 8. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1453-L1456` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L128-L129) · [Before (L1453-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1453-L1456)

```diff
-     var rk = jk(4756),
-       Yk = jk(2708),
-       Qk = jk(1163),
-       wk = jk(4742);
+     var uE = XE(9999),
+       OE = XE(460);
```

#### 9. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1458-L1470` → after: `L131-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L131-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L131-L137) · [Before (L1458-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1458-L1470)

```diff
-       appStore: "App Store",
-       googlePlay: "Google Play",
-       discord: "Discord"
-     };
- 
-     function ck(kk, Rk) {
-       return null !== Rk && void 0 !== Rk ? Rk : rk.l[kk]
-     }
- 
-     function yk(kk, Rk) {
-       const jk = Object.values(kk.subscriptions).find((kk => kk.store === Rk && !(0, rk.i)(kk.status)));
-       return void 0 === jk ? null : ck(Rk, jk.managementUrl)
-     }
+         published: "hammer",
+         achievements: "trophy",
+         played: "gamepad",
+         streakMilestone: "fire",
+         streakLost: "heart-crack"
+       },
+       lE = 3;
```

#### 10. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1472-L1477` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L139-L140) · [Before (L1472-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1472-L1477)

```diff
-     function Uk(kk, Rk) {
-       let {
-         store: jk,
-         managementUrl: Qk
-       } = kk;
-       if (!(0, rk.h)(jk)) return null;
+     function UE(EE, mE, XE, uE) {
+       const OE = XE ? EE : EE.slice(0, uE);
```

#### 11. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1479-L1480` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L142-L144) · [Before (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1479-L1480)

```diff
-         store: jk,
-         url: jk === Rk || !(0, Yk.b)(Rk) ? ck(jk, Qk) : null
+         listed: OE,
+         more: Math.max(0, mE - OE.length),
+         canOpen: OE.length < EE.length
```

#### 12. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1483-L1491` → after: `L147-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L147-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L147-L161) · [Before (L1483-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1483-L1491)

```diff
-     async function Ak() {
-       try {
-         return function(kk) {
-           const Rk = new Map;
-           for (const {
-               store: jk,
-               status: Yk,
-               autoRenewStatus: Qk,
-               managementUrl: wk
+ 
+     function DE(EE, mE, XE, uE) {
+       switch (mE.ffKind) {
+         case "published": {
+           const EE = uE.customGamePath({
+             schematicId: mE.ffSchematicId,
+             urlId: mE.ffGameUrlId,
+             name: mE.ffGameName
+           });
+           return {
+             key: "friendsFeed:published",
+             values: {},
+             game: {
+               name: mE.ffGameName,
+               path: EE
```

#### 13. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1493-L1498` → after: `L163-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L163-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L163-L181) · [Before (L1493-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1493-L1498)

```diff
-             of Object.values(kk.subscriptions)) !(0, rk.h)(jk) || (0, rk.i)(Yk) || "willNotRenew" === Qk || Rk.has(jk) || Rk.set(jk, ck(jk, wk));
-           return Array.from(Rk, (kk => {
-             let [Rk, jk] = kk;
-             return {
-               store: Rk,
-               managementUrl: jk
+           }
+         }
+         case "achievements": {
+           const EE = mE.ffKeys.map(uE.achievementTitle).find((EE => null !== EE));
+           if (EE) {
+             const XE = mE.ffCount - 1;
+             return XE > 0 ? {
+               key: "friendsFeed:achievementAndMore",
+               values: {
+                 achievement: EE,
+                 count: XE
+               },
+               game: null
+             } : {
+               key: "friendsFeed:achievement",
+               values: {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1500-L1503` → after: `L183-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L183-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L183-L238) · [Before (L1500-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1500-L1503)

```diff
-           }))
-         }(await (0, Qk.g)((0, wk.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
-       } catch (kk) {
-         return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", kk), null
+           }
+           return 1 === mE.ffCount ? {
+             key: "friendsFeed:achievementsOne",
+             values: {},
+             game: null
+           } : {
+             key: "friendsFeed:achievementsMany",
+             values: {
+               count: mE.ffCount
+             },
+             game: null
+           }
+         }
+         case "played": {
+           const XE = mE.ffPlayed;
+           let pE;
+ ... (40 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1506-L1512` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L241) · [Before (L1506-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1506-L1512)

```diff
-   },
-   9967: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Qk
-     });
-     var rk = jk(4756),
-       Yk = jk(163);
+     const qE = "\0";
```

#### 16. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1514-L1518` → after: `L243-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L243-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L243-L250) · [Before (L1514-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1514-L1518)

```diff
-     function Qk(kk, Rk, jk) {
-       const Qk = (0, Yk.b)(kk.entitlements, Rk);
-       return void 0 === Qk || null === Qk.expiresAt || (0, rk.g)(Qk) <= jk ? null : Qk.willRenew && null === Qk.billingIssueDetectedAt ? {
-         renews: !0,
-         at: Math.max(Qk.expiresAt, jk)
+     function CE(EE, mE) {
+       return EE(mE.key, {
+         ...mE.values,
+         player: `${qE}player${qE}`,
+         game: `${qE}game${qE}`,
+         more: `${qE}more${qE}`
+       }).split(qE).map(((EE, mE) => mE % 2 === 1 ? {
+         ffSlot: EE
```

#### 17. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1520-L1522` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L252-L253) · [Before (L1520-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1520-L1522)

```diff
-         renews: !1,
-         at: (0, rk.g)(Qk)
-       }
+         ffText: EE
+       })).filter((EE => !("ffText" in EE) || "" !== EE.ffText))
```

#### 18. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1538` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L257-L258) · [Before (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1538)

```diff
-       return null !== kk && kk.info.store === (0, Qk.getBillingStore)()
+       const mE = new Date(EE);
+       return mE.setHours(0, 0, 0, 0), mE.getTime()
```

#### 19. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1542` → after: `L262-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L262-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L262-L273) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1542)

```diff
-       return (0, rk.useMemo)((() => null === kk ? [] : (0, wk.b)(kk)), [kk])
+       switch (EE.ffKind) {
+         case "played": {
+           const mE = EE.ffPlayed;
+           if (!("ffGame" in mE) && null === mE.ffSchematicId) return null;
+           const XE = "ffGame" in mE ? `g${mE.ffGame}` : `c${mE.ffSchematicId}`;
+           return `${EE.ffPlayer}|played|${XE}|${IE(EE.ffAt)}`
+         }
+         case "achievements":
+           return `${EE.ffPlayer}|achievements|${IE(EE.ffAt)}`;
+         default:
+           return null
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1545-L1554` → after: `L276-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L276-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L276-L292) · [Before (L1545-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1545-L1554)

```diff
-     function Uk(kk) {
-       let {
-         subscription: Rk,
-         reload: jk
-       } = kk;
-       const rk = yk(ck(Rk) ? Rk.actions.changeTo : null);
-       return null === Rk || 0 === rk.length ? null : {
-         subscription: Rk,
-         levels: rk,
-         reload: jk
+     function LE(EE, mE) {
+       if ("played" === EE.ffKind && "played" === mE.ffKind) {
+         const XE = null === EE.ffMinutes || null === mE.ffMinutes ? null : EE.ffMinutes + mE.ffMinutes;
+         return {
+           ...EE,
+           ffAt: Math.max(EE.ffAt, mE.ffAt),
+           ffMinutes: XE
+         }
+       }
+       if ("achievements" === EE.ffKind && "achievements" === mE.ffKind) {
+         const XE = Array.from(new Set([...EE.ffKeys, ...mE.ffKeys])).slice(0, uE.b);
+         return {
+           ...EE,
+           ffAt: Math.max(EE.ffAt, mE.ffAt),
+           ffKeys: XE,
+           ffCount: EE.ffCount + mE.ffCount
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1559-L1570` → after: `L298-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L298-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L298-L313) · [Before (L1559-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1559-L1570)

```diff
-       var Rk;
-       let {
-         subscription: jk
-       } = kk;
-       const rk = ck(jk),
-         Qk = yk(rk ? jk.actions.changeAtRenewalTo : null),
-         wk = rk ? jk.info.pendingProductId : null,
-         Tk = null === wk ? null : null !== (Rk = (0, Yk.n)(wk)) && void 0 !== Rk ? Rk : null;
-       return null === jk || 0 === Qk.length && null === Tk ? null : {
-         subscription: jk,
-         levels: Qk,
-         movingTo: Tk
+       const mE = [],
+         XE = new Map;
+       for (const uE of function(EE) {
+           return EE.map((EE => {
+             if ("streakMilestone" !== EE.ffKind && "streakLost" !== EE.ffKind || EE.ffAt % OE.f !== OE.f - 1) return EE;
+             const mE = new Date(EE.ffAt),
+               XE = new Date(mE.getUTCFullYear(), mE.getUTCMonth(), mE.getUTCDate(), 12).getTime();
+             return {
+               ...EE,
+               ffAt: Math.min(EE.ffAt, XE)
+             }
+           })).sort(((EE, mE) => mE.ffAt - EE.ffAt))
+         }(EE)) {
+         const EE = cE(uE),
+           OE = null === EE ? void 0 : XE.get(EE);
+         void 0 === OE ? (null !== EE && XE.set(EE, mE.length), mE.push(uE)) : mE[OE] = LE(mE[OE], uE)
```

#### 22. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1582-L1605` → after: `L319-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L319-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L319-L326) · [Before (L1582-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1582-L1605)

```diff
-       const Rk = (0, Qk.useMemberCorePlansSold)(),
-         {
-           offer: jk,
-           purchaseUnderWay: rk,
-           notice: Yk,
-           subscribeHeld: ck,
-           mountedRef: yk,
-           checkOut: Uk,
-           retry: Ak
-         } = (0, Tk.g)(Ck, kk);
-       let Ek = null;
-       return Rk && "unavailable" !== (null === jk || void 0 === jk ? void 0 : jk.kind) ? "loaded" === (null === jk || void 0 === jk ? void 0 : jk.kind) && (Ek = (0, wk.f)(jk.packages)) : Ek = [], {
-         plans: Ek,
-         loadFailed: Rk && "loadFailed" === (null === jk || void 0 === jk ? void 0 : jk.kind),
-         retry: Ak,
-         purchaseUnderWay: rk || ck,
- ... (8 more removed lines; see GitHub link above)
+       const mE = [];
+       for (const XE of EE) {
+         const EE = IE(XE.ffAt),
+           uE = mE[mE.length - 1];
+         (null === uE || void 0 === uE ? void 0 : uE.dayStart) === EE ? uE.entries.push(XE) : mE.push({
+           dayStart: EE,
+           entries: [XE]
+         })
```

#### 23. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1609` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L342) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1609)

```diff
-   9954: (kk, Rk, jk) => {
+   10007: (EE, mE, XE) => {
```

#### 24. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1611` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L344-L346) · [Before (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1611)

```diff
-       b: () => Sk
+       e: () => lE,
+       i: () => UE,
+       m: () => qE
```

#### 25. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1613-L1637` → after: `L348-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L348-L350) · [Before (L1613-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1613-L1637)

```diff
-     var rk = jk(76),
-       Yk = jk(4759),
-       Qk = jk(4756),
-       wk = jk(163),
-       Tk = jk(2956),
-       ck = jk(1454),
-       yk = jk(2205),
-       Uk = jk(835),
-       Ak = jk(1583),
-       Ck = jk(4230),
-       Ek = jk(2691),
-       Gk = jk(4783),
-       Lk = jk(4795),
-       Dk = jk(9961),
-       bk = jk(9967),
-       Bk = jk(4738),
- ... (9 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(2032),
+       pE = XE(10015);
```

#### 26. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1640-L1642` → after: `L353-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L353-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L353-L358) · [Before (L1640-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1640-L1642)

```diff
-       (0, Tk.e)({
-         titleKey: "payments:logInToManageSubscription"
-       })
+       return XE.e(177).then((() => XE(43475)))
+     }
+     const UE = "own";
+ 
+     function DE(EE, mE, XE) {
+       return OE.b.setFriendsFeedPrivacy(EE, mE, XE)
```

#### 27. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1647-L1649` → after: `L363-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L363-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L363-L403) · [Before (L1647-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1647-L1649)

```diff
-       const {
-         userContext: Tk
-       } = (0, ck.d)(), Sk = (0, Ek.usePurchasesAllowed)(), qk = Rk && Sk, nk = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.placementId) && void 0 !== jk ? jk : null, [Kk, ak] = (0, rk.useState)(null), [pk, zk] = (0, rk.useState)(!1), [Fk, Hk] = (0, rk.useState)(!1), … [truncated]
+       const [qE, CE] = (0, uE.useState)(null), [IE, cE] = (0, uE.useState)(null), LE = (0, uE.useRef)({
+         userContext: EE,
+         target: mE
+       });
+       LE.current = {
+         userContext: EE,
+         target: mE
+       };
+       const ME = (0, uE.useRef)(0),
+         eE = (0, uE.useCallback)(((EE, mE) => {
+           const XE = () => LE.current.userContext === EE && LE.current.target === mE;
+           if (!XE()) return Promise.resolve(!1);
+           const uE = ++ME.current;
+           return cE(null), OE.b.getFriendsFeed(EE, mE === UE ? null : mE).then((OE => {
+             if (uE !== ME.current || !XE()) return !1;
+             const pE = null === OE.ffEntries ? null : {
+ ... (25 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1651-L1669` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L405) · [Before (L1651-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1651-L1669)

```diff
-         if (!qk) return;
-         let kk = !1;
-         const Rk = () => {
-           Promise.all([(0, Ik.getBillingClient)().getSubscriptions(), null === nk ? [] : (0, Bk.g)(nk)]).then((Rk => {
-             let [jk, rk] = Rk;
-             kk || (ak({
-               for: Tk,
-               answer: jk,
-               packages: rk
-             }), zk(!1))
-           }), (Rk => {
-             console.error("Billing: loading the player's subscriptions failed:", Rk), kk || zk(!0)
-           }))
-         };
-         Rk();
-         const jk = yk.d.addRefetchListener("billing", Rk);
- ... (3 more removed lines; see GitHub link above)
+         if (null !== mE) return lE(), eE(EE, mE), AE
```

#### 29. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1671-L1776` → after: `L407-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L407-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L407-L418) · [Before (L1671-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1671-L1776)

```diff
-       const Jk = qk && null !== kk && null !== Kk && Kk.for === Tk,
-         Nk = Jk ? function(kk, Rk, jk, rk) {
-           var Yk, Tk, ck;
-           const {
-             customerInfo: yk,
-             actions: Uk
-           } = kk, Ak = (0, wk.b)(yk.entitlements, Rk), Ck = (0, bk.e)(yk, Rk, rk);
-           if (void 0 === Ak || null === Ck) return null;
-           const Gk = Object.entries(yk.subscriptions).find((kk => {
-             let [, Rk] = kk;
-             return Rk.productId === Ak.productId && Rk.store === Ak.store && !(0, Qk.i)(Rk.status)
-           }));
-           if (void 0 === Gk) return null;
-           const [Lk, Bk] = Gk, Ik = (0, Ek.getBillingStore)(), lk = null !== (Yk = Bk.pendingProductId) && void 0 !== Yk ? Yk : Bk.productId, Sk = Bk.store === Ik && null !== (Tk = jk.find((kk => kk.productId === lk))) && void 0 !== Tk ? Tk : null;
-           return {
-             key: Lk,
- ... (90 more removed lines; see GitHub link above)
+       const TE = (null === qE || void 0 === qE ? void 0 : qE.target) === mE && qE.userContext === EE ? qE : null,
+         yE = (0, uE.useMemo)((() => null !== TE && void 0 !== TE && TE.privacy ? {
+           ...TE.privacy,
+           ...oE
+         } : null), [TE, oE]);
+       let bE = "waiting";
+       return TE ? bE = "answered" : (null === IE || void 0 === IE ? void 0 : IE.target) === mE && IE.userContext === EE && (bE = "failed"), {
+         feed: null !== (XE = null === TE || void 0 === TE ? void 0 : TE.feed) && void 0 !== XE ? XE : null,
+         privacy: yE,
+         answer: bE,
+         setPrivacy: JE,
+         refetch: PE
```

#### 30. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1810` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L422) · [Before (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1810)

```diff
-   9832: (kk, Rk, jk) => {
+   10015: (EE, mE, XE) => {
```

#### 31. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1814-L1992` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L426-L427) · [Before (L1814-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1814-L1992)

```diff
-     const rk = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (163 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(1850);
```

#### 32. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1994-L2009` → after: `L429-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L429-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L429-L498) · [Before (L1994-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L1994-L2009)

```diff
-     function Ak(kk) {
-       return yk.has(kk)
-     }
- 
-     function Ck(kk) {
-       return Uk(kk) || Ak(kk)
-     }
-     let Ek = null;
- 
-     function Gk() {
-       return Ek ??= Object.keys(Yk.l).filter(Uk).sort(((kk, Rk) => Number(void 0 === Yk.l[kk].type) - Number(void 0 === Yk.l[Rk].type))), Ek
-     }
- 
-     function Lk(kk) {
-       var Rk, jk;
-       return ("GrayscaleArmour" === (null === (Rk = (0, wk.b)(Yk.l, kk)) || void 0 === Rk ? void 0 : Rk.type) || Object.hasOwn(Qk.c, kk)) && null !== (jk = (0, Qk.f)(kk)) && void 0 !== jk ? jk : null
+     function pE(EE, mE, XE) {
+       const uE = {
+         ...EE
+       };
+       return uE[mE] = XE, uE
+     }
+ 
+     function lE(EE, mE, XE, lE, UE) {
+       const [DE, qE] = (0, uE.useState)(null), [CE, IE] = (0, uE.useState)(mE);
+       CE !== mE && (IE(mE), qE(null));
+       const cE = (0, uE.useRef)({}),
+         LE = (0, uE.useRef)(0),
+         ME = (0, uE.useRef)(null),
+         eE = (0, uE.useRef)({}),
+         AE = (0, uE.useRef)(!0);
+       (0, uE.useEffect)((() => (AE.current = !0, () => {
+ ... (54 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2012-L2020` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L501) · [Before (L2012-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L2012-L2020)

```diff
-   9663: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => rk,
-       f: () => Yk
-     });
-     const rk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       Yk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
-   },
-   9791: (kk, Rk, jk) => {
+   9999: (EE, mE, XE) => {
```

#### 34. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2023` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L504-L505) · [Before (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L2023)

```diff
-       d: () => Qk
+       d: () => OE,
+       e: () => pE
```

#### 35. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2025-L2027` → after: `L507-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L507-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/176.js#L507-L509) · [Before (L2025-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/176.js#L2025-L2027)

```diff
-     var rk = jk(9713);
-     const Yk = "Air",
-       Qk = Object.freeze(new rk.e(Yk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     const uE = 50,
+       OE = ["gameAndTime", "gameOnly", "hidden"],
+       pE = ["shown", "hidden"]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/177.js#L4)

```diff
-   44757: (kk, Rk, jk) => {
+   43475: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/177.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/177.js#L6-L8)

```diff
-       openMobLineupPreview: () => Pk,
-       openMobPreview: () => uk,
-       openPetPreview: () => mk
+       FeedRowAchievements: () => QE,
+       FriendsFeedList: () => KE,
+       default: () => BE
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L10-L29` → after: `L10-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L10-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/177.js#L10-L31) · [Before (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/177.js#L10-L29)

```diff
-     var rk = jk(43159),
-       Yk = jk(43413),
-       Qk = jk(44765),
-       wk = jk(43684),
-       Tk = jk(43688),
-       ck = jk(43583),
-       yk = jk(44775),
-       Uk = jk(45576),
-       Ak = jk(45584),
-       Ck = jk(41938),
-       Ek = jk(44779),
-       Gk = jk(44794),
-       Lk = jk(44809),
-       Dk = jk(44814),
-       bk = jk(44947),
-       Bk = jk(44820),
- ... (4 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(460),
+       UE = XE(780),
+       DE = XE(4449),
+       qE = XE(2078),
+       CE = XE(1530),
+       IE = XE(5145),
+       cE = XE(1607),
+       LE = XE(4206),
+       ME = XE(2936),
+       eE = XE(2050),
+       AE = XE(1897),
+       PE = XE(1433),
+       oE = XE(9992),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L32-L33` → after: `L34-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L34-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/177.js#L34-L69) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/177.js#L32-L33)

```diff
-       const jk = function(kk) {
-         return kk.flatMap((kk => {
+       return "achievements" === EE.ffKind && mE ? EE.ffKeys.filter((EE => null !== mE.getFriendsFeedAchievementTitle(EE))) : []
+     }
+ 
+     function zE(EE) {
+       let {
+         entry: mE,
+         achievements: XE,
+         listed: uE
+       } = EE;
+       const OE = uE ? void 0 : jE(mE, XE)[0],
+         pE = void 0 !== OE && !0 === (null === XE || void 0 === XE ? void 0 : XE.hasFriendsFeedAchievementIcon(OE)) ? OE : void 0;
+       if (void 0 !== pE && XE) return (0, yE.jsx)("span", {
+         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
+         children: (0, yE.jsx)(XE.FriendsFeedAchievementIcon, {
+           achievementKey: pE
+         })
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L35-L72` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/177.js#L71-L75) · [Before (L35-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/177.js#L35-L72)

```diff
-           let [jk, rk] = kk;
-           const Yk = void 0 === rk || null === (Rk = (0, lk.l)(jk, rk)) || void 0 === Rk ? void 0 : Rk.attachments;
-           return null !== Yk && void 0 !== Yk ? Yk : []
-         }))
-       }(Rk).map((Rk => function(kk, Rk) {
-         const {
-           modelGlb: jk,
-           texture: rk
-         } = Rk, Yk = (0, bk.g)(Rk), Qk = `${(0,Bk.h)(jk,rk)}|${Yk.keepTransforms}`;
-         let wk = Sk.get(Qk);
-         return wk || (wk = (0, dk.g)(kk, jk, rk, Yk).then(dk.h, (kk => {
-           throw Sk.delete(Qk), kk
-         })), Sk.set(Qk, wk)), wk
-       }(kk, Rk).then((kk => ({
-         attachment: Rk,
-         nodes: kk
- ... (22 more removed lines; see GitHub link above)
+           lE && (null === (EE = DE.current) || void 0 === EE || EE.focus())
+         }), [lE]), "achievements" !== mE.ffKind || !XE || 0 === qE.length) return null;
+       if (1 === qE.length) return (0, yE.jsx)("div", {
+         className: "PlayerProfileFriendsFeedRowAchievementSingle",
+         children: XE.getFriendsFeedAchievementDescription(qE[0])
```

#### 6. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L74-L115` → after: `L77-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L77-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/177.js#L77-L137) · [Before (L74-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/177.js#L74-L115)

```diff
-       Rk.y_ = (0, Ik.g)().JA.engine.y_;
-       const jk = new Yk.c(Rk);
-       jk.clearColor = new wk.h(0, 0, 0, 0), jk.ambientColor = new wk.d(1, 1, 1);
-       const yk = new Qk.b("kE", Math.PI / 2, Math.PI / 2, 1, Tk.j.Zero(), jk),
-         Uk = new ck.e("light", new Tk.j(-.1, 1, -.3), jk);
-       return Uk.diffuse = new wk.d(1, 1, 1), Uk.specular = new wk.d(1, 1, 1), Uk.groundColor = new wk.d(.5, .5, .5), jk.onBeforeCameraRenderObservable.add((() => {
-         const kk = (0, Ik.g)();
-         kk.NA && kk.JA.T_.flushWithoutCulling()
-       })), tk = {
-         engine: Rk,
-         OR: jk,
-         canvas: kk,
-         camera: yk
-       }, tk
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       const IE = OE ? qE.slice(1) : qE,
+         cE = qE.length - IE.length,
+         LE = OE ? 1 / 0 : oE.b,
+         {
+           listed: ME,
+           more: eE,
+           canOpen: PE
+         } = (0, oE.h)(IE, mE.ffCount - cE, lE, LE);
+       return (0, yE.jsxs)("ul", {
+         className: "PlayerProfileFriendsFeedRowAchievements",
+         children: [ME.map(((EE, mE) => {
+           const uE = lE && mE === LE;
+           return (0, yE.jsxs)("li", {
+             ref: uE ? DE : void 0,
+             tabIndex: uE ? -1 : void 0,
+             className: "PlayerProfileFriendsFeedRowAchievementItem",
+ ... (45 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L117-L152` → after: `L139-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L139-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/177.js#L139-L178) · [Before (L117-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/177.js#L117-L152)

```diff
-         engine: fk,
-         OR: ik
-       } = Jk(), Vk = ik.onBeforeRenderObservable.add((() => {
-         var kk;
-         null === (kk = xk) || void 0 === kk || kk.render(fk.getDeltaTime())
-       })), sk = null === Zk ? null : vk(Zk).catch((kk => (console.error(`Mob preview: could not load ${Zk}`, kk), null)));
-       return Promise.all([Nk(Yk), sk, qk(Jk().OR, Hk)]).then((kk => {
-         var Rk, jk, rk, qk;
-         let [Nk, vk, fk] = kk;
-         if (tk) return;
-         const ik = (0, Ik.g)().JA.T_,
-           {
-             hitBoxDimensions: Vk
-           } = (0, Uk.d)(Yk),
-           sk = nk.c / Math.max(Vk.height, Vk.width);
-         if (Xk = (0, Dk.f)(Yk, sk * Sk, !0, !0), ik.setPosition(Xk, bk, -Vk.height * sk / 2 + (null !== (Rk = null === ck || void 0 === ck ? void 0 : ck.lift) && void 0 !== Rk ? Rk : 0) * nk.d, 0), ik.setRotationEulerY(Xk, Fk), Nk.meshApi instanceof ak.d && Hk.length > 0) {
- ... (20 more removed lines; see GitHub link above)
+         t: IE,
+         selectedLanguage: cE
+       } = (0, CE.F)(), LE = jE(mE, DE).length, ME = qE && LE >= 2, [eE, AE] = (0, uE.useState)(!1), PE = !ME && LE >= 2, JE = (0, oE.f)(IE, mE, OE, ME ? function(EE) {
+         return {
+           ...EE,
+           achievementTitle: () => null
+         }
+       }(pE) : pE), TE = "homePage:profileTimeAgo", bE = "streakMilestone" === mE.ffKind || "streakLost" === mE.ffKind ? null : IE(TE, {
+         time: (0, lE.O)((0, CE.q)(cE.code, TE), mE.ffAt, UE)
+       });
+       return (0, yE.jsxs)("li", {
+         className: "PlayerProfileFriendsFeedRow",
+         children: [(0, yE.jsx)(iE, {
+           player: XE,
+           isYou: OE
+         }), (0, yE.jsx)(zE, {
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L154-L156` → after: `L180-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L180-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/177.js#L180-L327) · [Before (L154-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/177.js#L154-L156)

```diff
-           }(fk, Xk)
-         } else Nk.meshApi.updateVariation(Xk, Yk, null !== Qk && void 0 !== Qk ? Qk : "default");
-         null !== Zk && null !== vk && function(kk, Rk, jk, rk) {
+             return "player" === EE.ffSlot ? (0, yE.jsx)(sE, {
+               player: XE,
+               isYou: OE
+             }, mE) : (0, yE.jsx)(RE, {
+               game: JE.game
+             }, mE)
+           }))
+         }), null !== bE && (0, yE.jsx)("span", {
+           className: "PlayerProfileFriendsFeedRowTime",
+           children: bE
+         }), (qE || PE && eE) && (0, yE.jsx)(QE, {
+           entry: mE,
+           achievements: DE,
+           beyondNamed: !qE
+         })]
+       })
+ ... (132 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L158-L267` → after: `L329-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L329-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/177.js#L329-L444) · [Before (L158-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/177.js#L158-L267)

```diff
-           const Qk = pk.q[kk],
-             wk = (0, Gk.n)();
-           (0, Gk.h)(Qk, null === (Yk = (0, Kk.e)(jk).meshMetadata.heldItemPositionParams) || void 0 === Yk ? void 0 : Yk.itemOffset, wk);
-           const ck = zk.d * wk.XA.y,
-             Uk = wk.usesQuaternion ? wk.quaternion : Tk.e.FromEulerVector(wk.rotation),
-             Ak = new yk.e(`${Rk.name}Hand`, Jk().OR);
-           Ak.position.U_((0, Lk.b)(wk.position, Uk, ck, Qk.heldModelOffsetY())), Ak.rotationQuaternion = Uk, Ak.XA.set(wk.XA.x, ck, wk.XA.z), Rk.clone(`${Rk.name}Held`, Ak).zK(!0);
-           const Ck = (0, Ik.g)().JA.T_;
-           Ck.attachTransformNode(Ak, rk, Ck.getNamedNode(rk, "ArmRightMesh"))
-         }(Zk, vk, Yk, Xk), ik.set(Xk, "aOpacity", 1);
-         const uk = null !== (jk = (0, Kk.e)(Yk).meshMetadata.lifeformTypeForModelOverride) && void 0 !== jk ? jk : Yk;
-         xk = new Ek.b, xk.thinInstMgr = ik, xk.Q_ = Xk, xk.A_ = ik.JN(Xk, 0), xk.modelLifeformType = uk, xk.nodeNameAliases = null !== (rk = null === (qk = (0, Ak.e)(uk)) || void 0 === qk ? void 0 : qk.nodeNameAliases) && void 0 !== rk ? rk : null, xk.startAnimation(wk, Ck.e.Move … [truncated]
-       })).catch((kk => {
-         console.error(`Mob preview: could not load ${Yk}`, kk)
-       })), () => {
-         tk = !0, ik.onBeforeRenderObservable.remove(Vk), null !== Xk && (0, Ik.g)().JA.T_.delete(Xk)
- ... (94 more removed lines; see GitHub link above)
+           return null !== (mE = null === DE || void 0 === DE ? void 0 : DE.getFriendsFeedAchievementTitle(EE)) && void 0 !== mE ? mE : null
+         },
+         formatMinutes: IE.e
+       })), [UE.code, DE]), eE = mE.viewerName.toLowerCase(), AE = (0, oE.k)(XE), TE = (0, CE.q)(UE.code, "friendsFeed:today"), bE = (0, PE.s)();
+       return (0, yE.jsx)(cE.e, {
+         level: 2,
+         surface: "panel",
+         className: pE()("PlayerProfileFriendsFeedList", {
+           PlayerProfileFriendsFeedListPortrait: bE
+         }),
+         children: AE.map((EE => (0, yE.jsxs)("div", {
+           className: "PlayerProfileFriendsFeedDay",
+           children: [(0, yE.jsx)("div", {
+             className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
+             children: (0, oE.e)(lE, TE, EE.dayStart, LE)
+           }), (0, yE.jsx)("ul", {
+ ... (100 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L269-L279` → after: `L446-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L446-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/177.js#L446-L448) · [Before (L269-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/177.js#L269-L279)

```diff
-           const Qk = null !== (Yk = this.placed[rk]) && void 0 !== Yk ? Yk : null;
-           if (!Rk[rk]) return null === Qk || void 0 === Qk || Qk.remove(), null;
-           const wk = (Tk = (rk + .5) / kk.length, ck = this.aspect, (.5 - Tk) * nk.d * ck);
-           var Tk, ck;
-           if (null !== Qk && Qk.figure === jk && Qk.x === wk) return Qk;
-           null === Qk || void 0 === Qk || Qk.remove();
-           const yk = {
-             figure: jk,
-             x: wk,
-             placed: !1,
-             remove: () => {}
+           if ("ffGame" in XE) pE = null !== (OE = uE.bloxdGame(XE.ffGame)) && void 0 !== OE ? OE : {
+             name: EE("friendsFeed:aGame"),
+             path: null
```

#### 11. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L281-L324` → after: `L450-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L450-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/177.js#L450-L538) · [Before (L281-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/177.js#L281-L324)

```diff
-           return yk.remove = function(kk, Rk, jk) {
-             return fk({
-               mobType: "NPC",
-               variation: null,
-               animation: kk.animation
-             }, kk, Rk, jk)
-           }(jk, wk, (() => {
-             yk.placed = !0, this.checkDrawn()
-           })), yk
-         }));
-         for (const rk of this.placed.slice(kk.length)) null === rk || void 0 === rk || rk.remove();
-         this.placed = jk, this.checkDrawn()
-       }
-       checkDrawn() {
-         const {
-           view: kk
- ... (28 more removed lines; see GitHub link above)
+           else pE = null === XE.ffGameName || null === XE.ffSchematicId ? {
+             name: EE("friendsFeed:aWorld"),
+             path: null
+           } : {
+             name: XE.ffGameName,
+             path: uE.customGamePath({
+               schematicId: XE.ffSchematicId,
+               urlId: XE.ffGameUrlId,
+               name: XE.ffGameName
+             })
+           };
+           return null === mE.ffMinutes ? {
+             key: "friendsFeed:played",
+             values: {},
+             game: pE
+           } : {
+ ... (73 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L328-L356` → after: `L542-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L542-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/177.js#L542-L586) · [Before (L328-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/177.js#L328-L356)

```diff
-     jk.d(Rk, {
-       c: () => Qk,
-       f: () => rk
-     });
-     const Yk = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
- ... (13 more removed lines; see GitHub link above)
+ 
+     function ME(EE) {
+       const mE = [],
+         XE = new Map;
+       for (const uE of function(EE) {
+           return EE.map((EE => {
+             if ("streakMilestone" !== EE.ffKind && "streakLost" !== EE.ffKind || EE.ffAt % OE.f !== OE.f - 1) return EE;
+             const mE = new Date(EE.ffAt),
+               XE = new Date(mE.getUTCFullYear(), mE.getUTCMonth(), mE.getUTCDate(), 12).getTime();
+             return {
+               ...EE,
+               ffAt: Math.min(EE.ffAt, XE)
+             }
+           })).sort(((EE, mE) => mE.ffAt - EE.ffAt))
+         }(EE)) {
+         const EE = cE(uE),
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/178.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/178.js#L2)

```diff
- export const ids = [178];
+ export const ids = [178, 179];
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   9791: (kk, Rk, jk) => {
+   10031: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/178.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/178.js#L6-L7)

```diff
-       b: () => Yk,
-       d: () => Qk
+       e: () => OE
```

#### 4. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L9-L1538` → after: `L8-L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L8-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/178.js#L8-L2066) · [Before (L9-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/178.js#L9-L1538)

```diff
-     var rk = jk(9713);
-     const Yk = "Air",
-       Qk = Object.freeze(new rk.e(Yk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   31124: kk => {
-     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
-   37545: kk => {
-     kk.exports = "data:model/gltf-binary;base64,Z2xURgIAAADsSwAAtDQAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlw … [truncated]
-   },
-   37553: kk => {
-     kk.exports = "data:model/gltf-binary;base64,Z2xURgIAAABkWAAACBEAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiZXh0cmFzIjp7ImJsb3hkQnVpbGRIYXNoIjoiZDk5YzM4OTQifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyNSwi … [truncated]
-   },
-   31133: kk => {
-     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
- ... (1514 more removed lines; see GitHub link above)
+     var uE = XE(1412);
+ 
+     function OE(EE) {
+       let {
+         href: mE,
+         children: XE
+       } = EE;
+       return (0, uE.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: mE,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [XE, " ", (0, uE.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (2043 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4-L8` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/179.js#L4-L13) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/179.js#L4-L8)

```diff
-   38806: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       FORMER_BLOCK_IMAGE_NAMES: () => rk,
-       textureAnimationData: () => Yk.r,
-       textureNameToIndex: () => Yk.u
+   10022: (EE, mE, XE) => {
+     XE.d(mE, {
+       WorldCodeAiChatGptNotice: () => LE,
+       WorldCodeAiDeepSeekNotice: () => cE,
+       WorldCodeAiMistralNotice: () => IE,
+       e: () => lE,
+       h: () => CE,
+       j: () => qE,
+       k: () => DE,
+       l: () => UE
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L10-L20` → after: `L15-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L15-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/179.js#L15-L64) · [Before (L10-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/179.js#L10-L20)

```diff
-     const rk = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((kk => [kk, `${kk}_block`])));
-     var Yk = jk(9674)
-   },
-   9791: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Yk,
-       d: () => Qk
-     });
-     var rk = jk(9713);
-     const Yk = "Air",
-       Qk = Object.freeze(new rk.e(Yk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     var uE = XE(1530),
+       OE = XE(10031),
+       pE = XE(1412);
+     const lE = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       UE = "https://openai.com/policies/terms-of-use/",
+       DE = "https://openai.com/policies/privacy-policy/",
+       qE = "https://openai.com/enterprise-privacy/",
+       CE = "https://legal.mistral.ai/terms/privacy-policy";
+ 
+     function IE() {
+       const {
+         t: EE
+       } = (0, uE.F)();
+       return (0, pE.jsxs)(pE.Fragment, {
+         children: [EE("aiHelperSafetyCheck:notice"), " ", (0, pE.jsx)(OE.e, {
+           href: qE,
+ ... (34 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/180.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/180.js#L2)

```diff
- export const ids = [180];
+ export const ids = [179, 180, 700];
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4-L5` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/180.js#L4-L8) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/180.js#L4-L5)

```diff
-   43129: (kk, Rk, jk) => {
-     var rk = jk(43138);
+   10031: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => OE
+     });
+     var uE = XE(1412);
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L8-L34` → after: `L11-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/180.js#L11-L24) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/180.js#L8-L34)

```diff
-       for (var Rk, jk, Yk = 0, Qk = kk.length, wk = 0; wk < kk.length;) {
-         for (Rk = kk[wk], jk = 0; wk < Qk && kk[wk] === Rk;) ++wk, ++jk;
-         Yk += rk.log2(jk) / 7 | 0, Yk += rk.log2(Rk >>> 0) / 7 | 0, Yk += 2
-       }
-       return Yk
-     }
-     Rk.size = Yk, Rk.encode = function(kk, Rk) {
-       Rk || (Rk = new Uint8Array(Yk(kk)));
-       for (var jk, rk, Qk = 0, wk = Rk.length, Tk = 0; Tk < kk.length;) {
-         for (jk = kk[Tk], rk = 0; Tk < kk.length && kk[Tk] === jk;) ++Tk, ++rk;
-         for (; Qk < wk && rk >= 128;) Rk[Qk++] = 128 + (127 & rk), rk >>>= 7;
-         if (Qk >= wk) throw new Error("RLE buffer overflow");
-         for (Rk[Qk++] = rk, jk >>>= 0; Qk < wk && jk >= 128;) Rk[Qk++] = 128 + (127 & jk), jk >>>= 7;
-         if (Qk >= wk) throw new Error("RLE buffer overflow");
-         Rk[Qk++] = jk
-       }
- ... (11 more removed lines; see GitHub link above)
+       let {
+         href: mE,
+         children: XE
+       } = EE;
+       return (0, uE.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: mE,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [XE, " ", (0, uE.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L37-L95` → after: `L27-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L27-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/180.js#L27-L36) · [Before (L37-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/180.js#L37-L95)

```diff
-   43138: (kk, Rk) => {
-     function jk(kk) {
-       var Rk = 32;
-       return (kk &= -kk) && Rk--, 65535 & kk && (Rk -= 16), 16711935 & kk && (Rk -= 8), 252645135 & kk && (Rk -= 4), 858993459 & kk && (Rk -= 2), 1431655765 & kk && (Rk -= 1), Rk
-     }
-     Rk.INT_BITS = 32, Rk.INT_MAX = 2147483647, Rk.INT_MIN = -1 << 31, Rk.sign = function(kk) {
-       return (kk > 0) - (kk < 0)
-     }, Rk.abs = function(kk) {
-       var Rk = kk >> 31;
-       return (kk ^ Rk) - Rk
-     }, Rk.min = function(kk, Rk) {
-       return Rk ^ (kk ^ Rk) & -(kk < Rk)
-     }, Rk.max = function(kk, Rk) {
-       return kk ^ (kk ^ Rk) & -(kk < Rk)
-     }, Rk.isPow2 = function(kk) {
-       return !(kk & kk - 1) && !!kk
- ... (43 more removed lines; see GitHub link above)
+   10022: (EE, mE, XE) => {
+     XE.d(mE, {
+       WorldCodeAiChatGptNotice: () => LE,
+       WorldCodeAiDeepSeekNotice: () => cE,
+       WorldCodeAiMistralNotice: () => IE,
+       e: () => lE,
+       h: () => CE,
+       j: () => qE,
+       k: () => DE,
+       l: () => UE
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L97-L256` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/180.js#L38-L45) · [Before (L97-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/180.js#L97-L256)

```diff
-     var rk = jk(3457),
-       Yk = jk.n(rk),
-       Qk = jk(3417),
-       wk = jk(43129),
-       Tk = jk(933),
-       ck = jk(9674),
-       yk = jk(43145);
-     const Uk = [{
-         name: "x",
-         type: "int"
-       }, {
-         name: "y",
-         type: "int"
-       }, {
-         name: "z",
-         type: "int"
- ... (144 more removed lines; see GitHub link above)
+     var uE = XE(1530),
+       OE = XE(10031),
+       pE = XE(1412);
+     const lE = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       UE = "https://openai.com/policies/terms-of-use/",
+       DE = "https://openai.com/policies/privacy-policy/",
+       qE = "https://openai.com/enterprise-privacy/",
+       CE = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L258-L309` → after: `L47-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L47-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/180.js#L47-L59) · [Before (L258-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/180.js#L258-L309)

```diff
-     function Sk(kk) {
-       if (0 === kk) return !0;
-       const Rk = ck.h[kk];
-       return void 0 === Rk || Rk.yC || Rk.transTex || !1 === Rk.solid
-     }
- 
-     function qk(kk) {
-       let Rk = 1 / 0,
-         jk = -1 / 0,
-         rk = 1 / 0,
-         Yk = -1 / 0;
-       for (const {
-           chunkX: Gk,
-           chunkZ: Lk,
-           heights: Dk
-         }
- ... (36 more removed lines; see GitHub link above)
+     function IE() {
+       const {
+         t: EE
+       } = (0, uE.F)();
+       return (0, pE.jsxs)(pE.Fragment, {
+         children: [EE("aiHelperSafetyCheck:notice"), " ", (0, pE.jsx)(OE.e, {
+           href: qE,
+           children: EE("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, pE.jsx)(OE.e, {
+           href: CE,
+           children: EE("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L313-L315` → after: `L63-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/180.js#L63-L71) · [Before (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/180.js#L313-L315)

```diff
-       return new Promise((kk => {
-         setTimeout(kk, 0)
-       }))
+       const {
+         t: EE
+       } = (0, uE.F)();
+       return (0, pE.jsxs)(pE.Fragment, {
+         children: [EE("superBotXd:deepSeekNotice"), " ", (0, pE.jsx)(OE.e, {
+           href: lE,
+           children: EE("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L317-L323` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/180.js#L73-L74) · [Before (L317-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/180.js#L317-L323)

```diff
-   },
-   43145: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Yk
-     });
-     var rk = jk(43154);
-     async function Yk() {
+ 
+     function LE() {
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L325-L327` → after: `L76-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L76-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/180.js#L76-L86) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/180.js#L325-L327)

```diff
-         averageColors: kk
-       } = await jk.e(10).then((() => jk(39373)));
-       return new rk.c(kk)
+         t: EE
+       } = (0, uE.F)();
+       return (0, pE.jsxs)(pE.Fragment, {
+         children: [EE("aiHelperChatGpt:notice"), " ", (0, pE.jsx)(OE.e, {
+           href: UE,
+           children: EE("aiHelperChatGpt:terms")
+         }), " ", (0, pE.jsx)(OE.e, {
+           href: DE,
+           children: EE("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/181.js#L4)

```diff
-   42902: (kk, Rk, jk) => {
+   10036: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/181.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/181.js#L6-L11)

```diff
-       getBlockFaces: () => Ck,
-       getBlockTextureUrl: () => Ek,
-       getIngameIconUrl: () => Dk,
-       getItemIconUrl: () => Lk,
-       getItemTextureUrl: () => Gk,
-       getParticleTextureUrl: () => bk
+       default: () => pE
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L13-L19` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/181.js#L8-L9) · [Before (L13-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/181.js#L13-L19)

```diff
-     var rk = jk(9751),
-       Yk = jk(9670),
-       Qk = jk(13264),
-       wk = jk(6173);
-     const Tk = new Set,
-       ck = new Set;
-     let yk = null;
+     var uE = XE(1530),
+       OE = XE(1412);
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L21-L38` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/181.js#L11) · [Before (L21-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/181.js#L21-L38)

```diff
-     function Uk(kk) {
-       Tk.has(kk) || (Tk.add(kk), ck.add(kk), yk ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${ck.size} names`, [...ck]), ck.clear(), yk = null
-       }), 1e3))
-     }
- 
-     function Ak(kk, Rk) {
-       try {
-         return (0, Qk.getDefaultTexture)(kk, Rk).url
-       } catch {
-         return Uk(kk), null
-       }
-     }
- 
-     function Ck(kk) {
-       var Rk, jk;
- ... (2 more removed lines; see GitHub link above)
+     function pE() {
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L40-L244` → after: `L13-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L13-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/181.js#L13-L244) · [Before (L40-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/181.js#L40-L244)

```diff
-         textureInfo: Tk,
-         texturePerSide: ck
-       } = Qk, yk = kk => {
-         return "string" === typeof(Rk = ck && Array.isArray(Tk) ? Tk[ck[kk]] : Tk) ? Ak(Rk, wk.j.BLOCK) : Rk && "object" === typeof Rk && "animTextures" in Rk ? Ak((0, rk.k)(Rk), wk.j.BLOCK) : null;
-         var Rk
-       }, Uk = yk(2);
-       return Uk ? {
-         top: Uk,
-         left: null !== (Rk = yk(4)) && void 0 !== Rk ? Rk : Uk,
-         right: null !== (jk = yk(0)) && void 0 !== jk ? jk : Uk
-       } : null
-     }
- 
-     function Ek(kk) {
-       return Ak(kk.replace(/\.png$/, ""), wk.j.BLOCK)
-     }
- ... (189 more removed lines; see GitHub link above)
+         t: EE
+       } = (0, uE.F)();
+       return (0, OE.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, OE.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: EE("homePage:termsOfService")
+         }), (0, OE.jsx)("p", {
+           children: (0, OE.jsx)("em", {
+             children: "Last updated: December 14, 2026"
+           })
+         }), (0, OE.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, OE.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, OE.jsx)("p", {
+ ... (216 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4-L69` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/182.js#L4) · [Before (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/182.js#L4-L69)

```diff
-   9919: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Tk,
-       f: () => ck
-     });
-     var rk = jk(5e3),
-       Yk = jk(4070),
-       Qk = jk(5147),
-       wk = jk(1413);
- 
-     function Tk(kk) {
-       let {
-         item: Rk
-       } = kk;
-       if ("giftVoucher" === Rk.kind) {
-         const kk = (0, rk.c)(Rk.pack);
- ... (50 more removed lines; see GitHub link above)
+   10040: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L73-L95` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/182.js#L8-L18) · [Before (L73-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/182.js#L73-L95)

```diff
-     jk(9898);
-     var rk = jk(76),
-       Yk = jk(787),
-       Qk = jk(9901),
-       wk = jk(1528),
-       Tk = jk(2220),
-       ck = jk(1867),
-       yk = jk(1982),
-       Uk = jk(2034),
-       Ak = jk(1970),
-       Ck = jk(6591),
-       Ek = jk(9907),
-       Gk = jk(1454),
-       Lk = jk(6674),
-       Dk = jk(1593),
-       bk = jk(2205),
- ... (7 more removed lines; see GitHub link above)
+     var uE = XE(2001),
+       OE = XE(86),
+       pE = XE(140),
+       lE = XE(2059),
+       UE = XE(449),
+       DE = XE(452),
+       qE = XE(2501);
+     const CE = new URL(UE.m[DE.d.PRODUCTION]),
+       IE = CE.origin,
+       cE = [qE.d, ...[CE.hostname, ...DE.G].flatMap((EE => "bloxd.dev" === EE ? [EE] : [EE, `www.${EE}`]))].map((EE => `https://${EE}`));
+     var LE = XE(1412);
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L97-L302` → after: `L20-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/182.js#L20-L41) · [Before (L97-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/182.js#L97-L302)

```diff
-     function Kk(kk) {
-       let {
-         item: Rk,
-         close: jk
-       } = kk;
-       const {
-         t: Yk
-       } = (0, wk.D)(), {
-         userContext: Qk
-       } = (0, Gk.d)(), {
-         friends: yk
-       } = (0, bk.k)(), Uk = (0, rk.useMemo)((() => (0, bk.e)(yk).slice(0, 5)), [yk]), [Ck, Ek] = (0, rk.useState)(""), [Lk, Bk] = (0, rk.useState)(null), [Kk, ak] = (0, rk.useState)(null), pk = (0, rk.useRef)(null), zk = async kk => {
-         const rk = kk.trim();
-         if ("" === rk || null !== Lk) return;
-         Bk(rk), ak(null);
-         const wk = await (0, qk.f)(Qk, Rk.id, rk);
- ... (190 more removed lines; see GitHub link above)
+     function ME() {
+       const EE = (0, lE.E)();
+       return (0, OE.useEffect)((() => {
+         const mE = pE.currentUrl.getSearchParam("code");
+         pE.currentUrl.removeSearchParam("code"), null === mE && (console.error("No authorization code found in the URL"), window.close());
+         const XE = {
+           type: `oauth_authentication_${EE.providerName}`,
+           code: mE
+         };
+         for (const EE of (OE = window.location.origin) === IE ? cE : [OE]) {
+           var uE;
+           null === (uE = window.opener) || void 0 === uE || uE.postMessage(XE, EE)
+         }
+         var OE;
+         setTimeout((() => {
+           window.close()
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4-L239` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L4) · [Before (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L4-L239)

```diff
-   9919: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Tk,
-       f: () => ck
-     });
-     var rk = jk(5e3),
-       Yk = jk(4070),
-       Qk = jk(5147),
-       wk = jk(1413);
- 
-     function Tk(kk) {
-       let {
-         item: Rk
-       } = kk;
-       if ("giftVoucher" === Rk.kind) {
-         const kk = (0, rk.c)(Rk.pack);
- ... (220 more removed lines; see GitHub link above)
+   10049: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L243-L271` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L8-L10) · [Before (L243-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L243-L271)

```diff
-     var rk = jk(76),
-       Yk = jk(2044),
-       Qk = jk(787),
-       wk = jk(472),
-       Tk = jk(2152),
-       ck = jk(1593),
-       yk = jk(2069),
-       Uk = jk(2015),
-       Ak = jk(5487);
-     const Ck = {
-       retries: 2,
-       minTimeout: 2e3
-     };
-     var Ek = jk(1445),
-       Gk = jk(2149),
-       Lk = jk(9916),
- ... (13 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(2059),
+       pE = XE(1392),
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L273-L275` → after: `L12-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L12-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L12-L33) · [Before (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L273-L275)

```diff
-       Hk = jk(1867),
-       Zk = jk(1970),
-       tk = jk(1413);
+       UE = XE(452),
+       DE = XE(7934),
+       qE = XE(1897),
+       CE = XE(2050),
+       IE = XE(7054),
+       cE = XE(1991),
+       LE = XE(5262),
+       ME = XE(7062),
+       eE = XE(2306),
+       AE = XE(7050),
+       PE = XE(1441),
+       oE = XE(1394),
+       JE = XE(2032),
+       TE = XE(1547),
+       yE = XE(129),
+       bE = XE(1530),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L279-L281` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L37-L40) · [Before (L279-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L279-L281)

```diff
-         status: Rk,
-         shownName: jk,
-         onRetry: rk
+         pack: mE,
+         view: XE,
+         favourite: uE,
+         notice: OE
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L284-L382` → after: `L43-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L43-L46) · [Before (L284-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L284-L382)

```diff
-         t: Yk
-       } = (0, Bk.D)();
-       return (0, tk.jsxs)("div", {
-         className: "PlayerProfileCentredMessage PlayerProfileError",
-         children: [(0, tk.jsx)(Hk.e, {
-           name: "face-dizzy"
-         }), (0, tk.jsx)("div", {
-           className: "PlayerProfileErrorText",
-           children: "notFound" === Rk ? Yk("socialBar:playerNotFound", {
-             playerName: jk
-           }) : Yk("playerProfile:loadFailed")
-         }), "failed" === Rk && (0, tk.jsx)(Zk.d, {
-           onClick: rk,
-           children: Yk("general:tryAgain")
-         })]
-       })
- ... (83 more removed lines; see GitHub link above)
+         width: pE,
+         height: UE
+       } = DE.r.thumb, {
+         live: IE
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L384-L557` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L48-L50) · [Before (L384-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L384-L557)

```diff
-       const {
-         t: jk
-       } = (0, Bk.D)();
-       return (0, tk.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, tk.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: jk("homePage:profileReleasedGames")
-         }), 0 === Rk.length && (0, tk.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: jk("homePage:profileNoReleasedGames")
-         }), Rk.length > 0 && (0, tk.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: Rk.map((kk => (0, tk.jsx)(fk.e, {
-             source: {
-               type: "preview",
- ... (158 more removed lines; see GitHub link above)
+       return (0, SE.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, SE.jsx)(QE.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L559-L579` → after: `L52-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L52-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L52-L74) · [Before (L559-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L559-L579)

```diff
-           className: "PlayerProfilePlayGraph",
-           children: [ck && (0, tk.jsxs)(tk.Fragment, {
-             children: [(0, tk.jsx)("div", {
-               className: "PlayerProfilePlayGraphTitle SmallTextBold",
-               children: bk("homePage:profileDaysPlayed")
-             }), (0, tk.jsx)("div", {
-               className: "PlayerProfilePlayGraphHidden",
-               children: bk("homePage:profileDaysPlayedHidden")
-             })]
-           }), !ck && (0, tk.jsxs)(tk.Fragment, {
-             children: [(0, tk.jsxs)("div", {
-               className: "PlayerProfilePlayGraphHeader",
-               children: [(0, tk.jsx)("div", {
-                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
-                 children: 1 === QR ? bk("homePage:profileDaysPlayedCountOne") : bk("homePage:profileDaysPlayedCount", {
-                   count: QR.toLocaleString(Ik.code)
- ... (5 more removed lines; see GitHub link above)
+           size: "medium",
+           interactive: !0,
+           surface: "raised",
+           className: "ShaderPackCardTile",
+           children: (0, SE.jsxs)("div", {
+             className: "ShaderPackCardClip",
+             children: [(0, SE.jsxs)(CE.LinkPreserveSearch, {
+               to: (0, jE.ab)(mE.packId),
+               className: "ShaderPackCardLink",
+               children: [IE && (0, SE.jsx)("img", {
+                 className: "ShaderPackCardImage",
+                 src: (0, DE.u)(TE.clientSideServerUrls.s3Url, IE, XE, "thumb"),
+                 width: pE,
+                 height: UE,
+                 loading: "lazy",
+                 alt: "",
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L601-L618` → after: `L77-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L77-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L77-L85) · [Before (L601-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L601-L618)

```diff
-                 className: "PlayerProfilePlayGraphControls",
-                 children: [(0, tk.jsx)(uk.c, {
-                   options: TR,
-                   value: null !== (Qk = TR.find((kk => kk.value === String(dk)))) && void 0 !== Qk ? Qk : TR[0],
-                   onChange: kk => {
-                     qk(null), lk("last12Months" === kk.value ? "last12Months" : Number(kk.value))
-                   },
-                   compact: !0,
-                   keyboard: !0
-                 }), null !== Uk && (0, tk.jsx)(uk.c, {
-                   options: yR,
-                   value: Uk,
-                   label: bk("homePage:profileVisibility"),
-                   onChange: kk => {
-                     kk.value !== Uk && Ak(kk.value)
-                   },
- ... (2 more removed lines; see GitHub link above)
+                 className: "ShaderPackCardText",
+                 children: [OE && (0, SE.jsx)("div", {
+                   className: lE()("ShaderPackCardNotice", {
+                     Warning: "warning" === OE.tone
+                   }),
+                   children: OE.text
+                 }), (0, SE.jsx)("div", {
+                   className: "ShaderPackCardName SmallTextBold",
+                   children: mE.name
```

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L621-L758` → after: `L88-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L88-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L88-L101) · [Before (L621-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L621-L758)

```diff
-             }), (0, tk.jsx)("div", {
-               className: "PlayerProfilePlayGraphWeeks",
-               onPointerOver: UR,
-               onPointerLeave: AR,
-               onClick: CR,
-               children: YR.map((kk => {
-                 let {
-                   start: Rk,
-                   days: jk
-                 } = kk;
-                 const rk = function(kk) {
-                   for (const Rk of kk)
-                     if (null !== Rk && 1 === new Date(Rk.day * wk.m).getUTCDate()) return Rk.day;
-                   return null
-                 }(jk);
-                 return (0, tk.jsxs)("div", {
- ... (122 more removed lines; see GitHub link above)
+             }), IE && (0, SE.jsxs)("div", {
+               className: "ShaderPackCardStats",
+               children: [(0, SE.jsxs)("div", {
+                 className: "ShaderPackCardUses SmallTextBold",
+                 children: [(0, SE.jsx)(qE.d, {
+                   name: "download"
+                 }), (0, hE.F)(IE.downloads)]
+               }), uE && (0, SE.jsx)(cE.A, {
+                 onClick: uE.onToggle,
+                 isLiked: !0 === uE.isFavourite,
+                 isLoading: null === uE.isFavourite
+               })]
+             })]
+           })
```

#### 10. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L859-L878` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L105) · [Before (L859-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L859-L878)

```diff
-     var ER = jk(10013);
-     const GR = ["playDays", "timePlayed", "matchesPlayed"],
-       LR = sk.v;
-     var DR = jk(6672),
-       bR = jk(5055),
-       BR = jk(1642);
-     const IR = {
-         playDays: "homePage:profileDaysPlayed",
-         timePlayed: "homePage:profileTimePlayed",
-         matchesPlayed: "homePage:profileMatchesPlayed"
-       },
-       dR = {
-         gameAndTime: "friendsFeed:playsGameAndTime",
-         gameOnly: "friendsFeed:playsGameOnly",
-         hidden: "friendsFeed:hidden"
-       },
- ... (4 more removed lines; see GitHub link above)
+     var sE = XE(10056);
```

#### 11. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L882-L887` → after: `L109-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L109-L114) · [Before (L882-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L882-L887)

```diff
-         labelKey: Rk,
-         values: jk,
-         valueLabelKeys: rk,
-         value: Yk,
-         onChange: Qk,
-         className: wk
+         results: mE,
+         loading: XE,
+         failed: uE,
+         onRetry: OE,
+         view: pE,
+         previewView: UE
```

#### 12. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L891` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L118) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L891)

```diff
-       } = (0, Bk.D)();
+       } = (0, bE.F)(), qE = (0, sE.m)(), CE = Date.now(), IE = null === mE ? 0 : "owned" === mE.kind ? mE.packs.length : mE.page.results.length;
```

#### 13. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L893-L925` → after: `L120-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L120-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L120-L130) · [Before (L893-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L893-L925)

```diff
-         className: void 0 === wk ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${wk}`,
-         children: [(0, tk.jsx)("div", {
-           className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-           children: Tk(Rk)
-         }), (0, tk.jsx)(bR.c, {
-           options: jk.map((kk => ({
-             value: kk,
-             label: Tk(rk[kk])
-           }))),
-           value: Yk,
-           onChange: Qk,
-           ariaLabel: Tk(Rk)
-         })]
-       })
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+         className: lE()("ShaderPackBrowseResults", {
+           Loading: XE && null !== mE
+         }),
+         children: [XE && null === mE && (0, SE.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, SE.jsx)(HE.b, {})
+         }), uE && (0, SE.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [DE("shaderPackListing:loadFailed"), (0, SE.jsx)(cE.f, {
+             onClick: OE,
+             children: DE("general:tryAgain")
```

#### 14. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L927-L964` → after: `L132-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L132-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L132-L150) · [Before (L927-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L927-L964)

```diff
-         }), (0, tk.jsx)(SR, {
-           labelKey: "friendsFeed:privacyPlays",
-           className: "PlayerProfilePrivacySectionLongOptions",
-           values: ER.f,
-           valueLabelKeys: dR,
-           value: Rk.ffPlays,
-           onChange: kk => {
-             jk("ffPlays", kk)
-           }
-         }), (0, tk.jsx)(SR, {
-           labelKey: "friendsFeed:privacyStreaks",
-           values: ER.h,
-           valueLabelKeys: lR,
-           value: Rk.ffStreaks,
-           onChange: kk => {
-             jk("ffStreaks", kk)
- ... (22 more removed lines; see GitHub link above)
+         }), "listing" === (null === mE || void 0 === mE ? void 0 : mE.kind) && IE > 0 && (0, SE.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+           children: mE.page.results.map((EE => (0, SE.jsx)(iE, {
+             pack: {
+               packId: EE.packId,
+               name: EE.name,
+               live: EE
+             },
+             view: UE,
+             favourite: {
+               isFavourite: qE.isFavourite(EE.packId),
+               onToggle: () => {
+                 qE.toggle(EE.packId)
+               }
+             }
+           }, EE.packId)))
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L967-L978` → after: `L153-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L153-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L153-L160) · [Before (L967-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L967-L978)

```diff
-               labelKey: IR[kk],
-               values: LR,
-               valueLabelKeys: Wk,
-               value: null !== (Rk = null === Tk || void 0 === Tk ? void 0 : Tk[kk]) && void 0 !== Rk ? Rk : null,
-               onChange: Rk => {
-                 rk(kk, Rk)
-               }
-             }, kk)
-           })), ck && (0, tk.jsx)(qR, {
-             privacy: ck,
-             setPrivacy: Yk
-           })]
+               pack: EE,
+               view: UE,
+               notice: EE.owner ? (0, jE.$)(EE.owner, !(null === (mE = EE.live) || void 0 === mE || !mE.renderId), CE, DE)[0] : void 0
+             }, EE.packId)
+           }))
+         }), null !== mE && 0 === IE && (0, SE.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: DE(BE(pE))
```

#### 16. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L984-L1045` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L166) · [Before (L984-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L984-L1045)

```diff
-       let {
-         privacy: Rk,
-         setVisibility: jk,
-         feedPrivacy: Yk,
-         setFeedPrivacy: Qk
-       } = kk;
-       const {
-         t: wk
-       } = (0, Bk.D)(), Tk = (0, rk.useMemo)((() => new DR.e), []);
-       (0, rk.useEffect)((() => {
-         Tk.set({
-           profile: Rk,
-           feed: Yk
-         })
-       }), [Tk, Rk, Yk]);
-       const ck = (0, rk.useRef)(jk);
- ... (46 more removed lines; see GitHub link above)
+       return "mine" === EE.section ? "shaderPackListing:noOwnPacks" : (0, jE.x)(EE) ? "general:noResults" : "favourites" === EE.section ? "shaderPackListing:noFavourites" : "general:noResults"
```

#### 17. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1047-L1053` → after: `L168-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L168-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L168-L173) · [Before (L1047-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1047-L1053)

```diff
-     jk(9898);
-     var aR = jk(6674),
-       pR = jk(9919),
-       zR = jk(9923),
-       FR = jk(7593),
-       HR = jk(5320);
-     const ZR = 6;
+     var fE = XE(10072);
+     const KE = 24,
+       gE = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
```

#### 18. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1058-L1118` → after: `L179-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L179-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L179-L183) · [Before (L1058-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1058-L1118)

```diff
-       } = (0, Bk.D)(), {
-         userContext: Rk
-       } = (0, Dk.d)(), jk = (0, HR.A)(Rk);
-       if (null === jk || 0 === jk.items.length) return null;
-       const rk = (0, zR.b)(jk.items),
-         Yk = function(kk) {
-           return kk.items.filter((kk => kk.isNew)).length
-         }(jk) > 0;
-       return (0, tk.jsxs)("section", {
-         className: "MetaInventoryProfileRow",
-         children: [(0, tk.jsxs)("h2", {
-           className: "MetaInventoryProfileRowTitle SmallTextBold",
-           children: [(0, tk.jsx)(aR.c, {}), kk("metaInventory:title")]
-         }), (0, tk.jsxs)(qk.LinkPreserveSearch, {
-           className: "MetaInventoryProfileRowLink",
-           to: FR.d,
- ... (45 more removed lines; see GitHub link above)
+       } = (0, bE.F)(), hE = (0, CE.useNavigatePreserveSearch)(), zE = (0, OE.w)(), {
+         userContext: QE,
+         isUserContextUpdating: iE
+       } = (0, PE.d)(), [BE, WE] = (0, sE.j)(), [xE, NE] = (0, sE.h)(), FE = (0, uE.useRef)(!1), [wE, GE] = (0, IE.l)(), vE = (0, jE.K)(wE), [nE, VE] = (0, uE.useState)(null !== (EE = vE.searchQuery) && void 0 !== EE ? EE : ""), YE = (0, uE.useRef)(null), {
+         searchQuery: kE
```

#### 19. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1120-L1149` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L185-L188) · [Before (L1120-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1120-L1149)

```diff
-       const {
-         t: wk
-       } = (0, Bk.D)();
-       return jk ? (0, tk.jsxs)("div", {
-         className: "PlayerProfileNameEditor",
-         children: [(0, tk.jsx)(VR.d, {
-           onRenamed: Qk,
-           passEscape: !0,
-           autoFocus: !0
-         }), (0, tk.jsx)(Zk._, {
-           className: "PlayerProfileNameEditorCancel",
-           onClick: Yk,
-           children: wk("general:cancel")
-         })]
-       }) : (0, tk.jsxs)("button", {
-         type: "button",
- ... (14 more removed lines; see GitHub link above)
+       (0, uE.useEffect)((() => {
+         VE(null !== kE && void 0 !== kE ? kE : ""), YE.current && (YE.current.value = null !== kE && void 0 !== kE ? kE : "")
+       }), [kE]);
+       const [rE, ZE] = (0, uE.useState)(null), [dE, aE] = (0, uE.useState)(!1), [tE, Em] = (0, uE.useState)(!1), [mm, Xm] = (0, uE.useState)(0), um = (0, uE.useRef)(0), Om = JSON.stringify(vE), pm = (0, jE.r)();
```

#### 20. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1151-L1178` → after: `L190-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L190-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L190-L194) · [Before (L1151-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1151-L1178)

```diff
-     function hR(kk) {
-       let {
-         previewRef: Rk,
-         onClosed: jk
-       } = kk;
-       const {
-         t: Yk
-       } = (0, Bk.D)(), {
-         userContext: Qk
-       } = (0, Dk.d)(), wk = (0, uR.k)(), Tk = (0, rk.useRef)(!1);
-       return (0, rk.useEffect)((() => {
-         var kk;
-         !wk && Tk.current && (Tk.current = !1, null !== (kk = Rk.current) && void 0 !== kk && kk.isReady() && Rk.current.setAllCosmetics(Qk.getPlayerCosmetics()), (0, mR.f)().then((kk => {
-           kk && jk()
-         })))
-       }), [wk]), (0, tk.jsxs)(Zk.d, {
- ... (12 more removed lines; see GitHub link above)
+       function lm() {
+         null !== pm ? (hE(pm.path), pm.onPauseMenu && oE.f.openEscMenu(), oE.f.openPage(UE.o.SETTINGS, {
+           openSettingsCategory: "rc"
+         })) : hE("/")
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1180-L1249` → after: `L196-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L196-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L196-L204) · [Before (L1180-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1180-L1249)

```diff
-     function OR(kk) {
-       let {
-         mode: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, Bk.D)(), [Yk, Qk] = (0, rk.useState)(!1);
-       return "prominent" === Rk ? (0, tk.jsxs)(xk.b, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, tk.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
-           children: [(0, tk.jsx)(Hk.e, {
-             name: "triangle-exclamation",
- ... (54 more removed lines; see GitHub link above)
+       function Um(EE) {
+         GE((mE => {
+           (0, jE.gb)(mE, {
+             ...vE,
+             pageNumber: 1,
+             ...EE
+           })
+         }))
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1251-L1278` → after: `L206-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L206-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L206-L215) · [Before (L1251-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1251-L1278)

```diff
-     function rj() {
-       var kk, Rk, jk, dk, ak;
-       const {
-         t: zk
-       } = (0, Bk.D)(), Hk = (0, Ek.u)(), {
-         playerName: Zk,
-         playerUrlName: xk
-       } = (0, Yk.E)(), Jk = (0, Yk.v)(), Nk = (0, Qk.i)(Jk.pathname), fk = Nk && ("urlId" in Nk ? `urlId:${Nk.urlId}` : `name:${Nk.lowerCaseName}`), sk = (0, rk.useRef)(fk);
-       sk.current = fk;
-       const {
-         userContext: uk,
-         isUserContextUpdating: Pk
-       } = (0, Dk.d)(), mk = (0, rk.useRef)(null), hk = (0, rk.useRef)(null), ek = (0, rk.useRef)(null), Wk = (0, rk.useRef)(!1), Ok = (0, rk.useRef)(null), kR = (0, rk.useRef)((0, wk.kc)(kj)), [RR, jR] = (0, rk.useState)((() => {
-         const kk = Nk && Kk.d.peek(uk, Nk);
-         return kk ? {
-           status: "loaded",
- ... (12 more removed lines; see GitHub link above)
+       function Dm() {
+         const EE = nE.trim() || null;
+         Um({
+           searchQuery: EE,
+           ...null !== EE && !FE.current && (0, jE.s)(vE) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, AE.d)(lm), (0, sE.e)(), (0, uE.useEffect)((() => {
```

#### 23. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1280-L1297` → after: `L217-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L217-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L217-L222) · [Before (L1280-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1280-L1297)

```diff
-         if (!Nk) return void jR({
-           status: "notFound",
-           playerKey: fk
-         });
-         const Rk = "urlId" in Nk && (null === (kk = hk.current) || void 0 === kk ? void 0 : kk.urlId) === Nk.urlId && ek.current === uk;
-         if (Rk && Wk.current) return;
-         const jk = Rk ? null : Kk.d.peek(uk, Nk);
-         let rk = !1;
-         const Yk = kk => "loaded" === kk.status && (kk.playerKey === fk || "urlId" in Nk && kk.profile.urlId === Nk.urlId);
-         return jk ? (ek.current = uk, Wk.current = !1, jR({
-           status: "loaded",
-           profile: jk,
-           playerKey: fk
-         }), Kk.d.invalidate(Nk)) : jR((kk => Yk(kk) ? kk : {
-           status: "loading"
-         })), async function(kk, Rk) {
- ... (2 more removed lines; see GitHub link above)
+         const EE = ++um.current,
+           mE = JSON.parse(Om);
+         aE(!0), Em(!1), async function(EE) {
+           if ("mine" === EE.section) return {
+             kind: "owned",
+             packs: await JE.b.getOwnedShaderPacks(QE)
```

#### 24. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1299-L1380` → after: `L224-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L224-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L224-L235) · [Before (L1299-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1299-L1380)

```diff
-           try {
-             return {
-               status: "loaded",
-               profile: await Uk.d.getPlayerProfile(kk, Rk, Ck)
-             }
-           } catch (jk) {
-             return (0, Ak.d)(jk) ? {
-               status: "notFound"
-             } : (console.error("Failed to load user profile", jk), {
-               status: "failed"
-             })
-           }
-         }(uk, Nk).then((kk => {
-           rk || ("loaded" === kk.status && (ek.current = uk, Wk.current = !0), jR((Rk => "failed" === kk.status && Yk(Rk) ? Rk : {
-             ...kk,
-             playerKey: fk
- ... (66 more removed lines; see GitHub link above)
+           const mE = "favourites" === EE.section,
+             XE = mE && (0, jE.s)(EE),
+             uE = await JE.b.getShaderPacks(QE, {
+               sort: mE ? jE.j : EE.sort,
+               features: XE ? [] : EE.withFeatures,
+               withoutFeatures: XE ? [] : EE.withoutFeatures,
+               searchQuery: EE.searchQuery,
+               pageNumber: EE.pageNumber,
+               pageSize: KE,
+               onlyFavourites: mE,
+               banned: (0, jE.v)(QE) ? (0, jE.g)(EE.banned) : void 0
+             });
```

#### 25. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1382-L1441` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L237-L238) · [Before (L1382-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1382-L1441)

```diff
-             privacy: (0, rk.useMemo)((() => null === jk ? null : {
-               ...jk,
-               ...Qk
-             }), [jk, Qk]),
-             setVisibility: wk
-           }
-         }(uk, null !== (Rk = null === TR || void 0 === TR ? void 0 : TR.player.name) && void 0 !== Rk ? Rk : null, DR, IR),
-         SR = (0, rk.useCallback)((kk => {
-           lR("playDays", kk)
-         }), [lR]),
-         qR = function(kk) {
-           const {
-             userContext: Rk,
-             isUserContextUpdating: jk
-           } = (0, Dk.d)(), rk = (0, gR.k)({
-             enabled: kk && !jk
- ... (44 more removed lines; see GitHub link above)
+             kind: "listing",
+             page: uE
```

#### 26. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1443-L1481` → after: `L240-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L240-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L240-L258) · [Before (L1443-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1443-L1481)

```diff
-         }(fk, hk, jR, LR);
-       ! function(kk, Rk, jk, Yk, wk) {
-         const Tk = (0, qk.useNavigatePreserveSearch)(),
-           ck = (0, rk.useRef)(null);
-         (0, rk.useEffect)((() => {
-           if (wk || !kk) return;
-           if (Rk) return void(ck.current = {
-             playerKey: jk,
-             userContext: Yk
-           });
-           const rk = ck.current;
-           if (ck.current = null, (null === rk || void 0 === rk ? void 0 : rk.playerKey) !== jk || rk.userContext === Yk) return;
-           const yk = Yk.getPlayerName();
-           yk ? Tk((0, Qk.m)({
-             name: yk
-           }), {
- ... (23 more removed lines; see GitHub link above)
+         }(mE).then((mE => {
+           um.current === EE && ZE(mE)
+         })).catch((mE => {
+           um.current === EE && (console.error("Failed to get shader packs", mE), ZE(null), Em(!0))
+         })).finally((() => {
+           um.current === EE && aE(!1)
+         }))
+       }), [Om, QE, iE, mm]);
+       const [qm, Cm] = (0, uE.useState)(null), Im = null !== (XE = null === (pE = ("listing" === (null === rE || void 0 === rE ? void 0 : rE.kind) ? rE.page.results : (null !== (mE = null === rE || void 0 === rE ? void 0 : rE.packs) && void 0 !== mE ? mE : []).flatMap((EE => EE.l … [truncated]
+       (0, uE.useEffect)((() => {
+         null !== Im && Cm(Im)
+       }), [Im]);
+       const cm = "mine" === vE.section,
+         Lm = (0, jE.v)(QE),
+         Mm = EE => {
+           "explore" !== vE.section && (EE.stopPropagation(), EE.preventDefault(), Um({
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1483-L1495` → after: `L260-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L260-L263) · [Before (L1483-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1483-L1495)

```diff
-         className: Fk()("PlayerProfile", {
-           PlayerProfilePortrait: Hk
-         }),
-         children: [cR && (0, tk.jsx)(Tk.c, {
-           meta: cR
-         }), (0, tk.jsxs)("div", {
-           className: "PlayerProfileBackgroundContainer",
-           children: [AR && (0, tk.jsx)(AR, {}), !AR && (0, tk.jsx)("div", {
-             className: "PlayerProfileBackground",
-             style: {
-               backgroundImage: `url(${kR.current})`
-             }
-           })]
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, SE.jsx)(cE.d, {
+           onClick: lm,
+           children: HE(null === pm ? "homePage:backToGames" : "shaderPackListing:backToSettings")
```

#### 28. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1497-L1520` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L265) · [Before (L1497-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1497-L1520)

```diff
-           className: "PlayerProfileHeader",
-           children: [(0, tk.jsx)(Sk.b, {
-             onClick: QR,
-             children: zk("general:back")
-           }), TR && !Pk && !CR && fR.featureFlags.useSocialFeatures && (0, tk.jsx)("div", {
-             className: "PlayerProfileExclusionActions",
-             children: (0, tk.jsx)(vR.d, {
-               playerName: TR.player.name,
-               className: "SmallTextLight"
-             })
-           })]
-         }), "loading" === wR.status && (0, tk.jsx)("div", {
-           className: "PlayerProfileCentredMessage",
-           children: (0, tk.jsx)(lk.c, {})
-         }), ("notFound" === wR.status || "failed" === wR.status) && (0, tk.jsx)(Xk, {
-           status: wR.status,
- ... (8 more removed lines; see GitHub link above)
+           className: "ShaderPackBrowseHeader",
```

#### 29. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1522-L1530` → after: `L267-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L267-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L267-L300) · [Before (L1522-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1522-L1530)

```diff
-             className: "PlayerProfileLeft",
-             children: [CR && (0, tk.jsx)(sR, {
-               profile: TR,
-               isEditing: nR,
-               onEdit: () => {
-                 aR(TR)
-               },
-               onClose: pR,
-               onRenamed: zR
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, SE.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: HE("shaderPackListing:title")
+             }), (0, SE.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, SE.jsx)("div", {
+                 className: lE()("ShaderPackBrowseSort", {
+                   Active: "explore" === vE.section
+                 }),
+                 onMouseDownCapture: Mm,
+                 onTouchEndCapture: Mm,
+                 children: (0, SE.jsx)(LE.e, {
+                   options: DE.w.map((EE => ({
+                     value: EE,
+                     label: HE(jE.db[EE])
+ ... (18 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1532-L1539` → after: `L302-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L302-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L302-L324) · [Before (L1532-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1532-L1539)

```diff
-               className: "PlayerProfileName FullyFancyText",
-               children: (0, tk.jsx)(bk.e, {
-                 text: (0, Ik.q)(TR.player.ranks, TR.player.name, TR.player.nameColour),
-                 friendBadgeFor: ER ? TR.player.name : void 0
-               })
-             }), (0, tk.jsx)("div", {
-               className: Fk()("PlayerProfileModel", {
-                 PlayerProfileModelWide: "back_none" !== (null !== (jk = TR.player.cosmetics.back) && void 0 !== jk ? jk : "back_none")
+               className: "ShaderPackBrowseDivider"
+             }), !cm && (0, SE.jsxs)("div", {
+               className: "ShaderPackBrowseSearch",
+               children: [(0, SE.jsx)("div", {
+                 className: "ShaderPackBrowseSearchIcon",
+                 children: (0, SE.jsx)(qE.d, {
+                   name: "magnifying-glass"
+                 })
+               }), (0, SE.jsx)(eE.e, {
+                 className: "ShaderPackBrowseSearchInput",
+                 placeholderText: HE("shaderPackListing:searchPlaceholder"),
+                 maxLength: DE.J,
+                 defaultValue: nE,
+                 domRef: YE,
+                 onValueChange: VE,
+                 onEnter: Dm
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1541-L1552` → after: `L326-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L326-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L326-L341) · [Before (L1541-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1541-L1552)

```diff
-               children: (0, tk.jsx)(nk.d, {
-                 ref: mk,
-                 loadingOutfit: TR.player.cosmetics,
-                 onReady: () => {
-                   FR()
-                 }
-               })
-             }), CR && (0, tk.jsx)(hR, {
-               previewRef: mk,
-               onClosed: () => {
-                 LR()
-               }
+               pressed: xE,
+               onClick: () => {
+                 NE(!xE)
+               },
+               children: [HE("shaderPackListing:filter"), " ", (0, SE.jsx)(qE.d, {
+                 name: xE ? "angle-up" : "angle-down"
+               })]
+             }), (0, SE.jsx)("div", {
+               className: "ShaderPackBrowseSpace"
+             }), yE.featureFlags.settings.canUseShaderPacks && (0, SE.jsxs)(cE.o, {
+               onClick: () => {
+                 hE(jE.cb)
+               },
+               children: [(0, SE.jsx)(qE.d, {
+                 name: "upload"
+               }), " ", HE("shaderPackListing:publish")]
```

#### 32. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1554-L1589` → after: `L343-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L343-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L343-L398) · [Before (L1554-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1554-L1589)

```diff
-           }), (0, tk.jsxs)("div", {
-             className: "PlayerProfileRight",
-             children: ["prominent" === qR && (0, tk.jsx)(OR, {
-               mode: "prominent"
-             }), (0, tk.jsx)(vk, {
-               profile: TR
-             }), (0, tk.jsx)(UR, {
-               profileTags: TR.profileTags
-             }), CR && (0, tk.jsx)(oR, {}), void 0 !== TR.playDays && (0, tk.jsx)(Mk, {
-               playDays: TR.playDays,
-               hidden: !0 === TR.playDaysHidden,
-               extraPlayedDay: CR && void 0 !== TR.playDaysVisibility ? (0, JR.h)(TR.player.name) : null,
-               visibility: null !== (dk = null === dR || void 0 === dR ? void 0 : dR.playDays) && void 0 !== dk ? dk : null,
-               onVisibilityChange: SR,
-               userContext: uk,
-               ownStreak: CR ? TR : null,
- ... (20 more removed lines; see GitHub link above)
+           }), !cm && xE && (0, SE.jsxs)("div", {
+             className: "ShaderPackBrowseFeatures",
+             children: [jE.F.map((EE => {
+               const mE = (0, jE.l)(vE, EE),
+                 XE = HE(jE.T[EE]);
+               return (0, SE.jsx)(cE.V, {
+                 className: lE()("ShaderPackBrowseFeature", {
+                   Without: "without" === mE
+                 }),
+                 active: "with" === mE,
+                 pressed: null !== mE,
+                 onClick: () => {
+                   FE.current = !0, Um((0, jE.fb)(vE, EE))
+                 },
+                 children: (0, SE.jsxs)("span", {
+                   className: "ShaderPackBrowseFeatureLabel",
+ ... (40 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1604` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L437) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1604)

```diff
-   38951: (kk, Rk, jk) => {
+   10052: (EE, mE, XE) => {
```

#### 34. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1606` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L439) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1606)

```diff
-       d: () => bk
+       c: () => UE
```

#### 35. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1608` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L441) · [Before (L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1608)

```diff
-     var rk = jk(1383),
+     var uE = XE(1392),
```

#### 36. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1610-L1645` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L443-L444) · [Before (L1610-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1610-L1645)

```diff
-       Qk = jk(7102),
-       wk = jk(1528),
-       Tk = jk(1867),
-       ck = jk(1970),
-       yk = jk(2015),
-       Uk = jk(1828),
-       Ak = jk(4461),
-       Ck = jk(1606),
-       Ek = jk(1413);
-     const Gk = {
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
-       tiktok: {
- ... (20 more removed lines; see GitHub link above)
+       pE = XE(1530),
+       lE = XE(1412);
```

#### 37. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1649` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L448-L449) · [Before (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1649)

```diff
-         platform: Rk
+         item: mE,
+         className: XE
```

#### 38. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1651-L1662` → after: `L451-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L451-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L451-L459) · [Before (L1651-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1651-L1662)

```diff
-       const jk = "youtube" === Rk;
-       return (0, Ek.jsxs)("span", {
-         className: Yk()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: jk
-         }),
-         children: [jk && (0, Ek.jsx)(Ak.b, {
-           variant: "white"
-         }), !jk && (0, Ek.jsx)(Tk.e, {
-           name: Gk[Rk].icon,
-           kit: "brands"
-         })]
-       })
+       const {
+         t: uE
+       } = (0, pE.F)();
+       return null === mE.renderId || mE.previewsOutdated ? (0, lE.jsx)("div", {
+         className: OE()("ShaderPackPreviewsNotice", XE),
+         children: (0, lE.jsx)("span", {
+           children: uE(null === mE.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 39. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1667-L1671` → after: `L475-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L475-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L475-L477) · [Before (L1667-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1667-L1671)

```diff
-         platform: Rk,
-         link: jk,
-         editable: rk,
-         userContext: Yk,
-         onLinksUpdated: Ak
+         selected: mE,
+         onSelect: XE,
+         imageUrl: uE
```

#### 40. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1675-L1731` → after: `L481-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L481-L486) · [Before (L1675-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1675-L1731)

```diff
-       } = (0, wk.D)(), bk = Gk[Rk];
-       if (!jk && !rk) return null;
- 
-       function Bk() {
-         var kk;
-         if (!Yk || !Ak) return;
-         Uk.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: bk.name
-             }
-           },
-           prefixText: Qk.s[Rk],
-           placeholderText: "playBloxd",
-           initialValue: null !== (kk = null === jk || void 0 === jk ? void 0 : jk.handle) && void 0 !== kk ? kk : "",
- ... (41 more removed lines; see GitHub link above)
+       } = (0, lE.F)();
+       return (0, DE.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: pE.E.map((EE => {
+           const pE = uE(EE);
+           return (0, DE.jsxs)("button", {
```

#### 41. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1733-L1735` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L488-L490) · [Before (L1733-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1733-L1735)

```diff
-             className: "PlayerProfileSocialLinkEditButton",
-             ...(0, ck.hb)({
-               stopPropagation: !0
+             "aria-pressed": EE === mE,
+             className: OE()("ShaderPackViewOption", {
+               Selected: EE === mE
```

#### 42. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1737-L1738` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L492-L493) · [Before (L1737-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1737-L1738)

```diff
-             onClick: kk => {
-               kk.stopPropagation(), kk.preventDefault(), Bk()
+             onClick: () => {
+               XE(EE)
```

#### 43. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L1740-L2037` → after: `L495-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L495-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/183.js#L495-L504) · [Before (L1740-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/183.js#L1740-L2037)

```diff
-             children: (0, Ek.jsx)(Tk.e, {
-               name: "pen-to-square"
-             })
-           }), !rk && (0, Ek.jsx)("span", {
-             className: "PlayerProfileSocialLinkArrow",
-             children: (0, Ek.jsx)(Tk.e, {
-               name: "arrow-up-right-from-square"
-             })
-           })]
-         })
-       }
-       return (0, Ek.jsxs)(Ck.b, {
-         as: "button",
-         level: 3,
-         interactive: !0,
-         type: "button",
- ... (282 more removed lines; see GitHub link above)
+             children: [null !== pE && (0, DE.jsx)("img", {
+               src: pE,
+               alt: "",
+               loading: "lazy",
+               draggable: !1
+             }), (0, DE.jsx)("span", {
+               className: "SmallTextBold",
+               children: qE(UE.eb[EE])
+             })]
+           }, EE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L4-L6)

```diff
-   38852: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       MetaInventoryTutorial: () => tk
+   10156: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => PE,
+       f: () => HE,
+       j: () => oE,
+       m: () => bE
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L56` → after: `L11-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L11-L24) · [Before (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L8-L56)

```diff
-     jk(9898);
-     var rk = jk(76),
-       Yk = jk(94),
-       Qk = jk(2044),
-       wk = jk(21),
-       Tk = jk(12584),
-       ck = jk(1528),
-       yk = jk(1970),
-       Uk = jk(1842),
-       Ak = jk(38855),
-       Ck = jk(1454),
-       Ek = jk(6674),
-       Gk = jk(460),
-       Lk = jk(1386),
-       Dk = jk(1397),
-       bk = jk(1828),
- ... (33 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(10162),
+       pE = XE(6828),
+       lE = XE(1865),
+       UE = XE(5044),
+       DE = XE(1392),
+       qE = XE.n(DE),
+       CE = XE(25),
+       IE = XE(2200),
+       cE = XE(1850),
+       LE = XE(2391),
+       ME = XE(10151),
+       eE = XE(10185),
+       AE = XE(1412);
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L59-L69` → after: `L27-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L27-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L27-L70) · [Before (L59-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L59-L69)

```diff
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       for (const jk of document.querySelectorAll(kk)) {
-         const kk = jk.getBoundingClientRect(),
-           rk = kk.width > 0 && kk.height > 0 && (Rk || kk.bottom > 0 && kk.right > 0 && kk.top < window.innerHeight && kk.left < window.innerWidth),
-           Yk = "function" !== typeof jk.checkVisibility || jk.checkVisibility({
-             opacityProperty: !0,
-             visibilityProperty: !0
-           });
-         if (rk && Yk) return jk
-       }
-       return null
+       let {
+         label: mE,
+         onClick: XE,
+         checked: uE,
+         circleInfoText: OE,
+         className: UE,
+         disabled: DE,
+         note: CE
+       } = EE;
+       return (0, AE.jsxs)("div", {
+         "aria-disabled": DE || void 0,
+         "data-pad-focusable": !0,
+         className: qE()("SettingBox CheckboxContainer", {
+           [UE]: UE,
+           SettingBoxDisabled: DE
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L72-L82` → after: `L73-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L73-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L73-L94) · [Before (L72-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L72-L82)

```diff
-     function tk() {
-       var kk;
-       const {
-         t: Rk
-       } = (0, ck.D)(), {
-         userContext: jk
-       } = (0, Ck.d)(), Gk = (0, Bk.A)(jk), {
-         pathname: Lk
-       } = (0, Qk.v)(), {
-         gameState: Dk
-       } = (0, wk.p)(["gameState"]), bk = Ik(), [tk, Xk] = (0, rk.useState)(null), [xk, Jk] = (0, rk.useState)(!1), Nk = (0, rk.useRef)(null), [vk, fk] = (0, rk.useState)(Hk), ik = null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk.items[Gk.items.length - 1]) && void 0 !==  … [truncated]
+     function oE(EE) {
+       let {
+         name: mE,
+         onChange: XE,
+         min: OE,
+         max: pE,
+         step: UE,
+         initValue: DE,
+         circleInfoText: CE,
+         format: IE,
+         formatLabel: cE = IE,
+         className: LE,
+         padStep: ME,
+         disabled: eE = !1,
+         selectableMax: PE,
+         cappedNote: oE,
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L84-L149` → after: `L96-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L96-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L96-L109) · [Before (L84-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L84-L149)

```diff
-         if (Xk(null), Jk(!1), !Vk) return;
-         let kk = 0;
-         const Rk = () => {
-           const Rk = function(kk) {
-             if ("blockPass" === kk) {
-               const kk = Zk(Kk, !0);
-               return kk && {
-                 element: kk,
-                 step: "blockPassExit"
-               }
-             }
-             if ("hub" === kk) {
-               const kk = Zk(nk, !0);
-               return kk && {
-                 element: kk,
-                 step: "hubSettings"
- ... (50 more removed lines; see GitHub link above)
+         DE !== zE.current && SE(!1), zE.current = DE, jE(DE)
+       }), [DE]), (0, uE.useEffect)((() => {
+         SE(!1)
+       }), [PE]);
+       const iE = void 0 !== PE && PE < pE,
+         sE = iE ? {
+           "--slider-selectable": (PE - OE) / (pE - OE)
+         } : void 0,
+         RE = iE && oE && (!JE || QE) ? oE : TE,
+         BE = (0, AE.jsxs)("div", {
+           className: "SliderText",
+           children: [`${mE}: ${cE?cE(hE):hE}`, CE && (0, AE.jsx)(lE.e, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: CE
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L152-L157` → after: `L123-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L123-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L123-L139) · [Before (L152-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L152-L157)

```diff
-           className: "TutorialStepButtons",
-           children: (0, lk.jsx)(yk.e, {
-             className: "TutorialStepButton",
-             padDefaultFocus: !0,
-             onClick: Pk,
-             children: Rk(uk ? "tutorial:done" : "metaInventory:later")
+           className: "SliderDiv",
+           children: (0, AE.jsx)(yE, {
+             value: hE,
+             min: OE,
+             max: pE,
+             step: UE,
+             onChange: EE => {
+               if (iE && EE > PE && SE(!0), iE && EE >= PE && hE === PE) return;
+               const mE = iE ? Math.min(EE, PE) : EE;
+               iE && mE < PE && SE(!1), zE.current = mE, jE(mE), XE(mE)
+             },
+             onChangeComplete: bE && (() => {
+               bE(zE.current)
+             }),
+             format: IE,
+             padStep: ME,
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L178-L196` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L147) · [Before (L178-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L178-L196)

```diff
-   },
-   38855: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => nk,
-       e: () => Sk,
-       f: () => qk,
-       j: () => Gk
-     });
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(76),
-       wk = jk(94),
-       Tk = jk(1847),
-       ck = jk(1970),
-       yk = jk(1842),
-       Uk = jk(1618),
- ... (3 more removed lines; see GitHub link above)
+     const JE = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L199-L206` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L150-L151) · [Before (L199-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L199-L206)

```diff
-       const [Rk, jk] = (0, Qk.useState)((() => (0, Ck.m)(kk)));
-       return (0, Qk.useEffect)((() => (jk((0, Ck.m)(kk)), (0, Ck.M)((() => {
-         jk((0, Ck.m)(kk))
-       })))), [kk]), Rk
-     }
- 
-     function Lk(kk, Rk) {
-       "function" === typeof kk ? kk(Rk) : kk && (kk.current = Rk)
+       var mE;
+       return (null !== (mE = String(EE).split(".")[1]) && void 0 !== mE ? mE : "").length
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L211` → after: `L156-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L156-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L156-L158) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L211)

```diff
-         tutorial: Rk,
+         value: mE,
+         min: XE,
+         max: pE,
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L213` → after: `L160-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L160-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L160-L171) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L213)

```diff
-         enabled: rk = !0
+         onChange: UE,
+         orientation: DE,
+         reverse: qE,
+         setIsChanging: CE,
+         tooltip: IE,
+         labels: cE,
+         handleLabel: LE,
+         format: PE,
+         onChangeStart: oE,
+         onChangeComplete: yE,
+         padStep: bE,
+         disabled: HE = !1
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L215-L216` → after: `L173-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L173-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L173-L274) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L215-L216)

```diff
-       const Yk = Gk(Rk);
-       return rk && Yk === jk
+       const hE = (0, uE.useRef)(null),
+         jE = (0, uE.useRef)(null);
+       (0, uE.useLayoutEffect)((() => {
+         var EE, mE, XE;
+         const uE = null !== (EE = null === (mE = hE.current) || void 0 === mE ? void 0 : mE.querySelector(".rangeslider")) && void 0 !== EE ? EE : null;
+         null === uE || void 0 === uE || uE.setAttribute("data-pad-slider", ""), null === uE || void 0 === uE || uE.setAttribute("data-pad-focusable", ""), null === uE || void 0 === uE || null === (XE = uE.querySelector(".rangeslider__handle")) || void 0 === XE || XE.setAttribute( … [truncated]
+       }), []), (0, uE.useLayoutEffect)((() => {
+         var EE, mE;
+         HE ? null === (EE = jE.current) || void 0 === EE || EE.setAttribute("aria-disabled", "true") : null === (mE = jE.current) || void 0 === mE || mE.removeAttribute("aria-disabled")
+       }), [HE]);
+       const zE = Math.max(TE(lE), TE(XE)),
+         QE = EE => {
+           if (EE >= pE) return pE;
+           if (EE <= XE) return XE;
+           const mE = Number((Math.round((EE - XE) / lE) * lE + XE).toFixed(zE));
+           return Math.min(pE, Math.max(XE, mE))
+ ... (86 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L218-L222` → after: `L276-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L276-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L276-L287) · [Before (L218-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L218-L222)

```diff
- 
-     function bk(kk, Rk) {
-       const jk = (0, Ck.n)(kk),
-         rk = jk.indexOf(Rk);
-       return !jk.slice(rk + 1).some((Rk => (0, Ck.y)(kk, Rk)))
+     async function bE() {
+       const EE = cE.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: "",
+         unlockPointerKey: "reloadToApplyPopup",
+         padStartsOn: "inGame" !== CE.e.get("gameState") || (0, IE.v)() ? "confirm" : "cancel"
+       });
+       !0 === await EE.getResult() && (0, LE.reloadBloxd)()
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L225` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L290) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L225)

```diff
-     function Bk(kk, Rk, jk, rk) {
+     function HE(EE) {
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L227-L230` → after: `L292-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L292-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L292-L297) · [Before (L227-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L227-L230)

```diff
-         tutorial: Yk,
-         step: Qk,
-         waitForClick: wk = !1,
-         onPrevious: Tk
+         label: mE,
+         options: XE,
+         value: uE,
+         onChange: OE,
+         circleInfoText: pE,
+         note: DE
```

#### 15. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L232-L240` → after: `L299-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L299-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L299-L316) · [Before (L232-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L232-L240)

```diff
-       const ck = Rk && (0, Ck.v)(Yk, Qk),
-         yk = Rk && !bk(Yk, Qk),
-         Ak = wk ? rk : jk;
-       let Ek = null;
-       ck ? Ek = () => {
-         null === Tk || void 0 === Tk || Tk(), (0, Ck.r)(Yk, Qk)
-       } : yk && (Ek = () => {
-         (0, Ck.l)(Yk)
-       }), (0, Uk.y)("popup", null !== Ak && void 0 !== Ak ? Ak : jk, Ek, Rk && null !== Ak, null, ck ? void 0 : "controller:menusSkipTutorial")
+       return (0, AE.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, AE.jsxs)("div", {
+           className: "SliderText",
+           children: [mE, pE && (0, AE.jsx)(lE.e, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: pE
+           })]
+         }), (0, AE.jsx)(UE.c, {
+           ariaLabel: mE,
+           options: XE,
+           value: uE,
+           onChange: OE
+         }), DE && (0, AE.jsx)("div", {
+           className: "SettingNote",
+           children: DE
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L245-L249` → after: `L354-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L354-L356) · [Before (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L245-L249)

```diff
-         tutorial: Rk,
-         step: jk,
-         text: rk,
-         waitForClick: Yk = !1,
-         onPrevious: Qk
+         details: mE,
+         owner: XE,
+         onChanged: OE
```

#### 17. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L253-L256` → after: `L360-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L360-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L360-L405) · [Before (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L253-L256)

```diff
-       } = (0, Ak.D)(), Tk = bk(Rk, jk);
-       return (0, Ek.jsxs)(Ek.Fragment, {
-         children: [(0, Ek.jsx)("div", {
-           className: "TutorialStepText",
+       } = (0, TE.F)(), UE = (0, CE.useNavigatePreserveSearch)(), {
+         userContext: DE
+       } = (0, PE.d)(), [cE, LE] = (0, uE.useState)(!1), [ME, eE] = (0, uE.useState)(null), [AE, JE] = (0, uE.useState)(!1), {
+         packId: yE,
+         name: bE,
+         description: iE,
+         live: sE
+       } = mE;
+       async function RE(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE;
+         LE(!0), eE(null);
+         try {
+           await EE(), mE()
+         } catch (XE) {
+           console.error("Failed to change a shader pack", XE), eE((0, zE.B)(XE, lE, "shaderPackListing:ownerActionFailed"))
+         } finally {
+ ... (30 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L259-L261` → after: `L408-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L408-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L408-L453) · [Before (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L259-L261)

```diff
-           className: "TutorialStepButtons",
-           children: [(0, Ck.v)(Rk, jk) && (0, Ek.jsx)(ck.e, {
-             className: "TutorialStepButton",
+           className: "ShaderPackOwnerActions",
+           children: [(0, QE.jsxs)(IE.V, {
+             disabled: cE,
+             onClick: () => {
+               !async function() {
+                 const EE = await jE.NotificationProvider.showInputPopup({
+                   title: "shaderPackListing:renameTitle",
+                   initialValue: bE,
+                   maxLength: pE.z,
+                   submitText: "general:save",
+                   validate: EE => EE.trim().length < pE.B ? lE("shaderPackListing:nameTooShort", {
+                     min: String(pE.B)
+                   }) : null
+                 }).getResult();
+                 "notificationTornDown" !== EE && "submit" === (null === EE || void 0 === EE ? void 0 : EE.type) && EE.value.trim() !== bE && await RE((() => oE.b.updateShaderPack(DE, {
+                   packId: yE,
+ ... (30 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L263` → after: `L455-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L455-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L455-L458) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L263)

```diff
-               null === Qk || void 0 === Qk || Qk(), (0, Ck.r)(Rk, jk)
+               RE((() => oE.b.updateShaderPack(DE, {
+                 packId: yE,
+                 listed: !XE.listed
+               })))
```

#### 20. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L265-L267` → after: `L460-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L460-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L460-L464) · [Before (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L265-L267)

```diff
-             children: wk("tutorial:back")
-           }), !Yk && (0, Ek.jsx)(ck.d, {
-             className: "TutorialStepButton",
+             children: [(0, QE.jsx)(hE.d, {
+               name: XE.listed ? "eye-slash" : "eye"
+             }), " ", lE(XE.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
+           }), !XE.isBanned && (0, QE.jsxs)(IE.f, {
+             disabled: cE,
```

#### 21. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L269` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L466) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L269)

```diff
-               (0, Ck.f)(jk)
+               JE(!AE)
```

#### 22. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L271-L274` → after: `L468-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L468-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L468-L472) · [Before (L271-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L271-L274)

```diff
-             padDefaultFocus: !0,
-             children: wk(Tk ? "tutorial:done" : "tutorial:next")
-           }), !Tk && (0, Ek.jsx)(ck.e, {
-             className: "TutorialStepButton",
+             children: [(0, QE.jsx)(hE.d, {
+               name: "upload"
+             }), " ", lE("shaderPackListing:uploadVersion")]
+           }), (0, QE.jsxs)(IE.Q, {
+             disabled: cE || XE.isBanned,
```

#### 23. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L276` → after: `L474-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L474-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L474-L486) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L276)

```diff
-               (0, Ck.l)(Rk)
+               !async function() {
+                 !0 === await jE.NotificationProvider.showPromptPopup({
+                   title: "shaderPackListing:deleteTitle",
+                   subtitle: "shaderPackListing:deleteSubtitle",
+                   confirmText: "general:delete",
+                   cancelText: "general:cancel",
+                   tone: "destructive"
+                 }).getResult() && await RE((() => oE.b.deleteShaderPack(DE, yE)), (() => {
+                   UE(`${zE.X}?section=mine`, {
+                     replace: !0
+                   })
+                 }))
+               }()
```

#### 24. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L278` → after: `L488-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L488-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L488-L498) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L278)

```diff
-             children: wk("tutorial:skip")
+             children: [(0, QE.jsx)(hE.d, {
+               name: "trash-can"
+             }), " ", lE("general:delete")]
+           }), BE && (0, QE.jsxs)(IE.Q, {
+             disabled: cE,
+             onClick: () => {
+               RE((() => oE.b.setShaderPackBanned(DE, yE, !XE.isBanned)))
+             },
+             children: [(0, QE.jsx)(hE.d, {
+               name: XE.isBanned ? "circle-check" : "ban"
+             }), " ", XE.isBanned ? "Unban" : "Ban"]
```

#### 25. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L283` → after: `L515-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L515-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L515-L523) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L283)

```diff
-     const dk = 6;
+     var sE = XE(105),
+       RE = XE(2595),
+       BE = XE(1623),
+       fE = XE(10151),
+       KE = XE(1547),
+       gE = XE(10056),
+       WE = XE(10052),
+       xE = XE(10072),
+       NE = XE(1607);
```

#### 26. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L287-L288` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L527) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L287-L288)

```diff
-         rect: Rk,
-         margin: jk
+         item: mE
```

#### 27. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L290-L325` → after: `L529-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L529-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L529-L599) · [Before (L290-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L290-L325)

```diff
-       const rk = Math.max(0, Rk.top - jk),
-         Yk = Rk.bottom + jk,
-         Qk = Math.max(0, Rk.left - jk),
-         wk = Rk.right + jk;
-       return (0, Ek.jsxs)(Ek.Fragment, {
-         children: [(0, Ek.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: rk
-           }
-         }), (0, Ek.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (20 more removed lines; see GitHub link above)
+       const {
+         t: XE
+       } = (0, TE.F)(), [OE] = (0, gE.j)(), [lE, UE] = (0, uE.useState)(OE), [DE, qE] = (0, uE.useState)(!1), [CE, IE] = (0, uE.useState)(!1), {
+         s3Url: cE
+       } = KE.clientSideServerUrls, {
+         width: LE,
+         height: ME
+       } = pE.r.large, eE = (0, pE.u)(cE, mE, lE, "large"), {
+         renderVersion: AE
+       } = mE;
+       return (0, QE.jsxs)("div", {
+         className: "ShaderPackPreviews",
+         children: [(0, QE.jsx)(xE.e, {
+           selected: lE,
+           onSelect: EE => {
+             UE(EE), qE(!1)
+ ... (55 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L333-L339` → after: `L607-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L607-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L607-L610) · [Before (L333-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L333-L339)

```diff
-         target: Rk,
-         placement: jk,
-         boxRef: rk,
-         className: ck,
-         spotlight: Uk = !0,
-         spotlightMargin: Ak = dk,
-         children: Ck
+         fullUrl: mE,
+         largeUrl: XE,
+         alt: OE,
+         onClose: pE
```

#### 29. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L341-L381` → after: `L612-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L612-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L612-L615) · [Before (L341-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L341-L381)

```diff
-       const {
-         getArrowProps: Gk,
-         getTooltipProps: Lk,
-         setTooltipRef: Dk,
-         setTriggerRef: bk,
-         update: Bk
-       } = (0, Tk.d)({
-         placement: jk,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, Ak]
-       });
-       (0, Qk.useLayoutEffect)((() => {
-         bk(Rk)
- ... (25 more removed lines; see GitHub link above)
+       const lE = (0, uE.useRef)(null);
+       return (0, BE.q)("popup", lE, pE), (0, uE.useEffect)((() => {
+         function EE(EE) {
+           "Escape" === EE.key && (EE.stopPropagation(), pE())
```

#### 30. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L383-L405` → after: `L617-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L617-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L617-L634) · [Before (L383-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L383-L405)

```diff
-       }), [Rk, Uk, Bk]), (0, Qk.useEffect)((() => {
-         Uk && (null === Rk || void 0 === Rk || Rk.scrollIntoView({
-           block: "nearest",
-           inline: "nearest"
-         }))
-       }), [Rk, Uk]);
-       const Sk = (0, Qk.useCallback)((kk => {
-         Dk(kk), rk && (rk.current = kk)
-       }), [Dk, rk]);
-       return (0, wk.createPortal)((0, Ek.jsxs)(Ek.Fragment, {
-         children: [Ik && (0, Ek.jsx)(lk, {
-           rect: Ik,
-           margin: Ak
-         }), (0, Ek.jsxs)("div", {
-           ref: Sk,
-           ...Lk({
- ... (7 more removed lines; see GitHub link above)
+         return window.addEventListener("keydown", EE, !0), () => {
+           window.removeEventListener("keydown", EE, !0)
+         }
+       }), [pE]), (0, sE.createPortal)((0, QE.jsxs)("div", {
+         ref: lE,
+         className: "ShaderPackFullSize",
+         onClick: pE,
+         children: [(0, QE.jsx)("img", {
+           className: "ShaderPackFullSizeImage",
+           src: mE,
+           alt: OE,
+           draggable: !1,
+           style: {
+             backgroundImage: `url(${XE})`
+           }
+         }), (0, QE.jsx)(IE.l, {
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L407` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L636) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L407)

```diff
-       }), (0, yk.i)())
+       }), document.body)
```

#### 32. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L409` → after: `L638-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L638-L640) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L409)

```diff
-     const qk = (0, Qk.forwardRef)((function(kk, Rk) {
+     const GE = 5;
+ 
+     function vE(EE) {
```

#### 33. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L411-L413` → after: `L642-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L642-L644) · [Before (L411-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L411-L413)

```diff
-         placement: jk = "right",
-         children: rk,
-         ...Yk
+         item: mE,
+         packUrl: XE,
+         baselineUrl: OE
```

#### 34. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L415-L434` → after: `L646-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L646-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L646-L651) · [Before (L415-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L415-L434)

```diff
-       const wk = Dk(Yk),
-         Tk = (0, Qk.useRef)(null),
-         ck = (0, Qk.useRef)(null);
-       Bk(Yk, wk, Tk, ck);
-       const [yk, Uk] = (0, Qk.useState)(null), Ak = rk.ref, Ck = (0, Qk.useCallback)((kk => {
-         ck.current = kk, Uk(kk), Lk(Rk, kk), Lk(Ak, kk)
-       }), [Rk, Ak]);
-       return (0, Ek.jsxs)(Ek.Fragment, {
-         children: [(0, Qk.cloneElement)(rk, {
-           ref: Ck
-         }), wk && (0, Ek.jsx)(Sk, {
-           target: yk,
-           placement: jk,
-           boxRef: Tk,
-           children: (0, Ek.jsx)(Ik, {
-             ...Yk
- ... (4 more removed lines; see GitHub link above)
+       const {
+         t: lE
+       } = (0, TE.F)(), [UE, DE] = (0, uE.useState)(50), qE = (0, uE.useRef)(!1), CE = (0, uE.useRef)(null), {
+         width: IE,
+         height: cE
+       } = pE.r.large;
```

#### 35. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L436-L520` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L653-L654) · [Before (L436-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L436-L520)

```diff
-     function nk(kk) {
-       const Rk = Dk(kk),
-         jk = (0, Qk.useRef)(null);
-       return Bk(kk, Rk, jk, null), Rk ? (0, wk.createPortal)((0, Ek.jsx)("div", {
-         className: "TutorialCentreBackdrop",
-         children: (0, Ek.jsx)("div", {
-           ref: jk,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, Ek.jsx)(Ik, {
-             ...kk
-           })
-         })
-       }), (0, yk.i)()) : null
-     }
-   },
-   12584: (kk, Rk, jk) => {
- ... (69 more removed lines; see GitHub link above)
+       function LE(EE) {
+         DE((mE => (0, RE.e)(mE + EE, 0, 100)))
```

#### 36. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L567-L583` → after: `L657-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L657-L659) · [Before (L567-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L567-L583)

```diff
-     function Ik() {
-       Bk.forEach((kk => {
-         kk()
-       }))
-     }
- 
-     function dk() {
-       if (!Ck) {
-         const kk = rk.k.getItem(yk);
-         Ck = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof kk && null !== kk ? kk : {}
- ... (1 more removed lines; see GitHub link above)
+       function ME(EE) {
+         const mE = EE.currentTarget.getBoundingClientRect();
+         DE((0, RE.e)((EE.clientX - mE.left) / mE.width * 100, 0, 100))
```

#### 37. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L585` → after: `L661-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L661-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L661-L724) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L585)

```diff
-       return Ck
+       return (0, fE.g)(CE, {
+         adjust: EE => {
+           LE(EE * GE)
+         },
+         setFraction: EE => {
+           DE(100 * EE)
+         },
+         endDrag: () => {}
+       }), (0, QE.jsxs)(NE.e, {
+         level: 3,
+         surface: "raised",
+         ref: CE,
+         className: "ShaderPackCompare",
+         "data-pad-slider": "",
+         "data-pad-focusable": "",
+         role: "slider",
+ ... (48 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L589-L593` → after: `L728-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L728-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L728-L741) · [Before (L589-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L589-L593)

```diff
-       const Rk = dk();
-       Rk[kk] || (Ck = {
-         ...Rk,
-         [kk]: !0
-       }, rk.k.setItem(yk, Ck))
+       let {
+         side: mE,
+         onClick: XE,
+         children: uE
+       } = EE;
+       return (0, QE.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${mE}`,
+         onClick: XE,
+         children: (0, QE.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: uE
+         })
+       })
```

#### 39. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L597` → after: `L757-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L757-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L757-L801) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L597)

```diff
-       return "docsOverview" === kk ? Qk : "aiHelperOverview" === kk ? wk : Ek ? Yk[Ek] : []
+       const {
+         userContext: mE
+       } = (0, PE.d)(), [OE, pE] = (0, uE.useState)(null), [lE, UE] = (0, uE.useState)(!1), [DE, qE] = (0, uE.useState)(!1), [CE, IE] = (0, uE.useState)(null), cE = null === EE || void 0 === EE ? void 0 : EE.packId, LE = null === EE || void 0 === EE ? void 0 : EE.sourceHash;
+       return (0, uE.useEffect)((() => {
+         if (UE(!1), IE(null), void 0 === cE) return;
+         let EE = !1;
+         return Promise.all([(0, JE.hasUsableWebGpuAdapter)(), (0, rE.e)()]).then((mE => {
+           let [XE, uE] = mE;
+           var OE;
+           EE || (pE(XE), UE((null === uE || void 0 === uE || null === (OE = uE.listing) || void 0 === OE ? void 0 : OE.packId) === cE && uE.listing.sourceHash === LE))
+         })).catch((mE => {
+           console.error("Failed to check whether this shader pack can be used", mE), EE || pE(!1)
+         })), () => {
+           EE = !0
+         }
+       }), [cE, LE]), {
+ ... (29 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L601` → after: `L805-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L805-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L805-L836) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L601)

```diff
-       return ("worldCodeButton" !== kk || !dk().worldCodeIntroShown) && !bk.has(kk)
+       let {
+         packUse: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, TE.F)(), {
+         webGpuUsable: uE,
+         inUse: OE,
+         busy: pE,
+         errorKey: lE,
+         use: UE
+       } = mE, DE = (0, kE.d)(), qE = OE && !DE;
+       return (0, QE.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, QE.jsxs)(IE.o, {
+           disabled: !0 !== uE || OE || DE,
+ ... (16 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L604` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L839) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L604)

```diff
-     function nk(kk) {
+     function tE() {
```

#### 42. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L606-L607` → after: `L841-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L841-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L841-L848) · [Before (L606-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L606-L607)

```diff
-       return (null === (Rk = Dk) || void 0 === Rk ? void 0 : Rk.name) === kk ? Dk.stepsDone : Gk
-     }
+       const {
+         t: mE
+       } = (0, TE.F)(), XE = (0, CE.useNavigatePreserveSearch)(), {
+         packId: pE
+       } = (0, OE.E)(), {
+         userContext: lE,
+         isUserContextUpdating: UE
+       } = (0, PE.d)(), [cE, ME] = (0, uE.useState)(null), [eE, JE] = (0, uE.useState)(null), [yE, bE] = (0, uE.useState)(0), HE = (0, uE.useRef)(0);
```

#### 43. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L609-L615` → after: `L850-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L850-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L850-L912) · [Before (L609-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L609-L615)

```diff
-     function Kk(kk, Rk) {
-       if (! function(kk) {
-           return Dk ? Dk.name === kk : "welcome" === kk
-         }(kk) || !qk(Rk) || nk(kk).has(Rk)) return !1;
-       if (Dk) return !0;
-       const jk = Uk[Rk];
-       return jk ? !dk()[jk] || Lk.has(Rk) : !dk()[Ak[kk]]
+       function hE() {
+         var EE;
+         null !== (EE = (0, CE.getPreviousLocation)()) && void 0 !== EE && EE.startsWith(zE.X) ? XE(-1) : XE(zE.X)
+       }(0, AE.d)(hE), (0, gE.e)(), (0, uE.useEffect)((() => {
+         if (UE || void 0 === pE) return;
+         const EE = ++HE.current;
+         JE(null), oE.b.getShaderPack(lE, pE).then((mE => {
+           HE.current === EE && ME(mE)
+         })).catch((mE => {
+           HE.current === EE && (console.error("Failed to get the shader pack", mE), ME(null), JE({
+             error: mE
+           }))
+         }))
+       }), [pE, lE, UE, yE]);
+       const jE = () => {
+           bE((EE => EE + 1))
+ ... (47 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L619-L620` → after: `L916-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L916-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L916-L934) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L619-L620)

```diff
-       var Rk;
-       return null !== (Rk = Sk(kk).find((Rk => Kk(kk, Rk)))) && void 0 !== Rk ? Rk : null
+       let {
+         item: mE,
+         favourites: XE,
+         packUse: uE
+       } = EE;
+       const OE = XE.isFavourite(mE.packId);
+       return (0, QE.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [JE.featureFlags.settings.canUseShaderPacks && (0, QE.jsx)(aE, {
+           packUse: uE
+         }), (0, QE.jsx)(IE.A, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             XE.toggle(mE.packId)
+           },
+           isLiked: !0 === OE,
+ ... (3 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L624-L625` → after: `L938-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L938-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L938-L1026) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L624-L625)

```diff
-       var Rk;
-       lk(Ak[kk]), (null === (Rk = Dk) || void 0 === Rk ? void 0 : Rk.name) === kk && (Dk = null)
+       let {
+         item: mE,
+         ownerPreview: XE,
+         bloxdhubSlug: uE,
+         actions: OE
+       } = EE;
+       const {
+         t: UE
+       } = (0, TE.F)(), DE = (0, eE.p)(), qE = null === uE ? null : (0, pE.e)(uE);
+       return (0, QE.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [mE.description && (0, QE.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: mE.description
+         }), (0, QE.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+ ... (73 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L629-L650` → after: `L1030-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1030-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L1030-L1055) · [Before (L629-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L629-L650)

```diff
-       const Rk = (Dk ? [Dk.name] : ["welcome", "docsOverview"]).find((Rk => ak(Rk) === kk));
-       if (!Rk) return;
-       nk(Rk).add(kk);
-       const jk = Uk[kk];
-       jk && (lk(jk), Dk || Lk.add(kk)), null === ak(Rk) && pk(Rk), Ik()
-     }
- 
-     function Fk(kk, Rk) {
-       const jk = Sk(kk),
-         rk = nk(kk);
-       for (let Yk = jk.indexOf(Rk) - 1; Yk >= 0; Yk--)
-         if (rk.has(jk[Yk]) && qk(jk[Yk])) return jk[Yk];
-       return null
-     }
- 
-     function Hk(kk, Rk) {
- ... (6 more removed lines; see GitHub link above)
+       let {
+         label: mE,
+         time: XE,
+         now: uE
+       } = EE;
+       const {
+         t: OE,
+         selectedLanguage: pE
+       } = (0, TE.F)(), lE = new Date(XE);
+       let DE = lE.toLocaleDateString();
+       if (uE - XE <= 30 * UE.f) {
+         const EE = (0, TE.q)(pE.code, "shaderPackListing:timeAgo");
+         DE = OE("shaderPackListing:timeAgo", {
+           time: (0, UE.O)(EE, XE, uE)
+         })
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L654-L657` → after: `L1068-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1068-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L1068-L1080) · [Before (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L654-L657)

```diff
-       pk(kk), "welcome" === kk && Sk("welcome").forEach((kk => {
-         const Rk = Uk[kk];
-         Rk && lk(Rk)
-       })), Ik()
+       let {
+         item: mE,
+         className: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, pE.F)();
+       return null === mE.renderId || mE.previewsOutdated ? (0, lE.jsx)("div", {
+         className: OE()("ShaderPackPreviewsNotice", XE),
+         children: (0, lE.jsx)("span", {
+           children: uE(null === mE.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 48. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L661-L677` → after: `L1095-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1095-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L1095-L1127) · [Before (L661-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L661-L677)

```diff
-       Dk = {
-         name: kk,
-         stepsDone: new Set
-       }, Ik()
-     }
- 
-     function xk() {
-       (Dk || 0 !== Gk.size || 0 !== Lk.size) && (Dk = null, Gk.clear(), Lk.clear(), Ik())
-     }
- 
-     function Jk(kk, Rk) {
-       const jk = Rk ? kk : Ek === kk ? null : Ek;
-       jk !== Ek && (Ek = jk, Ik())
-     }
- 
-     function Nk(kk, Rk) {
- ... (1 more removed lines; see GitHub link above)
+       let {
+         selected: mE,
+         onSelect: XE,
+         imageUrl: uE
+       } = EE;
+       const {
+         t: qE
+       } = (0, lE.F)();
+       return (0, DE.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: pE.E.map((EE => {
+           const pE = uE(EE);
+           return (0, DE.jsxs)("button", {
+             type: "button",
+             "aria-pressed": EE === mE,
+             className: OE()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L680-L683` → after: `L1146-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1146-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L1146-L1188) · [Before (L680-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L680-L683)

```diff
-     function vk(kk) {
-       return Bk.add(kk), () => {
-         Bk.delete(kk)
-       }
+     function IE(EE, mE, XE) {
+       const OE = (0, uE.useRef)(XE);
+       OE.current = XE, (0, uE.useEffect)((() => {
+         const XE = EE.current;
+         if (!mE || null === XE) return;
+         let uE = null;
+         const pE = EE => {
+             uE = null;
+             const mE = EE.touches[0];
+             1 !== EE.touches.length || !(EE.target instanceof Element) || mE.clientX < qE || mE.clientX > window.innerWidth - qE || null !== EE.target.closest(CE) || (uE = {
+               x: mE.clientX,
+               y: mE.clientY,
+               time: EE.timeStamp,
+               target: EE.target
+             })
+           },
+ ... (27 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L686` → after: `L1191-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1191-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/184.js#L1191-L1221) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/184.js#L686)

```diff
-   9898: () => {}
+   10151: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => pE,
+       g: () => lE
+     });
+     var uE = XE(86);
+     const OE = new WeakMap,
+       pE = EE => {
+         var mE;
+         const XE = EE.closest("[data-pad-slider]");
+         return XE && null !== (mE = OE.get(XE)) && void 0 !== mE ? mE : null
+       },
+       lE = (EE, mE) => {
+         const XE = (0, uE.useRef)(mE);
+         XE.current = mE, (0, uE.useEffect)((() => {
+           if (EE.current) return ((EE, mE) => (OE.set(EE, mE), () => {
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/185.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/185.js#L2)

```diff
- export const ids = [185];
+ export const ids = [185, 193];
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/185.js#L4)

```diff
-   9998: (kk, Rk, jk) => {
+   10120: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/185.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/185.js#L6)

```diff
-       default: () => dk
+       SHADER_PACK_PRESETS: () => DE,
+       isShaderPackPreset: () => qE,
+       loadShaderPackPreset: () => IE,
+       shippedPresetOf: () => CE,
+       toStoredPreset: () => cE,
+       turnOffFailedPreset: () => ME,
+       withCurrentPreset: () => LE
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L8-L28` → after: `L14-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L14-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/185.js#L14-L28) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/185.js#L8-L28)

```diff
-     var rk = jk(76),
-       Yk = jk(2044),
-       Qk = jk(787),
-       wk = jk(2604),
-       Tk = jk(1386),
-       ck = jk(9901),
-       yk = jk(1528),
-       Uk = jk(1867),
-       Ak = jk(1982),
-       Ck = jk(2034),
-       Ek = jk(1970),
-       Gk = jk(7022),
-       Lk = jk(1454),
-       Dk = jk(10007),
-       bk = jk(10017),
-       Bk = jk(1413);
- ... (5 more removed lines; see GitHub link above)
+     var uE = XE(10089),
+       OE = XE(10127),
+       pE = XE(5777),
+       lE = XE(1263),
+       UE = XE(5741);
+     const DE = ["low", "high", "ultra"];
+ 
+     function qE(EE) {
+       return DE.includes(EE)
+     }
+ 
+     function CE(EE) {
+       return qE(EE.preset) ? EE.preset : void 0
+     }
+     async function IE(EE) {
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L30-L51` → after: `L30-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L30-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/185.js#L30-L56) · [Before (L30-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/185.js#L30-L51)

```diff
-         t: kk
-       } = (0, yk.D)(), Rk = (0, Ck.useNavigatePreserveSearch)(), jk = (0, Yk.v)(), {
-         userContext: Dk,
-         isUserContextUpdating: Ik
-       } = (0, Lk.d)(), {
-         feed: dk,
-         answer: Sk,
-         refetch: qk
-       } = (0, bk.j)(Dk, Ik ? null : bk.f);
-       (0, rk.useEffect)((() => {
-         wk.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), Tk.g.close({
-           gameState: "landingPage"
-         })
-       }), [jk.key]);
- ... (6 more removed lines; see GitHub link above)
+         PRESET_SOURCES: mE
+       } = await XE.e(270).then((() => XE(38476)));
+       return (0, uE.c)(mE[EE])
+     }
+ 
+     function cE(EE, mE, XE) {
+       return {
+         ...(0, OE.toStoredShaderPack)(EE, mE),
+         preset: XE
+       }
+     }
+     async function LE(EE, mE) {
+       if (!qE(EE.preset)) return EE;
+       const XE = await eE(EE.preset);
+       return null === XE || AE(EE, XE) && !(0, UE.q)(EE.validation) ? EE : await (0, OE.replaceShaderPack)(EE, XE, mE) ? XE : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), EE)
+     }
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L53-L114` → after: `L58-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L58-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/185.js#L58-L77) · [Before (L53-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/185.js#L53-L114)

```diff
-       (0, Gk.e)(Kk);
-       const ak = "answered" === Sk && (null === dk || 0 === dk.entries.length);
-       return (0, rk.useEffect)((() => {
-         ak && Rk(nk, {
-           replace: !0
-         })
-       }), [ak, Rk, nk]), (0, Bk.jsxs)("div", {
-         className: "FriendsFeedPage",
-         children: [(0, Bk.jsx)("div", {
-           className: "FriendsFeedPageBackground",
-           children: (0, Bk.jsx)("div", {
-             className: "FriendsFeedPageBackgroundTexture",
-             style: {
-               backgroundImage: `url(${ck})`
-             }
-           })
- ... (46 more removed lines; see GitHub link above)
+       await (0, OE.replaceShaderPack)(CE, {
+         ...IE,
+         validation: {
+           ...null !== (XE = CE.validation) && void 0 !== XE ? XE : UE.d,
+           ok: !1,
+           failedInGame: cE
+         }
+       }, null)
+     }
+     async function eE(EE) {
+       try {
+         return cE(await IE(EE), null, EE)
+       } catch (mE) {
+         return console.error(`Failed to load shader pack preset ${EE}`, mE), null
+       }
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L117` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/185.js#L80) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/185.js#L117)

```diff
-   10007: (kk, Rk, jk) => {
+   10089: (EE, mE, XE) => {
```

#### 8. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L120-L124` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/185.js#L83) · [Before (L120-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/185.js#L120-L124)

```diff
-       f: () => Gk,
-       g: () => wk,
-       k: () => Ek,
-       o: () => Ck,
-       q: () => ck
+       c: () => CE
```

#### 9. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L126-L142` → after: `L85-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L85-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/185.js#L85-L159) · [Before (L126-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/185.js#L126-L142)

```diff
-     var rk = jk(10013),
-       Yk = jk(472);
-     const Qk = {
-       published: "hammer",
-       achievements: "trophy",
-       played: "gamepad",
-       streakMilestone: "fire",
-       streakLost: "heart-crack"
-     };
- 
-     function wk(kk, Rk, jk, rk) {
-       switch (Rk.ffKind) {
-         case "published": {
-           const kk = rk.customGamePath({
-             schematicId: Rk.ffSchematicId,
-             urlId: Rk.ffGameUrlId,
- ... (1 more removed lines; see GitHub link above)
+     var uE = XE(5769),
+       OE = XE(5766),
+       pE = XE(6197);
+     const lE = 33554432,
+       UE = 1024,
+       DE = 65536;
+     async function qE(EE) {
+       const mE = (0, pE.u)(EE);
+       if (mE) {
+         if (mE.size > lE) throw new pE.e("shaderPack:loadZipTooBig", {
+           megabytes: String(lE / 1048576)
+         });
+         return async function(EE) {
+           return IE((0, pE.m)(EE, UE).map((mE => ({
+             path: mE.path,
+             read: XE => (0, pE.t)(EE, mE, XE)
+ ... (59 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L145-L150` → after: `L170-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L170-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/185.js#L170-L174) · [Before (L145-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/185.js#L145-L150)

```diff
-             key: "friendsFeed:published",
-             values: {},
-             game: {
-               name: Rk.ffGameName,
-               path: kk
-             }
+             apiVersion: XE,
+             name: uE,
+             author: "string" === typeof lE ? lE : null,
+             description: "string" === typeof UE && "" !== UE.trim() ? UE : null,
+             keepCircleShadows: !0 === DE
```

#### 11. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L153-L238` → after: `L257-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L257-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/185.js#L257-L357) · [Before (L153-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/185.js#L153-L238)

```diff
-         case "achievements": {
-           const kk = Rk.ffKeys.map(rk.achievementTitle).find((kk => null !== kk));
-           if (kk) {
-             const jk = Rk.ffCount - 1;
-             return jk > 0 ? {
-               key: "friendsFeed:achievementAndMore",
-               values: {
-                 achievement: kk,
-                 count: jk
-               },
-               game: null
-             } : {
-               key: "friendsFeed:achievement",
-               values: {
-                 achievement: kk
-               },
- ... (70 more removed lines; see GitHub link above)
+       }
+     }
+ 
+     function ME(EE) {
+       return Object.keys(EE.files).map((mE => ({
+         path: mE,
+         source: EE.files[mE]
+       })))
+     }
+     let eE = Promise.resolve();
+ 
+     function AE(EE) {
+       const mE = eE.then(EE);
+       return eE = mE.catch((() => {})), mE
+     }
+ 
+ ... (85 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L240-L338` → after: `L359-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L359-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/185.js#L359-L382) · [Before (L240-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/185.js#L240-L338)

```diff
-         ffText: kk
-       })).filter((kk => !("ffText" in kk) || "" !== kk.ffText))
-     }
- 
-     function yk(kk) {
-       const Rk = new Date(kk);
-       return Rk.setHours(0, 0, 0, 0), Rk.getTime()
-     }
- 
-     function Uk(kk) {
-       switch (kk.ffKind) {
-         case "played": {
-           const Rk = kk.ffPlayed;
-           if (!("ffGame" in Rk) && null === Rk.ffSchematicId) return null;
-           const jk = "ffGame" in Rk ? `g${Rk.ffGame}` : `c${Rk.ffSchematicId}`;
-           return `${kk.ffPlayer}|played|${jk}|${yk(kk.ffAt)}`
- ... (83 more removed lines; see GitHub link above)
+         kind: "blocked",
+         messageKey: uE ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
+       }
+     }
+ 
+     function iE(EE) {
+       return !(0, OE.f)(EE.manifest.apiVersion)
+     }
+ 
+     function sE(EE) {
+       return cE ??= EE.wG((0, CE.shaderPackTextures)()), cE
+     }
+ 
+     function RE(EE, mE) {
+       var XE;
+       return (null === (XE = EE.validation) || void 0 === XE ? void 0 : XE.headerVersion) !== sE(mE)
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L341-L500` → after: `L385-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L385-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/185.js#L385-L392) · [Before (L341-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/185.js#L341-L500)

```diff
-       return jk.e(188).then((() => jk(43796)))
-     }
-     const Tk = "own";
- 
-     function ck(kk, Rk, jk) {
-       return Yk.d.setFriendsFeedPrivacy(kk, Rk, jk)
-     }
- 
-     function yk(kk, Rk) {
-       var jk;
-       const [yk, Uk] = (0, rk.useState)(null), [Ak, Ck] = (0, rk.useState)(null), Ek = (0, rk.useRef)({
-         userContext: kk,
-         target: Rk
-       });
-       Ek.current = {
-         userContext: kk,
- ... (144 more removed lines; see GitHub link above)
+       return AE((async () => {
+         (0, UE.j)(null)
+       }))
+     }
+ 
+     function KE(EE, mE) {
+       null !== EE && QE(EE, mE) && !(0, DE.shaderPackPresetTestStopsForcing)(EE) ? (0, UE.j)(null !== (0, lE.i)(EE) ? "builtIn" : "active") : (0, UE.j)(null)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 1. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L4-L6)

```diff
-   9989: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => bk
+   10098: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       loadPageShaderPackCompiler: () => Mm
```

#### 2. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L8-L127` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L8-L23) · [Before (L8-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L8-L127)

```diff
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(76),
-       wk = jk(2725),
-       Tk = jk(782),
-       ck = jk(2069),
-       yk = jk(9938),
-       Uk = jk(1528),
-       Ak = jk(1828),
-       Ck = jk(2034),
-       Ek = jk(7920),
-       Gk = jk(1970),
-       Lk = jk(9992),
-       Dk = jk(1413);
-     const bk = (0, Qk.memo)((function(kk) {
-       var Rk;
- ... (104 more removed lines; see GitHub link above)
+     var uE = {};
+     XE.r(uE), XE.d(uE, {
+       VZ: () => OE,
+       WG: () => pE,
+       default: () => VE,
+       K8: () => lE,
+       W8: () => UE,
+       initSync: () => nE,
+       Nu: () => DE,
+       xG: () => qE,
+       Z2: () => CE,
+       J9: () => IE,
+       iN: () => cE,
+       i9: () => LE,
+       wG: () => ME,
+       G9: () => eE
```

#### 3. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L129-L135` → after: `L25-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L25-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L25-L112) · [Before (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L129-L135)

```diff
-     var rk = jk(1528),
-       Yk = jk(9977),
-       Qk = jk(1413);
-     const wk = {
-       keepsUntil: "memberCores:cancelKeepsUntil",
-       endsNow: "memberCores:cancelEndsNow"
-     };
+     class OE {
+       static __wrap(EE) {
+         const mE = Object.create(OE.prototype);
+         return mE.__wbg_ptr = EE, PE.register(mE, mE.__wbg_ptr, mE), mE
+       }
+       __destroy_into_raw() {
+         const EE = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, PE.unregister(this), EE
+       }
+       free() {
+         const EE = this.__destroy_into_raw();
+         wE.EsV9(EE, 0)
+       }
+       get E_() {
+         let EE, mE;
+         try {
+ ... (72 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L137-L149` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L114-L131) · [Before (L137-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L137-L149)

```diff
-     function Tk(kk) {
-       let {
-         management: Rk,
-         backsMemberships: jk
-       } = kk;
-       const {
-         t: Tk
-       } = (0, rk.D)();
-       return (0, Qk.jsx)(Yk.c, {
-         management: Rk,
-         name: Tk("memberCores:planName"),
-         cancelSubtitleKeys: jk ? wk : void 0
-       })
+     function pE(EE, mE, XE, uE, pE, lE, UE) {
+       const DE = BE(EE, wE.Q1JQ),
+         qE = GE,
+         CE = BE(mE, wE.Q1JQ),
+         IE = GE,
+         cE = BE(XE, wE.Q1JQ),
+         LE = GE,
+         ME = RE(uE, wE.Q1JQ),
+         eE = GE,
+         AE = BE(pE, wE.Q1JQ),
+         PE = GE,
+         oE = BE(lE, wE.Q1JQ),
+         JE = GE,
+         TE = BE(UE, wE.Q1JQ),
+         yE = GE,
+         bE = wE.sFxp(DE, qE, CE, IE, cE, LE, ME, eE, AE, PE, oE, JE, TE, yE);
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L158-L164` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L134-L137) · [Before (L158-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L158-L164)

```diff
-     function Yk(kk, Rk, jk) {
-       return (0, rk.e)(kk, Rk, function(kk) {
-         return 6e4 * Math.ceil(kk / 6e4)
-       }(jk), {
-         month: "short",
-         day: "numeric"
-       })
+     function lE() {
+       const EE = wE.PQWD();
+       var mE = JE(EE[0], EE[1]);
+       return wE.wuAF(EE[0], 4 * EE[1], 4), mE
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L215-L231` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L140-L143) · [Before (L215-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L215-L231)

```diff
-     function Ek(kk) {
-       let {
-         games: Rk,
-         layout: jk,
-         analyticsValue: rk,
-         onClick: Qk
-       } = kk;
-       return (0, Ak.jsx)("ul", {
-         className: Yk()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === jk
-         }),
-         children: Rk.map((kk => (0, Ak.jsx)(Ck, {
-           game: kk,
-           analyticsValue: rk,
-           onClick: Qk
-         }, kk.schematicId)))
- ... (1 more removed lines; see GitHub link above)
+     function UE() {
+       const EE = wE.Zxbn();
+       var mE = JE(EE[0], EE[1]);
+       return wE.wuAF(EE[0], 4 * EE[1], 4), mE
```

#### 7. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L260-L367` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L146-L147) · [Before (L260-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L260-L367)

```diff
-     function bk(kk) {
-       var Rk;
-       let {
-         management: jk,
-         name: rk,
-         cancelSubtitleKeys: bk = Dk,
-         className: Bk
-       } = kk;
-       const {
-         t: Ik,
-         selectedLanguage: dk
-       } = (0, Tk.D)(), {
-         subscription: lk,
-         loadFailed: Sk,
-         busy: qk,
-         errorKey: nk,
- ... (92 more removed lines; see GitHub link above)
+     function DE() {
+       wE.r1b7()
```
