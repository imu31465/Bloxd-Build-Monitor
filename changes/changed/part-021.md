# Changed — Bundle Modifications Report (Part 021 / 092)

- **Updated at**: `2026-12-23T00:28 JST`
- **Part**: `21 / 92` (**384** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/146.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/146.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af)

#### 43. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L518-L538` → after: `L550-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L550-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L550-L563) · [Before (L518-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L518-L538)

```diff
-       const [pE, lE] = (0, uE.useState)(!1);
-       return (0, FE.jsxs)(LE.e, {
-         as: "button",
-         level: 2,
-         surface: "tint",
-         type: "button",
-         className: "MapAddPickerMap",
-         ...(0, jE.c)(OE, "pointerup"),
-         children: [(0, FE.jsx)("span", {
-           className: "MapAddPickerMapImage",
-           children: !pE && (0, FE.jsx)("img", {
-             alt: "",
-             src: XE,
-             onError: () => {
-               lE(!0)
-             }
- ... (5 more removed lines; see GitHub link above)
+       return (0, ek.jsx)("ul", {
+         className: hk()("MemberCoresGameTiles", {
+           MemberCoresGameTilesPage: "page" === Gk,
+           MemberCoresGameTilesFew: "card" === Gk && mk.length <= 3
+         }),
+         children: mk.map((kk => {
+           var mk;
+           return (0, ek.jsx)(Xk, {
+             entry: kk,
+             lit: null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk(kk)) && void 0 !== mk && mk,
+             analyticsValue: ck,
+             onClick: xk
+           }, kk.game.schematicId)
+         }))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L542` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L583) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L542)

```diff
-     function aE(EE) {
+     function Mk(kk, mk) {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L544-L560` → after: `L585-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L585-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L585-L595) · [Before (L544-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L544-L560)

```diff
-       let {
-         addedBy: XE
-       } = EE;
-       const {
-         t: uE
-       } = (0, hE.F)(), OE = null === (mE = (0, HE.k)("players").byId[XE]) || void 0 === mE ? void 0 : mE.name, pE = OE ? uE("mapPick:addedBy", {
-         player: (0, xE.f)(OE, gE.gameBridge.latest("hiddenPlayerNames"))
-       }) : uE("mapPick:addedTag");
-       return (0, FE.jsxs)("span", {
-         className: "MapVoteCardAdded",
-         children: [(0, FE.jsx)(DE.d, {
-           name: "plus"
-         }), (0, FE.jsx)("span", {
-           className: "MapVoteCardAddedText",
-           children: pE
-         })]
- ... (1 more removed lines; see GitHub link above)
+       const Qk = null !== (Gk = kk.settledGames) && void 0 !== Gk ? Gk : null;
+       if (null === Qk) return null;
+       if (!mk) return kk.gamesOnly ??= {
+         games: Qk,
+         plans: []
+       }, kk.gamesOnly;
+       const hk = kk.settledPlans;
+       return void 0 === hk ? null : (kk.withPlans ??= {
+         games: Qk,
+         plans: hk
+       }, kk.withPlans)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L562-L564` → after: `L597-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L597-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L597-L629) · [Before (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L562-L564)

```diff
-     var tE = XE(64522);
-     const Em = "mapVoteStrip",
-       mm = 8;
+     const nk = new class {
+       constructor(kk, mk) {
+         let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.fetchGames = kk, this.fetchPlans = mk, this.now = Gk, this.current = null
+       }
+       peek(kk) {
+         const mk = this.fresh();
+         return null === mk ? null : Mk(mk, kk)
+       }
+       async load(kk) {
+         var mk;
+         const Gk = null !== (mk = this.fresh()) && void 0 !== mk ? mk : this.start();
+         return kk && (Gk.plans ??= this.fetchPlans().then((kk => (Gk.settledPlans = kk, kk)))), await Promise.all([Gk.games, kk ? Gk.plans : null]), Mk(Gk, kk)
+       }
+       fresh() {
+         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
+ ... (17 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L567-L568` → after: `L632-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L632-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L632-L638) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L567-L568)

```diff
-       const EE = (0, JE.o)();
-       return 1 === EE.length && EE[0] === Em && ((0, JE.p)(Em), !0)
+       if (!(0, ck.memberCorePlansSold)()) return;
+       nk.load(!0);
+       const {
+         data: kk,
+         failed: mk
+       } = xk.d.getState();
+       null !== kk || mk || xk.d.refreshUnlessFetching()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L571-L613` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L641-L643) · [Before (L571-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L571-L613)

```diff
-     function um(EE) {
-       var mE, XE, OE, cE, ME;
-       let {
-         maps: JE,
-         myVoteWeight: HE,
-         votes: SE,
-         imageDir: iE,
-         mutationLabel: sE,
-         className: RE,
-         mapAdd: fE
-       } = EE;
-       const {
-         t: KE
-       } = (0, hE.F)(), gE = HE > 1, xE = (0, CE.i)(), NE = !gE && xE, [wE, YE] = (0, uE.useState)(null), kE = (0, oE.f)(zE.c, SE.getView()), {
-         isTouchScreen: dE,
-         loadingOverlayVisible: aE
- ... (27 more removed lines; see GitHub link above)
+     function Xk(kk, mk) {
+       const [Gk, hk] = (0, Qk.useState)((() => kk ? nk.peek(mk) : null));
+       return (0, Qk.useEffect)((() => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L615-L624` → after: `L645-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L645-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L645-L649) · [Before (L615-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L615-L624)

```diff
-         const EE = EE => {
-           var mE;
-           EE.isTrusted && "mouse" === EE.pointerType && EE.target === (null === (mE = (0, TE.fb)().gameRender()) || void 0 === mE ? void 0 : mE.canvas) && Xm() && SE.setHidden(!0)
-         };
-         return window.addEventListener("pointerdown", EE, {
-           capture: !0
-         }), () => {
-           window.removeEventListener("pointerdown", EE, {
-             capture: !0
-           })
+         let Gk = !1;
+         return nk.load(mk).then((kk => {
+           Gk || hk(kk)
+         })), () => {
+           Gk = !0
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L626-L736` → after: `L651-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L651-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L651-L716) · [Before (L626-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L626-L736)

```diff
-       }), [Im, SE]);
-       const cm = NE && !aE;
-       (0, uE.useEffect)((() => {
-         cm && (0, IE.g)()
-       }), [cm]);
-       const Lm = null !== (mE = null !== (XE = kE.pending) && void 0 !== XE ? XE : null === (OE = JE.find((EE => EE[6]))) || void 0 === OE ? void 0 : OE[0]) && void 0 !== mE ? mE : null,
-         Mm = null !== (cE = null === (ME = JE.find((EE => EE[0] === Lm))) || void 0 === ME ? void 0 : ME[1]) && void 0 !== cE ? cE : null;
-       return aE ? null : kE.hidden ? (0, FE.jsx)(UE.g, {
-         children: (0, FE.jsxs)(LE.e, {
-           as: "button",
-           level: 3,
-           surface: "hud",
-           type: "button",
-           className: "MapVoteChip",
-           "data-over-keys": "",
-           ...(0, jE.c)((() => {
- ... (95 more removed lines; see GitHub link above)
+       }), [kk, mk]), kk ? Gk : null
+     }
+ 
+     function Uk() {
+       let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const mk = (0, ck.useMemberCorePlansSold)(),
+         Gk = Xk(kk && mk, !0);
+       return (0, Qk.useMemo)((() => null === Gk ? null : function(kk, mk) {
+         const [Gk] = mk;
+         return void 0 === Gk ? null : {
+           games: kk,
+           levels: mk.map((kk => {
+             let {
+               cores: mk
+             } = kk;
+             return mk
+ ... (50 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L738` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L718) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L738)

```diff
-       })
+       }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L741-L751` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L722) · [Before (L741-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L741-L751)

```diff
-     function Om(EE) {
-       let {
-         map: mE,
-         chance: XE,
-         mine: OE,
-         onVote: lE,
-         showHeads: UE,
-         imageDir: qE,
-         mutationLabel: CE,
-         addShown: IE
-       } = EE;
+     function jk() {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L753-L825` → after: `L724-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L724-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L724-L731) · [Before (L753-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L753-L825)

```diff
-         t: ME
-       } = (0, hE.F)(), [eE, AE, PE, , oE, , , JE, TE, yE] = mE, [bE, HE] = (0, uE.useState)(!1);
-       return (0, FE.jsxs)(LE.e, {
-         as: "button",
-         level: 2,
-         surface: "tint",
-         type: "button",
-         className: pE()("MapVoteCard", {
-           Mine: OE
-         }),
-         "aria-pressed": OE,
-         ...(0, jE.c)((() => {
-           OE || lE(eE)
-         }), "pointerup"),
-         children: [(0, FE.jsxs)("div", {
-           className: "MapVoteCardImage",
- ... (57 more removed lines; see GitHub link above)
+         userContext: kk
+       } = (0, Hk.b)();
+       (0, Qk.useEffect)((() => Zk.refetchWhileShown()), []);
+       const mk = (0, hk.h)(Zk, !0);
+       return mk.accountId === kk.whamm ? mk : {
+         ...mk,
+         data: null
+       }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L828-L842` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L734-L735) · [Before (L828-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L828-L842)

```diff
-     function pm(EE) {
-       let {
-         voters: mE
-       } = EE;
-       const XE = (0, HE.k)("players");
-       return (0, FE.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: mE.slice(0, mm).map((EE => {
-           var mE;
-           const uE = null === (mE = XE.byId[EE]) || void 0 === mE ? void 0 : mE.cosmetics;
-           return uE && (0, FE.jsx)(ME.e, {
-             cosmetics: uE
-           }, EE)
-         }))
-       })
+     function Mk(kk, mk) {
+       return null !== kk && 0 === kk.ownedCores && mk.loaded && null === mk.subscription
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L845` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L738) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L845)

```diff
-   64479: (EE, mE, XE) => {
+   10014: (kk, mk, Gk) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L849` → after: `L741-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L741-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L741-L745) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L849)

```diff
-       e: () => ME
+       g: () => dk,
+       j: () => xk,
+       n: () => Zk,
+       o: () => Hk,
+       s: () => ck
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L851-L860` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L747-L748) · [Before (L851-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L851-L860)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(1897),
-       lE = XE(1607),
-       UE = XE(1991),
-       DE = XE(7006),
-       qE = XE(7970),
-       CE = XE(4274),
-       IE = XE(64488),
-       cE = XE(1412);
+     var Qk = Gk(2711),
+       hk = Gk(10016);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L862-L907` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L750-L752) · [Before (L862-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L862-L907)

```diff
-     function LE(EE) {
-       let {
-         titleId: mE,
-         title: XE,
-         meta: uE,
-         leading: qE,
-         className: IE,
-         children: LE,
-         footer: ME
-       } = EE;
-       return (0, cE.jsx)(DE.b, {
-         close: CE.r,
-         togglePointerLock: !1,
-         className: "MatchBoardOverlay",
-         children: (0, cE.jsxs)(lE.e, {
-           as: "section",
- ... (30 more removed lines; see GitHub link above)
+     function ck(kk, mk) {
+       var Gk;
+       return null !== (Gk = kk.find((kk => kk.cores >= mk))) && void 0 !== Gk ? Gk : null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L911-L939` → after: `L756-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L756-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L756-L762) · [Before (L911-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L911-L939)

```diff
-       let {
-         columns: mE,
-         teamStyle: XE,
-         rows: uE,
-         getRowKey: pE,
-         renderRow: UE,
-         className: DE,
-         card: CE = !1
-       } = EE;
-       const IE = (0, cE.jsx)(qE.e, {
-         className: OE()("MatchBoardTable", {
-           Team: void 0 !== XE
-         }),
-         columns: mE,
-         rows: uE,
-         getRowKey: pE,
- ... (13 more removed lines; see GitHub link above)
+       return kk.flatMap((kk => {
+         const mk = (0, Qk.G)(kk.productId);
+         return null === mk ? (console.warn(`Billing: the MemberCores placement sells ${kk.productId}, which is no MemberCore plan`), []) : [{
+           cores: mk,
+           pkg: kk
+         }]
+       })).sort(((kk, mk) => kk.cores - mk.cores))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L943-L975` → after: `L770-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L770-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L770-L788) · [Before (L943-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L943-L975)

```diff
-       let {
-         playerId: mE,
-         name: XE,
-         mine: uE,
-         dead: pE,
-         values: lE,
-         lead: UE,
-         note: DE,
-         style: qE
-       } = EE;
-       return (0, cE.jsxs)("tr", {
-         className: OE()({
-           Mine: uE,
-           Dead: pE
-         }),
-         style: qE,
- ... (17 more removed lines; see GitHub link above)
+       return kk.flatMap((kk => {
+         const mk = (0, Qk.G)(kk);
+         return null === mk ? (console.warn(`Billing: a MemberCore subscription can change to ${kk}, which is no MemberCore plan`), []) : [mk]
+       }))
+     }
+ 
+     function dk(kk, mk) {
+       return kk.filter((kk => mk.includes(kk.cores)))
+     }
+ 
+     function Zk(kk, mk, Gk) {
+       if (null === kk) return new Map;
+       let Qk = [];
+       return kk.date.renews ? null !== mk && (Qk = (0, hk.b)(Gk, mk)) : Qk = Gk, new Map(Qk.map((mk => {
+         let {
+           delegationId: Gk
+ ... (3 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L978` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L791) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L978)

```diff
-   64569: (EE, mE, XE) => {
+   10021: (kk, mk, Gk) => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L980` → after: `L793-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L793-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L793-L795) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L980)

```diff
-       d: () => qE
+       d: () => Xk,
+       e: () => nk,
+       h: () => Mk
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L982-L987` → after: `L797-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L797-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L797-L811) · [Before (L982-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L982-L987)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(1897),
-       lE = XE(1412);
-     const UE = 19,
-       DE = 2 * Math.PI * UE;
+     var Qk = Gk(68),
+       hk = Gk(2711),
+       ck = Gk(5095),
+       xk = Gk(2672),
+       Hk = Gk(10009),
+       Jk = Gk(10014),
+       dk = Gk(5343);
+ 
+     function Zk(kk) {
+       return null !== kk && kk.info.store === (0, xk.getBillingStore)()
+     }
+ 
+     function jk(kk) {
+       return (0, Qk.useMemo)((() => null === kk ? [] : (0, Jk.c)(kk)), [kk])
+     }
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L991-L994` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L815-L816) · [Before (L991-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L991-L994)

```diff
-         secondsLeft: mE,
-         totalSeconds: XE,
-         done: uE,
-         className: qE
+         subscription: mk,
+         reload: Gk
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L996-L1020` → after: `L818-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L818-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L818-L823) · [Before (L996-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L996-L1020)

```diff
-       const CE = XE > 0 ? Math.min(1, mE / XE) : 0;
-       return (0, lE.jsxs)("div", {
-         className: OE()("MatchCountdownRing", qE),
-         children: [(0, lE.jsxs)("svg", {
-           viewBox: "0 0 44 44",
-           children: [(0, lE.jsx)("circle", {
-             className: "MatchCountdownRingTrack",
-             cx: "22",
-             cy: "22",
-             r: UE
-           }), (0, lE.jsx)("circle", {
-             className: "MatchCountdownRingFill",
-             cx: "22",
-             cy: "22",
-             r: UE,
-             strokeDasharray: DE,
- ... (9 more removed lines; see GitHub link above)
+       const Qk = jk(Zk(mk) ? mk.actions.changeTo : null);
+       return xk.memberCoreUpgradesOffered && null !== mk && 0 !== Qk.length ? {
+         subscription: mk,
+         levels: Qk,
+         reload: Gk
+       } : null
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1035-L1039` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L828) · [Before (L1035-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1035-L1039)

```diff
-         killerId: mE,
-         eyebrow: XE,
-         title: DE,
-         detail: qE,
-         state: CE
+         subscription: mk
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1041-L1072` → after: `L830-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L830-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L830-L838) · [Before (L1041-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1041-L1072)

```diff
-       return (0, UE.jsxs)(OE.e, {
-         level: 3,
-         surface: "panel",
-         className: "MatchDeathKiller",
-         children: [null !== mE && (0, UE.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, UE.jsx)(lE.e, {
-             playerId: mE
-           })
-         }), null === mE && (0, UE.jsx)("div", {
-           className: "MatchDeathHead MatchDeathSkull",
-           children: (0, UE.jsx)(uE.d, {
-             name: "skull"
-           })
-         }), (0, UE.jsxs)("div", {
-           className: "MatchDeathWho",
- ... (16 more removed lines; see GitHub link above)
+       const Gk = Zk(mk),
+         Qk = jk(Gk ? mk.actions.changeAtRenewalTo : null),
+         ck = Gk ? mk.info.pendingProductId : null,
+         xk = null === ck ? null : (0, hk.G)(ck);
+       return null === mk || 0 === Qk.length && null === xk ? null : {
+         subscription: mk,
+         levels: Qk,
+         movingTo: xk
+       }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1074-L1080` → after: `L840-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L840-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L840-L846) · [Before (L1074-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1074-L1080)

```diff
-   },
-   64552: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => pE
-     });
-     var uE = XE(86),
-       OE = XE(4274);
+     const ek = {
+       placementId: hk.J,
+       plan: {
+         item: hk.J
+       },
+       loadPreview: null
+     };
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1083-L1087` → after: `L849-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L849-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L849-L883) · [Before (L1083-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1083-L1087)

```diff
-       (0, uE.useEffect)((() => {
-         if (!EE) return;
-         const mE = (0, OE.J)(OE.E);
-         return () => {
-           mE(), (0, OE.q)()
+       let {
+         inPopup: mk = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Gk = (0, xk.useMemberCorePlansSold)(),
+         {
+           offer: Zk,
+           purchaseUnderWay: jk,
+           notice: Mk,
+           subscribeHeld: nk,
+           mountedRef: Xk,
+           checkOut: Uk,
+           retry: gk
+         } = (0, dk.i)(ek, kk),
+         [lk, pk] = (0, Qk.useState)(!1);
+       let qk = null;
+       return Gk && "unavailable" !== (null === Zk || void 0 === Zk ? void 0 : Zk.kind) ? "loaded" === (null === Zk || void 0 === Zk ? void 0 : Zk.kind) && (qk = (0, Jk.j)(Zk.packages)) : qk = [], {
+ ... (19 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1089` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L885) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1089)

```diff
-       }), [EE])
+       }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1092` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L888) · [Before (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1092)

```diff
-   64547: (EE, mE, XE) => {
+   10023: (kk, mk, Gk) => {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1094-L1095` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L890-L891) · [Before (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1094-L1095)

```diff
-       b: () => pE,
-       f: () => lE
+       d: () => gk,
+       e: () => lk
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1097-L1098` → after: `L893-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L893-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L893-L905) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1097-L1098)

```diff
-     var uE = XE(86);
-     const OE = 3e3;
+     var Qk = Gk(68),
+       hk = Gk(4761),
+       ck = Gk(4757),
+       xk = Gk(151),
+       Hk = Gk(1355),
+       Jk = Gk(2122),
+       dk = Gk(2672),
+       Zk = Gk(4810),
+       jk = Gk(5136),
+       Mk = Gk(5142),
+       nk = Gk(5112),
+       ek = Gk(4738),
+       Xk = Gk(4747);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1101` → after: `L908-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L908-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L908-L915) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1101)

```diff
-       return EE >= mE - OE
+       let {
+         customerInfo: Gk
+       } = kk;
+       const Qk = (0, xk.e)(Gk.entitlements, mk);
+       if (void 0 !== Qk) return Object.entries(Gk.subscriptions).find((kk => {
+         let [, mk] = kk;
+         return mk.productId === Qk.productId && mk.store === Qk.store && !(0, hk.k)(mk.status)
+       }))
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1104` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L918) · [Before (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1104)

```diff
-     function lE(EE, mE) {
+     function gk(kk) {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1106-L1113` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L920) · [Before (L1106-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1106-L1113)

```diff
-       const OE = (0, uE.useRef)(performance.now()),
-         lE = (0, uE.useRef)(mE);
-       !mE && lE.current && (OE.current = performance.now()), lE.current = mE;
-       const UE = (0, uE.useRef)(null);
-       return EE && pE(EE.at, OE.current) && (UE.current = {
-         diedAt: OE.current,
-         wire: EE.wire
-       }), (null === (XE = UE.current) || void 0 === XE ? void 0 : XE.diedAt) === OE.current ? UE.current.wire : null
+       return null !== (mk = kk.pendingProductId) && void 0 !== mk ? mk : kk.productId
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1128-L1138` → after: `L924-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L924-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L924-L929) · [Before (L1128-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1128-L1138)

```diff
-       (0, uE.e)(null === mE ? null : EE, mE, OE)
-     }
-   },
-   64545: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => OE
-     });
-     var uE = XE(86);
- 
-     function OE(EE) {
-       const [mE, XE] = (0, uE.useReducer)((EE => EE + 1), 0);
+       var Gk;
+       const {
+         userContext: hk
+       } = (0, Hk.b)(), lk = (0, dk.usePurchasesAllowed)(), pk = mk && lk, qk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.placementId) && void 0 !== Gk ? Gk : null, Ck = (0, Qk.useRef)(kk);
+       Ck.current = kk;
+       const [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(!1), [Ik, Tk] = (0, Qk.useState)(!1), [vk, Sk] = (0, Qk.useState)(null), [uk, Dk] = (0, Qk.useState)(0);
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1140-L1142` → after: `L931-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L931-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L931-L950) · [Before (L1140-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1140-L1142)

```diff
-         const mE = EE - performance.now();
-         if (0 === EE || mE <= 0) return;
-         const uE = window.setTimeout(XE, Math.ceil(mE));
+         if (!pk) return;
+         let kk = !1;
+         const mk = () => {
+           (async function(kk) {
+             var mk, Gk;
+             const [Qk, hk] = await Promise.all([(0, Xk.getBillingClient)().getSubscriptions(), null === kk ? [] : (0, ek.i)(kk.placementId)]), ck = void 0 === (null === kk || void 0 === kk ? void 0 : kk.renewalPlacementIdOf) ? void 0 : Uk(Qk, kk.entitlementId), xk = void 0 === ck … [truncated]
+             return [Qk, null === xk ? hk : await (0, ek.i)(xk)]
+           })(Ck.current).then((mk => {
+             let [Gk, Qk] = mk;
+             kk || (Pk({
+               for: hk,
+               answer: Gk,
+               packages: Qk
+             }), ik(!1))
+           }), (mk => {
+             console.error("Billing: loading the player's subscriptions failed:", mk), kk || ik(!0)
+ ... (4 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1144` → after: `L952-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L952-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L952-L1020) · [Before (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1144)

```diff
-           window.clearTimeout(uE)
+           kk = !0, Gk()
+         }
+       }), [pk, hk, qk, uk]);
+       const ak = pk && null !== kk && null !== Rk && Rk.for === hk,
+         wk = ak ? function(kk, mk, Gk, Qk) {
+           var hk, Hk;
+           const Jk = (0, nk.b)(kk.customerInfo, mk, Qk),
+             Zk = null === Jk ? void 0 : Uk(kk, mk);
+           if (null === Jk || void 0 === Zk) return null;
+           const [Mk, ek] = Zk, Xk = (0, dk.getBillingStore)(), lk = (0, dk.getBillingSurface)(), pk = gk(ek), qk = ek.store === Xk && null !== (hk = Gk.find((kk => kk.productId === pk))) && void 0 !== hk ? hk : null;
+           return {
+             key: Mk,
+             info: ek,
+             actions: (0, jk.o)(null !== (Hk = (0, xk.e)(kk.actions, Mk)) && void 0 !== Hk ? Hk : ck.t, ek, lk),
+             date: Jk,
+             pkg: qk,
+ ... (53 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1146` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L1022) · [Before (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1146)

```diff
-       }), [EE, mE])
+       }
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1149-L1158` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L1025) · [Before (L1149-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1149-L1158)

```diff
-   64475: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => UE,
-       f: () => pE,
-       j: () => lE,
-       n: () => uE,
-       o: () => OE
-     });
-     const uE = "lobbyMapVote";
- 
+   10016: (kk, mk, Gk) => {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1160-L1161` → after: `L1027-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1027-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L1027-L1041) · [Before (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1160-L1161)

```diff
-       const XE = EE.reduce(((EE, mE) => EE + mE[5]), 0);
-       return 0 === XE ? 0 === EE.length ? 0 : Math.round(100 / EE.length) : Math.round(EE[mE][5] / XE * 100)
+       let Gk = function(kk) {
+         let mk = 0;
+         for (const {
+             cores: Gk
+           }
+           of kk) mk += Gk;
+         return mk
+       }(kk);
+       const Qk = [],
+         hk = [...kk].sort(((kk, mk) => mk.startedAt - kk.startedAt));
+       for (const ck of hk) {
+         if (Gk <= mk) break;
+         Qk.push(ck), Gk -= ck.cores
+       }
+       return Qk
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L1163-L1165` → after: `L1043-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1043-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/146.js#L1043-L1045) · [Before (L1163-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/146.js#L1163-L1165)

```diff
-     const pE = "lobbyMapAdd",
-       lE = "lobbyMapAddShown",
-       UE = "addMapToVote"
+     Gk.d(mk, {
+       b: () => Qk
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/147.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/147.js` (193 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39)

#### 1. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L4)

```diff
-   8001: (EE, mE, XE) => {
+   7941: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L6-L8)

```diff
-       b: () => cE,
-       e: () => IE,
-       f: () => LE
+       c: () => Mk,
+       g: () => jk,
+       k: () => nk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L10-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L10-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L10-L12)

```diff
-     var uE = XE(1607),
-       OE = (XE(8005), XE(1530)),
-       pE = XE(1392),
+     var Qk = Gk(1500),
+       hk = (Gk(7945), Gk(1424)),
+       ck = Gk(1291),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L14-L17` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L14-L17) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L14-L17)

```diff
-       UE = XE(1865),
-       DE = (XE(86), XE(6828)),
-       qE = XE(1897),
-       CE = XE(1412);
+       Hk = Gk(1770),
+       Jk = (Gk(68), Gk(6769)),
+       dk = Gk(1807),
+       Zk = Gk(1322);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L30)

```diff
-       } = (0, OE.F)(), ME = (0, CE.jsxs)(uE.e, {
+       } = (0, hk.F)(), ek = (0, Zk.jsxs)(Qk.c, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L37)

```diff
-         children: [LE(XE), DE && (0, CE.jsx)(qE.d, {
+         children: [nk(Gk), Jk && (0, Zk.jsx)(dk.c, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L46)

```diff
-         children: [DE && (0, CE.jsx)(UE.g, {
+         children: [Jk && (0, Zk.jsx)(Hk.h, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L63)

```diff
-       return (0, CE.jsx)(uE.e, {
+       return (0, Zk.jsx)(Qk.c, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L72)

```diff
-         children: (0, CE.jsx)(DE.c, {
+         children: (0, Zk.jsx)(Jk.d, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L96)

```diff
-         children: (0, CE.jsx)(DE.c, {
+         children: (0, Zk.jsx)(Jk.d, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L106)

```diff
-   8009: (EE, mE, XE) => {
+   7949: (kk, mk, Gk) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L108)

```diff
-       b: () => CE
+       e: () => Zk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L110)

```diff
-     var uE = XE(1392),
+     var Qk = Gk(1291),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L112-L116` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L112-L116) · [Before (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L112-L116)

```diff
-       pE = XE(7094),
-       lE = XE(1530),
-       UE = XE(1607),
-       DE = XE(1412);
-     const qE = [...pE.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       ck = Gk(7066),
+       xk = Gk(1424),
+       Hk = Gk(1500),
+       Jk = Gk(1322);
+     const dk = [...ck.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L124)

```diff
-       } = (0, lE.F)(), OE = (EE.advancedMode ? qE.map((mE => [mE, EE.callbacks[mE]])) : pE.g.map((mE => [mE, EE.callbacks[mE]]))).map((EE => {
+       } = (0, xk.F)(), hk = (kk.advancedMode ? dk.map((mk => [mk, kk.callbacks[mk]])) : ck.h.map((mk => [mk, kk.callbacks[mk]]))).map((kk => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L140)

```diff
-         }), (0, DE.jsx)(UE.e, {
+         }), (0, Jk.jsx)(Hk.c, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L153)

```diff
-           kR: uE
+           pT: Qk
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L160)

```diff
-       return (0, DE.jsxs)(UE.e, {
+       return (0, Jk.jsxs)(Hk.c, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L174) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L174)

```diff
-             src: `/textures/games/classic/customGames/${mE}.png`,
+             src: `/textures/games/classic/customGames/${mk}.png`,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L211)

```diff
-   8022: (EE, mE, XE) => {
+   7973: (kk, mk, Gk) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L215) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L215)

```diff
-     var uE = XE(1392),
+     var Qk = Gk(1291),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L217-L219` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L217-L219) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L217-L219)

```diff
-       pE = XE(1530),
-       lE = XE(1897),
-       UE = XE(1412);
+       ck = Gk(1424),
+       xk = Gk(1807),
+       Hk = Gk(1322);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L231` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L231) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L231)

```diff
-         children: [(0, UE.jsx)(lE.d, {
+         children: [(0, Hk.jsx)(xk.c, {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L256)

```diff
-   8013: (EE, mE, XE) => {
+   7965: (kk, mk, Gk) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L258-L259` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L258-L259) · [Before (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L258-L259)

```diff
-       e: () => AE,
-       g: () => PE
+       c: () => Uk,
+       f: () => gk
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L261-L272` → after: `L261-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L261-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L261-L272) · [Before (L261-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L261-L272)

```diff
-     var uE = XE(86),
-       OE = XE(3939),
-       pE = XE(1530),
-       lE = XE(8001),
-       UE = XE(1897),
-       DE = XE(1859),
-       qE = XE(1991),
-       CE = XE(8017),
-       IE = XE(8022),
-       cE = XE(1412);
-     const LE = OE.D.map((EE => `worldBuilder:publishingPolicy_${EE}`)),
-       ME = Object.keys(OE.G).map((EE => `worldBuilder:publishingPolicy_${EE}`));
+     var Qk = Gk(68),
+       hk = Gk(3931),
+       ck = Gk(1424),
+       xk = Gk(7941),
+       Hk = Gk(1807),
+       Jk = Gk(1762),
+       dk = Gk(1913),
+       Zk = Gk(7970),
+       jk = Gk(7973),
+       Mk = Gk(1322);
+     const nk = hk.G.map((kk => `worldBuilder:publishingPolicy_${kk}`)),
+       ek = Object.keys(hk.I).map((kk => `worldBuilder:publishingPolicy_${kk}`));
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L278)

```diff
-       return (0, cE.jsx)(CE.d, {
+       return (0, Mk.jsx)(Zk.c, {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L317)

```diff
-         }), (0, cE.jsx)(lE.e, {
+         }), (0, Mk.jsx)(xk.g, {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L324)

```diff
-           children: (0, cE.jsx)(lE.b, {
+           children: (0, Mk.jsx)(xk.c, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L338)

```diff
-         children: [(0, cE.jsxs)(qE.V, {
+         children: [(0, Mk.jsxs)(dk.ab, {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L343)

```diff
-           children: [(0, cE.jsx)(UE.d, {
+           children: [(0, Mk.jsx)(Hk.c, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L358)

```diff
-   7996: (EE, mE, XE) => {
+   7939: (kk, mk, Gk) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L361) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L361)

```diff
-       d: () => AE,
+       f: () => Uk,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L364-L365` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L364-L365) · [Before (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L364-L365)

```diff
-     XE(86);
-     var uE = XE(1392),
+     Gk(68);
+     var Qk = Gk(1291),
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L367-L376` → after: `L367-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L367-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L367-L376) · [Before (L367-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L367-L376)

```diff
-       pE = XE(452),
-       lE = XE(7094),
-       UE = XE(787),
-       DE = XE(8001),
-       qE = XE(5262),
-       CE = XE(1897),
-       IE = XE(1530),
-       cE = XE(8009),
-       LE = XE(1607),
-       ME = XE(1412);
+       ck = Gk(439),
+       xk = Gk(7066),
+       Hk = Gk(767),
+       Jk = Gk(7941),
+       dk = Gk(5296),
+       Zk = Gk(1807),
+       jk = Gk(1424),
+       Mk = Gk(7949),
+       nk = Gk(1500),
+       ek = Gk(1322);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L385) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L385)

```diff
-       return (0, ME.jsxs)(LE.e, {
+       return (0, ek.jsxs)(nk.c, {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L395)

```diff
-             children: (0, ME.jsx)(CE.d, {
+             children: (0, ek.jsx)(Zk.c, {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L475)

```diff
-           kR: EE => OE("disableTpRequests", !EE)
+           pT: kk => hk("disableTpRequests", !kk)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L479` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L479) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L479)

```diff
-           kR: EE => OE("disableSpawnProtection", !EE)
+           pT: kk => hk("disableSpawnProtection", !kk)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L483)

```diff
-           kR: EE => OE("enableSpawnReset", EE)
+           pT: kk => hk("enableSpawnReset", kk)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L487)

```diff
-           kR: EE => OE("enableSmpMarketplace", EE)
+           pT: kk => hk("enableSmpMarketplace", kk)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L491) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L491)

```diff
-           kR: EE => OE("enableSurvivalGuns", EE)
+           pT: kk => hk("enableSurvivalGuns", kk)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L495)

```diff
-           kR: EE => OE("disableFallDamage", !EE)
+           pT: kk => hk("disableFallDamage", !kk)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L499)

```diff
-           kR: EE => OE("enableDayNight", EE)
+           pT: kk => hk("enableDayNight", kk)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L516) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L516)

```diff
-               children: (0, ME.jsx)(qE.e, {
+               children: (0, ek.jsx)(dk.b, {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L518` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L518) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L518)

```diff
-                 options: lE.A.map((EE => ({
+                 options: xk.y.map((kk => ({
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L533-L534` → after: `L533-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L533-L534) · [Before (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L533-L534)

```diff
-                   max: UE.L,
-                   value: null !== (mE = uE.voidDeathHeight) && void 0 !== mE ? mE : "",
+                   max: Hk.K,
+                   value: null !== (mk = Qk.voidDeathHeight) && void 0 !== mk ? mk : "",
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L552-L553` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L552-L553) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L552-L553)

```diff
-                   min: UE.Q,
-                   max: UE.N,
+                   min: Hk.U,
+                   max: Hk.M,
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L555) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L555)

```diff
-                   value: null !== (XE = uE.worldBorder) && void 0 !== XE ? XE : "",
+                   value: null !== (Gk = Qk.worldBorder) && void 0 !== Gk ? Gk : "",
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L569) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L569)

```diff
-               children: (0, ME.jsx)(DE.f, {
+               children: (0, ek.jsx)(Jk.k, {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L583)

```diff
-               children: (0, ME.jsx)(DE.f, {
+               children: (0, ek.jsx)(Jk.k, {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L592` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L592) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L592)

```diff
-               children: (0, ME.jsx)(qE.e, {
+               children: (0, ek.jsx)(dk.b, {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L594)

```diff
-                 options: lE.k.map((EE => ({
+                 options: xk.j.map((kk => ({
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L596` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L596) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L596)

```diff
-                   label: pE.i[EE]
+                   label: ck.g[kk]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L605)

```diff
-               children: (0, ME.jsx)(DE.f, {
+               children: (0, ek.jsx)(Jk.k, {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L614)

```diff
-               children: (0, ME.jsx)(DE.f, {
+               children: (0, ek.jsx)(Jk.k, {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L623)

```diff
-               children: (0, ME.jsx)(DE.f, {
+               children: (0, ek.jsx)(Jk.k, {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L634)

```diff
-           children: (0, ME.jsx)(cE.b, {
+           children: (0, ek.jsx)(Mk.e, {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L644)

```diff
-   7992: (EE, mE, XE) => {
+   7932: (kk, mk, Gk) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L646-L649` → after: `L646-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L646-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L646-L649) · [Before (L646-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L646-L649)

```diff
-       g: () => Am,
-       c: () => em,
-       f: () => Mm,
-       j: () => Pm
+       j: () => gm,
+       e: () => Um,
+       i: () => Xm,
+       n: () => lm
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L651-L662` → after: `L651-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L651-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L651-L662) · [Before (L651-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L651-L662)

```diff
-     var uE = XE(86),
-       OE = XE(1850),
-       pE = XE(1991),
-       lE = XE(2306),
-       UE = XE(1530),
-       DE = XE(2001),
-       qE = XE(1865),
-       CE = XE(1897),
-       IE = XE(441),
-       cE = XE(7996),
-       LE = XE(8011),
-       ME = XE(1392),
+     var Qk = Gk(68),
+       hk = Gk(1757),
+       ck = Gk(1913),
+       xk = Gk(2214),
+       Hk = Gk(1424),
+       Jk = Gk(1922),
+       dk = Gk(1770),
+       Zk = Gk(1807),
+       jk = Gk(434),
+       Mk = Gk(7939),
+       nk = Gk(7957),
+       ek = Gk(1291),
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L664-L677` → after: `L664-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L664-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L664-L677) · [Before (L664-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L664-L677)

```diff
-       AE = XE(2116),
-       PE = XE(2032),
-       oE = XE(2978),
-       JE = XE(1441),
-       TE = XE(7961),
-       yE = XE(8038),
-       bE = XE(6828),
-       HE = XE(1993),
-       hE = XE(8029),
-       jE = XE(8022),
-       zE = XE(1640),
-       QE = XE(2433),
-       SE = XE(739),
-       iE = XE(2260);
+       Uk = Gk(2039),
+       gk = Gk(1958),
+       lk = Gk(2983),
+       pk = Gk(1355),
+       qk = Gk(7909),
+       Ck = Gk(7991),
+       Rk = Gk(6769),
+       Pk = Gk(1919),
+       Lk = Gk(7982),
+       ik = Gk(7973),
+       Ik = Gk(1533),
+       Tk = Gk(2349),
+       vk = Gk(730),
+       Sk = Gk(2168);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L684)

```diff
-     var WE = XE(1412);
+     var Ok = Gk(1322);
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L702)

```diff
-       if (!pE) throw new Error(`No 2d context for a ${uE}x${OE} canvas`);
+       if (!ck) throw new Error(`No 2d context for a ${Qk}x${hk} canvas`);
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L707)

```diff
-       if (!UE.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${uE}x${OE} canvas`);
+       if (!Hk.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${Qk}x${hk} canvas`);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L720)

```diff
-             return XE(null !== (EE = uE.error) && void 0 !== EE ? EE : new Error("Couldn't read the file"))
+             return Gk(null !== (kk = Qk.error) && void 0 !== kk ? kk : new Error("Couldn't read the file"))
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L730) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L730)

```diff
-       if (0 === XE.naturalWidth || 0 === XE.naturalHeight) throw new gE(`Image has no size (${XE.naturalWidth}x${XE.naturalHeight})`);
+       if (0 === Gk.naturalWidth || 0 === Gk.naturalHeight) throw new Yk(`Image has no size (${Gk.naturalWidth}x${Gk.naturalHeight})`);
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L804` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L804) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L804)

```diff
-       }), ZE = AE.length <= 30 ? AE : `${AE.slice(0,27)}...`, dE = null !== (mE = null === LE || void 0 === LE ? void 0 : LE.base64Jpg) && void 0 !== mE ? mE : null, aE = oE.trim(), tE = aE.length >= IE.h && aE.length <= IE.g, Em = GE && !LE && !sE, mm = GE && !tE;
+       }), fk = Uk.length <= 30 ? Uk : `${Uk.slice(0,27)}...`, rk = null !== (mk = null === nk || void 0 === nk ? void 0 : nk.base64Jpg) && void 0 !== mk ? mk : null, sk = lk.trim(), km = sk.length >= jk.f && sk.length <= jk.e, mm = Nk && !nk && !uk, Gm = Nk && !km;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L856` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L856) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L856)

```diff
-               children: (0, WE.jsx)(CE.d, {
+               children: (0, Ok.jsx)(Zk.c, {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L867)

```diff
-         }), (0, WE.jsx)(lE.e, {
+         }), (0, Ok.jsx)(xk.d, {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L876)

```diff
-           maxLength: IE.g
+           maxLength: jk.e
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L880-L881` → after: `L880-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L880-L881) · [Before (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L880-L881)

```diff
-             min: IE.h,
-             max: IE.g
+             min: jk.f,
+             max: jk.e
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L885) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L885)

```diff
-           children: [(0, WE.jsx)(bE.c, {
+           children: [(0, Ok.jsx)(Rk.d, {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L897` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L897) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L897)

```diff
-         }), (0, WE.jsx)(pE.o, {
+         }), (0, Ok.jsx)(ck.k, {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L904) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L904)

```diff
-                 await qE(LE.base64Jpg, aE, TE ? XE : null)
+                 await dk(nk.base64Jpg, sk, qk ? Gk : null)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L908)

```diff
-                   if (EE instanceof SE.d && EE.errorMessageForUser) return {
+                   if (kk instanceof vk.b && kk.errorMessageForUser) return {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L910` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L910) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L910)

```diff
-                     params: null !== (mE = EE.errorMessageTranslationParams) && void 0 !== mE ? mE : void 0,
+                     params: null !== (mk = kk.errorMessageTranslationParams) && void 0 !== mk ? mk : void 0,
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L913-L914` → after: `L913-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L913-L914) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L913-L914)

```diff
-                   const XE = `thumbnail_upload_${(0,iE.j)(EE)}`;
-                   return EE instanceof SE.d && 429 === EE.httpCode ? {
+                   const Gk = `thumbnail_upload_${(0,Sk.h)(kk)}`;
+                   return kk instanceof vk.b && 429 === kk.httpCode ? {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L917) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L917)

```diff
-                   } : (0, iE.d)(EE) ? {
+                   } : (0, Sk.b)(kk) ? {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L948` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L948) · [Before (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L948)

```diff
-       } = (0, JE.d)(), [cE, LE] = (0, uE.useState)(!1), [ME, AE] = (0, uE.useState)(!1), [PE, oE] = (0, uE.useState)(!1), TE = (0, uE.useRef)(), {
+       } = (0, pk.b)(), [Mk, nk] = (0, Qk.useState)(!1), [ek, Uk] = (0, Qk.useState)(!1), [gk, lk] = (0, Qk.useState)(!1), qk = (0, Qk.useRef)(), {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L951` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L951) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L951)

```diff
-       } = (0, hE.d)(), SE = (0, hE.g)();
+       } = (0, Lk.c)(), vk = (0, Lk.f)();
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L956-L957` → after: `L956-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L956-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L956-L957) · [Before (L956-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L956-L957)

```diff
-       qE.isLoggedIn() || iE.push(lE("thumbnail:mustBeLoggedInToUpload")), XE >= IE.L && iE.push(lE("thumbnail:thumbnailLimitReachedPleaseDelete", {
-         max: IE.L
+       dk.isLoggedIn() || Sk.push(xk("thumbnail:mustBeLoggedInToUpload")), Gk >= jk.C && Sk.push(xk("thumbnail:thumbnailLimitReachedPleaseDelete", {
+         max: jk.C
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L961` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L961) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L961)

```diff
-         children: [(0, WE.jsx)(zE.b, {
+         children: [(0, Ok.jsx)(Ik.d, {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L969` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L969) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L969)

```diff
-             children: [(0, WE.jsx)(CE.d, {
+             children: [(0, Ok.jsx)(Zk.c, {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L978) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L978)

```diff
-         children: [(0, WE.jsx)(zE.b, {
+         children: [(0, Ok.jsx)(Ik.d, {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L988` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L988) · [Before (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L988)

```diff
-         children: [(0, WE.jsx)(zE.b, {
+         children: [(0, Ok.jsx)(Ik.d, {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1000` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1000) · [Before (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1000)

```diff
-               children: [(0, WE.jsx)(CE.d, {
+               children: [(0, Ok.jsx)(Zk.c, {
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1002` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1002) · [Before (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1002)

```diff
-               }), (0, WE.jsx)(HE.b, {})]
+               }), (0, Ok.jsx)(Pk.c, {})]
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1038` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1038) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1038)

```diff
-                 children: [(0, WE.jsx)(bE.c, {
+                 children: [(0, Ok.jsx)(Rk.d, {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1053) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1053)

```diff
-     var VE = XE(1607);
+     var zk = Gk(1500);
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1066` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1066) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1066)

```diff
-         children: [(0, WE.jsx)(zE.b, {
+         children: [(0, Ok.jsx)(Ik.d, {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1068` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1068) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1068)

```diff
-         }), (0, WE.jsxs)(VE.e, {
+         }), (0, Ok.jsxs)(zk.c, {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1084` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1084) · [Before (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1084)

```diff
-           children: [(0, WE.jsxs)(pE.P, {
+           children: [(0, Ok.jsxs)(ck.S, {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1087` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1087) · [Before (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1087)

```diff
-             children: [(0, WE.jsx)(CE.d, {
+             children: [(0, Ok.jsx)(Zk.c, {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1090` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1090) · [Before (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1090)

```diff
-           }), (0, WE.jsx)(pE.j, {
+           }), (0, Ok.jsx)(ck.f, {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1098` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1098) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1098)

```diff
-     var kE = XE(170);
+     var yk = Gk(151);
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1154` → after: `L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1154) · [Before (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1154)

```diff
-         }, EE.thumbnail.id))), (0, WE.jsx)(pE.o, {
+         }, kk.thumbnail.id))), (0, Ok.jsx)(ck.k, {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1173` → after: `L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1173) · [Before (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1173)

```diff
-       } = (0, UE.F)(), pE = null !== (mE = (0, kE.e)(ZE, uE.policyId)) && void 0 !== mE ? mE : ZE["custom-game-bad-thumbnail"], lE = new Date(uE.at).toLocaleDateString();
+       } = (0, Hk.F)(), ck = null !== (mk = (0, yk.e)(fk, Qk.policyId)) && void 0 !== mk ? mk : fk["custom-game-bad-thumbnail"], xk = new Date(Qk.at).toLocaleDateString();
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1181` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1181) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1181)

```diff
-           }), null === XE.preview && (0, WE.jsx)(CE.d, {
+           }), null === Gk.preview && (0, Ok.jsx)(Zk.c, {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1201` → after: `L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1201) · [Before (L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1201)

```diff
-               children: [(0, WE.jsx)(CE.d, {
+               children: [(0, Ok.jsx)(Zk.c, {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1208` → after: `L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1208) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1208)

```diff
-             children: [null !== pE.example && null === uE.reason && `${OE(pE.example)} `, OE(pE.fix)]
+             children: [null !== ck.example && null === Qk.reason && `${hk(ck.example)} `, hk(ck.fix)]
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1213` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1213) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1213)

```diff
-     var tE = XE(1547);
+     var km = Gk(1439);
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1216` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1216) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1216)

```diff
-       return null !== EE.preview ? EE.preview : EE.approved ? `${tE.clientSideServerUrls.s3Url}/${(0,AE.d)(EE.id)}` : null
+       return null !== kk.preview ? kk.preview : kk.approved ? `${km.clientSideServerUrls.s3Url}/${(0,Uk.i)(kk.id)}` : null
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1240) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1240)

```diff
-       } = (0, JE.d)(), yE = (0, oE.c)(), [bE, HE] = (0, uE.useState)([]), [hE, jE] = (0, uE.useState)([]), [zE, QE] = (0, uE.useState)(!0), [SE, iE] = (0, uE.useState)(!1), [sE, RE] = (0, uE.useState)(null !== (mE = lE.customThumbnailId) && void 0 !== mE ? mE : null), [BE, fE] =  … [truncated]
+       } = (0, pk.b)(), Ck = (0, lk.b)(), [Rk, Pk] = (0, Qk.useState)([]), [Lk, ik] = (0, Qk.useState)([]), [Ik, Tk] = (0, Qk.useState)(!0), [vk, Sk] = (0, Qk.useState)(!1), [uk, Dk] = (0, Qk.useState)(null !== (mk = xk.customThumbnailId) && void 0 !== mk ? mk : null), [ak, wk] =  … [truncated]
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1260` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1260) · [Before (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1260)

```diff
-             return 0 !== uE ? uE : mE.lastUpdatedAt - EE.lastUpdatedAt
+             return 0 !== Qk ? Qk : mk.lastUpdatedAt - kk.lastUpdatedAt
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1313` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1313) · [Before (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1313)

```diff
-             className: eE()("ThumbnailActionMsg", `ThumbnailActionMsg--${BE.type}`),
+             className: Xk()("ThumbnailActionMsg", `ThumbnailActionMsg--${ak.type}`),
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1316` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1316) · [Before (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1316)

```diff
-         }), (0, WE.jsxs)(VE.e, {
+         }), (0, Ok.jsxs)(zk.c, {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1340` → after: `L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1340) · [Before (L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1340)

```diff
-             children: [(0, WE.jsxs)(VE.e, {
+             children: [(0, Ok.jsxs)(zk.c, {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1347` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1347) · [Before (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1347)

```diff
-               children: [(0, WE.jsx)(TE.c, {
+               children: [(0, Ok.jsx)(qk.d, {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1359` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1359) · [Before (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1359)

```diff
-               return (0, WE.jsxs)(VE.e, {
+               return (0, Ok.jsxs)(zk.c, {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1372` → after: `L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1372) · [Before (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1372)

```diff
-                 }), (0, WE.jsx)(pE.P, {
+                 }), (0, Ok.jsx)(ck.S, {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1403` → after: `L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1403) · [Before (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1403)

```diff
-                   children: (0, WE.jsx)(CE.d, {
+                   children: (0, Ok.jsx)(Zk.c, {
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1411` → after: `L1411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1411) · [Before (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1411)

```diff
-                   children: (0, WE.jsx)(CE.d, {
+                   children: (0, Ok.jsx)(Zk.c, {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1418` → after: `L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1418) · [Before (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1418)

```diff
-               }, null !== (mE = EE.id) && void 0 !== mE ? mE : EE.pendingKey)
+               }, null !== (mk = kk.id) && void 0 !== mk ? mk : kk.pendingKey)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1449` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1449) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1449)

```diff
-               children: [(0, WE.jsx)(CE.d, {
+               children: [(0, Ok.jsx)(Zk.c, {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1460-L1463` → after: `L1460-L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1460-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1460-L1463) · [Before (L1460-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1460-L1463)

```diff
-     var um = XE(3007),
-       Om = XE(8074),
-       pm = XE(8077),
-       lm = XE(8082);
+     var hm = Gk(3021),
+       cm = Gk(8023),
+       xm = Gk(8032),
+       Hm = Gk(8039);
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1474` → after: `L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1474) · [Before (L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1474)

```diff
-       } = (0, UE.F)(), [DE, qE] = (0, uE.useState)(null), [CE, IE] = (0, uE.useState)(null), [cE, LE] = (0, uE.useState)(!1), ME = (0, oE.c)(), AE = pE && !cE, PE = mE.customTexturePackKey;
+       } = (0, Hk.F)(), [Jk, dk] = (0, Qk.useState)(null), [Zk, jk] = (0, Qk.useState)(null), [Mk, nk] = (0, Qk.useState)(!1), ek = (0, lk.b)(), Uk = ck && !Mk, gk = mk.customTexturePackKey;
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1478` → after: `L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1478) · [Before (L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1478)

```diff
-         qE(EE.metaData.id), IE(null !== (mE = EE.metaData.fromFolderName) && void 0 !== mE ? mE : null), (EE.metaData.id !== um.q.CUSTOM || EE.metaData.fromFolderName) && XE(EE)
+         dk(kk.metaData.id), jk(null !== (mk = kk.metaData.fromFolderName) && void 0 !== mk ? mk : null), (kk.metaData.id !== hm.o.CUSTOM || kk.metaData.fromFolderName) && Gk(kk)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1481` → after: `L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1481) · [Before (L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1481)

```diff
-         PE && (LE(!0), (0, Om.d)(PE).then((EE => {
+         gk && (nk(!0), (0, cm.e)(gk).then((kk => {
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1483` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1483) · [Before (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1483)

```diff
-           ME.current && (EE ? (qE(EE.metaData.id), IE(null !== (mE = EE.metaData.fromFolderName) && void 0 !== mE ? mE : null), OE(EE)) : console.error(`No texture pack at ${PE}`))
+           ek.current && (kk ? (dk(kk.metaData.id), jk(null !== (mk = kk.metaData.fromFolderName) && void 0 !== mk ? mk : null), hk(kk)) : console.error(`No texture pack at ${gk}`))
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1496` → after: `L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1496) · [Before (L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1496)

```diff
-           children: [(0, WE.jsx)(VE.e, {
+           children: [(0, Ok.jsx)(zk.c, {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1509` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1509) · [Before (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1509)

```diff
-           }), Object.values(um.q).map((EE => (0, WE.jsx)(pm.f, {
+           }), Object.values(hm.o).map((kk => (0, Ok.jsx)(xm.g, {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1515` → after: `L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1515) · [Before (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1515)

```diff
-         }), DE === um.q.CUSTOM && (0, WE.jsx)(lm.e, {
+         }), Jk === hm.o.CUSTOM && (0, Ok.jsx)(Hm.d, {
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1524-L1527` → after: `L1524-L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1524-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1524-L1527) · [Before (L1524-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1524-L1527)

```diff
-     var Dm = XE(8108),
-       qm = XE(452),
-       Cm = XE(8001),
-       Im = XE(5262);
+     var dm = Gk(8087),
+       Zm = Gk(439),
+       jm = Gk(7941),
+       Mm = Gk(5296);
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1536` → after: `L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1536) · [Before (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1536)

```diff
-       const lE = null !== (mE = (0, qm.Fb)(XE)) && void 0 !== mE ? mE : "other";
+       const xk = null !== (mk = (0, Zm.Ab)(Gk)) && void 0 !== mk ? mk : "other";
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1539` → after: `L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1539) · [Before (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1539)

```diff
-         children: [(0, WE.jsx)(Cm.e, {
+         children: [(0, Ok.jsx)(jm.g, {
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1543-L1544` → after: `L1543-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1543-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1543-L1544) · [Before (L1543-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1543-L1544)

```diff
-           children: (0, WE.jsx)(Im.e, {
-             options: qm.pb.map((EE => ({
+           children: (0, Ok.jsx)(Mm.b, {
+             options: Zm.kb.map((kk => ({
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1546` → after: `L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1546) · [Before (L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1546)

```diff
-               label: qm.mb[EE]
+               label: Zm.jb[kk]
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1550` → after: `L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1550) · [Before (L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1550)

```diff
-               EE.value !== lE && uE(qm.gb[EE.value][0])
+               kk.value !== xk && Qk(Zm.cb[kk.value][0])
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1553` → after: `L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1553) · [Before (L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1553)

```diff
-         }), (0, WE.jsx)(Cm.e, {
+         }), (0, Ok.jsx)(jm.g, {
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1557` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1557) · [Before (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1557)

```diff
-           children: (0, WE.jsx)(VE.e, {
+           children: (0, Ok.jsx)(zk.c, {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1561` → after: `L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1561) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1561)

```diff
-             children: qm.gb[lE].map((EE => (0, WE.jsx)(pE.V, {
+             children: Zm.cb[xk].map((kk => (0, Ok.jsx)(ck.ab, {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1566` → after: `L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1566) · [Before (L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1566)

```diff
-               children: (0, qm.Bb)(EE)
+               children: (0, Zm.xb)(kk)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1572` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1572) · [Before (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1572)

```diff
-     var Lm = XE(8013);
+     var em = Gk(7965);
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1592` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1592) · [Before (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1592)

```diff
-           children: [(0, WE.jsx)(cE.d, {
+           children: [(0, Ok.jsx)(Mk.f, {
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1595` → after: `L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1595) · [Before (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1595)

```diff
-             children: (0, WE.jsx)(lE.e, {
+             children: (0, Ok.jsx)(xk.d, {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1600` → after: `L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1600) · [Before (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1600)

```diff
-               maxLength: IE._
+               maxLength: jk.U
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1602` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1602) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1602)

```diff
-           }), (0, WE.jsx)(cE.d, {
+           }), (0, Ok.jsx)(Mk.f, {
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1604` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1604) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1604)

```diff
-             children: (0, WE.jsx)(lE.e, {
+             children: (0, Ok.jsx)(xk.d, {
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1610` → after: `L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1610) · [Before (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1610)

```diff
-               maxLength: IE.Y
+               maxLength: jk.Q
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1623` → after: `L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1623) · [Before (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1623)

```diff
-           }), (0, WE.jsx)(Lm.g, {})]
+           }), (0, Ok.jsx)(em.f, {})]
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1654` → after: `L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1654) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1654)

```diff
-       } = mE, cE = (0, hE.h)(), LE = !0 === uE.gamePublished ? IE : null, ME = OE && lE && null === LE;
+       } = mk, Mk = (0, Lk.h)(), nk = !0 === Qk.gamePublished ? jk : null, ek = hk && xk && null === nk;
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1665` → after: `L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1665) · [Before (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1665)

```diff
-         }), (0, WE.jsx)(qE.g, {
+         }), (0, Ok.jsx)(dk.h, {
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1670) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1670)

```diff
-           children: (0, WE.jsxs)(pE.f, {
+           children: (0, Ok.jsxs)(ck.d, {
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1676) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1676)

```diff
-               children: [(0, WE.jsx)(CE.d, {
+               children: [(0, Ok.jsx)(Zk.c, {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1711` → after: `L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1711) · [Before (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1711)

```diff
-           children: [(0, WE.jsx)(pE.d, {
+           children: [(0, Ok.jsx)(ck.b, {
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1753` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1753) · [Before (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1753)

```diff
-   8011: (EE, mE, XE) => {
+   7957: (kk, mk, Gk) => {
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1757-L1758` → after: `L1757-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1757-L1758) · [Before (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1757-L1758)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
+     var Qk = Gk(68),
+       hk = Gk(1291),
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1760-L1768` → after: `L1760-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1760-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1760-L1768) · [Before (L1760-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1760-L1768)

```diff
-       lE = XE(1530),
-       UE = XE(1897),
-       DE = XE(1991),
-       qE = XE(1865),
-       CE = XE(2001),
-       IE = XE(8013),
-       cE = XE(1859),
-       LE = XE(8029),
-       ME = XE(1412);
+       xk = Gk(1424),
+       Hk = Gk(1807),
+       Jk = Gk(1913),
+       dk = Gk(1770),
+       Zk = Gk(1922),
+       jk = Gk(7965),
+       Mk = Gk(1762),
+       nk = Gk(7982),
+       ek = Gk(1322);
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1788` → after: `L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1788) · [Before (L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1788)

```diff
-         children: [mE.canEditSourceWorld && (0, ME.jsxs)(DE.f, {
+         children: [mk.canEditSourceWorld && (0, ek.jsxs)(Jk.d, {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1791` → after: `L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1791) · [Before (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1791)

```diff
-           children: [(0, ME.jsx)(UE.d, {
+           children: [(0, ek.jsx)(Hk.c, {
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1794` → after: `L1794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1794) · [Before (L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1794)

```diff
-         }), !AE.gamePublished && (0, ME.jsx)(qE.g, {
+         }), !Uk.gamePublished && (0, ek.jsx)(dk.h, {
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1797` → after: `L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1797) · [Before (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1797)

```diff
-             children: null !== OE && void 0 !== OE ? OE : eE("worldBuilder:publishAsGameDescription")
+             children: null !== hk && void 0 !== hk ? hk : Xk("worldBuilder:publishAsGameDescription")
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1799` → after: `L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1799) · [Before (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1799)

```diff
-           children: (0, ME.jsxs)(DE.o, {
+           children: (0, ek.jsxs)(Jk.k, {
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1805) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1805)

```diff
-             children: [(0, ME.jsx)(UE.d, {
+             children: [(0, ek.jsx)(Hk.c, {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1807` → after: `L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1807) · [Before (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1807)

```diff
-             }), " ", eE("worldBuilder:publishAsGame"), " ", (0, ME.jsx)(UE.d, {
+             }), " ", Xk("worldBuilder:publishAsGame"), " ", (0, ek.jsx)(Hk.c, {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1812` → after: `L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1812) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1812)

```diff
-           children: [(0, ME.jsx)(qE.g, {
+           children: [(0, ek.jsx)(dk.h, {
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1817) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1817)

```diff
-             children: (0, ME.jsxs)(DE.P, {
+             children: (0, ek.jsxs)(Jk.S, {
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1820` → after: `L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1820) · [Before (L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1820)

```diff
-               children: [(0, ME.jsx)(UE.d, {
+               children: [(0, ek.jsx)(Hk.c, {
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1822` → after: `L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1822) · [Before (L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1822)

```diff
-               }), " ", eE("worldBuilder:unpublishAsGame"), " ", (0, ME.jsx)(UE.d, {
+               }), " ", Xk("worldBuilder:unpublishAsGame"), " ", (0, ek.jsx)(Hk.c, {
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1826` → after: `L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1826) · [Before (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1826)

```diff
-           }), (0, ME.jsxs)(DE.f, {
+           }), (0, ek.jsxs)(Jk.d, {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1829` → after: `L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1829) · [Before (L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1829)

```diff
-             children: [(0, ME.jsx)(UE.d, {
+             children: [(0, ek.jsx)(Hk.c, {
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1838` → after: `L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1838) · [Before (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1838)

```diff
-         }), mE.askingPublishingPolicy && (0, ME.jsx)(IE.e, {
+         }), mk.askingPublishingPolicy && (0, ek.jsx)(jk.c, {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1851` → after: `L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1851) · [Before (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1851)

```diff
-   8074: (EE, mE, XE) => {
+   8023: (kk, mk, Gk) => {
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1853-L1854` → after: `L1853-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1853-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1853-L1854) · [Before (L1853-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1853-L1854)

```diff
-       d: () => lE,
-       h: () => pE
+       e: () => xk,
+       g: () => ck
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1856-L1857` → after: `L1856-L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1856-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1856-L1857) · [Before (L1856-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1856-L1857)

```diff
-     var uE = XE(1547),
-       OE = XE(2032);
+     var Qk = Gk(1439),
+       hk = Gk(1958);
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1862` → after: `L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1862) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1862)

```diff
-         if ((0, OE.c)(XE)) throw XE;
+         if ((0, hk.f)(Gk)) throw Gk;
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1867` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1867) · [Before (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1867)

```diff
-       const mE = await fetch(`${uE.clientSideServerUrls.s3Url}/${EE}`, {
+       const mk = await fetch(`${Qk.clientSideServerUrls.s3Url}/${kk}`, {
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1873` → after: `L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1873) · [Before (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1873)

```diff
-       if (!mE.ok) throw new Error(`Failed to download the texture pack (${mE.status})`);
+       if (!mk.ok) throw new Error(`Failed to download the texture pack (${mk.status})`);
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1877` → after: `L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1877) · [Before (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1877)

```diff
-   8029: (EE, mE, XE) => {
+   7982: (kk, mk, Gk) => {
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1879-L1880` → after: `L1879-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1879-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1879-L1880) · [Before (L1879-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1879-L1880)

```diff
-       d: () => UE,
-       g: () => DE,
+       c: () => Hk,
+       f: () => Jk,
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1883-L1886` → after: `L1883-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1883-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1883-L1886) · [Before (L1883-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1883-L1886)

```diff
-     var uE = XE(86),
-       OE = XE(2032),
-       pE = XE(1530),
-       lE = XE(1441);
+     var Qk = Gk(68),
+       hk = Gk(1958),
+       ck = Gk(1424),
+       xk = Gk(1355);
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1892` → after: `L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1892) · [Before (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1892)

```diff
-       } = (0, lE.d)(), [XE, pE] = (0, uE.useState)((() => ({
+       } = (0, xk.b)(), [Gk, ck] = (0, Qk.useState)((() => ({
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1924-L1925` → after: `L1924-L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1924-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1924-L1925) · [Before (L1924-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1924-L1925)

```diff
-           thumbnailUploadWait: null !== DE && DE.until > UE ? DE : null,
-           publishSuspendedUntil: null !== qE && qE > UE ? qE : null
+           thumbnailUploadWait: null !== Jk && Jk.until > Hk ? Jk : null,
+           publishSuspendedUntil: null !== dk && dk > Hk ? dk : null
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1960` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1960) · [Before (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1960)

```diff
-   8108: (EE, mE, XE) => {
+   8087: (kk, mk, Gk) => {
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1964-L1978` → after: `L1964-L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1964-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L1964-L1978) · [Before (L1964-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L1964-L1978)

```diff
-     var uE = XE(86),
-       OE = XE(146),
-       pE = XE(769),
-       lE = XE(739),
-       UE = XE(3939),
-       DE = XE(2078),
-       qE = XE(25),
-       CE = XE(2630),
-       IE = XE(2032),
-       cE = XE(3071),
-       LE = XE(1850),
-       ME = XE(2219),
-       eE = XE(1441),
-       AE = XE(2050),
-       PE = XE(8029);
+     var Qk = Gk(68),
+       hk = Gk(128),
+       ck = Gk(757),
+       xk = Gk(730),
+       Hk = Gk(3931),
+       Jk = Gk(2010),
+       dk = Gk(19),
+       Zk = Gk(2579),
+       jk = Gk(1958),
+       Mk = Gk(3070),
+       nk = Gk(1757),
+       ek = Gk(2132),
+       Xk = Gk(1355),
+       Uk = Gk(1976),
+       gk = Gk(7982);
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2016` → after: `L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2016) · [Before (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2016)

```diff
-       } = (0, eE.d)(), hE = (0, AE.useNavigatePreserveSearch)(), [jE, zE] = (0, uE.useState)({
+       } = (0, Xk.b)(), Lk = (0, Uk.useNavigatePreserveSearch)(), [ik, Ik] = (0, Qk.useState)({
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2018-L2019` → after: `L2018-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2018-L2019) · [Before (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2018-L2019)

```diff
-         gameCategory: null !== bE && void 0 !== bE ? bE : EE.gameCategory
-       }), [QE, SE] = (0, uE.useState)("Enter"), [iE, sE] = (0, uE.useState)(void 0), [RE, BE] = (0, uE.useState)(!1), fE = (0, uE.useRef)(oE(EE, EE.gamePublished)), KE = (0, uE.useRef)(void 0), gE = "Enter" === QE, WE = null !== (mE = null === (XE = (0, PE.d)(yE).eligibility) ||  … [truncated]
+         gameCategory: null !== Rk && void 0 !== Rk ? Rk : kk.gameCategory
+       }), [Tk, vk] = (0, Qk.useState)("Enter"), [Sk, uk] = (0, Qk.useState)(void 0), [Dk, ak] = (0, Qk.useState)(!1), wk = (0, Qk.useRef)(lk(kk, kk.gamePublished)), Ek = (0, Qk.useRef)(void 0), Yk = "Enter" === Tk, Ok = null !== (mk = null === (Gk = (0, gk.c)(Ck).eligibility) ||  … [truncated]
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2032` → after: `L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2032) · [Before (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2032)

```diff
-         return (0, DE.A)((0, pE.z)(jE.schematicId), jE)
+         return (0, Jk.w)((0, ck.A)(ik.schematicId), ik)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2038` → after: `L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2038) · [Before (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2038)

```diff
-           uE = iE !== KE.current ? iE : void 0;
+           Qk = Sk !== Ek.current ? Sk : void 0;
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2043` → after: `L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2043) · [Before (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2043)

```diff
-           SE("Success"), FE("customTexturePackKey", uE), fE.current = XE, KE.current = void 0, sE(void 0), !EE || jE.gamePublished || JE || ME.g.showGamePublished(jE.name, GE()), setTimeout((() => {
+           vk("Success"), tk("customTexturePackKey", Qk), wk.current = Gk, Ek.current = void 0, uk(void 0), !kk || ik.gamePublished || pk || ek.i.showGamePublished(ik.name, Nk()), setTimeout((() => {
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2047` → after: `L2047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2047) · [Before (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2047)

```diff
-           if (EE instanceof lE.d && EE.errorMessageForUser === UE.K && void 0 === mE) return SE("Enter"), void BE(!0);
+           if (kk instanceof xk.b && kk.errorMessageForUser === Hk.M && void 0 === mk) return vk("Enter"), void ak(!0);
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2049` → after: `L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2049) · [Before (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2049)

```diff
-           (console.error("Failed to save schematic:", EE), SE("Error"), EE instanceof lE.d && EE.errorMessageForUser) && LE.NotificationProvider.showAlertPopup({
+           (console.error("Failed to save schematic:", kk), vk("Error"), kk instanceof xk.b && kk.errorMessageForUser) && nk.NotificationProvider.showAlertPopup({
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2053` → after: `L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2053) · [Before (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2053)

```diff
-               subtitle: null !== (XE = EE.errorMessageTranslationParams) && void 0 !== XE ? XE : void 0
+               subtitle: null !== (Gk = kk.errorMessageTranslationParams) && void 0 !== Gk ? Gk : void 0
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2089` → after: `L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2089) · [Before (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2089)

```diff
-           BE(!1), EE && vE(!0, UE.M)
+           ak(!1), kk && Wk(!0, Hk.N)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2092` → after: `L2092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2092) · [Before (L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2092)

```diff
-           SE("Loading"), cE.e.getSourceWorld(jE.schematicId).then((EE => {
+           vk("Loading"), Mk.b.getSourceWorld(ik.schematicId).then((kk => {
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2095) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2095)

```diff
-             }), (0, qE.l)("other"), hE((0, OE.c)("classic", EE)), null === JE || void 0 === JE || JE()
+             }), (0, dk.l)("other"), Lk((0, hk.b)("classic", kk)), null === pk || void 0 === pk || pk()
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2110` → after: `L2110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2110) · [Before (L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2110)

```diff
-   8017: (EE, mE, XE) => {
+   7970: (kk, mk, Gk) => {
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2112` → after: `L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2112) · [Before (L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2112)

```diff
-       d: () => DE
+       c: () => Jk
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2114-L2115` → after: `L2114-L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2114-L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2114-L2115) · [Before (L2114-L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2114-L2115)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
+     var Qk = Gk(68),
+       hk = Gk(1291),
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2117-L2118` → after: `L2117-L2118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2117-L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2117-L2118) · [Before (L2117-L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2117-L2118)

```diff
-       lE = XE(7071),
-       UE = XE(1412);
+       xk = Gk(7014),
+       Hk = Gk(1322);
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2130` → after: `L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2130) · [Before (L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2130)

```diff
-         } = (0, lE.g)(qE, "y");
+         } = (0, xk.d)(dk, "y");
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2145` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2145) · [Before (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/147.js#L2145)

```diff
-   8005: () => {}
+   7945: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/148.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/148.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L4)

```diff
-   38320: (EE, mE, XE) => {
+   38766: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L6)

```diff
-       c: () => DE
+       b: () => Jk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L8)

```diff
-     var uE = XE(1392),
+     var Qk = Gk(1291),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L10-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L10-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L10-L12)

```diff
-       pE = XE(86),
-       lE = XE(7071),
-       UE = XE(1412);
+       ck = Gk(68),
+       xk = Gk(7014),
+       Hk = Gk(1322);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L20)

```diff
-         DE = (0, lE.g)(uE, "y");
+         Jk = (0, xk.d)(Qk, "y");
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L32)

```diff
-   41622: (EE, mE, XE) => {
+   42014: (kk, mk, Gk) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L36-L49` → after: `L36-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L36-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L36-L49) · [Before (L36-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L36-L49)

```diff
-     XE(8005), XE(38304);
-     var uE = XE(7094),
-       OE = XE(86),
-       pE = XE(3071),
-       lE = XE(1530),
-       UE = XE(1850),
-       DE = XE(38320),
-       qE = XE(8009),
-       CE = XE(1991),
-       IE = XE(1640),
-       cE = XE(2978),
-       LE = XE(38315),
-       ME = XE(7091),
-       eE = XE(1412);
+     Gk(7945), Gk(38751);
+     var Qk = Gk(7066),
+       hk = Gk(68),
+       ck = Gk(3070),
+       xk = Gk(1424),
+       Hk = Gk(1757),
+       Jk = Gk(38766),
+       dk = Gk(7949),
+       Zk = Gk(1913),
+       jk = Gk(1533),
+       Mk = Gk(2983),
+       nk = Gk(38760),
+       ek = Gk(7064),
+       Xk = Gk(1322);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L64)

```diff
-           mE.closed = !0, mE.requested || (0, ME.n)("none")
+           mk.closed = !0, mk.requested || (0, ek.m)("none")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L80)

```diff
-       } = (0, lE.F)(), [TE, yE] = (0, OE.useState)(uE.n), [bE, HE] = (0, OE.useState)(!1), [hE, jE] = (0, OE.useState)(""), zE = (0, cE.c)();
+       } = (0, xk.F)(), [qk, Ck] = (0, hk.useState)(Qk.n), [Rk, Pk] = (0, hk.useState)(!1), [Lk, ik] = (0, hk.useState)(""), Ik = (0, Mk.b)();
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L82)

```diff
-         (0, ME.u)()
+         (0, ek.y)()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L86-L87` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L86-L87) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L86-L87)

```diff
-         kR: mE => {
-           (0, ME.p)({
+         pT: mk => {
+           (0, ek.q)({
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L101)

```diff
-         children: [(0, eE.jsx)(IE.b, {
+         children: [(0, Xk.jsx)(jk.d, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L103)

```diff
-         }), (0, eE.jsx)(DE.c, {
+         }), (0, Xk.jsx)(Jk.b, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L107)

```diff
-             children: [(0, eE.jsx)(LE.c, {
+             children: [(0, Xk.jsx)(nk.e, {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L110)

```diff
-                 (0, uE.r)(EE) && EE !== TE.defaultGamemode && ((0, ME.p)({
+                 (0, Qk.o)(kk) && kk !== qk.defaultGamemode && ((0, ek.q)({
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L119-L120` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L119-L120) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L119-L120)

```diff
-             }), (0, eE.jsx)(LE.e, {
-               mapTypes: uE.f,
+             }), (0, Xk.jsx)(nk.g, {
+               mapTypes: Qk.g,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L123)

```diff
-                 (0, uE.u)(EE) && EE !== TE.mapType && ((0, ME.p)({
+                 (0, Qk.q)(kk) && kk !== qk.mapType && ((0, ek.q)({
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L132)

```diff
-             }), (0, eE.jsx)(qE.b, {
+             }), (0, Xk.jsx)(dk.e, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L144` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L144) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L144)

```diff
-           children: [(0, eE.jsx)(CE.o, {
+           children: [(0, Xk.jsx)(Zk.k, {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L149)

```diff
-               mE.requested = !0, HE(!0), UE(!0), jE(""), (0, ME.q)(TE), pE.e.createPersonalWorld(TE).then((EE => {
+               mk.requested = !0, Pk(!0), Hk(!0), ik(""), (0, ek.u)(qk), ck.b.createPersonalWorld(qk).then((kk => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L152)

```diff
-                 !mE.closed && zE.current ? (XE(), oE(EE)) : uE || (0, ME.n)("II")
+                 !mk.closed && Ik.current ? (Gk(), lk(kk)) : Qk || (0, ek.m)("Sj")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L154)

```diff
-                 if (console.error("Failed to create personal world:", EE), UE(!1), mE.requested = !1, mE.closed || !zE.current) return (0, ME.n)("none"), void PE(EE);
+                 if (console.error("Failed to create personal world:", kk), Hk(!1), mk.requested = !1, mk.closed || !Ik.current) return (0, ek.m)("none"), void gk(kk);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L167)

```diff
-   8009: (EE, mE, XE) => {
+   7949: (kk, mk, Gk) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L169)

```diff
-       b: () => CE
+       e: () => Zk
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L171)

```diff
-     var uE = XE(1392),
+     var Qk = Gk(1291),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L173-L177` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L173-L177) · [Before (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L173-L177)

```diff
-       pE = XE(7094),
-       lE = XE(1530),
-       UE = XE(1607),
-       DE = XE(1412);
-     const qE = [...pE.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       ck = Gk(7066),
+       xk = Gk(1424),
+       Hk = Gk(1500),
+       Jk = Gk(1322);
+     const dk = [...ck.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L185)

```diff
-       } = (0, lE.F)(), OE = (EE.advancedMode ? qE.map((mE => [mE, EE.callbacks[mE]])) : pE.g.map((mE => [mE, EE.callbacks[mE]]))).map((EE => {
+       } = (0, xk.F)(), hk = (kk.advancedMode ? dk.map((mk => [mk, kk.callbacks[mk]])) : ck.h.map((mk => [mk, kk.callbacks[mk]]))).map((kk => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L201)

```diff
-         }), (0, DE.jsx)(UE.e, {
+         }), (0, Jk.jsx)(Hk.c, {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L214) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L214)

```diff
-           kR: uE
+           pT: Qk
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L221)

```diff
-       return (0, DE.jsxs)(UE.e, {
+       return (0, Jk.jsxs)(Hk.c, {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L235)

```diff
-             src: `/textures/games/classic/customGames/${mE}.png`,
+             src: `/textures/games/classic/customGames/${mk}.png`,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L272)

```diff
-   38315: (EE, mE, XE) => {
+   38760: (kk, mk, Gk) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L274-L275` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L274-L275) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L274-L275)

```diff
-       c: () => CE,
-       e: () => IE
+       e: () => Zk,
+       g: () => jk
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L277-L278` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L277-L278) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L277-L278)

```diff
-     var uE = XE(1607),
-       OE = (XE(86), XE(1392)),
+     var Qk = Gk(1500),
+       hk = (Gk(68), Gk(1291)),
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L280-L283` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L280-L283) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L280-L283)

```diff
-       lE = XE(7094),
-       UE = XE(452),
-       DE = XE(1530),
-       qE = XE(1412);
+       xk = Gk(7066),
+       Hk = Gk(439),
+       Jk = Gk(1424),
+       dk = Gk(1322);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L302)

```diff
-         }), (0, qE.jsx)(uE.e, {
+         }), (0, dk.jsx)(Qk.c, {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L305)

```diff
-           children: lE.A.map((EE => OE || (0, lE.r)(EE) ? (0, qE.jsx)("button", {
+           children: xk.y.map((kk => hk || (0, xk.o)(kk) ? (0, dk.jsx)("button", {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L315)

```diff
-               "--background-image": `url(${UE.B[EE]})`
+               "--background-image": `url(${Hk.z[kk]})`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L342)

```diff
-         }), (0, qE.jsx)(uE.e, {
+         }), (0, dk.jsx)(Qk.c, {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L345)

```diff
-           children: mE.map((EE => CE || (0, lE.u)(EE) ? (0, qE.jsx)("button", {
+           children: mk.map((kk => Zk || (0, xk.q)(kk) ? (0, dk.jsx)("button", {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L355)

```diff
-               "--background-image": `url(${UE.m[EE]})`
+               "--background-image": `url(${Hk.o[kk]})`
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L363-L364` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/148.js#L363-L364) · [Before (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/148.js#L363-L364)

```diff
-   8005: () => {},
-   38304: () => {}
+   7945: () => {},
+   38751: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/149.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/149.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L4)

```diff
-   38320: (EE, mE, XE) => {
+   38766: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L6)

```diff
-       c: () => DE
+       b: () => Jk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L8)

```diff
-     var uE = XE(1392),
+     var Qk = Gk(1291),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L10-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L10-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L10-L12)

```diff
-       pE = XE(86),
-       lE = XE(7071),
-       UE = XE(1412);
+       ck = Gk(68),
+       xk = Gk(7014),
+       Hk = Gk(1322);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L20)

```diff
-         DE = (0, lE.g)(uE, "y");
+         Jk = (0, xk.d)(Qk, "y");
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L32)

```diff
-   41630: (EE, mE, XE) => {
+   42016: (kk, mk, Gk) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L36-L50` → after: `L36-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L36-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L36-L50) · [Before (L36-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L36-L50)

```diff
-     XE(8005), XE(38304);
-     var uE = XE(7094),
-       OE = XE(86),
-       pE = XE(3071),
-       lE = XE(1530),
-       UE = XE(1850),
-       DE = XE(38320),
-       qE = XE(1897),
-       CE = XE(8009),
-       IE = XE(1991),
-       cE = XE(1640),
-       LE = XE(2978),
-       ME = XE(38315),
-       eE = XE(7091),
-       AE = XE(1412);
+     Gk(7945), Gk(38751);
+     var Qk = Gk(7066),
+       hk = Gk(68),
+       ck = Gk(3070),
+       xk = Gk(1424),
+       Hk = Gk(1757),
+       Jk = Gk(38766),
+       dk = Gk(1807),
+       Zk = Gk(7949),
+       jk = Gk(1913),
+       Mk = Gk(1533),
+       nk = Gk(2983),
+       ek = Gk(38760),
+       Xk = Gk(7064),
+       Uk = Gk(1322);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L73)

```diff
-           mE.closed = !0, mE.requested || (0, eE.n)("none")
+           mk.closed = !0, mk.requested || (0, Xk.m)("none")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L89)

```diff
-       } = (0, lE.F)(), [yE, bE] = (0, OE.useState)(uE.n), [HE, hE] = (0, OE.useState)(!1), [jE, zE] = (0, OE.useState)(!1), [QE, SE] = (0, OE.useState)(""), iE = (0, OE.useRef)(performance.now()), sE = (0, LE.c)();
+       } = (0, xk.F)(), [Ck, Rk] = (0, hk.useState)(Qk.n), [Pk, Lk] = (0, hk.useState)(!1), [ik, Ik] = (0, hk.useState)(!1), [Tk, vk] = (0, hk.useState)(""), Sk = (0, hk.useRef)(performance.now()), uk = (0, nk.b)();
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L91)

```diff
-         (0, eE.u)()
+         (0, Xk.y)()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L96-L97` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L96-L97) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L96-L97)

```diff
-           kR: mE => {
-             (0, eE.p)({
+           pT: mk => {
+             (0, Xk.q)({
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L110)

```diff
-           (0, eE.j)(EE, RE()), mE.requested = !0, zE(!0), UE(!0), SE(""), (0, eE.q)(yE), pE.e.createPersonalWorld(yE).then((EE => {
+           (0, Xk.h)(kk, Dk()), mk.requested = !0, Ik(!0), Hk(!0), vk(""), (0, Xk.u)(Ck), ck.b.createPersonalWorld(Ck).then((kk => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L113) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L113)

```diff
-             !mE.closed && sE.current ? (XE(), JE(EE)) : uE || (0, eE.n)("II")
+             !mk.closed && uk.current ? (Gk(), pk(kk)) : Qk || (0, Xk.m)("Sj")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L115)

```diff
-             if (console.error("Failed to create personal world:", EE), UE(!1), mE.requested = !1, mE.closed || !sE.current) return (0, eE.n)("none"), void oE(EE);
+             if (console.error("Failed to create personal world:", kk), Hk(!1), mk.requested = !1, mk.closed || !uk.current) return (0, Xk.m)("none"), void lk(kk);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L121)

```diff
-           if (mE.requested || QE) return (0, eE.j)(EE, RE()), void XE();
+           if (mk.requested || Tk) return (0, Xk.h)(kk, Dk()), void Gk();
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L125)

```diff
-       const KE = (0, eE.h)(yE, TE);
+       const Ek = (0, Xk.g)(Ck, qk);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L128)

```diff
-         children: [(0, AE.jsx)(cE.b, {
+         children: [(0, Uk.jsx)(Mk.d, {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L135)

```diff
-           }), (0, AE.jsx)(IE.o, {
+           }), (0, Uk.jsx)(jk.k, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L152-L154` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L152-L154) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L152-L154)

```diff
-               HE || (0, eE.m)(), hE(!HE)
-             },
-             children: [TE("general:customize"), (0, AE.jsx)(qE.d, {
+               Pk || (0, Xk.i)(), Lk(!Pk)
+             },
+             children: [qk("general:customize"), (0, Uk.jsx)(dk.c, {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L158)

```diff
-         }), HE && (0, AE.jsx)(DE.c, {
+         }), Pk && (0, Uk.jsx)(Jk.b, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L162)

```diff
-             children: [(0, AE.jsx)(ME.c, {
+             children: [(0, Uk.jsx)(ek.e, {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L165)

```diff
-                 (0, uE.r)(EE) && EE !== yE.defaultGamemode && ((0, eE.p)({
+                 (0, Qk.o)(kk) && kk !== Ck.defaultGamemode && ((0, Xk.q)({
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L174-L175` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L174-L175) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L174-L175)

```diff
-             }), (0, AE.jsx)(ME.e, {
-               mapTypes: uE.f,
+             }), (0, Uk.jsx)(ek.g, {
+               mapTypes: Qk.g,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L178)

```diff
-                 (0, uE.u)(EE) && EE !== yE.mapType && ((0, eE.p)({
+                 (0, Qk.q)(kk) && kk !== Ck.mapType && ((0, Xk.q)({
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L187) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L187)

```diff
-             }), (0, AE.jsx)(CE.b, {
+             }), (0, Uk.jsx)(Zk.e, {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L201)

```diff
-   8009: (EE, mE, XE) => {
+   7949: (kk, mk, Gk) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L203)

```diff
-       b: () => CE
+       e: () => Zk
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L205)

```diff
-     var uE = XE(1392),
+     var Qk = Gk(1291),
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L207-L211` → after: `L207-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L207-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L207-L211) · [Before (L207-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L207-L211)

```diff
-       pE = XE(7094),
-       lE = XE(1530),
-       UE = XE(1607),
-       DE = XE(1412);
-     const qE = [...pE.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       ck = Gk(7066),
+       xk = Gk(1424),
+       Hk = Gk(1500),
+       Jk = Gk(1322);
+     const dk = [...ck.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L219)

```diff
-       } = (0, lE.F)(), OE = (EE.advancedMode ? qE.map((mE => [mE, EE.callbacks[mE]])) : pE.g.map((mE => [mE, EE.callbacks[mE]]))).map((EE => {
+       } = (0, xk.F)(), hk = (kk.advancedMode ? dk.map((mk => [mk, kk.callbacks[mk]])) : ck.h.map((mk => [mk, kk.callbacks[mk]]))).map((kk => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L235)

```diff
-         }), (0, DE.jsx)(UE.e, {
+         }), (0, Jk.jsx)(Hk.c, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L248)

```diff
-           kR: uE
+           pT: Qk
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L255)

```diff
-       return (0, DE.jsxs)(UE.e, {
+       return (0, Jk.jsxs)(Hk.c, {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L269)

```diff
-             src: `/textures/games/classic/customGames/${mE}.png`,
+             src: `/textures/games/classic/customGames/${mk}.png`,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L306)

```diff
-   38315: (EE, mE, XE) => {
+   38760: (kk, mk, Gk) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L308-L309` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L308-L309) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L308-L309)

```diff
-       c: () => CE,
-       e: () => IE
+       e: () => Zk,
+       g: () => jk
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L311-L312` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L311-L312) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L311-L312)

```diff
-     var uE = XE(1607),
-       OE = (XE(86), XE(1392)),
+     var Qk = Gk(1500),
+       hk = (Gk(68), Gk(1291)),
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L314-L317` → after: `L314-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L314-L317) · [Before (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L314-L317)

```diff
-       lE = XE(7094),
-       UE = XE(452),
-       DE = XE(1530),
-       qE = XE(1412);
+       xk = Gk(7066),
+       Hk = Gk(439),
+       Jk = Gk(1424),
+       dk = Gk(1322);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L336) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L336)

```diff
-         }), (0, qE.jsx)(uE.e, {
+         }), (0, dk.jsx)(Qk.c, {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L339)

```diff
-           children: lE.A.map((EE => OE || (0, lE.r)(EE) ? (0, qE.jsx)("button", {
+           children: xk.y.map((kk => hk || (0, xk.o)(kk) ? (0, dk.jsx)("button", {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L349` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L349) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L349)

```diff
-               "--background-image": `url(${UE.B[EE]})`
+               "--background-image": `url(${Hk.z[kk]})`
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L376` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L376) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L376)

```diff
-         }), (0, qE.jsx)(uE.e, {
+         }), (0, dk.jsx)(Qk.c, {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L379)

```diff
-           children: mE.map((EE => CE || (0, lE.u)(EE) ? (0, qE.jsx)("button", {
+           children: mk.map((kk => Zk || (0, xk.q)(kk) ? (0, dk.jsx)("button", {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L389)

```diff
-               "--background-image": `url(${UE.m[EE]})`
+               "--background-image": `url(${Hk.o[kk]})`
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L397-L398` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/149.js#L397-L398) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/149.js#L397-L398)

```diff
-   8005: () => {},
-   38304: () => {}
+   7945: () => {},
+   38751: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/150.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/150.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L4-L21` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L4-L6) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L4-L21)

```diff
-   8065: (EE, mE) => {
-     mE.b = function(EE, mE) {
-       if (EE && mE) {
-         var XE = Array.isArray(mE) ? mE : mE.split(","),
-           uE = EE.name || "",
-           OE = (EE.type || "").toLowerCase(),
-           pE = OE.replace(/\/.*$/, "");
-         return XE.some((function(EE) {
-           var mE = EE.trim().toLowerCase();
-           return "." === mE.charAt(0) ? uE.toLowerCase().endsWith(mE) : mE.endsWith("/*") ? pE === mE.replace(/\/.*$/, "") : OE === mE
-         }))
-       }
-       return !0
-     }
-   },
-   8038: (EE, mE, XE) => {
- ... (2 more removed lines; see GitHub link above)
+   9681: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => am
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L23-L25` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L8-L32) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L23-L25)

```diff
-     var uE = XE(86),
-       OE = XE(8044),
-       pE = XE.n(OE);
+     Gk(7901);
+     var Qk = Gk(68),
+       hk = Gk(1991),
+       ck = Gk(7888),
+       xk = Gk(1424),
+       Hk = Gk(1807),
+       Jk = Gk(1922),
+       dk = Gk(1913),
+       Zk = Gk(1347),
+       jk = Gk(1355),
+       Mk = Gk(1111),
+       nk = Gk(9685),
+       ek = Gk(9692),
+       Xk = Gk(7884),
+       Uk = Gk(9708),
+       gk = (Gk(9701), Gk(9720)),
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L27-L35` → after: `L34-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L34-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L34-L57) · [Before (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L27-L35)

```diff
-     function lE(EE, mE, XE, uE) {
-       return new(XE || (XE = Promise))((function(OE, pE) {
-         function lE(EE) {
-           try {
-             DE(uE.next(EE))
-           } catch (mE) {
-             pE(mE)
-           }
-         }
+     function Tk(kk) {
+       let {
+         canEdit: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, xk.F)();
+       return (0, ik.jsxs)(pk.c, {
+         level: 2,
+         surface: "panel",
+         className: "StudioMonetiseSection StudioMonetiseNoGames",
+         children: [(0, ik.jsx)(Hk.c, {
+           name: "gamepad"
+         }), (0, ik.jsx)("p", {
+           children: Gk(mk ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
+         }), mk && (0, ik.jsxs)(lk.LinkPreserveSearch, {
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L37-L43` → after: `L59-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L59-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L59-L99) · [Before (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L37-L43)

```diff
-         function UE(EE) {
-           try {
-             DE(uE.throw(EE))
-           } catch (mE) {
-             pE(mE)
-           }
-         }
+     function vk(kk) {
+       let {
+         game: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, xk.F)(), Qk = mk.products.filter((kk => "membership" === kk.kind)).length, hk = mk.products.filter(gk.e).length, ck = mk.products.filter(Pk.z).length;
+       return (0, ik.jsx)("li", {
+         children: (0, ik.jsxs)(lk.LinkPreserveSearch, {
+           className: "StudioMonetiseGame",
+           to: (0, Lk.d)(mk.schematicId),
+           children: [(0, ik.jsxs)("span", {
+             className: "StudioMonetiseGameText",
+             children: [(0, ik.jsx)("span", {
+               className: "StudioMonetiseGameTitle",
+               children: mk.published ? mk.name : Gk("creatorMonetise:gameDraft", {
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L45-L52` → after: `L101-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L101-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L101-L154) · [Before (L45-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L45-L52)

```diff
-         function DE(EE) {
-           var mE;
-           EE.done ? OE(EE.value) : (mE = EE.value, mE instanceof XE ? mE : new XE((function(EE) {
-             EE(mE)
-           }))).then(lE, UE)
-         }
-         DE((uE = uE.apply(EE, mE || [])).next())
-       }))
+     function Sk(kk) {
+       let {
+         owner: mk,
+         justAccepted: Gk,
+         state: Qk
+       } = kk;
+       const {
+         t: hk
+       } = (0, xk.F)(), ck = null === mk, dk = "loaded" === Qk.status ? Qk.data : null, Zk = null === dk ? 0 : (0, Rk.d)(dk);
+       return (0, ik.jsxs)(ik.Fragment, {
+         children: [Gk && (0, ik.jsxs)("div", {
+           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
+           children: [(0, ik.jsx)(Hk.c, {
+             name: "circle-check"
+           }), hk("creatorMonetise:accepted")]
+         }), "monetiseRevoked" === (null === mk || void 0 === mk ? void 0 : mk.tab) && (0, ik.jsxs)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L55-L60` → after: `L178-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L178-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L178-L189) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L55-L60)

```diff
-     function UE(EE, mE) {
-       var XE, uE, OE, pE, lE = {
-         label: 0,
-         sent: function() {
-           if (1 & OE[0]) throw OE[1];
-           return OE[1]
+     function Kk() {
+       const {
+         t: kk
+       } = (0, xk.F)(), {
+         userContext: mk
+       } = (0, jk.b)(), Gk = mk.isLoggedIn();
+       return (0, ik.jsx)(dk.ab, {
+         className: "StudioMonetiseFix",
+         onClick: () => {
+           Gk ? ak.f.openAccountSettings() : (0, wk.e)({
+             titleKey: "creatorMonetise:logInTitle"
+           })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L62-L128` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L191-L192) · [Before (L62-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L62-L128)

```diff
-         trys: [],
-         ops: []
-       };
-       return pE = {
-         next: UE(0),
-         throw: UE(1),
-         return: UE(2)
-       }, "function" === typeof Symbol && (pE[Symbol.iterator] = function() {
-         return this
-       }), pE;
- 
-       function UE(UE) {
-         return function(DE) {
-           return function(UE) {
-             if (XE) throw new TypeError("Generator is already executing.");
-             for (; pE && (pE = 0, UE[0] && (lE = 0)), lE;) try {
- ... (51 more removed lines; see GitHub link above)
+         children: kk(Gk ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L132-L151` → after: `L195-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L195-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L195-L231) · [Before (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L132-L151)

```diff
-     function DE(EE, mE) {
-       var XE = "function" === typeof Symbol && EE[Symbol.iterator];
-       if (!XE) return EE;
-       var uE, OE, pE = XE.call(EE),
-         lE = [];
-       try {
-         for (;
-           (void 0 === mE || mE-- > 0) && !(uE = pE.next()).done;) lE.push(uE.value)
-       } catch (UE) {
-         OE = {
-           error: UE
-         }
-       } finally {
-         try {
-           uE && !uE.done && (XE = pE.return) && XE.call(pE)
-         } finally {
- ... (4 more removed lines; see GitHub link above)
+     function bk(kk) {
+       let {
+         status: mk,
+         isOwn: Gk
+       } = kk;
+       const {
+         t: Qk
+       } = (0, xk.F)();
+       return (0, ik.jsx)("ul", {
+         className: "StudioMonetiseRequirementList",
+         children: Xk.h.map((kk => {
+           const hk = mk.requirements[kk];
+           return (0, ik.jsxs)(pk.c, {
+             level: 2,
+             surface: "card",
+             as: "li",
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L154-L157` → after: `L234-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L234-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L234-L329) · [Before (L154-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L154-L157)

```diff
-     function qE(EE, mE, XE) {
-       if (XE || 2 === arguments.length)
-         for (var uE, OE = 0, pE = mE.length; OE < pE; OE++) !uE && OE in mE || (uE || (uE = Array.prototype.slice.call(mE, 0, OE)), uE[OE] = mE[OE]);
-       return EE.concat(uE || Array.prototype.slice.call(mE))
+     function tk(kk) {
+       let {
+         status: mk,
+         isOwn: Gk,
+         onAccepted: hk
+       } = kk;
+       const {
+         t: Jk
+       } = (0, xk.F)(), [Zk, Mk] = (0, Qk.useState)(!1), [ek, Uk] = (0, Qk.useState)(!1), [gk, lk] = (0, Qk.useState)(!1), qk = null !== mk.agreement, {
+         unmetCount: Ck,
+         canAccept: Rk
+       } = (0, Xk.o)(mk, Gk), Pk = function(kk) {
+         return 0 === kk ? null : 1 === kk ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
+       }(Ck), {
+         userContext: Lk
+       } = (0, jk.b)();
+ ... (80 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L159-L242` → after: `L331-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L331-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L331-L345) · [Before (L159-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L159-L242)

```diff
-     Object.create;
-     "function" === typeof SuppressedError && SuppressedError;
-     var CE = new Map([
-       ["aac", "audio/aac"],
-       ["abw", "application/x-abiword"],
-       ["arc", "application/x-freearc"],
-       ["avif", "image/avif"],
-       ["avi", "video/x-msvideo"],
-       ["azw", "application/vnd.amazon.ebook"],
-       ["bin", "application/octet-stream"],
-       ["bmp", "image/bmp"],
-       ["bz", "application/x-bzip"],
-       ["bz2", "application/x-bzip2"],
-       ["cda", "application/x-cdf"],
-       ["csh", "application/x-csh"],
-       ["css", "text/css"],
- ... (68 more removed lines; see GitHub link above)
+     var Bk = Gk(1762),
+       Nk = Gk(7970);
+     const Wk = [{
+       icon: "store",
+       key: "creatorPayout:helpStores"
+     }, {
+       icon: "globe",
+       key: "creatorPayout:helpServers"
+     }, {
+       icon: "rocket-launch",
+       key: "creatorPayout:helpMarketing"
+     }, {
+       icon: "house",
+       key: "creatorPayout:helpTeam"
+     }];
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L244-L254` → after: `L347-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L347-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L347-L362) · [Before (L244-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L244-L254)

```diff
-     function IE(EE, mE) {
-       var XE = function(EE) {
-         var mE = EE.name;
-         if (mE && -1 !== mE.lastIndexOf(".") && !EE.type) {
-           var XE = mE.split(".").pop().toLowerCase(),
-             uE = CE.get(XE);
-           uE && Object.defineProperty(EE, "type", {
-             value: uE,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
+     function Vk() {
+       const {
+         t: kk
+       } = (0, xk.F)(), [mk, Gk] = (0, Qk.useState)(!1), hk = () => {
+         Gk(!1)
+       };
+       return (0, ik.jsxs)(ik.Fragment, {
+         children: [(0, ik.jsx)("button", {
+           type: "button",
+           className: "CreatorPayoutHelpButton",
+           "aria-label": kk("creatorPayout:help"),
+           onClick: () => {
+             Gk(!0)
+           },
+           children: (0, ik.jsx)(Hk.c, {
+             name: "circle-question"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L256-L268` → after: `L364-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L364-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L364-L399) · [Before (L256-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L256-L268)

```diff
-         }
-         return EE
-       }(EE);
-       if ("string" !== typeof XE.path) {
-         var uE = EE.webkitRelativePath;
-         Object.defineProperty(XE, "path", {
-           value: "string" === typeof mE ? mE : "string" === typeof uE && uE.length > 0 ? uE : EE.name,
-           writable: !1,
-           configurable: !1,
-           enumerable: !0
-         })
-       }
-       return XE
+         }), mk && (0, ik.jsx)(Bk.i, {
+           close: hk,
+           exitButton: !0,
+           tone: "neutral",
+           title: "creatorPayout:helpTitle",
+           className: "CreatorPayoutHelpPopup",
+           confirm: {
+             text: "creatorPayout:gotIt",
+             onClick: hk
+           },
+           children: (0, ik.jsxs)(Nk.c, {
+             className: "CreatorPayoutHelpBody",
+             children: [(0, ik.jsx)("p", {
+               children: kk("creatorPayout:helpIntro")
+             }), (0, ik.jsx)("ul", {
+               children: Wk.map((mk => {
+ ... (20 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L270` → after: `L401-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L401-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L401-L412) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L270)

```diff
-     var cE = [".DS_Store", "Thumbs.db"];
+     var zk = Gk(7187);
+     const Ak = 110.01100110011001,
+       yk = Ak / .23,
+       Fk = 5.99;
+     const fk = [50, 100, 150, 250, 500, 750, 1e3],
+       rk = [{
+         fromUsd: 1e3,
+         stepUsd: 250
+       }, {
+         fromUsd: 1e4,
+         stepUsd: 1e3
+       }];
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L273` → after: `L415-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L415-L421) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L273)

```diff
-       return "object" === typeof EE && null !== EE
+       const mk = fk.find((mk => mk > kk));
+       if (void 0 !== mk) return mk;
+       const {
+         fromUsd: Gk,
+         stepUsd: Qk
+       } = rk.reduce(((mk, Gk) => Gk.fromUsd <= kk ? Gk : mk));
+       return Gk + (Math.floor((kk - Gk) / Qk) + 1) * Qk
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L277-L279` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L425) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L277-L279)

```diff
-       return oE(EE.target.files).map((function(EE) {
-         return IE(EE)
-       }))
+       return Math.round(kk * yk)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L283-L296` → after: `L429-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L429-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L429-L438) · [Before (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L283-L296)

```diff
-       return lE(this, void 0, void 0, (function() {
-         return UE(this, (function(mE) {
-           switch (mE.label) {
-             case 0:
-               return [4, Promise.all(EE.map((function(EE) {
-                 return EE.getFile()
-               })))];
-             case 1:
-               return [2, mE.sent().map((function(EE) {
-                 return IE(EE)
-               }))]
-           }
-         }))
-       }))
+       const mk = [];
+       for (let Gk = sk(0);; Gk = sk(Gk)) {
+         const Qk = km(Gk),
+           hk = kk >= Qk;
+         if (mk.push({
+             payoutUsd: Gk,
+             barSuperGems: Qk,
+             reached: hk
+           }), !hk) return mk
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L300-L313` → after: `L453-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L453-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L453-L479) · [Before (L300-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L300-L313)

```diff
-       return lE(this, void 0, void 0, (function() {
-         var XE;
-         return UE(this, (function(uE) {
-           switch (uE.label) {
-             case 0:
-               return EE.items ? (XE = oE(EE.items).filter((function(EE) {
-                 return "file" === EE.kind
-               })), "drop" !== mE ? [2, XE] : [4, Promise.all(XE.map(JE))]) : [3, 2];
-             case 1:
-               return [2, PE(TE(uE.sent()))];
-             case 2:
-               return [2, PE(oE(EE.files).map((function(EE) {
-                 return IE(EE)
-               })))]
+       let {
+         visible: Gk,
+         fading: Qk
+       } = mk;
+       const {
+         milestones: hk,
+         rolledOver: ck,
+         barPosition: xk
+       } = kk, Hk = hk.length - 1, Jk = Math.max(0, Hk - (Gk - 1)), dk = 0 === Jk ? 0 : hk[Jk - 1].payoutUsd, Zk = 0 === Jk ? 0 : hk[Jk - 1].barSuperGems, jk = Gk + Qk, Mk = [];
+       for (let Pk = Jk, Lk = dk; Mk.length < jk; Pk++) {
+         var nk, ek;
+         const kk = Pk < hk.length ? hk[Pk] : null;
+         Lk = null !== (nk = null === kk || void 0 === kk ? void 0 : kk.payoutUsd) && void 0 !== nk ? nk : sk(Lk);
+         const mk = Pk < Hk ? "reached" : Pk === Hk ? "next" : "ahead",
+           Qk = Math.max(0, Mk.length + 1 - Gk);
+         Mk.push({
+ ... (11 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L315-L316` → after: `L481-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L481-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L481-L502) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L315-L316)

```diff
-         }))
-       }))
+           return 1
+         },
+         Uk = Xk(xk),
+         gk = Math.min(Uk, Xk(ck)),
+         lk = Math.max(0, kk.superGems),
+         pk = (qk = kk.memberCoreDays, Math.round(qk * Fk * Ak / 7));
+       var qk;
+       const Ck = lk + pk === 0 ? 0 : pk / (lk + pk),
+         Rk = Uk - gk;
+       return {
+         startUsd: dk,
+         milestones: Mk,
+         fadeFrom: Gk / jk,
+         filled: Uk,
+         fill: {
+           rolledOver: gk,
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L320-L322` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L506) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L320-L322)

```diff
-       return EE.filter((function(EE) {
-         return -1 === cE.indexOf(EE.name)
-       }))
+       return kk < 1e4 ? kk.toLocaleString() : (0, Qm.d)(kk)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L326-L329` → after: `L510-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L510-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L510-L538) · [Before (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L326-L329)

```diff
-       if (null === EE) return [];
-       for (var mE = [], XE = 0; XE < EE.length; XE++) {
-         var uE = EE[XE];
-         mE.push(uE)
+       let {
+         line: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, xk.F)(), Qk = function(kk) {
+         return null !== kk.priceSuperGems && kk.barSuperGems < kk.priceSuperGems ? kk.priceSuperGems : null
+       }(mk);
+       return (0, ik.jsxs)("span", {
+         className: Dk()("CreatorPayoutLineCount", {
+           CreatorPayoutLineCountLost: null !== Qk && mk.barSuperGems <= 0
+         }),
+         children: [(0, ik.jsx)(Ek.g, {}), null !== Qk && (0, ik.jsx)("s", {
+           className: "CreatorPayoutLineStruck",
+           children: Qk.toLocaleString()
+         }), mk.barSuperGems.toLocaleString(), null !== mk.reason && (0, ik.jsx)("span", {
+ ... (13 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L335-L337` → after: `L582-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L582-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L582-L587) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L335-L337)

```diff
-       if ("function" !== typeof EE.webkitGetAsEntry) return yE(EE);
-       var mE = EE.webkitGetAsEntry();
-       return mE && mE.isDirectory ? HE(mE) : yE(EE)
+       let {
+         children: mk
+       } = kk;
+       return (0, ik.jsx)(ik.Fragment, {
+         children: (0, zk.b)() && mk
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L340-L343` → after: `L590-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L590-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L590-L593) · [Before (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L340-L343)

```diff
-     function TE(EE) {
-       return EE.reduce((function(EE, mE) {
-         return qE(qE([], DE(EE), !1), DE(Array.isArray(mE) ? TE(mE) : [mE]), !1)
-       }), [])
+     function nm(kk, mk) {
+       return (0, ik.jsx)(dm, {
+         line: kk
+       }, mk)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L347-L350` → after: `L597-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L597-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L597-L635) · [Before (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L347-L350)

```diff
-       var mE = EE.getAsFile();
-       if (!mE) return Promise.reject("".concat(EE, " is not a File"));
-       var XE = IE(mE);
-       return Promise.resolve(XE)
+       let {
+         progress: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, xk.F)(), [hk, ck] = (0, Qk.useState)(!1), {
+         transactions: Jk
+       } = mk, dk = Jk.slice(0, hk ? jm : Zm);
+       return (0, ik.jsxs)("div", {
+         className: "CreatorPayoutSales",
+         children: [(0, ik.jsx)("h3", {
+           className: "CreatorPayoutSubTitle",
+           children: Gk(null === mk.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
+         }), 0 === Jk.length && (0, ik.jsx)("p", {
+           className: "CreatorPayoutSalesNone",
+           children: Gk("creatorPayout:salesNone")
+ ... (23 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L354-L358` → after: `L644-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L644-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L644-L649) · [Before (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L354-L358)

```diff
-       return lE(this, void 0, void 0, (function() {
-         return UE(this, (function(mE) {
-           return [2, EE.isDirectory ? HE(EE) : hE(EE)]
-         }))
-       }))
+       let {
+         part: mk
+       } = kk;
+       return (0, ik.jsx)("span", {
+         className: Xm[mk]
+       })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L362-L386` → after: `L698-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L698-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L698-L738) · [Before (L362-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L362-L386)

```diff
-       var mE = EE.createReader();
-       return new Promise((function(EE, XE) {
-         var uE = [];
-         ! function OE() {
-           var pE = this;
-           mE.readEntries((function(mE) {
-             return lE(pE, void 0, void 0, (function() {
-               var pE, lE, DE;
-               return UE(this, (function(UE) {
-                 switch (UE.label) {
-                   case 0:
-                     if (mE.length) return [3, 5];
-                     UE.label = 1;
-                   case 1:
-                     return UE.trys.push([1, 3, , 4]), [4, Promise.all(uE)];
-                   case 2:
- ... (9 more removed lines; see GitHub link above)
+       let {
+         track: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, xk.F)(), {
+         milestones: Qk,
+         fill: hk,
+         filled: ck,
+         startUsd: Jk,
+         fadeFrom: dk,
+         nextUsd: Zk
+       } = mk, jk = Qk.length, Mk = {
+         transform: `translateX(${0===ck?"-100%":`max(${100*(ck-1)}%, -100% + ${lm}px)`})`
+       };
+       return (0, ik.jsx)("div", {
+ ... (25 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L388-L394` → after: `L740-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L740-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L740-L795) · [Before (L388-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L388-L394)

```diff
-               }))
-             }))
-           }), (function(EE) {
-             XE(EE)
-           }))
-         }()
-       }))
+               }), hk.memberCores > 0 && (0, ik.jsx)("span", {
+                 className: "CreatorPayoutFillCores",
+                 style: {
+                   width: 100 * hk.memberCores + "%"
+                 }
+               }), hk.superGems > 0 && (0, ik.jsx)("span", {
+                 className: "CreatorPayoutFillGems",
+                 style: {
+                   width: 100 * hk.superGems + "%"
+                 }
+               })]
+             })
+           }), (0, ik.jsx)("div", {
+             className: "CreatorPayoutTrackRunner",
+             style: Mk,
+             children: (0, ik.jsx)("span", {
+ ... (40 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L398-L409` → after: `L799-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L799-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L799-L854) · [Before (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L398-L409)

```diff
-       return lE(this, void 0, void 0, (function() {
-         return UE(this, (function(mE) {
-           return [2, new Promise((function(mE, XE) {
-             EE.file((function(XE) {
-               var uE = IE(XE, EE.fullPath);
-               mE(uE)
-             }), (function(EE) {
-               XE(EE)
-             }))
-           }))]
-         }))
-       }))
+       let {
+         progress: mk,
+         joined: Gk
+       } = kk;
+       const {
+         t: Qk
+       } = (0, xk.F)(), hk = cm(mk, (0, Mk.i)(Zk.q) ? qm : pm), {
+         fill: ck,
+         unlockedUsd: Jk
+       } = hk;
+       return (0, ik.jsxs)(ik.Fragment, {
+         children: [(0, ik.jsx)(om, {
+           track: hk
+         }), Gk && (0, ik.jsxs)("div", {
+           className: "CreatorPayoutFoot",
+           children: [(0, ik.jsxs)("span", {
+ ... (40 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L414-L420` → after: `L858-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L858-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L858-L897) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L414-L420)

```diff
-       return function(EE) {
-         if (Array.isArray(EE)) return BE(EE)
-       }(EE) || function(EE) {
-         if ("undefined" !== typeof Symbol && null != EE[Symbol.iterator] || null != EE["@@iterator"]) return Array.from(EE)
-       }(EE) || RE(EE) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       let {
+         isOwn: mk,
+         joined: Gk,
+         state: Qk
+       } = kk;
+       const {
+         t: hk
+       } = (0, xk.F)();
+       let ck = hm;
+       return Gk && (ck = "loaded" === Qk.status ? Qk.data : null), (0, ik.jsxs)(pk.c, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetisePayout",
+         children: [(0, ik.jsxs)("div", {
+           className: "CreatorPayoutTitleRow",
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L424-L431` → after: `L905-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L905-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L905-L907) · [Before (L424-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L424-L431)

```diff
-       var XE = Object.keys(EE);
-       if (Object.getOwnPropertySymbols) {
-         var uE = Object.getOwnPropertySymbols(EE);
-         mE && (uE = uE.filter((function(mE) {
-           return Object.getOwnPropertyDescriptor(EE, mE).enumerable
-         }))), XE.push.apply(XE, uE)
-       }
-       return XE
+       const Gk = new Set(kk);
+       for (const Qk of mk) Gk.add(Qk.product.schematicId);
+       return [...Gk]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L435-L452` → after: `L911-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L911-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L911-L950) · [Before (L435-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L435-L452)

```diff
-       for (var mE = 1; mE < arguments.length; mE++) {
-         var XE = null != arguments[mE] ? arguments[mE] : {};
-         mE % 2 ? QE(Object(XE), !0).forEach((function(mE) {
-           iE(EE, mE, XE[mE])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : QE(Object(XE)).forEach((function(mE) {
-           Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
-         }))
-       }
-       return EE
-     }
- 
-     function iE(EE, mE, XE) {
-       return mE in EE ? Object.defineProperty(EE, mE, {
-         value: XE,
-         enumerable: !0,
-         configurable: !0,
- ... (2 more removed lines; see GitHub link above)
+       let {
+         game: {
+           schematicId: mk,
+           items: Gk
+         },
+         assets: Qk,
+         onProduct: hk,
+         onDeleted: ck
+       } = kk;
+       const {
+         t: Jk
+       } = (0, xk.F)(), [{
+         product: dk,
+         gameName: Zk,
+         ownerName: jk
+       }] = Gk;
+ ... (24 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L455-L473` → after: `L953-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L953-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L953-L960) · [Before (L455-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L455-L473)

```diff
-     function sE(EE, mE) {
-       return function(EE) {
-         if (Array.isArray(EE)) return EE
-       }(EE) || function(EE, mE) {
-         var XE = null == EE ? null : "undefined" !== typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
-         if (null == XE) return;
-         var uE, OE, pE = [],
-           lE = !0,
-           UE = !1;
-         try {
-           for (XE = XE.call(EE); !(lE = (uE = XE.next()).done) && (pE.push(uE.value), !mE || pE.length !== mE); lE = !0);
-         } catch (DE) {
-           UE = !0, OE = DE
-         } finally {
-           try {
-             lE || null == XE.return || XE.return()
- ... (3 more removed lines; see GitHub link above)
+     function Dm(kk) {
+       let {
+         load: {
+           state: mk,
+           loadingMore: Gk,
+           loadMore: hk,
+           onProduct: ck,
+           onDeleted: Zk
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L475-L486` → after: `L962-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L962-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L962-L1012) · [Before (L475-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L475-L486)

```diff
-         return pE
-       }(EE, mE) || RE(EE, mE) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function RE(EE, mE) {
-       if (EE) {
-         if ("string" === typeof EE) return BE(EE, mE);
-         var XE = Object.prototype.toString.call(EE).slice(8, -1);
-         return "Object" === XE && EE.constructor && (XE = EE.constructor.name), "Map" === XE || "Set" === XE ? Array.from(EE) : "Arguments" === XE || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(XE) ? BE(EE, mE) : void 0
-       }
+       } = kk;
+       const {
+         t: jk
+       } = (0, xk.F)(), Mk = (0, im.e)(), nk = "loaded" === mk.status ? mk.data : null, ek = (0, Qk.useMemo)((() => null === nk ? [] : function(kk) {
+         let {
+           items: mk,
+           games: Gk
+         } = kk;
+         return Gk.flatMap((kk => {
+           const Gk = mk.filter((mk => mk.product.schematicId === kk));
+           return 0 === Gk.length ? [] : [{
+             schematicId: kk,
+             items: Gk
+           }]
+         }))
+       }(nk)), [nk]);
+ ... (35 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L489-L520` → after: `L1015-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1015-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1015-L1025) · [Before (L489-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L489-L520)

```diff
-     function BE(EE, mE) {
-       (null == mE || mE > EE.length) && (mE = EE.length);
-       for (var XE = 0, uE = new Array(mE); XE < mE; XE++) uE[XE] = EE[XE];
-       return uE
-     }
-     var fE = "file-invalid-type",
-       KE = "file-too-large",
-       gE = "file-too-small",
-       WE = "too-many-files",
-       xE = function(EE) {
-         EE = Array.isArray(EE) && 1 === EE.length ? EE[0] : EE;
-         var mE = Array.isArray(EE) ? "one of ".concat(EE.join(", ")) : EE;
-         return {
-           code: fE,
-           message: "File type must be ".concat(mE)
-         }
- ... (16 more removed lines; see GitHub link above)
+     function am() {
+       const {
+         t: kk
+       } = (0, xk.F)(), {
+         dbId: mk
+       } = (0, hk.v)(), {
+         userContext: Gk
+       } = (0, jk.b)(), lk = (0, Xk.r)(mk, {
+         refresh: !0
+       }), [pk, qk] = (0, Qk.useState)(!1), [Ck, Rk] = (0, Qk.useState)(!1), Pk = (0, Qk.useRef)(null), Lk = () => {
+         Pk.current ??= Xk.e.prefetch(Gk)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L522-L536` → after: `L1027-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1027-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1027-L1163) · [Before (L522-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L522-L536)

```diff
- 
-     function GE(EE, mE) {
-       var XE = "application/x-moz-file" === EE.type || (0, jE.b)(EE, mE);
-       return [XE, XE ? null : xE(mE)]
-     }
- 
-     function vE(EE, mE, XE) {
-       if (nE(EE.size))
-         if (nE(mE) && nE(XE)) {
-           if (EE.size > XE) return [!1, NE(XE)];
-           if (EE.size < mE) return [!1, FE(mE)]
-         } else {
-           if (nE(mE) && EE.size < mE) return [!1, FE(mE)];
-           if (nE(XE) && EE.size > XE) return [!1, NE(XE)]
-         } return [!0, null]
+       (0, Qk.useEffect)((() => () => {
+         var kk;
+         null === (kk = Pk.current) || void 0 === kk || kk.call(Pk)
+       }), []);
+       const Ik = void 0 === mk,
+         Tk = "loaded" === lk.kind ? lk.status.tab : null,
+         vk = "loaded" === lk.kind && "monetiseOnboarding" === Tk && null !== lk.status.agreement,
+         uk = "monetiseManage" === Tk || "monetiseRevoked" === Tk || vk,
+         Dk = "monetiseManage" === Tk || "monetiseRevoked" === Tk && !Ik,
+         ak = (0, Uk.n)(mk, Dk),
+         wk = (0, Uk.o)(mk, uk),
+         [Ek, Yk] = (0, Qk.useState)(null);
+       null === Ek && "loading" !== wk.status && Yk("loaded" === wk.status && wk.data.transactions.length > 0);
+       const Ok = (0, Mk.i)(Zk.q),
+         Kk = Ok && !1 === Ek,
+         bk = Ok && Dk && null === Ek,
+ ... (121 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L540` → after: `L1177-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1177-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1177-L1198) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L540)

```diff
-       return void 0 !== EE && null !== EE
+       let {
+         children: mk,
+         className: Gk,
+         padDefaultFocus: hk = !1,
+         onScrolledToEnd: Jk
+       } = kk;
+       const dk = (0, Qk.useRef)(null),
+         {
+           after: Zk
+         } = (0, xk.d)(dk, "y");
+       return (0, Qk.useEffect)((() => {
+         Zk || null === Jk || void 0 === Jk || Jk()
+       }), [Zk, Jk]), (0, Hk.jsx)("div", {
+         ref: dk,
+         className: ck()("ScrollToEndText", Gk, {
+           ScrollToEndTextMoreBelow: Zk
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L544` → after: `L1389-L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1389-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1389-L1415) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L544)

```diff
-       return "function" === typeof EE.isPropagationStopped ? EE.isPropagationStopped() : "undefined" !== typeof EE.cancelBubble && EE.cancelBubble
+       let mk, Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof kk) {
+         if (!Number.isFinite(kk)) return "0";
+         if (Math.abs(kk) < 100) {
+           const mk = kk < 0 ? "-" : "",
+             Gk = Math.abs(kk);
+           return Gk >= 10 ? `${mk}${Gk.toFixed(1).replace(/\.0$/,"")}` : `${mk}${Gk.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         mk = BigInt(Math.floor(kk))
+       } else mk = kk;
+       const hk = mk < 0n ? -mk : mk,
+         ck = mk < 0n ? "-" : "",
+         xk = hk.toString();
+       if (xk.length <= Gk) return `${ck}${xk}`;
+       const Hk = 3 * Math.floor((xk.length - 1) / 3);
+       if (Hk < 3) return `${ck}${xk}`;
+ ... (11 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L548-L550` → after: `L1434-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1434-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1434-L1446) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L548-L550)

```diff
-       return EE.dataTransfer ? Array.prototype.some.call(EE.dataTransfer.types, (function(EE) {
-         return "Files" === EE || "application/x-moz-file" === EE
-       })) : !!EE.target && !!EE.target.files
+       const mk = Math.abs(kk),
+         Gk = kk < 0 ? "-" : "";
+       for (const {
+           threshold: Qk,
+           suffix: hk
+         }
+         of ck)
+         if (mk >= Qk) {
+           const kk = mk / Qk;
+           if (kk >= 1e3) return `${Gk}${mk.toExponential(2).replace("e+","e")}`;
+           let ck;
+           return ck = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${Gk}${ck}${hk}`
+         } return `${Gk}${mk}`
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L554-L564` → after: `L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1474) · [Before (L554-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L554-L564)

```diff
-       EE.preventDefault()
-     }
- 
-     function rE() {
-       for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
-       return function(EE) {
-         for (var XE = arguments.length, uE = new Array(XE > 1 ? XE - 1 : 0), OE = 1; OE < XE; OE++) uE[OE - 1] = arguments[OE];
-         return mE.some((function(mE) {
-           return !VE(EE) && mE && mE.apply(void 0, [EE].concat(uE)), VE(EE)
-         }))
-       }
+       return kk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L568` → after: `L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1478) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L568)

```diff
-       return "audio/*" === EE || "video/*" === EE || "image/*" === EE || "text/*" === EE || /\w+\/[-+.\w]+/g.test(EE)
+       return kk.replace(/\$/g, "\\$")
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L571-L572` → after: `L1482-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1482-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1482-L1485) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L571-L572)

```diff
-     function dE(EE) {
-       return /^.*\.[\w]+$/.test(EE)
+     function dk(kk, mk) {
+       Jk.lastIndex = mk;
+       const Gk = Jk.exec(kk);
+       return Gk.index + Gk[0].length
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L580-L586` → after: `L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1489) · [Before (L580-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L580-L586)

```diff
-       return function(EE) {
-         if (Array.isArray(EE)) return pm(EE)
-       }(EE) || function(EE) {
-         if ("undefined" !== typeof Symbol && null != EE[Symbol.iterator] || null != EE["@@iterator"]) return Array.from(EE)
-       }(EE) || Om(EE) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return (0, Qk.t)(kk, /\s+/g, (0, Qk.r)(".!?")).flatMap((kk => kk.split("\n")))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L590-L612` → after: `L1493-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1493-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1493-L1497) · [Before (L590-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L590-L612)

```diff
-       return function(EE) {
-         if (Array.isArray(EE)) return EE
-       }(EE) || function(EE, mE) {
-         var XE = null == EE ? null : "undefined" !== typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
-         if (null == XE) return;
-         var uE, OE, pE = [],
-           lE = !0,
-           UE = !1;
-         try {
-           for (XE = XE.call(EE); !(lE = (uE = XE.next()).done) && (pE.push(uE.value), !mE || pE.length !== mE); lE = !0);
-         } catch (DE) {
-           UE = !0, OE = DE
-         } finally {
-           try {
-             lE || null == XE.return || XE.return()
-           } finally {
- ... (7 more removed lines; see GitHub link above)
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk;
+       const Qk = [...kk.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((kk => kk.index)),
+         hk = Qk.filter((kk => kk < mk)),
+         ck = Qk.find((kk => kk >= Gk));
+       return [0 === hk.length ? 0 : hk.at(-1) + 1, void 0 === ck ? kk.length : ck + 1]
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L616-L620` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1501-L1502) · [Before (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L616-L620)

```diff
-       if (EE) {
-         if ("string" === typeof EE) return pm(EE, mE);
-         var XE = Object.prototype.toString.call(EE).slice(8, -1);
-         return "Object" === XE && EE.constructor && (XE = EE.constructor.name), "Map" === XE || "Set" === XE ? Array.from(EE) : "Arguments" === XE || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(XE) ? pm(EE, mE) : void 0
-       }
+       const Gk = kk.charCodeAt(mk - 1);
+       return kk.slice(0, mk > 0 && mk < kk.length && Gk >= 55296 && Gk <= 56319 ? mk - 1 : mk)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L624-L626` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1506) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L624-L626)

```diff
-       (null == mE || mE > EE.length) && (mE = EE.length);
-       for (var XE = 0, uE = new Array(mE); XE < mE; XE++) uE[XE] = EE[XE];
-       return uE
+       return `${mk}${kk.replace(/\\/g,"\\\\").split(mk).join(`\\${mk}`)}${mk}`
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L629-L637` → after: `L1509-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1509-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1509-L1510) · [Before (L629-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L629-L637)

```diff
-     function lm(EE, mE) {
-       var XE = Object.keys(EE);
-       if (Object.getOwnPropertySymbols) {
-         var uE = Object.getOwnPropertySymbols(EE);
-         mE && (uE = uE.filter((function(mE) {
-           return Object.getOwnPropertyDescriptor(EE, mE).enumerable
-         }))), XE.push.apply(XE, uE)
-       }
-       return XE
+     function ek(kk) {
+       return kk.charAt(0).toUpperCase() + kk.slice(1)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L641-L649` → after: `L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1514) · [Before (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L641-L649)

```diff
-       for (var mE = 1; mE < arguments.length; mE++) {
-         var XE = null != arguments[mE] ? arguments[mE] : {};
-         mE % 2 ? lm(Object(XE), !0).forEach((function(mE) {
-           Dm(EE, mE, XE[mE])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(EE, Object.getOwnPropertyDescriptors(XE)) : lm(Object(XE)).forEach((function(mE) {
-           Object.defineProperty(EE, mE, Object.getOwnPropertyDescriptor(XE, mE))
-         }))
-       }
-       return EE
+       return Math.round(kk).toLocaleString("en-US")
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L652-L658` → after: `L1517-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1517-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1517-L1518) · [Before (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L652-L658)

```diff
-     function Dm(EE, mE, XE) {
-       return mE in EE ? Object.defineProperty(EE, mE, {
-         value: XE,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : EE[mE] = XE, EE
+     function Uk(kk) {
+       return kk.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((kk => "" !== kk))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L662-L674` → after: `L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1523) · [Before (L662-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L662-L674)

```diff
-       if (null == EE) return {};
-       var XE, uE, OE = function(EE, mE) {
-         if (null == EE) return {};
-         var XE, uE, OE = {},
-           pE = Object.keys(EE);
-         for (uE = 0; uE < pE.length; uE++) XE = pE[uE], mE.indexOf(XE) >= 0 || (OE[XE] = EE[XE]);
-         return OE
-       }(EE, mE);
-       if (Object.getOwnPropertySymbols) {
-         var pE = Object.getOwnPropertySymbols(EE);
-         for (uE = 0; uE < pE.length; uE++) XE = pE[uE], mE.indexOf(XE) >= 0 || Object.prototype.propertyIsEnumerable.call(EE, XE) && (OE[XE] = EE[XE])
-       }
-       return OE
+       return Uk(kk).filter((kk => kk.length >= gk && !/\d/.test(kk))).map((kk => `${kk} ${mk}`))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L753-L1076` → after: `L1526-L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1526-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1526-L1527) · [Before (L753-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L753-L1076)

```diff
-     function Lm() {
-       var EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         mE = Um(Um({}, Im), EE),
-         XE = mE.accept,
-         OE = mE.disabled,
-         pE = mE.getFilesFromEvent,
-         lE = mE.maxSize,
-         UE = mE.minSize,
-         DE = mE.multiple,
-         qE = mE.maxFiles,
-         CE = mE.onDragEnter,
-         IE = mE.onDragLeave,
-         cE = mE.onDragOver,
-         LE = mE.onDrop,
-         ME = mE.onDropAccepted,
-         eE = mE.onDropRejected,
- ... (308 more removed lines; see GitHub link above)
+     function pk(kk) {
+       return kk.split(/[\s:_]+/).filter((kk => "" !== kk)).map(xk).join("[`:_\\s]+")
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1079-L1112` → after: `L1530-L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1530-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1530-L1531) · [Before (L1079-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L1079-L1112)

```diff
-     function Mm(EE, mE) {
-       switch (mE.type) {
-         case "focus":
-           return Um(Um({}, EE), {}, {
-             aK: !0
-           });
-         case "blur":
-           return Um(Um({}, EE), {}, {
-             aK: !1
-           });
-         case "openDialog":
-           return Um(Um({}, cm), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return Um(Um({}, EE), {}, {
- ... (18 more removed lines; see GitHub link above)
+     function qk(kk) {
+       return Uk(kk.split(".").pop())
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1115` → after: `L1534-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L1534-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/150.js#L1534-L1546) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/150.js#L1115)

```diff
-     function em() {}
+     function Ck(kk) {
+       return kk.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+     }
+ 
+     function Rk(kk) {
+       let mk = null;
+       return () => {
+         const Gk = mk ??= kk();
+         return Gk.catch((() => {
+           mk === Gk && (mk = null)
+         })), Gk
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/151.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/151.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L5-L42` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/151.js#L4-L14) · [Before (L5-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/151.js#L5-L42)

```diff
-   9290: function(EE, mE, XE) {
-     var uE;
-     ! function() {
-       var OE, pE = 1e9,
-         lE = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         UE = !0,
-         DE = "[DecimalError] ",
-         qE = DE + "Invalid argument: ",
-         CE = DE + "Exponent out of range: ",
-         IE = Math.floor,
- ... (22 more removed lines; see GitHub link above)
+   8016: (kk, mk) => {
+     mk.d = function(kk, mk) {
+       if (kk && mk) {
+         var Gk = Array.isArray(mk) ? mk : mk.split(","),
+           Qk = kk.name || "",
+           hk = (kk.type || "").toLowerCase(),
+           ck = hk.replace(/\/.*$/, "");
+         return Gk.some((function(kk) {
+           var mk = kk.trim().toLowerCase();
+           return "." === mk.charAt(0) ? Qk.toLowerCase().endsWith(mk) : mk.endsWith("/*") ? ck === mk.replace(/\/.*$/, "") : hk === mk
+         }))
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L45-L196` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/151.js#L27-L33) · [Before (L45-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/151.js#L45-L196)

```diff
-       function TE(EE) {
-         var mE, XE, uE, OE = EE.length - 1,
-           pE = "",
-           lE = EE[0];
-         if (OE > 0) {
-           for (pE += lE, mE = 1; mE < OE; mE++)(XE = 7 - (uE = EE[mE] + "").length) && (pE += jE(XE)), pE += uE;
-           (XE = 7 - (uE = (lE = EE[mE]) + "").length) && (pE += jE(XE))
-         } else if (0 === lE) return "0";
-         for (; lE % 10 === 0;) lE /= 10;
-         return pE + lE
-       }
-       PE.absoluteValue = PE.abs = function() {
-         var EE = new this.constructor(this);
-         return EE.s && (EE.s = 1), EE
-       }, PE.comparedTo = PE.cmp = function(EE) {
-         var mE, XE, uE, OE, pE = this;
- ... (136 more removed lines; see GitHub link above)
+     function xk(kk, mk, Gk, Qk) {
+       return new(Gk || (Gk = Promise))((function(hk, ck) {
+         function xk(kk) {
+           try {
+             Jk(Qk.next(kk))
+           } catch (mk) {
+             ck(mk)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L232-L253` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/151.js#L37-L41) · [Before (L232-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/151.js#L232-L253)

```diff
-         function XE(EE, mE, XE) {
-           for (var uE = 0; XE--;) EE[XE] -= uE, uE = EE[XE] < mE[XE] ? 1 : 0, EE[XE] = uE * ME + EE[XE] - mE[XE];
-           for (; !EE[0] && EE.length > 1;) EE.shift()
-         }
-         return function(uE, OE, pE, lE) {
-           var UE, qE, CE, IE, cE, LE, eE, AE, PE, oE, JE, TE, yE, bE, hE, jE, zE, QE, iE = uE.constructor,
-             sE = uE.s == OE.s ? 1 : -1,
-             RE = uE.d,
-             BE = OE.d;
-           if (!uE.s) return new iE(uE);
-           if (!OE.s) throw Error(DE + "Division by zero");
-           for (qE = uE.e - OE.e, zE = BE.length, hE = RE.length, AE = (eE = new iE(sE)).d = [], CE = 0; BE[CE] == (RE[CE] || 0);) ++CE;
-           if (BE[CE] > (RE[CE] || 0) && --qE, (TE = null == pE ? pE = iE.precision : lE ? pE + (HE(uE) - HE(OE)) + 1 : pE) < 0) return new iE(0);
-           if (TE = TE / 7 + 2 | 0, CE = 0, 1 == zE)
-             for (IE = 0, BE = BE[0], TE++;
-               (CE < hE || IE) && TE--; CE++) yE = IE * ME + (RE[CE] || 0), AE[CE] = yE / BE | 0, IE = yE % BE | 0;
- ... (6 more removed lines; see GitHub link above)
+         function Hk(kk) {
+           try {
+             Jk(Qk.throw(kk))
+           } catch (mk) {
+             ck(mk)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L259-L272` → after: `L45-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L45-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/151.js#L45-L49) · [Before (L259-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/151.js#L259-L272)

```diff
-       function bE(EE, mE) {
-         var XE, uE, pE, lE, DE, qE = 0,
-           IE = 0,
-           LE = EE.constructor,
-           ME = LE.precision;
-         if (HE(EE) > 16) throw Error(CE + HE(EE));
-         if (!EE.s) return new LE(OE);
-         for (null == mE ? (UE = !1, DE = ME) : DE = mE, lE = new LE(.03125); EE.abs().gte(.1);) EE = EE.times(lE), IE += 5;
-         for (DE += Math.log(cE(2, IE)) / Math.LN10 * 2 + 5 | 0, XE = uE = pE = new LE(OE), LE.precision = DE;;) {
-           if (uE = SE(uE.times(EE), DE), XE = XE.times(++qE), TE((lE = pE.plus(yE(uE, XE, DE))).d).slice(0, DE) === TE(pE.d).slice(0, DE)) {
-             for (; IE--;) pE = SE(pE.times(pE), DE);
-             return LE.precision = ME, null == mE ? (UE = !0, SE(pE, ME)) : pE
-           }
-           pE = lE
+         function Jk(kk) {
+           var mk;
+           kk.done ? hk(kk.value) : (mk = kk.value, mk instanceof Gk ? mk : new Gk((function(kk) {
+             kk(mk)
+           }))).then(xk, Hk)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L274-L279` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/151.js#L51-L53) · [Before (L274-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/151.js#L274-L279)

```diff
-       }
- 
-       function HE(EE) {
-         for (var mE = 7 * EE.e, XE = EE.d[0]; XE >= 10; XE /= 10) mE++;
-         return mE
-       }
+         Jk((Qk = Qk.apply(kk, mk || [])).next())
+       }))
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L281-L284` → after: `L55-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L55-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/151.js#L55-L71) · [Before (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/151.js#L281-L284)

```diff
-       function hE(EE, mE, XE) {
-         if (mE > EE.LN10.sd()) throw UE = !0, XE && (EE.precision = XE), Error(DE + "LN10 precision limit exceeded");
-         return SE(new EE(EE.LN10), mE)
-       }
+     function Hk(kk, mk) {
+       var Gk, Qk, hk, ck, xk = {
+         label: 0,
+         sent: function() {
+           if (1 & hk[0]) throw hk[1];
+           return hk[1]
+         },
+         trys: [],
+         ops: []
+       };
+       return ck = {
+         next: Hk(0),
+         throw: Hk(1),
+         return: Hk(2)
+       }, "function" === typeof Symbol && (ck[Symbol.iterator] = function() {
+         return this
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L287-L304` → after: `L74-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L74-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/151.js#L74-L126) · [Before (L287-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/151.js#L287-L304)

```diff
-         for (var mE = ""; EE--;) mE += "0";
-         return mE
-       }
- 
-       function zE(EE, mE) {
-         var XE, uE, pE, lE, qE, CE, IE, cE, LE, ME = 1,
-           eE = EE,
-           AE = eE.d,
-           PE = eE.constructor,
-           oE = PE.precision;
-         if (eE.s < 1) throw Error(DE + (eE.s ? "NaN" : "-Infinity"));
-         if (eE.eq(OE)) return new PE(0);
-         if (null == mE ? (UE = !1, cE = oE) : cE = mE, eE.eq(10)) return null == mE && (UE = !0), hE(PE, cE);
-         if (cE += 10, PE.precision = cE, uE = (XE = TE(AE)).charAt(0), lE = HE(eE), !(Math.abs(lE) < 15e14)) return IE = hE(PE, cE + 2, oE).times(lE + ""), eE = zE(new PE(uE + "." + XE.slice(1)), cE - 10).plus(IE), PE.precision = oE, null == mE ? (UE = !0, SE(eE, oE)) : eE;
-         for (; uE < 7 && 1 != uE || 1 == uE && XE.charAt(1) > 3;) uE = (XE = TE((eE = eE.times(EE)).d)).charAt(0), ME++;
-         for (lE = HE(eE), uE > 1 ? (eE = new PE("0." + XE), lE++) : eE = new PE(uE + "." + XE.slice(1)), CE = qE = eE = yE(eE.minus(OE), eE.plus(OE), cE), LE = SE(eE.times(eE), cE), pE = 3;;) {
- ... (2 more removed lines; see GitHub link above)
+         return function(Jk) {
+           return function(Hk) {
+             if (Gk) throw new TypeError("Generator is already executing.");
+             for (; ck && (ck = 0, Hk[0] && (xk = 0)), xk;) try {
+               if (Gk = 1, Qk && (hk = 2 & Hk[0] ? Qk.return : Hk[0] ? Qk.throw || ((hk = Qk.return) && hk.call(Qk), 0) : Qk.next) && !(hk = hk.call(Qk, Hk[1])).done) return hk;
+               switch (Qk = 0, hk && (Hk = [2 & Hk[0], hk.value]), Hk[0]) {
+                 case 0:
+                 case 1:
+                   hk = Hk;
+                   break;
+                 case 4:
+                   return xk.label++, {
+                     value: Hk[1],
+                     done: !1
+                   };
+                 case 5:
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L308-L330` → after: `L132-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L132-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/151.js#L132-L142) · [Before (L308-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/151.js#L308-L330)

```diff
-       function QE(EE, mE) {
-         var XE, uE, OE;
-         for ((XE = mE.indexOf(".")) > -1 && (mE = mE.replace(".", "")), (uE = mE.search(/e/i)) > 0 ? (XE < 0 && (XE = uE), XE += +mE.slice(uE + 1), mE = mE.substring(0, uE)) : XE < 0 && (XE = mE.length), uE = 0; 48 === mE.charCodeAt(uE);) ++uE;
-         for (OE = mE.length; 48 === mE.charCodeAt(OE - 1);) --OE;
-         if (mE = mE.slice(uE, OE)) {
-           if (OE -= uE, XE = XE - uE - 1, EE.e = IE(XE / 7), EE.d = [], uE = (XE + 1) % 7, XE < 0 && (uE += 7), uE < OE) {
-             for (uE && EE.d.push(+mE.slice(0, uE)), OE -= 7; uE < OE;) EE.d.push(+mE.slice(uE, uE += 7));
-             uE = 7 - (mE = mE.slice(uE)).length
-           } else uE -= OE;
-           for (; uE--;) mE += "0";
-           if (EE.d.push(+mE), UE && (EE.e > AE || EE.e < -AE)) throw Error(CE + XE)
-         } else EE.s = 0, EE.e = 0, EE.d = [0];
-         return EE
-       }
- 
-       function SE(EE, mE, XE) {
- ... (7 more removed lines; see GitHub link above)
+     function Jk(kk, mk) {
+       var Gk = "function" === typeof Symbol && kk[Symbol.iterator];
+       if (!Gk) return kk;
+       var Qk, hk, ck = Gk.call(kk),
+         xk = [];
+       try {
+         for (;
+           (void 0 === mk || mk-- > 0) && !(Qk = ck.next()).done;) xk.push(Qk.value)
+       } catch (Hk) {
+         hk = {
+           error: Hk
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L332-L345` → after: `L144-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L144-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/151.js#L144-L242) · [Before (L332-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/151.js#L332-L345)

```diff
-         if (void 0 !== XE && (DE = LE / (pE = cE(10, lE - OE - 1)) % 10 | 0, qE = mE < 0 || void 0 !== PE[eE + 1] || LE % pE, qE = XE < 4 ? (DE || qE) && (0 == XE || XE == (EE.s < 0 ? 3 : 2)) : DE > 5 || 5 == DE && (4 == XE || qE || 6 == XE && (uE > 0 ? OE > 0 ? LE / cE(10, lE -  … [truncated]
-         if (0 == uE ? (PE.length = eE, pE = 1, eE--) : (PE.length = eE + 1, pE = cE(10, 7 - uE), PE[eE] = OE > 0 ? (LE / cE(10, lE - OE) % cE(10, OE) | 0) * pE : 0), qE)
-           for (;;) {
-             if (0 == eE) {
-               (PE[0] += pE) == ME && (PE[0] = 1, ++EE.e);
-               break
-             }
-             if (PE[eE] += pE, PE[eE] != ME) break;
-             PE[eE--] = 0, pE = 1
-           }
-         for (uE = PE.length; 0 === PE[--uE];) PE.pop();
-         if (UE && (EE.e > AE || EE.e < -AE)) throw Error(CE + HE(EE));
-         return EE
-       }
+       } finally {
+         try {
+           Qk && !Qk.done && (Gk = ck.return) && Gk.call(ck)
+         } finally {
+           if (hk) throw hk.error
+         }
+       }
+       return xk
+     }
+ 
+     function dk(kk, mk, Gk) {
+       if (Gk || 2 === arguments.length)
+         for (var Qk, hk = 0, ck = mk.length; hk < ck; hk++) !Qk && hk in mk || (Qk || (Qk = Array.prototype.slice.call(mk, 0, hk)), Qk[hk] = mk[hk]);
+       return kk.concat(Qk || Array.prototype.slice.call(mk))
+     }
+     Object.create;
+ ... (83 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L347-L367` → after: `L244-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L244-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/151.js#L244-L255) · [Before (L347-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/151.js#L347-L367)

```diff
-       function iE(EE, mE) {
-         var XE, uE, OE, pE, lE, DE, qE, CE, IE, cE, LE = EE.constructor,
-           eE = LE.precision;
-         if (!EE.s || !mE.s) return mE.s ? mE.s = -mE.s : mE = new LE(EE), UE ? SE(mE, eE) : mE;
-         if (qE = EE.d, cE = mE.d, uE = mE.e, CE = EE.e, qE = qE.slice(), lE = CE - uE) {
-           for ((IE = lE < 0) ? (XE = qE, lE = -lE, DE = cE.length) : (XE = cE, uE = CE, DE = qE.length), lE > (OE = Math.max(Math.ceil(eE / 7), DE) + 2) && (lE = OE, XE.length = 1), XE.reverse(), OE = lE; OE--;) XE.push(0);
-           XE.reverse()
-         } else {
-           for ((IE = (OE = qE.length) < (DE = cE.length)) && (DE = OE), OE = 0; OE < DE; OE++)
-             if (qE[OE] != cE[OE]) {
-               IE = qE[OE] < cE[OE];
-               break
-             } lE = 0
-         }
-         for (IE && (XE = qE, qE = cE, cE = XE, mE.s = -mE.s), DE = qE.length, OE = cE.length - DE; OE > 0; --OE) qE[DE++] = 0;
-         for (OE = cE.length; OE > lE;) {
- ... (5 more removed lines; see GitHub link above)
+     function jk(kk, mk) {
+       var Gk = function(kk) {
+         var mk = kk.name;
+         if (mk && -1 !== mk.lastIndexOf(".") && !kk.type) {
+           var Gk = mk.split(".").pop().toLowerCase(),
+             Qk = Zk.get(Gk);
+           Qk && Object.defineProperty(kk, "type", {
+             value: Qk,
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
+           })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L369-L371` → after: `L257-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L257-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/151.js#L257-L266) · [Before (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/151.js#L369-L371)

```diff
-         for (; 0 === qE[--DE];) qE.pop();
-         for (; 0 === qE[0]; qE.shift()) --uE;
-         return qE[0] ? (mE.d = qE, mE.e = uE, UE ? SE(mE, eE) : mE) : new LE(0)
+         return kk
+       }(kk);
+       if ("string" !== typeof Gk.path) {
+         var Qk = kk.webkitRelativePath;
+         Object.defineProperty(Gk, "path", {
+           value: "string" === typeof mk ? mk : "string" === typeof Qk && Qk.length > 0 ? Qk : kk.name,
+           writable: !1,
+           configurable: !1,
+           enumerable: !0
+         })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L374-L379` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/151.js#L272-L274) · [Before (L374-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/151.js#L374-L379)

```diff
-       function sE(EE, mE, XE) {
-         var uE, OE = HE(EE),
-           pE = TE(EE.d),
-           lE = pE.length;
-         return mE ? (XE && (uE = XE - lE) > 0 ? pE = pE.charAt(0) + "." + pE.slice(1) + jE(uE) : lE > 1 && (pE = pE.charAt(0) + "." + pE.slice(1)), pE = pE + (OE < 0 ? "e" : "e+") + OE) : OE < 0 ? (pE = "0." + jE(-OE - 1) + pE, XE && (uE = XE - lE) > 0 && (pE += jE(uE))) : OE >=  … [truncated]
-       }
+     function nk(kk) {
+       return "object" === typeof kk && null !== kk
+     }
```
