# Changed — Bundle Modifications Report (Part 029 / 092)

- **Updated at**: `2026-12-23T00:28 JST`
- **Part**: `29 / 92` (**293** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 028](part-028.md) · [Part 030 →](part-030.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 26. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L410-L418` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L224) · [Before (L410-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L410-L418)

```diff
-       let mE;
-       if (EE >= DE[lE]) mE = lE + Math.floor((EE - DE[lE]) / pE);
-       else
-         for (mE = 1; DE[mE + 1] <= EE;) mE++;
-       return {
-         level: mE,
-         xpIntoLevel: EE - CE(mE),
-         xpForNextLevel: qE(mE)
-       }
+       return cm(kk, jk.e.DevOnly)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L442-L448` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L228) · [Before (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L442-L448)

```diff
-       return LE[function(EE) {
-         var mE;
-         return (null !== (mE = cE.findLast((mE => {
-           let [, XE] = mE;
-           return EE >= XE
-         }))) && void 0 !== mE ? mE : cE[0])[0]
-       }(EE)]
+       return !cm(kk, jk.e.HiddenByDefault) && void 0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L471-L485` → after: `L231-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L231-L234) · [Before (L471-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L471-L485)

```diff
-     function cE() {
-       return {
-         unlocks: (0, uE.j)(),
-         claims: (0, uE.j)(),
-         counters: (0, uE.j)(),
-         modesPlayed: [],
-         showcase: [],
-         showcaseChosenAt: 0,
-         creatorGames: [],
-         seeds: (0, uE.j)(),
-         companions: (0, uE.j)(),
-         announcedOutOfGame: [],
-         schema: IE,
-         unknownFields: (0, uE.j)()
-       }
+     function Zm(kk, mk, Gk, Qk) {
+       var hk;
+       const ck = null !== (hk = Ok(kk)) && void 0 !== hk ? hk : 0;
+       return 0 !== (ck & jk.e.DisabledInPublicLobbies) && mk || 0 !== (ck & jk.e.DisabledInProduction) && !0 || !Gk || !Qk && 0 !== (ck & jk.e.DevOnly)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L488-L494` → after: `L238-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L238-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L238-L252) · [Before (L488-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L488-L494)

```diff
-     function LE(EE) {
-       const mE = new Set(EE.filter((EE => {
-           var mE;
-           return "string" === typeof EE && (null === (mE = (0, OE.f)(EE)) || void 0 === mE ? void 0 : mE.scope) === pE.bb
-         }))),
-         XE = lE.e.filter((EE => mE.has(EE)));
-       return [...new Set([...XE, ...mE])].slice(0, CE)
+     function Mm() {
+       if (null === jm) {
+         const kk = Hk.split(jk.u),
+           mk = new Map,
+           Gk = new jk.y(xk);
+         let Qk = 0,
+           hk = 0;
+         for (; !Gk.done;) {
+           Qk += (0, jk.Q)(Gk.next());
+           const ck = Gk.next();
+           mk.set(Qk, Object.freeze(kk.slice(hk, hk + ck))), hk += ck
+         }
+         jm = mk
+       }
+       return jm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/289.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/289.js#L2)

```diff
- export const ids = [287, 289];
+ export const ids = [289];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L7)

```diff
-   43940: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       GameAchievementsPanel: () => sE,
-       default: () => iE
+   41465: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Pk,
+       e: () => Lk,
+       g: () => Ik
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L9-L29` → after: `L10-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L10-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/289.js#L10-L188) · [Before (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/289.js#L9-L29)

```diff
-     XE(41524);
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(1362),
-       UE = XE(41542),
-       DE = XE(43962),
-       qE = XE(1530),
-       CE = XE(43949),
-       IE = XE(1607),
-       cE = XE(1991),
-       LE = XE(1897),
-       ME = XE(43976),
-       eE = XE(44002),
-       AE = (XE(44007), XE(4444)),
-       PE = XE(41536),
- ... (5 more removed lines; see GitHub link above)
+     var Qk = Gk(41450),
+       hk = Gk(6444),
+       ck = Gk(41471),
+       xk = Gk(6449);
+     const Hk = new(Gk(41477).b)(new URL(Gk.p + Gk.u(43), Gk.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var Jk = Gk(1104),
+       dk = Gk(110);
+     const Zk = 3e4,
+       jk = 1e4;
+     let Mk = null,
+       nk = !1,
+       ek = 0;
+     const Xk = new Map;
+ ... (163 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L33-L34` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/289.js#L192-L193) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/289.js#L33-L34)

```diff
-         view: mE,
-         className: XE
+         width: mk,
+         height: Gk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L37-L162` → after: `L207-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L207-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/289.js#L207-L236) · [Before (L37-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/289.js#L37-L162)

```diff
-         t: uE
-       } = (0, qE.F)(), OE = (0, yE.r)(uE, mE);
-       return null !== OE && (0, bE.jsx)("span", {
-         className: pE()("AchievementProgressNote", XE),
-         title: uE("achievements:progressLimitDetail"),
-         children: OE
-       })
-     }
-     var hE = XE(44028);
- 
-     function jE(EE) {
-       let {
-         view: mE,
-         context: XE
-       } = EE;
-       const {
- ... (110 more removed lines; see GitHub link above)
+         canvas: Gk,
+         x: Qk,
+         width: hk,
+         y: xk,
+         height: Hk
+       } = kk, Jk = document.createElement("canvas");
+       Jk.width = mk.width, Jk.height = mk.height;
+       const dk = Jk.getContext("2d", {
+         willReadFrequently: !0
+       });
+       return dk ? (dk.drawImage(Gk, Qk, xk, hk, Hk, 0, 0, Jk.width, Jk.height), (0, ck.d)(dk.getImageData(0, 0, Jk.width, Jk.height).data) ? Jk.toDataURL("image/webp", .85) : null) : null
+     }
+   },
+   41471: (kk, mk, Gk) => {
+     function Qk(kk) {
+       for (let mk = 3; mk < kk.length; mk += 4)
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L166-L259` → after: `L240-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L240-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/289.js#L240-L392) · [Before (L166-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/289.js#L166-L259)

```diff
-       let {
-         gameNameWithVariation: XE,
-         inEventPanel: uE
-       } = EE;
-       const OE = function(EE) {
-           var mE;
-           return null !== (mE = UE.h.getAchievementSetsForGame((0, lE.g)(EE, !0))[0]) && void 0 !== mE ? mE : null
-         }(XE),
-         pE = (0, QE.usePlayerAchievements)(OE && {
-           achScope: OE.scope
-         }),
-         qE = "loaded" === pE.status ? pE.response : null;
-       return OE && null !== (null === qE || void 0 === qE ? void 0 : qE.achView) && (0, DE.h)(null !== (mE = null === qE || void 0 === qE ? void 0 : qE.achReleasedScopes) && void 0 !== mE ? mE : DE.d.releasedSets, OE.scope) ? (0, bE.jsx)(sE, {
-         set: OE,
-         response: qE,
-         inEventPanel: uE
- ... (78 more removed lines; see GitHub link above)
+       return {
+         ...hk.e.store,
+         yaw: hk.e.store.yaw + (null !== (mk = Qk.c[kk].previewYaw) && void 0 !== mk ? mk : 0)
+       }
+     }
+ 
+     function xk(kk, mk) {
+       kk instanceof Promise ? kk.then(mk).catch((kk => {
+         console.error("Couldn't open the preview", kk)
+       })) : mk(kk)
+     }
+     class Hk {
+       constructor(kk) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, xk(kk, (kk => {
+           this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
+         }))
+ ... (137 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L262` → after: `L395-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L395-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/289.js#L395-L557) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/289.js#L262)

```diff
-   38971: (EE, mE, XE) => {
+   39215: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Qk.c,
+       f: () => ck,
+       g: () => Qk.d
+     });
+     var Qk = Gk(39223);
+     class hk {
+       constructor() {
+         this.client = "wasm"
+       }
+       open(kk) {
+         return Gk.e(228).then((() => Gk(13108))).then((kk => kk.loadWasmPreviews())).then((() => {
+           const mk = Qk.d.hostNow();
+           if (mk === this) throw new Error("the wasm client's previews set no host");
+           return kk(mk)
+ ... (147 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L266` → after: `L561-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L561-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/289.js#L561-L637) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/289.js#L266)

```diff
-     const uE = 10
+     const Qk = {
+       wait: function(kk) {
+         return new Promise((mk => {
+           setTimeout(mk, kk)
+         }))
+       },
+       stallMs: 2e4
+     };
+     class hk {
+       constructor(kk) {
+         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qk;
+         this.url = kk, this.options = mk, this.timing = Gk, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = kk
+       }
+       ready() {
+         if (null === this.fetched) {
+ ... (61 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/290.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/290.js#L2)

```diff
- export const ids = [287, 290];
+ export const ids = [290];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4-L166` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/290.js#L4-L166)

```diff
-   44085: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => eE,
-       d: () => LE
-     });
-     XE(44007);
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(1530),
-       UE = XE(1607),
-       DE = XE(41536),
-       qE = XE(44002),
-       CE = XE(41565),
-       IE = XE(44088),
-       cE = XE(1412);
- ... (147 more removed lines; see GitHub link above)
+   42047: (kk, mk, Gk) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L170-L209` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/290.js#L8-L26) · [Before (L170-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/290.js#L170-L209)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(1530),
-       lE = XE(1412);
- 
-     function UE(EE) {
-       let {
-         value: mE,
-         target: XE,
-         compact: uE = !1
-       } = EE;
-       const {
-         t: UE,
-         selectedLanguage: DE
-       } = (0, pE.F)(), qE = UE("achievements:progress", {
-         value: mE.toLocaleString(DE.code),
- ... (24 more removed lines; see GitHub link above)
+     var Qk = Gk(68),
+       hk = Gk(5760);
+ 
+     function ck(kk, mk, Gk) {
+       const ck = (0, Qk.useRef)(null),
+         {
+           width: xk,
+           height: Hk
+         } = (0, hk.b)(kk);
+       (0, Qk.useEffect)((() => {
+         const Gk = mk(kk.current);
+         return ck.current = Gk, () => {
+           Gk.close(), ck.current = null
+         }
+       }), [kk, mk]), (0, Qk.useEffect)((() => {
+         xk <= 0 || Hk <= 0 || ck.current.resize(xk, Hk)
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L212-L599` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/290.js#L29) · [Before (L212-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/290.js#L212-L599)

```diff
-   53972: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => wE
-     });
-     var uE = XE(86),
-       OE = XE(452),
-       pE = XE(25),
-       lE = XE(1394),
-       UE = XE(1401),
-       DE = XE(43983),
-       qE = XE(2219),
-       CE = XE(43988);
- 
-     function IE(EE) {
-       switch (EE.kind) {
-         case "unlock":
- ... (372 more removed lines; see GitHub link above)
+   42033: (kk, mk, Gk) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L603-L606` → after: `L33-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L33-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/290.js#L33-L94) · [Before (L603-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/290.js#L603-L606)

```diff
-       h: () => LE
-     });
-     var uE = XE(86),
-       OE = XE(43983);
+       j: () => Jk
+     });
+     var Qk = Gk(42040),
+       hk = Gk(42037);
+ 
+     function ck(kk, mk) {
+       let [Gk, Qk, hk] = kk;
+       return [0, .5, 1].map((kk => ({
+         timeFraction: kk,
+         rotation: {
+           Nc: "catmull-rom-spline",
+           point: [Gk, Qk, hk + (.5 === kk ? mk : 0)]
+         }
+       })))
+     }
+ 
+ ... (46 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L610` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/290.js#L303-L304) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/290.js#L610)

```diff
-         achRarities: mE
+         players: mk,
+         className: Gk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L612-L735` → after: `L306-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L306-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/290.js#L306-L312) · [Before (L612-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/290.js#L612-L735)

```diff
-       return new Map(Object.entries(mE).map((EE => {
-         let [mE, {
-           achPercent: XE,
-           achTier: uE
-         }] = EE;
-         return [mE, {
-           percent: XE,
-           tier: uE
-         }]
-       })))
-     }
-     var lE = XE(2032),
-       UE = XE(1448),
-       DE = XE(25);
- 
-     function qE() {
- ... (108 more removed lines; see GitHub link above)
+       const hk = (0, Qk.useRef)(null),
+         Zk = (0, Qk.useMemo)((() => mk.map((kk => {
+           let {
+             cosmetics: mk,
+             size: Gk,
+             heldGun: Qk
+           } = kk;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L737-L746` → after: `L314-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/290.js#L314-L317) · [Before (L737-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/290.js#L737-L746)

```diff
-             key: XE,
-             scope: pE,
-             id: mE.id,
-             title: mE.title,
-             description: mE.description,
-             unlockedAt: OE,
-             progress: null === OE && void 0 !== mE.target ? {
-               value: Math.min(lE, mE.target),
-               target: mE.target
-             } : null
+             cosmetics: mk,
+             size: Gk,
+             eD: Qk.name,
+             animation: Qk.aimed ? Hk.d : Hk.g
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L748-L785` → after: `L319-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L319-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/290.js#L319-L346) · [Before (L748-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/290.js#L748-L785)

```diff
-         }));
-         XE.push({
-           scope: pE,
-           name: lE,
-           current: !0,
-           unlocked: OE(EE, pE),
-           total: UE.length,
-           achievements: [...UE.filter((EE => null !== EE.unlockedAt)), ...UE.filter((EE => null === EE.unlockedAt))]
-         })
-       }
-       for (const uE of EE.creatorGames) uE.scope !== (null === mE || void 0 === mE ? void 0 : mE.game.scope) && XE.push({
-         scope: uE.scope,
-         name: uE.name,
-         current: !1,
-         unlocked: OE(EE, uE.scope),
-         total: null,
- ... (22 more removed lines; see GitHub link above)
+         }))), [mk]),
+         jk = function(kk) {
+           const [mk, Gk] = (0, Qk.useState)([]);
+           return (0, Qk.useEffect)((() => {
+             Gk(kk.map((() => !1)));
+             const mk = kk.map(((kk, mk) => {
+               let {
+                 showAfterMs: Qk
+               } = kk;
+               return window.setTimeout((() => {
+                 Gk((kk => kk.map(((kk, Gk) => kk || Gk === mk))))
+               }), Qk)
+             }));
+             return () => {
+               for (const kk of mk) window.clearTimeout(kk)
+             }
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/291.js#L4)

```diff
-   39099: (EE, mE, XE) => {
+   68010: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       MobPreview: () => jk
+     });
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(42047),
+       Hk = Gk(39215),
+       Jk = Gk(42033),
+       dk = Gk(1322);
+ 
+     function Zk(kk) {
+       return Hk.g.openMob(kk)
+     }
+     const jk = (0, Qk.memo)((function(kk) {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L6-L27` → after: `L40-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/291.js#L40-L60) · [Before (L6-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/291.js#L6-L27)

```diff
-       e: () => OE,
-       h: () => pE
-     });
-     var uE = XE(6316);
- 
-     function OE() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const EE = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const mE = new BroadcastChannel(uE.h);
-         mE.postMessage({
-           stored: EE
-         }), mE.close()
-       } catch {
-         return null
-       }
- ... (6 more removed lines; see GitHub link above)
+       b: () => ck
+     });
+     var Qk = Gk(68),
+       hk = Gk(5760);
+ 
+     function ck(kk, mk, Gk) {
+       const ck = (0, Qk.useRef)(null),
+         {
+           width: xk,
+           height: Hk
+         } = (0, hk.b)(kk);
+       (0, Qk.useEffect)((() => {
+         const Gk = mk(kk.current);
+         return ck.current = Gk, () => {
+           Gk.close(), ck.current = null
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L30` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/291.js#L63) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/291.js#L30)

```diff
-   39092: (EE, mE, XE) => {
+   42033: (kk, mk, Gk) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L33-L48` → after: `L66-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L66-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/291.js#L66-L128) · [Before (L33-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/291.js#L33-L48)

```diff
-       f: () => OE,
-       g: () => pE
-     });
-     var uE = XE(6316);
-     async function OE(EE, mE, XE) {
-       let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const pE = lE(await EE.getItem(uE.e, mE));
-       if (null === pE || OE()) return null;
-       const UE = await EE.getItem(uE.g, mE);
-       return OE() ? null : (await async function(EE) {
-         await Promise.all([EE.removeItem(uE.e), EE.removeItem(uE.g)])
-       }(EE).catch(XE), {
-         pack: pE,
-         source: "string" === typeof UE ? UE : null
-       })
-     }
+       g: () => jk,
+       j: () => Jk
+     });
+     var Qk = Gk(42040),
+       hk = Gk(42037);
+ 
+     function ck(kk, mk) {
+       let [Gk, Qk, hk] = kk;
+       return [0, .5, 1].map((kk => ({
+         timeFraction: kk,
+         rotation: {
+           Nc: "catmull-rom-spline",
+           point: [Gk, Qk, hk + (.5 === kk ? mk : 0)]
+         }
+       })))
+     }
+ ... (47 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L51-L117` → after: `L131-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/291.js#L131-L135) · [Before (L51-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/291.js#L51-L117)

```diff
-       return (0, uE.n)() ? Promise.resolve(null) : OE(EE, !1, (EE => {
-         console.error("Error removing temporary texture pack: ", EE)
-       }), uE.n)
-     }
- 
-     function lE(EE) {
-       if ("object" !== typeof EE || null === EE) return null;
-       const mE = EE.metaData;
-       return "object" !== typeof mE || null === mE || "string" !== typeof mE.id ? null : EE
-     }
-   },
-   54818: (EE, mE, XE) => {
-     function uE(EE) {
-       return null === EE.gameSource ? "player" : "customGame"
-     }
-     XE.d(mE, {
- ... (51 more removed lines; see GitHub link above)
+       var mk;
+       return {
+         ...hk.e.store,
+         yaw: hk.e.store.yaw + (null !== (mk = Qk.c[kk].previewYaw) && void 0 !== mk ? mk : 0)
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L121-L182` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/291.js#L139-L142) · [Before (L121-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/291.js#L121-L182)

```diff
-       if (null === EE || "player" === mE || !ME(EE)) return EE;
-       const XE = {
-         ...EE
-       };
-       return EE.textureOverrides && (XE.textureOverrides = PE(EE.textureOverrides, pE, "texture")), EE.modelOverrides && (XE.modelOverrides = PE(EE.modelOverrides, pE, "model")), EE.skyBoxes && (XE.skyBoxes = PE(EE.skyBoxes, lE, "sky")), EE.customCss && (XE.customCss = function(E … [truncated]
-         const mE = EE => PE(EE, (EE => "string" === typeof EE && !LE(EE)), "CSS"),
-           {
-             fontFaces: XE,
-             classStyles: uE
-           } = AE(EE) ? EE : {},
-           OE = {};
-         for (const [pE, lE] of Object.entries(AE(uE) ? uE : {})) OE[pE] = mE(lE);
-         return {
-           fontFaces: (Array.isArray(XE) ? XE : []).map(mE),
-           classStyles: OE
-         }
- ... (46 more removed lines; see GitHub link above)
+       kk instanceof Promise ? kk.then(mk).catch((kk => {
+         console.error("Couldn't open the preview", kk)
+       })) : mk(kk)
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L185-L190` → after: `L145-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L145-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/291.js#L145-L261) · [Before (L185-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/291.js#L185-L190)

```diff
-         this.host = EE, this.ready = void 0, this.state = LE, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
-       }
-       readyWithin(EE) {
-         return Promise.race([this.ready, new Promise((mE => {
-           setTimeout(mE, EE)
-         }))])
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, xk(kk, (kk => {
+           this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
+         }))
+       }
+       show(kk) {
+         var mk;
+         this.view = kk, null === (mk = this.opened) || void 0 === mk || mk.show(kk)
+       }
+       resize(kk, mk) {
+         var Gk;
+         this.size = {
+           width: kk,
+           height: mk
+         }, null === (Gk = this.opened) || void 0 === Gk || Gk.resize(kk, mk)
+       }
+       close() {
+ ... (101 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L193-L198` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L264-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/291.js#L264-L266) · [Before (L193-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/291.js#L193-L198)

```diff
-         return this.state
-       }
-       playerState() {
-         return {
-           pack: this.playerPack,
-           gameSource: null
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L200-L347` → after: `L268-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L268-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/291.js#L268-L302) · [Before (L200-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/291.js#L200-L347)

```diff
-       }
-       onPlayerPackChange(EE) {
-         return this.ownListeners.add(EE), () => {
-           this.ownListeners.delete(EE)
-         }
-       }
-       isUsingCustomGameTexturePack(EE) {
-         return (0, IE.f)(this.state, EE)
-       }
-       setGamePackConfirm(EE) {
-         this.confirmGamePack = EE
-       }
-       subscribe(EE) {
-         return this.listeners.set(EE, null), this.ready.then((() => {
-           this.deliver(EE)
-         })), () => {
- ... (132 more removed lines; see GitHub link above)
+         return this.host
+       }
+       openMob(kk) {
+         return new Hk(this.current().openMob(kk))
+       }
+       openPet(kk) {
+         return new Hk(this.current().openPet(kk))
+       }
+       openMobLineup(kk) {
+         return new Hk(this.current().openMobLineup(kk))
+       }
+       client() {
+         return this.current().client
+       }
+       openCharacter(kk, mk) {
+         return new Jk(this.current().openCharacter(kk, mk))
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L350-L430` → after: `L305-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L305-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/291.js#L305-L315) · [Before (L350-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/291.js#L350-L430)

```diff
-       takeStoredOwn(EE) {
-         if (this.playerPicked || this.KL) return;
-         if (this.ownChanges++, this.setOwn(PE(EE)), this.onGamePack) return;
-         const mE = {
-           pack: this.playerPack,
-           gameSource: null
-         };
-         0 === this.changes ? this.state = mE : this.change(mE, !1)
-       }
-       async update() {
-         const EE = this.playerPack,
-           mE = null === EE || void 0 === EE ? void 0 : EE.metaData.id;
-         if (!EE || !mE || !this.host.fetchLatest || mE === OE.e || mE === OE.q.CUSTOM) return;
-         const XE = OE.s[mE];
-         if (void 0 === XE || EE.metaData.version >= XE) return;
-         let uE;
- ... (65 more removed lines; see GitHub link above)
+       openMob(kk) {
+         return this.open((mk => mk.openMob(kk)))
+       }
+       openPet(kk) {
+         return this.open((mk => mk.openPet(kk)))
+       }
+       openMobLineup(kk) {
+         return this.open((mk => mk.openMobLineup(kk)))
+       }
+       openCharacter(kk, mk) {
+         return this.open((Gk => Gk.openCharacter(kk, mk)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L435-L458` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/291.js#L320-L322) · [Before (L435-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/291.js#L435-L458)

```diff
-       return null === EE || EE.metaData.id === OE.e
-     }
- 
-     function PE(EE) {
-       const mE = (0, DE.d)(EE);
-       return AE(mE) ? null : mE
-     }
-     async function oE(EE) {
-       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pE.b;
-       if (null === EE.pack) return null;
-       const {
-         packAssets: uE
-       } = await XE.e(61).then((() => XE(65451)));
-       return uE(EE, mE)
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+       return Qk.d.openMobLineup(kk)
+     }
+     Qk.d.setDefaultHost((() => new hk))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/292.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/292.js#L4)

```diff
-   39104: (EE, mE, XE) => {
+   41992: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/292.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/292.js#L6-L9)

```diff
-       packDisplayName: () => eE,
-       packModelMessage: () => AE,
-       packModelSummary: () => oE,
-       refusedPackModels: () => PE
+       default: () => Hm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L11-L25` → after: `L8-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L8-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L164) · [Before (L11-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/292.js#L11-L25)

```diff
-     var uE = XE(6243),
-       OE = XE(6247);
-     const pE = "DRACO",
-       lE = 0,
-       UE = 1,
-       DE = 0,
-       qE = 1,
-       CE = 32768;
- 
-     function IE(EE) {
-       const mE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
-       let XE = 0;
-       const uE = () => {
-           if (XE >= EE.byteLength) throw new RangeError("past the stream");
-           return EE[XE++]
+     var Qk = Gk(68),
+       hk = Gk(1991);
+     const ck = "newPlayerDeal",
+       xk = 36e5,
+       Hk = [4, 12, 20, 20, 30];
+     const Jk = 12 * xk;
+ 
+     function dk(kk) {
+       return kk - Jk
+     }
+ 
+     function Zk(kk, mk, Gk) {
+       const Qk = dk(Gk);
+       return mk >= Qk && mk < Gk && (null === kk.lastShownAt || kk.lastShownAt < Qk)
+     }
+ 
+ ... (141 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L27-L36` → after: `L166-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L166-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/292.js#L166-L213) · [Before (L27-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/292.js#L27-L36)

```diff
-         OE = () => {
-           if (XE + 4 > EE.byteLength) throw new RangeError("past the stream");
-           const uE = mE.getUint32(XE, !0);
-           return XE += 4, uE
-         },
-         IE = () => {
-           let EE = 0;
-           for (let mE = 0; mE < 35; mE += 7) {
-             const XE = uE();
-             if (EE += (127 & XE) * 2 ** mE, 0 === (128 & XE)) return EE
+         unlockPointerKey: "NewPlayerDealPopup"
+       }).getResult().then((Gk => {
+         (0, ak.F)(!1), !1 !== mk && "notificationTornDown" !== Gk && (0, ak.A)("new_player_deal.close", (0, tk.b)(kk.arm, "popup"))
+       }))
+     }
+     const Ak = 2500,
+       yk = 6e4;
+     const Fk = 500,
+       fk = 6e4;
+ 
+     function rk(kk) {
+       const mk = Date.now() + fk;
+       return new Promise((Gk => {
+         const Qk = () => {
+           kk() ? (0, vk.f)() || Rk.NotificationProvider.hasPopup() || (0, Tk.o)() || (0, ak.q)() || (0, Xk.s)() ? Date.now() > mk ? Gk(!1) : setTimeout(Qk, Fk) : Gk(!0) : Gk(!1)
+         };
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L38` → after: `L215-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L215-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/292.js#L215-L256) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/292.js#L38)

```diff
-           throw new RangeError("varint too long")
+         }(mk.shownCount)
+       } catch (ck) {
+         return console.error("New player deal: counting a showing of its popup failed", ck), !1
+       } finally {
+         km = !1
+       }
+       return (0, ak.J)(Gk, hk.newPlayerDeal), hk.counted && null !== hk.newPlayerDeal && (mm = {
+         accountId: Qk,
+         shownCount: hk.newPlayerDeal.shownCount
+       }, (0, ik.e)() && Qm(kk, hk.newPlayerDeal, Qk)), !0
+     }
+     let cm = null;
+ 
+     function xm(kk, mk, Gk, ck, xk) {
+       var Hk;
+       const {
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L40-L60` → after: `L258-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L258-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/292.js#L258-L685) · [Before (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/292.js#L40-L60)

```diff
-       try {
-         for (let EE = 0; EE < pE.length; EE++)
-           if (uE() !== pE.charCodeAt(EE)) return null;
-         const mE = uE(),
-           cE = uE(),
-           LE = uE(),
-           ME = uE(),
-           eE = uE() | uE() << 8;
-         if (2 !== mE) return null;
-         0 !== (eE & CE) && function(EE, mE, XE) {
-           const uE = () => {
-               mE(XE())
-             },
-             OE = () => {
-               let XE = 1,
-                 OE = !0;
- ... (5 more removed lines; see GitHub link above)
+         return document.addEventListener("visibilitychange", kk), () => {
+           document.removeEventListener("visibilitychange", kk)
+         }
+       }), [nk, uk]);
+       const Dk = null !== (Hk = null === kk || void 0 === kk ? void 0 : kk.endsAt) && void 0 !== Hk ? Hk : null;
+       (0, Qk.useEffect)((() => {
+         if (!nk || null === Dk) return;
+         const kk = dk(Dk) - Date.now();
+         if (kk <= 0 || kk > pk.c) return;
+         const mk = setTimeout((() => {
+           uk(!1)
+         }), kk);
+         return () => {
+           clearTimeout(mk)
+         }
+       }), [nk, Dk, uk]);
+ ... (412 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L62-L115` → after: `L687-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L687-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/292.js#L687-L695) · [Before (L62-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/292.js#L62-L115)

```diff
-             },
-             pE = EE();
-           for (let lE = 0; lE < pE; lE++) EE(), OE();
-           OE()
-         }(IE, (mE => {
-           if (XE + mE > EE.byteLength) throw new RangeError("past the stream");
-           XE += mE
-         }), uE);
-         const AE = cE < 2 ? OE : IE;
-         if (LE === lE) return {
-           faces: 0,
-           vertices: OE(),
-           minor: cE
-         };
-         if (LE !== UE) return null;
-         if (ME === DE) {
- ... (38 more removed lines; see GitHub link above)
+             }(kk, Gk, ck)
+           })) : ek ? hk(ck.pack.packageId, null) : Pk((0, lk.e)(Gk), ck) && (0, gk.q)() && (0, gk.w)({
+             amount: ck.pack.gems,
+             bonus: 0,
+             bonusTrack: null,
+             tier: ck.tier,
+             key: null,
+             heldInWallet: 0
+           })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L118-L163` → after: `L698-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/292.js#L698-L700) · [Before (L118-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/292.js#L118-L163)

```diff
-       return null
-     }
-     const LE = "has a Draco stream whose counts don't match its accessors",
-       ME = "has a Draco stream too old to decode: export it again";
- 
-     function eE(EE) {
-       var mE;
-       return null !== (mE = EE.name) && void 0 !== mE ? mE : EE.fromFolderName || EE.id
-     }
- 
-     function AE(EE, mE, XE) {
-       return `Texture pack "${EE}": model "${mE}" was not loaded because it ${XE}. The default model is used instead.`
-     }
- 
-     function PE(EE, mE, XE) {
-       let {
- ... (30 more removed lines; see GitHub link above)
+     }
+   },
+   39274: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L5-L202` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/293.js#L4) · [Before (L5-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/293.js#L5-L202)

```diff
-   42333: (EE, mE, XE) => {
-     function uE() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function OE(EE) {
-       return EE instanceof Uint8Array && (!uE() || !Buffer.isBuffer(EE))
-     }
- 
-     function pE(EE) {
-       return EE instanceof ArrayBuffer
-     }
- 
-     function lE(EE) {
-       return !!uE() && Buffer.isBuffer(EE)
-     }
- ... (182 more removed lines; see GitHub link above)
+   39283: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L204-L209` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/293.js#L6) · [Before (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/293.js#L204-L209)

```diff
-       e: () => pE,
-       i: () => OE,
-       m: () => qE,
-       o: () => LE,
-       p: () => lE,
-       s: () => ME
+       b: () => Qk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L211-L8304` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/293.js#L8) · [Before (L211-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/293.js#L211-L8304)

```diff
-     var uE = XE(42492);
-     const OE = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       pE = [-1, 1, 2, 3, 4, 5, 6, 8],
-       lE = EE => {
-         if (!EE || EE.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
-         const mE = new uE.c(EE),
-           XE = UE(mE),
-           {
-             frequencyIndex: OE,
-             sampleRate: lE
-           } = DE(mE),
-           qE = mE.readBits(4);
-         let CE = null;
-         qE >= 1 && qE <= 7 && (CE = pE[qE]);
-         let IE = XE,
-           cE = !1,
- ... (8078 more removed lines; see GitHub link above)
+     const Qk = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/294.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/294.js#L2)

```diff
- export const ids = [294];
+ export const ids = [293, 294, 315];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/294.js#L4)

```diff
-   44125: (EE, mE, XE) => {
+   41903: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Uk,
+       d: () => nk,
+       f: () => Xk
+     });
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(4454),
+       xk = Gk(41925),
+       Hk = Gk(41946),
+       Jk = Gk(1424),
+       dk = Gk(41908),
+       Zk = Gk(41939),
+       jk = Gk(1322);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L8-L9` → after: `L136-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L136-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/294.js#L136-L144) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/294.js#L8-L9)

```diff
-     var uE = XE(41081),
-       OE = XE.n(uE);
+     Gk(41897);
+     var Qk = Gk(41512),
+       hk = Gk(1424),
+       ck = Gk(1807),
+       xk = Gk(41903),
+       Hk = Gk(41939),
+       Jk = Gk(41951),
+       dk = Gk(41958),
+       Zk = Gk(1322);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L11-L12` → after: `L146-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L146-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/294.js#L146-L184) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/294.js#L11-L12)

```diff
-     function pE() {
-       return OE()('/*! For license information please see replayMoments.worker.6f8e37d3.worker.js.LICENSE.txt */\n(()=>{var EE={10:(EE,mE,XE)=>{var uE=XE(14),OE=XE(32);EE.exports={Protocol:uE.Service,assemble:uE.assembleProtocol},OE.copyOwnProperties(uE,EE.exports)},14:(EE,mE,XE) … [truncated]
+     function jk(kk) {
+       let {
+         player: mk
+       } = kk;
+       const Gk = (0, Jk.usePlayerAchievements)((0, Jk.getPlayerAchievementsRequest)(mk));
+       return "loaded" === Gk.status && null !== Gk.response.achView && (0, dk.n)(Gk.response.achView, !1) ? (0, Zk.jsx)(Mk, {
+         view: Gk.response.achView
+       }) : null
+     }
+ 
+     function Mk(kk) {
+       var mk;
+       let {
+         view: Gk
+       } = kk;
+       const {
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L15-L18` → after: `L187-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L187-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/294.js#L187-L227) · [Before (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/294.js#L15-L18)

```diff
-   41081: EE => {
-     EE.exports = function(EE, mE, XE, uE) {
-       var OE = self || window;
-       try {
+   41951: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       getPlayerAchievementsRequest: () => Ck,
+       invalidatePlayerAchievements: () => Xk,
+       prefetchPlayerAchievements: () => Rk,
+       usePlayerAchievements: () => Pk
+     });
+     var Qk = Gk(68),
+       hk = Gk(2161),
+       ck = Gk.n(hk),
+       xk = Gk(730),
+       Hk = Gk(745),
+       Jk = Gk(2349),
+       dk = Gk(1958),
+       Zk = Gk(2174),
+       jk = Gk(2168),
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L21-L24` → after: `L232-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L232-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/294.js#L232-L295) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/294.js#L21-L24)

```diff
-           try {
-             pE = new OE.Blob([EE])
-           } catch (qE) {
-             (pE = new(OE.BlobBuilder || OE.WebKitBlobBuilder || OE.MozBlobBuilder || OE.MSBlobBuilder)).append(EE), pE = pE.getBlob()
+           if (!(Qk instanceof xk.b) || 429 !== Qk.httpCode) throw Qk;
+           if (await (0, Hk.L)((0, Zk.f)(Math.max(pk, null !== (Gk = Qk.retryAfterMs) && void 0 !== Gk ? Gk : 0))), !mk()) throw lk.add(Qk), Qk;
+           return kk()
+         }
+       }((() => dk.b.makeSocialApiRequest("/social/get-player-achievements", kk, mk)), (() => {
+         var kk;
+         return (null === (kk = nk.get(Gk)) || void 0 === kk ? void 0 : kk.response) === hk
+       })).then((kk => function(kk) {
+         var mk, Gk;
+         return null === kk.achView ? kk : {
+           ...kk,
+           achReleasedScopes: null !== (mk = kk.achReleasedScopes) && void 0 !== mk ? mk : [],
+           achOwnAll: null !== (Gk = kk.achOwnAll) && void 0 !== Gk ? Gk : null
+         }
+       }(kk)));
+       return nk.set(Gk, {
+ ... (48 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L26-L31` → after: `L297-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L297-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/294.js#L297-L320) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/294.js#L26-L31)

```diff
-           var lE = OE.URL || OE.webkitURL,
-             UE = lE.createObjectURL(pE),
-             DE = new OE[mE](UE, XE);
-           return lE.revokeObjectURL(UE), DE
-         } catch (qE) {
-           return new OE[mE]("data:application/javascript,".concat(encodeURIComponent(EE)), XE)
+         })), qk(mk, {
+           playerUrlId: hk,
+           playerLowerCaseName: ck,
+           achScope: xk,
+           achAll: Hk
+         }).then((Gk => {
+           kk && Zk({
+             key: Jk,
+             userContext: mk,
+             state: {
+               status: "loaded",
+               response: Gk
+             }
+           })
+         })).catch((Gk => {
+           console.error("Failed to load player achievements", Gk), kk && Zk({
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L33-L35` → after: `L322-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L322-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/294.js#L322-L356) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/294.js#L33-L35)

```diff
-       } catch (qE) {
-         if (!uE) throw Error("Inline worker is not supported");
-         return new OE[mE](uE, XE)
+       }), [Jk, Gk, mk, jk]), dk.key === Jk ? dk.state : {
+         status: "loading"
+       }
+     }
+   },
+   41958: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Mk,
+       e: () => Jk,
+       f: () => jk,
+       i: () => dk,
+       k: () => xk,
+       n: () => Hk
+     });
+     var Qk = Gk(41925),
+       hk = Gk(4458),
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [295];
+ export const ids = [293, 295];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L262) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/295.js#L4)

```diff
-   43914: (EE, mE, XE) => {
+   44382: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       GameAchievementsPanel: () => uk,
+       default: () => Sk
+     });
+     Gk(41897);
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(1266),
+       Hk = Gk(41925),
+       Jk = Gk(44400),
+       dk = Gk(1424),
+       Zk = Gk(44390),
+       jk = Gk(1500),
+       Mk = Gk(1913),
+ ... (243 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L6-L7` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/295.js#L264) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/295.js#L6-L7)

```diff
-       c: () => pE,
-       g: () => lE
+       b: () => Qk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L631` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/295.js#L266) · [Before (L9-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L631)

```diff
-     var uE = XE(2642);
-     let OE = !1;
- 
-     function pE() {
-       OE = !0
-     }
- 
-     function lE() {
-       OE && (OE = !1, (0, uE.d)())
-     }
-   },
-   41715: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => pE,
-       f: () => lE,
-       h: () => UE
- ... (607 more removed lines; see GitHub link above)
+     const Qk = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [296];
+ export const ids = [293, 296];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L8` → after: `L4-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L4-L29) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L4-L8)

```diff
-   41155: (EE, mE, XE) => {
-     function uE(EE, mE, XE) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(EE, mE).getContext("2d", XE);
-       const uE = document.createElement("canvas");
-       return uE.width = EE, uE.height = mE, uE.getContext("2d", XE)
+   44540: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Xk,
+       d: () => nk
+     });
+     Gk(44441);
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(1424),
+       Hk = Gk(1500),
+       Jk = Gk(41908),
+       dk = Gk(44436),
+       Zk = Gk(41939),
+       jk = Gk(44543),
+       Mk = Gk(1322);
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L11-L12` → after: `L32-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L32-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L32-L126) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L11-L12)

```diff
-     function OE(EE, mE) {
-       return EE.getContext("2d", mE)
+     function ek(kk) {
+       let {
+         snapshot: mk
+       } = kk;
+       const {
+         t: Gk,
+         selectedLanguage: Qk
+       } = (0, xk.F)(), hk = Qk.code, Hk = (0, jk.d)(mk);
+       return (0, Mk.jsxs)("div", {
+         className: "AchievementCreatorGames",
+         children: [(0, Mk.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === Hk.length ? Gk("achievements:creatorGamesEmpty") : Gk((0, Zk.R)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
+         }), Hk.map((kk => (0, Mk.jsxs)("section", {
+           className: ck()("AchievementCreatorGame", {
+             Current: kk.current
+ ... (79 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L19` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L129) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L19)

```diff
-   41400: (EE, mE, XE) => {
+   44447: (kk, mk, Gk) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L23-L26` → after: `L134-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L134-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L134-L141) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L23-L26)

```diff
-     const uE = 1 << 20,
-       OE = 1 << 21,
-       pE = 1024,
-       lE = 2048;
+     var Qk = Gk(4458),
+       hk = Gk(1424),
+       ck = Gk(41939),
+       xk = Gk(1322);
+ 
+     function Hk(kk) {
+       return `AchievementDifficulty-${kk}`
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L28-L32` → after: `L143-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L143-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L143-L163) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L28-L32)

```diff
-     function UE(EE, mE, XE) {
-       const UE = EE + uE,
-         DE = mE + pE,
-         qE = XE + uE;
-       return UE < 0 || UE >= OE || qE < 0 || qE >= OE || DE < 0 || DE >= lE ? -1 : (UE * OE + qE) * lE + DE
+     function Jk(kk) {
+       let {
+         difficulty: mk,
+         labelShown: Gk = !0
+       } = kk;
+       const {
+         t: Jk
+       } = (0, hk.F)(), dk = Qk.c.indexOf(mk) + 1;
+       return (0, xk.jsxs)("span", {
+         className: `AchievementDifficultyPips ${Hk(mk)}`,
+         children: [(0, xk.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: Qk.c.map(((kk, mk) => (0, xk.jsx)("span", {
+             className: mk < dk ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, kk)))
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L35` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L166) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L35)

```diff
-   41396: (EE, mE, XE) => {
+   44436: (kk, mk, Gk) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L37-L44` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L168) · [Before (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L37-L44)

```diff
-       c: () => uE,
-       d: () => lE,
-       f: () => OE,
-       g: () => pE,
-       j: () => CE,
-       k: () => qE,
-       n: () => DE,
-       p: () => UE
+       d: () => Hk
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L46-L61` → after: `L170-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L170-L173) · [Before (L46-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L46-L61)

```diff
-     XE(5735);
-     XE(41400);
- 
-     function uE(EE) {}
- 
-     function OE(EE) {}
- 
-     function pE(EE) {}
- 
-     function lE(EE) {}
- 
-     function UE(EE) {}
- 
-     function DE(EE, mE, XE) {}
- 
-     function qE(EE) {}
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(1424),
+       xk = Gk(1322);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L63` → after: `L175-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L175-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L175-L210) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L63)

```diff
-     function CE(EE) {}
+     function Hk(kk) {
+       let {
+         value: mk,
+         target: Gk,
+         compact: Qk = !1
+       } = kk;
+       const {
+         t: Hk,
+         selectedLanguage: Jk
+       } = (0, ck.F)(), dk = Hk("achievements:progress", {
+         value: mk.toLocaleString(Jk.code),
+         target: Gk.toLocaleString(Jk.code)
+       });
+       return (0, xk.jsxs)("div", {
+         className: hk()("AchievementProgress", {
+           Compact: Qk
+ ... (20 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L65-L83` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L212-L214) · [Before (L65-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L65-L83)

```diff
-   41383: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => yE,
-       d: () => AE,
-       f: () => dE,
-       i: () => iE,
-       j: () => kE,
-       k: () => BE,
-       n: () => fE,
-       p: () => TE,
-       q: () => oE,
-       r: () => JE,
-       v: () => SE,
-       w: () => vE,
-       z: () => hE,
-       C: () => NE,
- ... (3 more removed lines; see GitHub link above)
+   54564: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => Bk
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L85-L183` → after: `L216-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L216-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L216-L223) · [Before (L85-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L85-L183)

```diff
-     var uE = XE(7843),
-       OE = XE(41392),
-       pE = (XE(41396), XE(8));
-     class lE {
-       constructor(EE, mE) {
-         this.memory = EE, this.access = mE, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new pE.l(0), this.f32 = new pE.g(0), this.u8 = new pE.c(0), this.dataView = new pE.i(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, pE.J)(this.memory()), this.u32 = new pE.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new pE.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new pE.c(this.buffer,  … [truncated]
-       }
-       ensureViews() {
-         (0, pE.J)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
- ... (83 more removed lines; see GitHub link above)
+     var Qk = Gk(68),
+       hk = Gk(439),
+       ck = Gk(19),
+       xk = Gk(1298),
+       Hk = Gk(1307),
+       Jk = Gk(44422),
+       dk = Gk(2132),
+       Zk = Gk(44426);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L186-L212` → after: `L226-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L226-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L226-L234) · [Before (L186-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L186-L212)

```diff
-       if (0 === EE) return UE;
-       const mE = new pE.c(uE.kc);
-       for (let XE = 0; XE < uE.kc; XE++) mE[XE] = EE >>> 8 * XE & 255;
-       return mE
-     }
-     class qE {
-       constructor(EE, mE) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new lE(mE, {
-           ptr: () => EE.uL(),
-           capacity: () => EE.XEE(),
-           reserve: mE => EE.jEE(mE)
-         }), this.net = new lE(mE, {
-           ptr: () => EE.cEE(),
-           capacity: () => EE.IEE(),
-           reserve: mE => EE.zEE(mE)
-         }), this.worker = new lE(mE, {
- ... (11 more removed lines; see GitHub link above)
+       switch (kk.kind) {
+         case "unlock":
+           return [kk.event.key];
+         case "moreUnlocks":
+           return kk.events.map((kk => kk.key));
+         case "backfill":
+           return kk.backfill.keys;
+         case "claimed":
+           return kk.claimed.keys
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L241-L253` → after: `L239-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L239-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L239-L245) · [Before (L241-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L241-L253)

```diff
-       EE.forEachWorkerOut(((XE, OE, pE) => {
-         if ((0, uE.re)(XE)) try {
-           var lE;
-           null === (lE = mE.worldgen) || void 0 === lE || lE.take(XE, pE)
-         } catch (DE) {
-           EE.crash(hE, DE)
-         } else try {
-           var UE;
-           null === (UE = mE.mesh) || void 0 === UE || UE.take(XE, OE, pE)
-         } catch (DE) {
-           EE.crash(fE, DE)
-         }
-       }))
+       return "moreUnlocks" === kk.kind && "moreUnlocks" === mk.kind ? {
+         kind: "moreUnlocks",
+         events: [...kk.events, ...mk.events]
+       } : "claimed" === kk.kind && "claimed" === mk.kind ? {
+         kind: "claimed",
+         claimed: (0, Zk.g)(kk.claimed, mk.claimed)
+       } : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L255` → after: `L247-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L247-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L247-L265) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L255)

```diff
-     const gE = 1048576;
+     var nk = Gk(2148),
+       ek = (Gk(41897), Gk(1291)),
+       Xk = Gk.n(ek),
+       Uk = Gk(151),
+       gk = Gk(4454),
+       lk = Gk(41925),
+       pk = Gk(4458),
+       qk = Gk(1424),
+       Ck = Gk(3038),
+       Rk = Gk(3041),
+       Pk = Gk(44413),
+       Lk = Gk(44551),
+       ik = Gk(44540),
+       Ik = Gk(41908),
+       Tk = Gk(44447),
+       vk = Gk(41939),
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L258-L263` → after: `L268-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L268-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L268-L290) · [Before (L258-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L258-L263)

```diff
-       let XE = !1;
-       const uE = () => {
-         XE = !1, mE()
-       };
-       return () => {
-         !XE && EE.cursor >= gE && (XE = !0, queueMicrotask(uE))
+       var Gk;
+       const Qk = null !== (Gk = (0, Uk.e)(mk.companions, kk)) && void 0 !== Gk ? Gk : null,
+         hk = (0, Sk.c)(mk, kk);
+       if (hk) {
+         const {
+           scope: mk,
+           id: Gk,
+           title: ck,
+           description: xk,
+           gameName: Hk
+         } = hk;
+         return {
+           key: kk,
+           scope: mk,
+           id: Gk,
+           title: ck,
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L269` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L309) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L269)

```diff
-       return RE.has(EE.site) ? EE.error instanceof WebAssembly.RuntimeError || (0, OE.i)(EE.error) : !xE.has(EE.site) && EE.error instanceof Error
+       return kk.reduce(((kk, mk) => pk.c.indexOf(mk.difficulty) > pk.c.indexOf(kk.difficulty) ? mk : kk))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L285-L299` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L312-L313) · [Before (L285-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L285-L299)

```diff
-     function ZE(EE, mE) {
-       const {
-         site: XE,
-         error: OE,
-         header: pE
-       } = EE, lE = pE ? (0, uE.oe)(pE.lastError) : "noFrame", UE = `CORE-${XE===PE?lE:XE}`, DE = null === OE || void 0 === OE ? "" : ` ${(0,IE.k)(OE)}`, qE = {
-         site: XE,
-         wasmBuild: mE.wasm,
-         clientVersion: mE.client
-       };
-       return pE && (qE.status = String(pE.status), qE.lastError = lE, qE.lastErrorCode = String(pE.lastError), qE.lastErrorDetail = String(pE.lastErrorDetail), qE.errorCount = String(pE.errorCount), qE.frameIndex = String(pE.frameIndex), qE.tickIndex = String(pE.tickIndex)), {
-         code: UE,
-         message: `core ${XE}, last error ${lE};${DE}`,
-         details: qE
-       }
+     function Ek(kk) {
+       return kk.filter((kk => null !== kk && "" !== kk)).join(" \xb7 ")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L301-L447` → after: `L315-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L315-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L315-L332) · [Before (L301-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L301-L447)

```diff
-     class dE {
-       constructor(EE, mE, XE) {
-         let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = EE, this.memory = mE, this.handlers = XE, this.webGpu = uE, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames =  … [truncated]
-           ptr: 0,
-           len: 0,
-           net: wE,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new qE(EE, mE)
-       }
-       get netKeptFrames() {
-         return this.keptFrames
-       }
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
- ... (131 more removed lines; see GitHub link above)
+ 
+     function Yk(kk, mk, Gk, Qk, hk, ck) {
+       const xk = Qk.length.toLocaleString(mk);
+       if ("claimed" === Gk.kind) {
+         const hk = Ek((0, vk.M)(kk, mk, Gk.claimed.xp, Gk.claimed.rewards)),
+           ck = "" === hk ? null : hk;
+         return 1 === Qk.length ? {
+           name: Qk[0].title,
+           happened: kk("achievements:toastClaimedOne"),
+           gains: ck,
+           description: null
+         } : {
+           name: kk("achievements:toastClaimedMany", {
+             count: xk
+           }),
+           happened: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L454-L469` → after: `L335-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L335-L336) · [Before (L454-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L454-L469)

```diff
-       get afterWalkMs() {
-         var EE;
-         return null !== (EE = this.frameEvents.afterWalkMs) && void 0 !== EE ? EE : 0
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: EE
-         } = this.rings;
-         try {
-           const mE = this.unsentUiPrefs;
-           mE && EE.writeRecord(uE.Cb.UiPrefs, 0, mE.nametagCutDistance, 0, (0, uE.Ie)(mE)) && (this.unsentUiPrefs = null);
-           const XE = this.unsentEnvPrefs;
-           XE && EE.writeRecord(uE.Cb.EnvPrefs, (0, uE.pe)(XE), XE.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
-           const OE = this.unsentLookPrefs;
-           OE && EE.writeRecord(uE.Cb.Sensitivity, 0, OE.mouse, OE.touch, (0, cE.g)(OE.fovPercent)) && (this.unsentLookPrefs = null);
+       const Hk = function(kk, mk, Gk, Qk) {
+           const hk = Gk.filter((kk => Qk.unclaimed.includes(kk.key)));
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L471-L503` → after: `L338-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L338-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L338-L376) · [Before (L471-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L471-L503)

```diff
-           for (const {
-               aux: uE,
-               payload: lE
-             }
-             of this.unsentOptions) {
-             if (!EE.writeOptions(uE, lE)) {
-               if (EE.cursor > 0) break;
-               this.optionsDropped++
-             }
-             pE++
-           }
-           pE > 0 && this.unsentOptions.splice(0, pE)
-         } catch (mE) {
-           return this.crash(JE, mE), !1
-         }
-         return !0
- ... (17 more removed lines; see GitHub link above)
+           for (const dk of hk) ck += dk.claimXp;
+           const xk = kk => Qk.rewardScopes.includes(kk.scope),
+             [Hk] = hk;
+           if (1 === hk.length && Hk.reward && !xk(Hk)) return (0, vk.F)(kk, mk, ck, [Hk.reward], Hk.scope);
+           const Jk = (0, Zk.h)(hk.map((kk => xk(kk) ? kk.reward : null)));
+           return (0, vk.F)(kk, mk, ck, Jk, null)
+         }(kk, mk, Qk, hk),
+         Jk = ck && null !== Hk ? kk("achievements:toastToClaim", {
+           what: Hk
+         }) : Hk;
+       if ("backfill" === Gk.kind) return {
+         name: (0, vk.A)(kk, mk, Gk.backfill.scope, Gk.backfill.keys),
+         happened: null,
+         gains: Jk,
+         description: null
+       };
+ ... (23 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L506-L566` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L379-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L379-L385) · [Before (L506-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L506-L566)

```diff
-       queueOptions(EE, mE) {
-         return !this.isStopped && (mE.byteLength > uE.sc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: EE,
-           payload: mE
-         }), !0))
-       }
-       setChunkCap(EE) {
-         return this.callCore("setChunkCap", null, (mE => mE.xEE(EE)))
-       }
-       shedMemory(EE) {
-         const mE = this.callCore("shedMemory", null, (mE => mE.dEE(EE)));
-         return 0 === mE ? null : mE
-       }
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (EE => {
-           EE.JEE()
- ... (45 more removed lines; see GitHub link above)
+       return {
+         name: kk("achievements:toastMoreUnlocked", {
+           count: xk
+         }),
+         happened: null,
+         gains: Jk,
+         description: null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L568` → after: `L387-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L387-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L387-L405) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L568)

```diff
-       setBlockColours(EE) {
+     }
+ 
+     function Ok(kk, mk) {
+       return "claimed" !== kk.kind && jk(kk).some((kk => mk.claimable.includes(kk)))
+     }
+ 
+     function Kk(kk) {
+       const mk = function(kk, mk) {
+         const Gk = jk(kk).flatMap((kk => {
+           var Gk;
+           return mk.claimable.includes(kk) && null !== (Gk = ak(kk, mk)) && void 0 !== Gk ? Gk : []
+         }));
+         return Gk.length > 0 ? wk(Gk).key : null
+       }(kk, Jk.achievementClientState.getSnapshot());
+       null !== mk && (0, Lk.m)(mk), xk.f.openPageOver(hk.A)
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L570-L572` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L407-L410) · [Before (L570-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L570-L572)

```diff
-           blocks: mE,
-           counts: XE,
-           values: uE
+           toastKey: mk,
+           card: Gk,
+           showKeys: hk,
+           hide: ck
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L574-L598` → after: `L412-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L412-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L412-L419) · [Before (L574-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L574-L598)

```diff
-         return this.callCore("setBlockColours", !1, (EE => EE.Xk(mE, XE, uE)))
-       }
-       terrainTextureNames() {
-         return this.callCore(vE, [], (EE => EE.XmE()))
-       }
-       setTerrainTextures(EE, mE, XE, uE) {
-         return this.callCore(vE, !1, (OE => OE.kEE(EE, XE, mE, uE)))
-       }
-       setShaderPack(EE, mE, XE, uE, OE, pE) {
-         return this.callCore(nE, !1, (lE => {
-           var UE, DE;
-           return null !== (UE = null === (DE = lE.nEE) || void 0 === DE ? void 0 : DE.call(lE, EE, mE, XE, uE, OE, pE)) && void 0 !== UE && UE
-         }))
-       }
-       setShaderPackPreset(EE, mE) {
-         return this.callCore(nE, !1, (XE => {
- ... (9 more removed lines; see GitHub link above)
+         const {
+           t: xk,
+           selectedLanguage: Hk
+         } = (0, qk.F)(), Jk = (0, Pk.d)(), Zk = Ok(Gk, Jk);
+         (0, Qk.useEffect)((() => {
+           hk && Zk && dk.i.noteActionShown(mk, Rk.E)
+         }), [mk, Gk, hk, Zk]);
+         const Mk = jk(Gk).flatMap((kk => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L600-L613` → after: `L421-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L421-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L421-L506) · [Before (L600-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L600-L613)

```diff
-           null === (OE = uE.o5) || void 0 === OE || OE.call(uE, EE, mE, XE)
-         }))
-       }
-       firstViewTerrainCodes() {
-         return this.callCore(YE, null, (EE => {
-           var mE, XE;
-           return null !== (mE = null === (XE = EE.B5) || void 0 === XE ? void 0 : XE.call(EE)) && void 0 !== mE ? mE : null
-         }))
-       }
-       sunShadowWantedTextures() {
-         return this.callCore(VE, null, (EE => {
-           var mE, XE;
-           return null !== (mE = null === (XE = EE.aEE) || void 0 === XE ? void 0 : XE.call(EE)) && void 0 !== mE ? mE : null
-         }))
+           return null !== (mk = ak(kk, Jk)) && void 0 !== mk ? mk : []
+         }));
+         if (0 === Mk.length) return null;
+         const nk = wk(Mk),
+           {
+             name: ek,
+             happened: Uk,
+             gains: gk,
+             description: lk
+           } = Yk(xk, Hk.code, Gk, Mk, Jk, Zk);
+         return (0, Dk.jsxs)(uk.c, {
+           className: Xk()("NotificationToastNamed AchievementNotificationToast", (0, Tk.c)(nk.difficulty)),
+           children: [(0, Dk.jsx)("div", {
+             className: "NotificationToastIcon",
+             children: (0, Dk.jsx)(Ik.e, {
+               className: "AchievementNotificationToastIcon",
+ ... (70 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L615-L619` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L508-L509) · [Before (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L615-L619)

```diff
-       setSunShadowTexture(EE, mE, XE, uE, OE) {
-         this.callCore(VE, void 0, (pE => {
-           var lE;
-           null === (lE = pE.YEE) || void 0 === lE || lE.call(pE, EE, mE, XE, uE, OE)
-         }))
+       setHeld(kk) {
+         this.isHeld = kk, this.feed()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L621-L625` → after: `L511-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L511-L512) · [Before (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L621-L625)

```diff
-       takeSunShadowWarnings() {
-         return this.callCore(VE, [], (EE => {
-           var mE, XE;
-           return null !== (mE = null === (XE = EE.EmE) || void 0 === XE ? void 0 : XE.call(EE)) && void 0 !== mE ? mE : []
-         }))
+       achievementsMenuOpened() {
+         this.pending = [], this.waiting = this.waiting.filter((kk => "claimed" === kk.kind)), dk.i.hideAchievements((kk => "claimed" !== kk.kind))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L627-L631` → after: `L514-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L514-L517) · [Before (L627-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L627-L631)

```diff
-       sunShadowsHeld() {
-         return this.callCore(VE, null, (EE => {
-           var mE, XE;
-           return null !== (mE = null === (XE = EE.tEE) || void 0 === XE ? void 0 : XE.call(EE)) && void 0 !== mE ? mE : null
-         }))
+       push(kk) {
+         this.pending.push(kk), this.flushTimeout ??= setTimeout((() => {
+           this.flushTimeout = null, this.flush()
+         }), 250)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L633-L637` → after: `L519-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L519-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L519-L523) · [Before (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L633-L637)

```diff
-       shaderPackSpotFrames() {
-         return this.callCore(oE, null, (EE => {
-           var mE, XE;
-           return null !== (mE = null === (XE = EE.ZEE) || void 0 === XE ? void 0 : XE.call(EE)) && void 0 !== mE ? mE : null
-         }))
+       pushBackfill(kk) {
+         !this.options.isAchievementsMenuOpen() && kk.keys.some(this.options.isAnnounceable) && this.enqueue({
+           kind: "backfill",
+           backfill: kk
+         })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L639-L645` → after: `L525-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L525-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L525-L529) · [Before (L639-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L639-L645)

```diff
-       callCore(EE, mE, XE) {
-         if (this.stopped) return mE;
-         try {
-           return XE(this.core)
-         } catch (uE) {
-           return this.crash(EE, uE), mE
-         }
+       pushClaimed(kk) {
+         kk.keys.some(this.options.isAnnounceable) && this.enqueue({
+           kind: "claimed",
+           claimed: kk
+         })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L647-L747` → after: `L531-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L531-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L531-L548) · [Before (L647-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L647-L747)

```diff
-       readEvents(EE) {
-         this.netOffsets.length = 0;
-         const mE = this.headerView(),
-           XE = mE[uE.wb.EventsPtr],
-           OE = mE[uE.wb.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === OE) return wE;
-         const pE = [],
-           lE = this.memory().buffer;
-         if (XE % 4 !== 0 || XE + OE > lE.byteLength) return this.crash(FE, `events of ${OE} bytes at ${XE} outside ${lE.byteLength} bytes of memory`), wE;
-         const UE = new DataView(lE, XE, OE),
-           DE = this.rings.net,
-           qE = (mE, XE) => mE + XE <= EE ? DE.copyWritten(mE, XE) : null;
-         let CE = 0;
-         for (; CE < OE;) {
-           const EE = CE + uE.db,
-             mE = EE <= OE ? UE.getUint32(CE, !0) : -1,
- ... (85 more removed lines; see GitHub link above)
+       clear() {
+         null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], dk.i.hideAchievements((() => !0))
+       }
+       flush() {
+         const kk = this.pending.filter((kk => {
+           var mk, Gk, Qk;
+           return this.options.isAnnounceable(kk.key) && (null === (mk = null === (Gk = (Qk = this.options).announcesUnlock) || void 0 === Gk ? void 0 : Gk.call(Qk, kk.key)) || void 0 === mk || mk)
+         }));
+         if (this.pending = [], !this.options.isAchievementsMenuOpen())
+           for (const mk of kk) {
+             const kk = this.getCards(),
+               Gk = kk.filter((kk => "unlock" === kk.kind)).length < 3 && !kk.some((kk => "moreUnlocks" === kk.kind));
+             this.enqueue(Gk ? {
+               kind: "unlock",
+               event: mk
+             } : {
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L771-L776` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L552-L553) · [Before (L771-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L771-L776)

```diff
-       forEachWorkerOut(EE) {
-         this.forEachOut(HE, "worker-out", uE.wb.WorkerOutPtr, uE.wb.WorkerOutLen, uE.Td, 4, ((mE, XE, OE, pE) => {
-           const lE = 255 & mE,
-             UE = lE === uE.fe.Init ? this.initOf(OE, pE) : OE;
-           null !== UE && EE(lE, mE >>> 8 & 16777215, UE)
-         }))
+       getCards() {
+         return [...this.getShownCards(), ...this.waiting]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L778-L784` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L555-L556) · [Before (L778-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L778-L784)

```diff
-       initOf(EE, mE) {
-         const XE = this.memory().buffer;
-         if (EE.byteLength !== uE.xb) return this.crash(HE, `worker-out Init record at ${mE} is ${EE.byteLength} bytes, not a view`), null;
-         const OE = new DataView(EE.buffer, EE.byteOffset, uE.xb),
-           pE = OE.getUint32(0, !0),
-           lE = OE.getUint32(4, !0);
-         return pE + lE > XE.byteLength ? (this.crash(HE, `worker-out Init record at ${mE} names ${lE} bytes at ${pE} outside ${XE.byteLength} bytes of memory`), null) : new Uint8Array(XE, pE, lE)
+       getShownCards() {
+         return dk.i.getToasts().flatMap((kk => "achievement" === kk.kind ? [kk.card] : []))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L786-L801` → after: `L558-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L558-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L558-L561) · [Before (L786-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L786-L801)

```diff
-       forEachOut(EE, mE, XE, OE, pE, lE, UE) {
-         if (!this.headerReadable()) return;
-         const DE = this.headerView(),
-           qE = DE[XE],
-           CE = DE[OE];
-         if (0 === CE) return;
-         const IE = this.memory().buffer;
-         if (qE % 4 !== 0 || qE + CE > IE.byteLength) return void this.crash(EE, `${mE} of ${CE} bytes at ${qE} outside ${IE.byteLength} bytes of memory`);
-         const cE = new DataView(IE, qE, CE);
-         let LE = 0;
-         for (; LE < CE;) {
-           const XE = LE + pE,
-             OE = XE <= CE ? cE.getUint32(LE + lE, !0) : -1;
-           if (OE < 0 || OE > CE - XE) return void this.crash(EE, `${mE} record at ${LE} overruns its ${CE} bytes`);
-           if (UE(cE.getUint32(LE, !0), cE.getUint32(LE + 4, !0), new Uint8Array(IE, qE + XE, OE), LE), this.stopped) return;
-           LE = XE + (0, uE.Ce)(OE)
+       enqueue(kk) {
+         for (const [mk, Gk] of this.waiting.entries()) {
+           const Qk = Mk(Gk, kk);
+           if (Qk) return void(this.waiting[mk] = Qk)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L804-L843` → after: `L580-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L580-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L580-L636) · [Before (L804-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L804-L843)

```diff
-       forEachEvent(EE) {
-         if (this.stopped || null === this.lastHeader) return;
-         const mE = this.headerView(),
-           XE = mE[uE.wb.EventsPtr],
-           OE = mE[uE.wb.EventsLen];
-         if (0 === OE) return;
-         const pE = this.memory().buffer;
-         if (XE % 4 !== 0 || XE + OE > pE.byteLength) return void this.crash(FE, `events of ${OE} bytes at ${XE} outside ${pE.byteLength} bytes of memory`);
-         const lE = new DataView(pE, XE, OE);
-         let UE = 0;
-         for (; UE < OE;) {
-           const mE = UE + uE.db,
-             XE = mE <= OE ? lE.getUint32(UE, !0) : -1,
-             pE = XE >>> 16;
-           if (XE < 0 || pE > OE - mE) return void this.crash(FE, `event record at ${UE} overruns its ${OE} bytes`);
-           EE(65535 & XE, lE, mE, pE), UE = mE + (0, uE.Ce)(pE)
- ... (24 more removed lines; see GitHub link above)
+     }({
+       isAchievementsMenuOpen: () => (0, Hk.g)(xk.f.stack(), hk.A),
+       isAnnounceable: kk => null !== ak(kk, Jk.achievementClientState.getSnapshot()),
+       announcesUnlock: bk.f,
+       getShownLimit: () => ck.b.get("isTouchScreen") ? 2 : 3
+     });
+ 
+     function Bk() {
+       const {
+         loadingOverlayVisible: kk,
+         menuStack: mk
+       } = (0, ck.o)(["loadingOverlayVisible", "menuStack"]), Gk = (0, Hk.g)(mk, hk.A);
+       return (0, Qk.useEffect)((() => {
+         tk.setHeld(kk || Gk)
+       }), [kk, Gk]), (0, Qk.useEffect)((() => tk.attach(Jk.achievementClientState)), []), (0, Qk.useEffect)((() => {
+         Gk && tk.achievementsMenuOpened()
+ ... (41 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L845-L847` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L638-L639) · [Before (L845-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L845-L847)

```diff
-       readWorldgenCounts(EE) {
-         const mE = this.loadCountWords();
-         return null !== mE && (EE.results = mE[uE.Xb.WorldgenResults], EE.workerMs = mE[uE.Xb.WorldgenWorkerMs], EE.II = mE[uE.Xb.WorldgenKept], EE.replaced = mE[uE.Xb.WorldgenReplaced], !0)
+       get() {
+         return this.rarities
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L849-L852` → after: `L641-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L641-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L641-L644) · [Before (L849-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L849-L852)

```diff
-       readViewQueuedPrograms() {
-         var EE, mE;
-         const XE = null !== (EE = null === (mE = this.loadCountWords()) || void 0 === mE ? void 0 : mE[uE.Xb.ViewQueuedPrograms]) && void 0 !== EE ? EE : 0;
-         return 0 === XE ? null : XE - 1
+       subscribe(kk) {
+         return this.listeners.add(kk), () => {
+           this.listeners.delete(kk)
+         }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L854-L856` → after: `L646-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L646-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L646-L654) · [Before (L854-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L854-L856)

```diff
-       readFirstViewWait(EE, mE) {
-         const XE = this.loadCountWords();
-         return null === XE ? null : [XE[uE.Xb.FirstViewLinkMs], XE[uE.Xb.FirstViewTerrainMs], XE[uE.Xb.FirstViewHeldMs], XE[uE.Xb.FirstViewOtherMs], XE[uE.Xb.FirstViewGaps], XE[uE.Xb.FirstViewGapMs], EE, mE]
+       load() {
+         const kk = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && kk - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = kk, this.fetchRarities().then((kk => {
+           this.mocked || this.set(ck(kk))
+         }), (kk => {
+           console.error("Failed to load achievement rarities", kk)
+         })).finally((() => {
+           this.fetching = !1
+         })))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L858-L863` → after: `L656-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L656-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L656-L657) · [Before (L858-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L858-L863)

```diff
-       loadCountWords() {
-         if (this.stopped || null === this.lastHeader) return null;
-         const EE = this.core.qL();
-         if (0 === EE) return null;
-         const mE = this.memory().buffer;
-         return mE !== this.loadCountsBuffer && (this.loadCountsBuffer = mE, this.loadCounts = new Uint32Array(mE, EE, uE.Qb)), this.loadCounts
+       setMock(kk) {
+         this.mocked = !0, this.set(ck(kk))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L865-L867` → after: `L659-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L659-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L659-L661) · [Before (L865-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L865-L867)

```diff
-       headerView() {
-         const EE = this.memory().buffer;
-         return EE !== this.headerBuffer && (this.headerBuffer = EE, this.header = new Uint32Array(EE, this.core.mEE(), uE.ub)), this.header
+       set(kk) {
+         this.rarities = kk;
+         for (const mk of this.listeners) mk()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L871` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L684) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L871)

```diff
-   41404: (EE, mE, XE) => {
+   44551: (kk, mk, Gk) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L873-L874` → after: `L686-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L686-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L686-L688) · [Before (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L873-L874)

```diff
-       c: () => lE,
-       g: () => pE
+       e: () => Hk,
+       i: () => xk,
+       m: () => ck
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L876` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L690) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L876)

```diff
-     var uE = XE(7630);
+     const Qk = 5e3;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L881-L886` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L695-L696) · [Before (L881-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L881-L886)

```diff
-         scanned: !1
-       };
-       try {
-         return EE()
-       } finally {
-         OE = null
+         key: kk,
+         atMs: performance.now()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L891-L894` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L701) · [Before (L891-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L891-L894)

```diff
-       const EE = OE;
-       if (null === EE) return (0, uE.c)();
-       const mE = (0, uE.c)(!EE.scanned);
-       return EE.scanned = !0, mE
+       return hk && performance.now() - hk.atMs < Qk ? hk.key : null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L896-L904` → after: `L703-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L703-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L703-L705) · [Before (L896-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L896-L904)

```diff
-   },
-   41515: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => uE
-     });
-     const uE = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
+ 
+     function Hk() {
+       hk = null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L907` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L708) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L907)

```diff
-   41450: (EE, mE, XE) => {
+   44543: (kk, mk, Gk) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L910-L911` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L711) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L910-L911)

```diff
-       f: () => pE,
-       j: () => lE
+       d: () => ck
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L913-L914` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L713) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L913-L914)

```diff
-     var uE = XE(5755),
-       OE = XE(5752);
+     var Qk = Gk(4454);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L917-L929` → after: `L716-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L716-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L716-L719) · [Before (L917-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L917-L929)

```diff
-       if (void 0 === EE.builtIn) return function(EE, mE) {
-         const XE = EE.filter((EE => (0, uE.h)([EE], mE))),
-           OE = EE => XE.some((mE => mE[EE]));
-         return {
-           sceneDepth: OE("sceneDepth"),
-           sunShadow: OE("sunShadow"),
-           airShadow: OE("airShadow")
-         }
-       }(EE.variants, mE);
-       return {
-         sceneDepth: (0, OE.m)(mE) && OE.c[EE.builtIn].sceneDepth,
-         sunShadow: !1,
-         airShadow: !1
+       let Gk = 0;
+       for (const ck in kk.unlocks) {
+         var hk;
+         (null === (hk = (0, Qk.j)(ck)) || void 0 === hk ? void 0 : hk.scope) === mk && Gk++
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L933-L936` → after: `L724-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L724-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L724-L766) · [Before (L933-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L933-L936)

```diff
-     function lE(EE, mE) {
-       return mE && function(EE) {
-         return UE.test(EE)
-       }(EE) ? `${EE}_spot` : EE
+     function ck(kk) {
+       const {
+         creatorSet: mk
+       } = kk, Gk = [];
+       if (mk) {
+         const {
+           scope: ck,
+           name: xk
+         } = mk.game, Hk = mk.achievements.map((mk => {
+           const Gk = (0, Qk.g)(ck, mk.id),
+             hk = Object.hasOwn(kk.unlocks, Gk) ? kk.unlocks[Gk] : null,
+             xk = Object.hasOwn(kk.counters, Gk) ? kk.counters[Gk] : 0;
+           return {
+             key: Gk,
+             scope: ck,
+             id: mk.id,
+ ... (27 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L940-L944` → after: `L769-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L769-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L769-L776) · [Before (L940-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L940-L944)

```diff
-     function DE(EE) {
-       if (void 0 === EE.builtIn) return "compiled";
-       const mE = EE.plantless ? "builtin_plantless" : "builtin",
-         XE = (0, OE.i)(EE.builtIn);
-       return 0 === XE ? mE : `${mE}_levers${XE}`
+     function xk(kk, mk) {
+       const Gk = (0, Qk.j)(mk);
+       if (!Gk || !(0, Qk.h)(Gk.scope)) return null;
+       const [hk] = ck(kk), xk = null !== hk && void 0 !== hk && hk.current && hk.scope === Gk.scope ? hk.achievements.find((kk => kk.key === mk)) : void 0;
+       return xk ? {
+         ...xk,
+         gameName: hk.name
+       } : null
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L947` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L779) · [Before (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L947)

```diff
-   41095: (EE, mE, XE) => {
+   39283: (kk, mk, Gk) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L949-L951` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L781) · [Before (L949-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L949-L951)

```diff
-       c: () => UE,
-       g: () => pE,
-       k: () => qE
+       b: () => Qk
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L953-L989` → after: `L783-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L783-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/296.js#L783-L785) · [Before (L953-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/296.js#L953-L989)

```diff
-     var uE = XE(8);
-     const OE = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
-     function pE(EE) {
-       if (EE instanceof WebAssembly.RuntimeError) return !0;
-       const mE = EE instanceof Error ? EE.stack : void 0;
-       return "string" === typeof mE && OE.test(mE)
-     }
-     const lE = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
- 
-     function UE(EE) {
-       var mE;
-       let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(EE instanceof Error) || !lE.test(EE.message)) return {};
-       if (!("detached" in XE)) return {
-         arrayBufferDetached: "absent"
- ... (21 more removed lines; see GitHub link above)
+     const Qk = 10
+   },
+   44441: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L10` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L7) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L10)

```diff
-   41107: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       ITEM_FILES_WITHOUT_SPRITE: () => UE,
-       ITEM_SPRITES: () => pE,
-       ITEM_SPRITES_WITHOUT_FILE: () => lE,
-       ITEM_SPRITE_RUNS: () => OE,
-       MAX_SPRITE_ITEM_ID: () => uE
+   39375: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => hk,
+       e: () => ck
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L12-L16` → after: `L9-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/297.js#L9-L458) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/297.js#L12-L16)

```diff
-     const uE = 10408,
-       OE = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       pE = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       lE = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       UE = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var Qk = Gk(6264);
+ 
+     function hk() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const kk = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const mk = new BroadcastChannel(Qk.m);
+         mk.postMessage({
+           stored: kk
+         }), mk.close()
+       } catch {
+         return null
+       }
+       return kk
+     }
+ 
+ ... (434 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/298.js#L4)

```diff
-   41143: (EE, mE, XE) => {
+   39384: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/298.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/298.js#L6)

```diff
-       rasterNametag: () => lE
+       packDisplayName: () => Xk,
+       packModelMessage: () => Uk,
+       packModelSummary: () => lk,
+       refusedPackModels: () => gk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L8-L23` → after: `L11-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L11-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/298.js#L11-L25) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/298.js#L8-L23)

```diff
-     var uE = XE(41148),
-       OE = XE(41151),
-       pE = XE(41221);
-     async function lE(EE) {
-       var mE;
-       await pE.n.load();
-       const XE = {
-           name: EE.name,
-           info: null,
-           colour: null !== (mE = EE.nameColour) && void 0 !== mE ? mE : "default",
-           ranks: EE.ranks,
-           effects: [],
-           health: null,
-           YD: null,
-           hideNameSeed: null,
-           player: !EE.isYou && void 0 === EE.relation
+     var Qk = Gk(6192),
+       hk = Gk(6199);
+     const ck = "DRACO",
+       xk = 0,
+       Hk = 1,
+       Jk = 0,
+       dk = 1,
+       Zk = 32768;
+ 
+     function jk(kk) {
+       const mk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
+       let Gk = 0;
+       const Qk = () => {
+           if (Gk >= kk.byteLength) throw new RangeError("past the stream");
+           return kk[Gk++]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L25-L33` → after: `L27-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L27-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/298.js#L27-L93) · [Before (L25-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/298.js#L25-L33)

```diff
-         lE = document.createElement("canvas");
-       lE.getContext("2d", {
-         willReadFrequently: !0
-       });
-       const [UE, DE] = (0, OE.d)((0, OE.h)(uE.e.Nametag, XE), lE, !0);
-       return 0 === UE || 0 === DE ? null : {
-         src: lE.toDataURL("image/png"),
-         width: UE,
-         height: DE
+         hk = () => {
+           if (Gk + 4 > kk.byteLength) throw new RangeError("past the stream");
+           const Qk = mk.getUint32(Gk, !0);
+           return Gk += 4, Qk
+         },
+         jk = () => {
+           let kk = 0;
+           for (let mk = 0; mk < 35; mk += 7) {
+             const Gk = Qk();
+             if (kk += (127 & Gk) * 2 ** mk, 0 === (128 & Gk)) return kk
+           }
+           throw new RangeError("varint too long")
+         };
+       try {
+         for (let kk = 0; kk < ck.length; kk++)
+           if (Qk() !== ck.charCodeAt(kk)) return null;
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L36-L55` → after: `L96-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L96-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/298.js#L96-L154) · [Before (L36-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/298.js#L36-L55)

```diff
-   },
-   41110: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       holdPreviewsLow: () => pE.f,
-       openLiveFigure: () => zE,
-       pageRenderBackend: () => TE.M,
-       rasterNametag: () => JE.rasterNametag,
-       yoursOnly: () => yE
-     });
-     var uE = XE(4493),
-       OE = XE(38912),
-       pE = XE(41116),
-       lE = XE(41123),
-       UE = XE(5626),
-       DE = XE(6498);
-     var qE = XE(41125),
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Mk(kk, mk, Gk) {
+       var Qk, hk;
+       if (null === (Qk = null === (hk = kk.extensionsUsed) || void 0 === hk ? void 0 : hk.includes("KHR_draco_mesh_compression")) || void 0 === Qk || !Qk) return null;
+       for (const Xk of null !== (ck = kk.meshes) && void 0 !== ck ? ck : []) {
+         var ck;
+         for (const Qk of Xk.primitives) {
+           var xk, Hk, Jk, dk, Zk, Mk;
+           const hk = null === (xk = Qk.extensions) || void 0 === xk ? void 0 : xk.KHR_draco_mesh_compression;
+           if ("object" !== typeof hk || null === hk) continue;
+           const ck = null === (Hk = kk.bufferViews) || void 0 === Hk ? void 0 : Hk[hk.bufferView];
+           if (null === mk || void 0 === ck) return nk;
+           const Xk = null !== (Jk = ck.byteOffset) && void 0 !== Jk ? Jk : 0,
+             Uk = jk(mk.subarray(Xk, Xk + ck.byteLength));
+           if (null === Uk && !Gk) continue;
+           const gk = null !== (dk = kk.accessors) && void 0 !== dk ? dk : [],
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L58-L210` → after: `L157-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/298.js#L157-L161) · [Before (L58-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/298.js#L58-L210)

```diff
-       let {
-         canvas: XE,
-         x: uE,
-         width: OE
-       } = EE;
-       if (0 === OE || 0 === XE.height) return null;
-       if (LE ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === LE) return null;
-       const pE = LE.canvas;
-       pE.height = Math.min(XE.height, mE), pE.width = Math.max(1, Math.round(OE * pE.height / XE.height));
-       const lE = LE;
-       return lE.imageSmoothingQuality = "high", lE.drawImage(XE, uE, 0, OE, XE.height, 0, 0, pE.width, pE.height), {
-         cols: pE.width,
-         rows: pE.height,
-         pixels: lE.getImageData(0, 0, pE.width, pE.height).data
- ... (137 more removed lines; see GitHub link above)
+       const Gk = Object.keys(mk);
+       if (0 === Gk.length) return null;
+       if (1 === Gk.length) return Uk(kk, Gk[0], mk[Gk[0]]);
+       const Qk = Gk.map((kk => `"${kk}" ${mk[kk]}`)).join("; ");
+       return `Texture pack "${kk}": ${Gk.length} models were not loaded (${Qk}). The default models are used instead.`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L5-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L5-L202) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L4)

```diff
-   42293: (EE, mE, XE) => {
+   42779: (kk, mk, Gk) => {
+     function Qk() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function hk(kk) {
+       return kk instanceof Uint8Array && (!Qk() || !Buffer.isBuffer(kk))
+     }
+ 
+     function ck(kk) {
+       return kk instanceof ArrayBuffer
+     }
+ 
+     function xk(kk) {
+       return !!Qk() && Buffer.isBuffer(kk)
+     }
+ ... (182 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6-L7` → after: `L204-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L204-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L204-L365) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L6-L7)

```diff
-       c: () => IE,
-       g: () => lE,
+       d: () => ck,
+       f: () => hk,
+       h: () => dk,
+       l: () => nk,
+       o: () => xk,
+       r: () => ek
+     });
+     var Qk = Gk(42928);
+     const hk = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       ck = [-1, 1, 2, 3, 4, 5, 6, 8],
+       xk = kk => {
+         if (!kk || kk.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const mk = new Qk.c(kk),
+           Gk = Hk(mk),
+           {
+             frequencyIndex: hk,
+ ... (146 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L11` → after: `L369-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L369-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L369-L2502) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L11)

```diff
-       q: () => DE
+       r: () => Wk,
+       v: () => Xm,
+       y: () => gk,
+       A: () => lk,
+       E: () => rk,
+       I: () => Ck,
+       M: () => Ok,
+       Q: () => Fk,
+       T: () => Nk,
+       S: () => pk,
+       W: () => Tk,
+       _: () => ek,
+       cb: () => Ik,
+       eb: () => tk,
+       hb: () => Mk,
+       jb: () => nk,
+ ... (2118 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L13-L14` → after: `L2504-L2683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2504-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L2504-L2683) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L13-L14)

```diff
-     var uE = XE(86),
-       OE = XE(962);
+     var Qk = Gk(42930),
+       hk = Gk(42900),
+       ck = Gk(42997);
+     new Map, new Map;
+     const xk = kk => {
+         if (!kk || "object" !== typeof kk) throw new TypeError("Encoding config must be an object.");
+         if (!Qk.r.includes(kk.codec)) throw new TypeError(`Invalid video codec '${kk.codec}'. Must be one of: ${Qk.r.join(", ")}.`);
+         const mk = kk.bitrate;
+         if (void 0 === kk.quality && void 0 === mk) throw new TypeError("config.quality must be provided.");
+         if (void 0 !== kk.quality && void 0 !== mk) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
+         if (void 0 !== kk.quality && !(kk.quality instanceof Mk)) throw new TypeError("config.quality, when provided, must be a Quality.");
+         if (void 0 !== mk && !(mk instanceof Mk) && (!Number.isInteger(mk) || mk <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
+         if (void 0 !== kk.keyFrameInterval && (!Number.isFinite(kk.keyFrameInterval) || kk.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
+         if (void 0 !== kk.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(kk.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
+         if (void 0 !== kk.transform) {
+           if ("object" !== typeof kk.transform || !kk.transform) throw new TypeError("config.transform, when provided, must be an object.");
+ ... (164 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L16-L21` → after: `L2685-L2714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2685-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L2685-L2714) · [Before (L16-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L16-L21)

```diff
-       frame: EE => {
-         const mE = requestAnimationFrame((() => {
-           EE()
-         }));
-         return () => {
-           cancelAnimationFrame(mE)
+         "very-low": 0,
+         low: .25,
+         medium: .5,
+         high: .75,
+         "very-high": 1
+       },
+       ek = {
+         avc: {
+           min: 0,
+           max: 51,
+           worst: 41,
+           best: 16
+         },
+         hevc: {
+           min: 0,
+           max: 51,
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L24-L27` → after: `L2717-L6755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2717-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L2717-L6755) · [Before (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L24-L27)

```diff
-       afterFrame: EE => {
-         const mE = setTimeout(EE, 0);
-         return () => {
-           clearTimeout(mE)
+       Xk = kk => .3 * Math.exp(2.5538 * kk),
+       Uk = (kk, mk, Gk, Qk) => {
+         const hk = mk * Gk,
+           ck = 3e6,
+           xk = ck * Math.pow(hk / 2073600, .95) * {
+             avc: 1,
+             hevc: .6,
+             vp9: .6,
+             av1: .4,
+             vp8: 1.2,
+             prores: 73.33333333333333
+           } [kk] * Qk;
+         return 1e3 * Math.ceil(xk / 1e3)
+       },
+       gk = (kk, mk) => "avc" === kk ? {
+         avc: {
+ ... (4023 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L29-L31` → after: `L6757-L6768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6757-L6768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L6757-L6768) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L29-L31)

```diff
-       },
-       hidden: () => "hidden" === document.visibilityState
-     };
+       }("function" === typeof SuppressedError ? SuppressedError : function(kk, mk, Gk) {
+         var Qk = new Error(Gk);
+         return Qk.name = "SuppressedError", Qk.error = kk, Qk.suppressed = mk, Qk
+       });
+     (0, Qk.kc)();
+     let Hk = -1 / 0,
+       Jk = -1 / 0,
+       dk = null;
+     "undefined" !== typeof FinalizationRegistry && (dk = new FinalizationRegistry((kk => {
+       const mk = performance.now();
+       "video" === kk.type ? (mk - Hk >= 1e3 && (hk.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Hk = mk), "undefined" !== typeof V … [truncated]
+     })));
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L34-L37` → after: `L6771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L6771) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L34-L37)

```diff
-         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OE.g,
-           mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pE,
-           XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
-         this.idle = EE, this.page = mE, this.onHiddenMount = XE, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
+         this._referenceCount = 0, this._lastAllocationBuffer = null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L39-L43` → after: `L6773-L6959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6773-L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L6773-L6959) · [Before (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L39-L43)

```diff
-       request(EE) {
-         let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.shown ? (EE(), () => {}) : (mE ? this.waiting.unshift(EE) : this.waiting.push(EE), this.schedule(), () => {
-           const mE = this.waiting.indexOf(EE);
-           mE >= 0 && (this.waiting.splice(mE, 1), this.settle())
+     }
+     const jk = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
+       Mk = new Set(jk);
+     class nk {
+       get codedWidth() {
+         return this.visibleRect.width
+       }
+       get codedHeight() {
+         return this.visibleRect.height
+       }
+       get displayWidth() {
+         return this.rotation % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight
+       }
+       get displayHeight() {
+         return this.rotation % 180 === 0 ? this.squarePixelHeight : this.squarePixelWidth
+       }
+ ... (171 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L46-L47` → after: `L6962-L6963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6962-L6963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L6962-L6963) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L46-L47)

```diff
-       show() {
-         this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
+       close() {
+         this._closed || (dk?.unregister(this), this._data instanceof Zk ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : pk(this._data) ? this._data.close() : this._data = null, this._closed = !0)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L49-L54` → after: `L6965-L6970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6965-L6970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L6965-L6970) · [Before (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L49-L54)

```diff
-       finish(EE) {
-         this.finishing = !0, this.allMounted.length = 0;
-         const mE = () => {
-           this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? EE() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(mE))
-         };
-         this.shown || 0 === this.waiting.length || this.page.hidden() ? mE() : this.page.afterFrame(mE)
+       allocationSize() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (Rk(kk), this._closed) throw new Error("VideoSample is closed.");
+         if (null == (kk.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
+         if (pk(this._data)) return this._data.allocationSize(kk);
+         return ik(this, kk).allocationSize
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L56-L59` → after: `L6972-L7113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6972-L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L6972-L7113) · [Before (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L56-L59)

```diff
-       whenAllMounted(EE) {
-         return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (EE(), () => {}) : (this.allMounted.push(EE), () => {
-           const mE = this.allMounted.indexOf(EE);
-           mE >= 0 && this.allMounted.splice(mE, 1)
+       async copyTo(kk) {
+         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         if (!(0, Qk.xb)(kk)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (Rk(mk), this._closed) throw new Error("VideoSample is closed.");
+         if (null == (mk.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
+         if ((0, Qk.L)(null !== this._data), pk(this._data)) return this._data.copyTo(kk, mk);
+         if (mk.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(mk.format)) {
+           if (!(this._data instanceof Zk)) {
+             if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
+             const Gk = this.toVideoFrame(),
+               Qk = await Gk.copyTo(kk, mk);
+             return Gk.close(), Qk
+           } {
+             const Gk = {
+               stack: [],
+               error: void 0,
+ ... (126 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L62-L90` → after: `L7116-L7172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7116-L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L7116-L7172) · [Before (L62-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L62-L90)

```diff
-       hurry() {
-         1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
-       }
-       mountForTask() {
-         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
-         const mE = performance.now();
-         for (; this.waiting.length > 0 && EE() && (this.mountNext(), !(performance.now() - mE >= 30)););
-       }
-       mountWhile(EE) {
-         for (; this.waiting.length > 0 && EE();) this.mountNext()
-       }
-       schedule() {
-         0 !== this.waiting.length && (this.cancelIdle ??= this.idle((EE => {
-           this.cancelIdle = null, this.mountForTask((() => EE.timeRemaining() >= 8)), this.schedule()
-         })), this.cancelFrame ??= this.page.frame((() => {
-           this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
- ... (13 more removed lines; see GitHub link above)
+       draw(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
+         let dk = 0,
+           Zk = 0,
+           jk = this.displayWidth,
+           Mk = this.displayHeight,
+           nk = 0,
+           ek = 0,
+           Xk = this.displayWidth,
+           Uk = this.displayHeight;
+         if (void 0 !== ck ? (dk = mk, Zk = Gk, jk = Qk, Mk = hk, nk = ck, ek = xk, void 0 !== Hk ? (Xk = Hk, Uk = Jk) : (Xk = jk, Uk = Mk)) : (nk = mk, ek = Gk, void 0 !== Qk && (Xk = Qk, Uk = hk)), !("undefined" !== typeof CanvasRenderingContext2D && kk instanceof CanvasRenderin … [truncated]
+         if (!Number.isFinite(dk)) throw new TypeError("sx must be a number.");
+         if (!Number.isFinite(Zk)) throw new TypeError("sy must be a number.");
+         if (!Number.isFinite(jk) || jk < 0) throw new TypeError("sWidth must be a non-negative number.");
+         if (!Number.isFinite(Mk) || Mk < 0) throw new TypeError("sHeight must be a non-negative number.");
+         if (!Number.isFinite(nk)) throw new TypeError("dx must be a number.");
+         if (!Number.isFinite(ek)) throw new TypeError("dy must be a number.");
+ ... (41 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L93-L96` → after: `L7178-L7186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7178-L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L7178-L7186) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L93-L96)

```diff
-       settle() {
-         if (0 === this.waiting.length) {
-           this.stop();
-           for (const EE of this.allMounted.splice(0)) EE()
+       _unmapSourceRegion(kk, mk, Gk, Qk, hk, ck) {
+         if (ck) {
+           kk = (hk % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - kk - Gk
+         }
+         return 90 === hk ? [kk, mk, Gk, Qk] = [mk, this.squarePixelHeight - kk - Gk, Qk, Gk] : 180 === hk ? [kk, mk] = [this.squarePixelWidth - kk - Gk, this.squarePixelHeight - mk - Qk] : 270 === hk && ([kk, mk, Gk, Qk] = [this.squarePixelWidth - mk - Qk, kk, Qk, Gk]), {
+           sx: kk,
+           sy: mk,
+           sWidth: Gk,
+           sHeight: Qk
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L99-L101` → after: `L7189-L7219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7189-L7219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L7189-L7219) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L99-L101)

```diff
-       stop() {
-         var EE, mE, XE;
-         null === (EE = this.cancelIdle) || void 0 === EE || EE.call(this), this.cancelIdle = null, null === (mE = this.cancelFrame) || void 0 === mE || mE.call(this), this.cancelFrame = null, null === (XE = this.cancelAfterFrame) || void 0 === XE || XE.call(this), this.cancelAfte … [truncated]
+       _drawWithFitAndMipmapping(kk, mk, Gk) {
+         const Qk = kk.width,
+           hk = kk.height,
+           [ck, xk] = Gk.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
+           Hk = Gk.crop ? Gk.crop.width : ck,
+           Jk = Gk.crop ? Gk.crop.height : xk;
+         let dk = 0;
+         2 * Qk < Hk && 2 * hk < Jk && (dk = Math.floor(Math.log2(Math.min(Hk / Qk, Jk / hk))));
+         const Zk = Qk * 2 ** dk,
+           jk = hk * 2 ** dk,
+           {
+             canvas: Mk,
+             context: nk,
+             isNew: ek
+           } = dk > 0 ? gk(Zk, jk) : {
+             canvas: kk,
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L103-L108` → after: `L7221-L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7221-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L7221-L7307) · [Before (L103-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L103-L108)

```diff
-     }
-     let UE = null;
- 
-     function DE(EE) {
-       return UE = EE, () => {
-         UE === EE && (UE = null)
+       toCanvasImageSource() {
+         if (this._closed) throw new Error("VideoSample is closed.");
+         if ((0, Qk.L)(null !== this._data), this._data instanceof Zk || this._data instanceof Uint8Array) {
+           const kk = this.toVideoFrame();
+           return queueMicrotask((() => kk.close())), kk
+         }
+         return this._data
+       }
+       async transform(kk) {
+         if (!kk || "object" !== typeof kk) throw new TypeError("options must be an object.");
+         if (void 0 !== kk.width && (!Number.isInteger(kk.width) || kk.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
+         if (void 0 !== kk.height && (!Number.isInteger(kk.height) || kk.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
+         if (void 0 !== kk.roundDimensionsTo && (!Number.isInteger(kk.roundDimensionsTo) || kk.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
+         if (void 0 !== kk.fit && !["fill", "contain", "cover"].includes(kk.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
+         if (void 0 !== kk.width && void 0 !== kk.height && void 0 === kk.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
+         if (void 0 !== kk.rotate && ![0, 90, 180, 270].includes(kk.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
+ ... (71 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L111-L142` → after: `L7310-L7311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7310-L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L7310-L7311) · [Before (L111-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L111-L142)

```diff
- 
-     function qE() {
-       var EE;
-       null === (EE = UE) || void 0 === EE || EE.hurry()
-     }
- 
-     function CE(EE) {
-       null !== UE ? UE.finish(EE) : EE()
-     }
-     const IE = (0, uE.createContext)(null);
- 
-     function cE(EE) {
-       let {
-         children: mE,
-         first: XE = !1
-       } = EE;
- ... (16 more removed lines; see GitHub link above)
+     const ek = [],
+       Xk = [];
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L144-L163` → after: `L7313-L7362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7313-L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L7313-L7362) · [Before (L144-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L144-L163)

```diff
-     const OE = new Set;
- 
-     function pE() {
-       for (const EE of [...OE]) EE()
-     }
- 
-     function lE(EE) {
-       let mE = !0;
-       uE++, 1 === uE && pE();
-       const XE = () => {
-         mE && (mE = !1, null === EE || void 0 === EE || EE.removeEventListener("abort", XE), uE--, 0 === uE && pE())
-       };
-       return null !== EE && void 0 !== EE && EE.aborted ? XE() : null === EE || void 0 === EE || EE.addEventListener("abort", XE, {
-         once: !0
-       }), XE
-     }
- ... (4 more removed lines; see GitHub link above)
+     const gk = (kk, mk) => {
+       for (const Qk of Xk)
+         if (Qk.canvas.width === kk && Qk.canvas.height === mk) return Qk.age = Uk++, {
+           canvas: Qk.canvas,
+           context: Qk.context,
+           isNew: !1
+         };
+       let Gk;
+       if ("undefined" !== typeof OffscreenCanvas) Gk = new OffscreenCanvas(kk, mk);
+       else {
+         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
+         Gk = document.createElement("canvas"), Gk.width = kk, Gk.height = mk
+       }
+       const hk = Gk.getContext("2d", {
+         alpha: !0,
+         willReadFrequently: !1
+ ... (34 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L165-L167` → after: `L7364-L7580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7364-L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L7364-L7580) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L165-L167)

```diff
- 
-     function DE() {
-       return uE > 0
+     const pk = kk => "undefined" !== typeof VideoFrame && kk instanceof VideoFrame,
+       qk = (kk, mk, Gk) => {
+         const hk = Math.min(kk.left, mk),
+           ck = Math.min(kk.top, Gk),
+           xk = Math.min(kk.width, mk - hk),
+           Hk = Math.min(kk.height, Gk - ck);
+         return (0, Qk.L)(xk >= 0), (0, Qk.L)(Hk >= 0), {
+           left: hk,
+           top: ck,
+           width: xk,
+           height: Hk
+         }
+       },
+       Ck = (kk, mk) => {
+         if (!kk || "object" !== typeof kk) throw new TypeError(mk + "crop, when provided, must be an object.");
+         if (!Number.isInteger(kk.left) || kk.left < 0) throw new TypeError(mk + "crop.left must be a non-negative integer.");
+ ... (201 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L169-L172` → after: `L7582-L7912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7582-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L7582-L7912) · [Before (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L169-L172)

```diff
- 
-     function qE(EE) {
-       return OE.add(EE), () => {
-         OE.delete(EE)
+     class Dk {
+       get microsecondTimestamp() {
+         return Math.trunc(Qk.v * this.timestamp)
+       }
+       get microsecondDuration() {
+         return Math.trunc(Qk.v * this.duration)
+       }
+       constructor(kk) {
+         if (this._closed = !1, Ok(kk)) {
+           if (null === kk.format) throw new TypeError("AudioData with null format is not supported.");
+           this._data = kk, this.format = kk.format, this.sampleRate = kk.sampleRate, this.numberOfFrames = kk.numberOfFrames, this.numberOfChannels = kk.numberOfChannels, this.timestamp = kk.timestamp / 1e6, this.duration = kk.numberOfFrames / kk.sampleRate
+         } else if (kk instanceof uk) {
+           if (this._data = kk, kk._referenceCount++, this.format = kk.getFormat(), !Sk.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
+           if (this.sampleRate = kk.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
+           if (this.numberOfFrames = kk.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
+           if (this.numberOfChannels = kk.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
+ ... (315 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L176` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8071) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L176)

```diff
-   42074: (EE, mE, XE) => {
+   42959: (kk, mk, Gk) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L179` → after: `L8074-L8076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8074-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8074-L8076) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L179)

```diff
-       e: () => pE
+       f: () => dk,
+       g: () => ck,
+       j: () => Jk
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L181-L195` → after: `L8078-L8117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8078-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8078-L8117) · [Before (L181-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L181-L195)

```diff
-     var uE = XE(41281);
-     let OE = null;
- 
-     function pE(EE) {
-       OE = EE
-     }
- 
-     function lE() {
-       const EE = OE;
-       if (void 0 === (null === EE || void 0 === EE ? void 0 : EE.aY)) return null;
-       if ((0, uE.j)(EE)) return !1;
-       try {
-         return EE.aY()
-       } catch (mE) {
-         return (0, uE.l)(EE, mE), !1
+     const Qk = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
+       hk = /^WEBVTT(.|\n)*?\n{2}/,
+       ck = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
+     class xk {
+       constructor(kk) {
+         this.preambleText = null, this.preambleEmitted = !1, this.options = kk
+       }
+       parse(kk) {
+         let mk;
+         if (kk = kk.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Qk.lastIndex = 0, !this.preambleText) {
+           if (!hk.test(kk)) throw new Error("WebVTT preamble incorrect.");
+           mk = Qk.exec(kk);
+           const Gk = kk.slice(0, mk?.index ?? kk.length).trimEnd();
+           if (!Gk) throw new Error("No WebVTT preamble provided.");
+           this.preambleText = Gk, mk && (kk = kk.slice(mk.index), Qk.lastIndex = 0)
+         }
+ ... (24 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L199` → after: `L8134-L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8134-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8134-L8135) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L199)

```diff
-   41116: (EE, mE, XE) => {
+   42971: (kk, mk, Gk) => {
+     var Qk;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L201-L203` → after: `L8137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8137) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L201-L203)

```diff
-       A: () => bE,
-       D: () => hE,
-       b: () => RE,
+       c: () => dk,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L206-L212` → after: `L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8140) · [Before (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L206-L212)

```diff
-       l: () => jE,
-       n: () => yE,
-       p: () => HE,
-       q: () => TE,
-       u: () => BE,
-       w: () => zE,
-       z: () => QE
+       n: () => xk
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L214-L235` → after: `L8142-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8142-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8142-L8147) · [Before (L214-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L214-L235)

```diff
-     var uE = XE(7189);
-     const OE = 30,
-       pE = 4,
-       lE = 10,
-       UE = 5,
-       DE = 3;
-     let qE = 0,
-       CE = [],
-       IE = !1,
-       cE = !1,
-       LE = null,
-       ME = !1,
-       eE = Number.NEGATIVE_INFINITY,
-       AE = [],
-       PE = [],
-       oE = [];
- ... (6 more removed lines; see GitHub link above)
+     var hk = Gk(42978),
+       ck = Gk(42900);
+     "undefined" !== typeof(Qk || (Qk = Gk.t(hk, 2))) && (Qk || (Qk = Gk.t(hk, 2)));
+     class xk extends ck.l {
+       constructor() {
+         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L237-L250` → after: `L8149-L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8149-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8149-L8150) · [Before (L237-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L237-L250)

```diff
-     }
- 
-     function TE() {
-       var EE;
-       let mE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OE,
-         XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       qE + CE.length === 0 && (IE = !1);
-       const uE = {
-         fps: mE,
-         costAware: null !== (EE = XE.costAware) && void 0 !== EE && EE
-       };
-       return uE.costAware && !CE.some(SE) && (PE = []), CE.push(uE), () => {
-         const EE = CE.indexOf(uE);
-         EE >= 0 && CE.splice(EE, 1)
+       _setMonotonicity(kk) {
+         !1 !== this._monotonicity && (this._monotonicity = kk)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L252-L283` → after: `L8152-L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8152-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8152-L8160) · [Before (L252-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L252-L283)

```diff
-     }
- 
-     function yE(EE) {
-       EE && !cE && (cE = !0, LE = performance.now())
-     }
- 
-     function bE() {
-       return LE
-     }
- 
-     function HE(EE) {
-       ME = EE
-     }
- 
-     function hE() {
-       return ME
- ... (16 more removed lines; see GitHub link above)
+       _dispatchWrite(kk, mk) {
+         this.onwrite?.(kk, mk), this._emit("write", {
+           start: kk,
+           end: mk
+         })
+       }
+       slice(kk) {
+         if (!Number.isInteger(kk) || kk < 0) throw new TypeError("offset must be a non-negative integer.");
+         return new jk(this, kk)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L287-L289` → after: `L8163-L8203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8163-L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8163-L8203) · [Before (L287-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L287-L289)

```diff
- 
-     function SE(EE) {
-       return EE.costAware
+     const Hk = 65536,
+       Jk = 2 ** 32;
+     class dk extends xk {
+       constructor() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (super(), this.buffer = null, this._maxPos = 0, !kk || "object" !== typeof kk) throw new TypeError("BufferTarget options, when provided, must be an object.");
+         if (void 0 !== kk.onFinalize && "function" !== typeof kk.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
+         if (this._options = kk, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
+           this._buffer = new ArrayBuffer(Hk, {
+             maxByteLength: Jk
+           })
+         } catch {
+           this._buffer = new ArrayBuffer(Hk), this._supportsResize = !1
+         } else this._buffer = new ArrayBuffer(Hk);
+         this._bytes = new Uint8Array(this._buffer)
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L291-L293` → after: `L8205-L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8205-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8205-L8214) · [Before (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L291-L293)

```diff
- 
-     function iE() {
-       return 0 === qE && CE.length > 0 && CE.every(SE)
+     class Zk extends xk {
+       _start() {}
+       _write(kk, mk) {
+         this._dispatchWrite(mk, mk + kk.byteLength)
+       }
+       async _flush() {}
+       async _finalize() {
+         this._emit("finalized")
+       }
+       async _close() {}
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L295-L302` → after: `L8216-L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8216-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8216-L8233) · [Before (L295-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L295-L302)

```diff
- 
-     function sE() {
-       const EE = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return oE.push(EE), () => (oE = oE.filter((mE => mE !== EE)), EE)
+     class jk extends xk {
+       constructor(kk, mk) {
+         super(), this._baseTarget = kk, this._offset = mk
+       }
+       _start() {}
+       _write(kk, mk) {
+         this._baseTarget._write(kk, this._offset + mk), this._dispatchWrite(mk, mk + kk.byteLength)
+       }
+       _flush() {
+         return this._baseTarget._flush()
+       }
+       async _finalize() {
+         this._emit("finalized")
+       }
+       async _close() {}
+       _setMonotonicity(kk) {
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L304-L307` → after: `L8235-L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8235-L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8235-L8238) · [Before (L304-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L304-L307)

```diff
- 
-     function RE(EE) {
-       return AE.push(EE), () => {
-         AE = AE.filter((mE => mE !== EE))
+     class Mk {
+       constructor(kk, mk) {
+         if (this.rootPath = kk, this.getTarget = mk, "string" !== typeof kk) throw new TypeError("rootPath must be a string.");
+         if ("function" !== typeof mk) throw new TypeError("getTarget must be a function.")
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L310-L320` → after: `L8241-L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8241-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/299.js#L8241-L8302) · [Before (L310-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/299.js#L310-L320)

```diff
- 
-     function BE(EE) {
-       iE() && (PE.push(EE), PE.length > UE && PE.shift());
-       for (const uE of oE) uE.draws++, uE.costMs += EE, uE.maxMs = Math.max(uE.maxMs, EE);
-       if (0 === AE.length) return;
-       const mE = AE;
-       AE = [];
-       for (const uE of mE) try {
-         uE()
-       } catch (XE) {
-         console.warn("[bloxd-previews] an after-draw callback threw", XE)
+   },
+   42951: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Qk
+     });
+     const Qk = "Mediabunny v1.61.3"
+   },
+   42964: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => hk
+     });
+     var Qk = Gk(42900);
+     class hk {
+       constructor(kk, mk) {
+         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, kk._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
+         this.target = kk, kk._setMonotonicity(mk), kk._writerAcquired = !0
+ ... (46 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/300.js#L4)

```diff
-   41143: (EE, mE, XE) => {
+   43902: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/300.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/300.js#L6)

```diff
-       rasterNametag: () => lE
+       default: () => ck
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L8-L34` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/300.js#L8-L12) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/300.js#L8-L34)

```diff
-     var uE = XE(41148),
-       OE = XE(41151),
-       pE = XE(41221);
-     async function lE(EE) {
-       var mE;
-       await pE.n.load();
-       const XE = {
-           name: EE.name,
-           info: null,
-           colour: null !== (mE = EE.nameColour) && void 0 !== mE ? mE : "default",
-           ranks: EE.ranks,
-           effects: [],
-           health: null,
-           YD: null,
-           hideNameSeed: null,
-           player: !EE.isYou && void 0 === EE.relation
- ... (11 more removed lines; see GitHub link above)
+     var Qk = Gk(41397),
+       hk = Gk.n(Qk);
+ 
+     function ck() {
+       return hk()('/*! For license information please see replayMoments.worker.cd4a90c6.worker.js.LICENSE.txt */\n(()=>{var kk={8:(kk,mk,Gk)=>{var Qk=Gk(12),hk=Gk(28);kk.exports={Protocol:Qk.Service,assemble:Qk.assembleProtocol},hk.copyOwnProperties(Qk,kk.exports)},12:(kk,mk,Gk)= … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L37-L45` → after: `L15-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L15-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/300.js#L15-L36) · [Before (L37-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/300.js#L37-L45)

```diff
-   41155: (EE, mE, XE) => {
-     function uE(EE, mE, XE) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(EE, mE).getContext("2d", XE);
-       const uE = document.createElement("canvas");
-       return uE.width = EE, uE.height = mE, uE.getContext("2d", XE)
-     }
- 
-     function OE(EE, mE) {
-       return EE.getContext("2d", mE)
+   41397: kk => {
+     kk.exports = function(kk, mk, Gk, Qk) {
+       var hk = self || window;
+       try {
+         try {
+           var ck;
+           try {
+             ck = new hk.Blob([kk])
+           } catch (dk) {
+             (ck = new(hk.BlobBuilder || hk.WebKitBlobBuilder || hk.MozBlobBuilder || hk.MSBlobBuilder)).append(kk), ck = ck.getBlob()
+           }
+           var xk = hk.URL || hk.webkitURL,
+             Hk = xk.createObjectURL(ck),
+             Jk = new hk[mk](Hk, Gk);
+           return xk.revokeObjectURL(Hk), Jk
+         } catch (dk) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L6)

```diff
-   43993: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => UE
+   41403: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       CAPPED_COUNTS_VISIT_CAP: () => ck,
+       reportCappedWasmFailure: () => Jk,
+       reportUncappedWasmFailure: () => Hk,
+       reportWasmCrash: () => hk,
+       reportWasmFailure: () => xk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L8-L11` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/301.js#L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/301.js#L8-L11)

```diff
-     var uE = XE(41556),
-       OE = XE(2649),
-       pE = XE(5164);
-     const lE = 1e3;
+     var Qk = Gk(2349);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L14-L27` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/301.js#L15) · [Before (L14-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/301.js#L14-L27)

```diff
-       let mE;
-       const XE = () => {
-           clearTimeout(mE);
-           const EE = (0, pE.C)(),
-             XE = (0, uE.j)(EE);
-           null !== XE && (mE = setTimeout(UE, Math.min(XE - EE + lE, OE.b)))
-         },
-         UE = () => {
-           EE(), XE()
-         },
-         DE = (0, pE.s)(UE);
-       return XE(), () => {
-         clearTimeout(mE), DE()
-       }
+       (0, Qk.reportClientError)("wasm_load", kk.message, kk.code)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L29-L36` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/301.js#L17) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/301.js#L29-L36)

```diff
-   },
-   43988: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => pE,
-       e: () => lE,
-       g: () => OE
-     });
-     var uE = XE(41164);
+     const ck = Qk.MAX_ERRORS_PER_VISIT - 4;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L38-L50` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/301.js#L19-L22) · [Before (L38-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/301.js#L38-L50)

```diff
-     function OE(EE) {
-       const mE = new Map;
-       for (const uE of EE) {
-         var XE;
-         if (uE) mE.set(uE.currency, (null !== (XE = mE.get(uE.currency)) && void 0 !== XE ? XE : 0) + uE.amount)
-       }
-       return [...mE].map((EE => {
-         let [mE, XE] = EE;
-         return {
-           currency: mE,
-           amount: XE
-         }
-       }))
+     function xk(kk, mk, Gk, hk) {
+       (0, Qk.reportClientError)(kk, mk, Gk, !1, Qk.MAX_ERRORS_PER_VISIT, {
+         context: hk
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L53-L74` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/301.js#L25-L28) · [Before (L53-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/301.js#L53-L74)

```diff
-     function pE(EE) {
-       let mE = 0;
-       for (const XE of EE.achClaims) mE += XE.achXp;
-       return {
-         keys: EE.achClaims.map((EE => {
-           let {
-             achKey: mE
-           } = EE;
-           return mE
-         })),
-         xp: mE,
-         rewards: OE(EE.achClaims.map((EE => {
-           let {
-             achReward: mE
-           } = EE;
-           return mE && {
- ... (6 more removed lines; see GitHub link above)
+     function Hk(kk, mk, Gk, hk) {
+       (0, Qk.reportClientError)(kk, mk, Gk, !1, 1 / 0, {
+         context: hk
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L77-L945` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/301.js#L31-L34) · [Before (L77-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/301.js#L77-L945)

```diff
-     function lE(EE, mE) {
-       const XE = [EE.newLevel, mE.newLevel].filter((EE => null !== EE));
-       return {
-         keys: [...EE.keys, ...mE.keys],
-         xp: EE.xp + mE.xp,
-         rewards: OE([...EE.rewards, ...mE.rewards]),
-         newLevel: 0 === XE.length ? null : Math.max(...XE)
-       }
-     }
-   },
-   43949: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => AE
-     });
-     var uE = XE(4435),
-       OE = XE(4444),
- ... (853 more removed lines; see GitHub link above)
+     function Jk(kk, mk, Gk, hk) {
+       (0, Qk.reportClientError)(kk, mk, Gk, !1, ck, {
+         context: hk
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/302.js#L4)

```diff
-   41229: (EE, mE, XE) => {
+   44355: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => ck,
+       g: () => xk
+     });
+     var Qk = Gk(2586);
+     let hk = !1;
+ 
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L6` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/302.js#L13) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/302.js#L6)

```diff
-       return XE(41234)
+       hk = !0
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L10-L17` → after: `L17-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L17-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/302.js#L17-L391) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/302.js#L10-L17)

```diff
-       return XE(41240)
-     }
- 
-     function pE(EE) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(EE)
-     }
-     XE.d(mE, {
-       b: () => pE,
+       hk && (hk = !1, (0, Qk.b)())
+     }
+   },
+   42099: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => ck,
+       g: () => xk,
+       i: () => Hk
+     });
+     let Qk = !1;
+     const hk = [];
+ 
+     function ck() {
+       return Qk
+     }
+ 
+ ... (359 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L19-L26` → after: `L393-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L393-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/302.js#L393-L631) · [Before (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/302.js#L19-L26)

```diff
-       j: () => OE
-     })
-   },
-   41234: (EE, mE, XE) => {
-     EE.exports = XE.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   41240: (EE, mE, XE) => {
-     EE.exports = XE.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+       g: () => Dk,
+       h: () => ak
+     });
+     var Qk = Gk(1494),
+       hk = Gk(732),
+       ck = Gk(110),
+       xk = Gk(7791),
+       Hk = Gk(43969),
+       Jk = Gk(43988),
+       dk = Gk(41787),
+       Zk = Gk(44330),
+       jk = Gk(44317),
+       Mk = Gk(44002),
+       nk = Gk(44010);
+ 
+     function ek(kk) {
+ ... (223 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L35) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L4)

```diff
-   41325: (EE, mE, XE) => {
+   41499: (kk, mk, Gk) => {
+     function Qk(kk, mk, Gk) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, mk).getContext("2d", Gk);
+       const Qk = document.createElement("canvas");
+       return Qk.width = kk, Qk.height = mk, Qk.getContext("2d", Gk)
+     }
+ 
+     function hk(kk, mk) {
+       return kk.getContext("2d", mk)
+     }
+     Gk.d(mk, {
+       e: () => hk,
+       i: () => Qk
+     })
+   },
+   41761: (kk, mk, Gk) => {
+ ... (16 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9-L10` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L41) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L9-L10)

```diff
-       l: () => VE,
-       o: () => xE,
+       n: () => Zk,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L12` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L43-L44) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L12)

```diff
-       s: () => GE
+       q: () => Jk,
+       r: () => Hk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L14-L36` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L46-L47) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L14-L36)

```diff
-     var uE = XE(939),
-       OE = XE(129),
-       pE = XE(848),
-       lE = XE(992),
-       UE = XE(5960),
-       DE = XE(6865),
-       qE = XE(1244),
-       CE = XE(1676),
-       IE = XE(6873),
-       cE = XE(3109),
-       LE = XE(6887),
-       ME = XE(41332),
-       eE = XE(41334),
-       AE = XE(41340);
-     const PE = 1048576,
-       oE = 1024 * PE,
- ... (7 more removed lines; see GitHub link above)
+     Gk(5861);
+     Gk(41761);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L38-L64` → after: `L49-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L49-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L49-L90) · [Before (L38-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L38-L64)

```diff
-     function zE(EE, mE) {
-       const {
-         os: XE,
-         deviceMemory: uE
-       } = EE;
-       if (EE.oldIosLowMem) return {
-         footprintBytes: jE,
-         basis: "ios-old",
-         namesLimit: !0
-       };
-       if ("ios" === XE) switch ((0, lE.e)(EE)) {
-         case "ipad_m":
-           return {
-             footprintBytes: SE(ME.d, mE), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
- ... (11 more removed lines; see GitHub link above)
+     function Qk(kk) {}
+ 
+     function hk(kk) {}
+ 
+     function ck(kk) {}
+ 
+     function xk(kk) {}
+ 
+     function Hk(kk) {}
+ 
+     function Jk(kk, mk, Gk) {}
+ 
+     function dk(kk) {}
+ 
+     function Zk(kk) {}
+   },
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L66-L77` → after: `L92-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L92-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L92-L180) · [Before (L66-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L66-L77)

```diff
-       return "number" === typeof uE && Number.isFinite(uE) && uE > 0 ? {
-         footprintBytes: uE * oE * yE,
-         basis: `memory-${uE}`,
-         namesLimit: !0
-       } : "android" === XE ? {
-         footprintBytes: hE,
-         basis: "android",
-         namesLimit: !0
-       } : {
-         footprintBytes: SE(ME.l, mE),
-         basis: "unreported",
-         namesLimit: !1
+       refresh() {
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, ck.P)(this.memory()), this.u32 = new ck.n(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new ck.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new ck.b(this.buffer,  … [truncated]
+       }
+       ensureViews() {
+         (0, ck.P)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+       room(kk) {
+         return !!this.fits(kk) || (this.dropped++, !1)
+       }
+       fits(kk) {
+         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
+         this.ensureViews();
+         const Gk = mk + kk;
+ ... (73 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L82-L87` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L186-L189) · [Before (L82-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L82-L87)

```diff
-       var mE;
-       return JE + (0, eE.l)(null !== (mE = EE.jsFloor) && void 0 !== mE ? mE : null) - eE.i
-     }
- 
-     function SE(EE) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE) + EE * TE
+       if (0 === kk) return Hk;
+       const mk = new ck.b(Qk.lc);
+       for (let Gk = 0; Gk < Qk.lc; Gk++) mk[Gk] = kk >>> 8 * Gk & 255;
+       return mk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L89-L98` → after: `L191-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L191-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L191-L213) · [Before (L89-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L89-L98)

```diff
- 
-     function iE() {
-       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gE(),
-         mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pE.siteUsed;
-       if ("android" !== EE.os || "mobileAndroid" === mE) return !0;
-       const {
-         footprintBytes: XE,
-         basis: uE
-       } = zE(EE, QE(EE));
-       return "android" === uE || XE > 2 * oE
+     class dk {
+       constructor(kk, mk) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new xk(mk, {
+           ptr: () => kk.Wn(),
+           capacity: () => kk.k_(),
+           reserve: mk => kk.F_(mk)
+         }), this.net = new xk(mk, {
+           ptr: () => kk.q_(),
+           capacity: () => kk.p_(),
+           reserve: mk => kk.r_(mk)
+         }), this.worker = new xk(mk, {
+           ptr: () => kk.Ikk(),
+           capacity: () => kk.Lkk(),
+           reserve: mk => kk.o5(mk)
+         }), this.cmd = new xk(mk, {
+           ptr: () => kk.SF(),
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L102-L130` → after: `L241-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L241-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L241-L253) · [Before (L102-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L102-L130)

```diff
-       const XE = Math.min(EE, SE(ME.d, mE));
-       return mE + Math.max(0, XE - mE) / 2
-     }
- 
-     function RE(EE, mE, XE) {
-       var OE, pE, lE, DE, qE;
-       let CE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const cE = QE(EE);
-       let {
-         footprintBytes: eE,
-         basis: AE,
-         namesLimit: PE
-       } = zE(EE, cE);
-       XE && (eE = sE(eE, cE), AE += "+killed", PE = !0), null !== mE && SE(mE, cE) < eE && (eE = SE(mE, cE), AE += "+learned", PE = !0), AE += (0, LE.A)(null !== (OE = EE.x32) && void 0 !== OE ? OE : null) + (0, IE.i)(null !== (pE = EE.lowRam) && void 0 !== pE ? pE : null) + (0,  … [truncated]
-       const oE = function(EE) {
-           let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE;
- ... (13 more removed lines; see GitHub link above)
+       kk.forEachWorkerOut(((Gk, hk, ck) => {
+         if ((0, Qk.xe)(Gk)) try {
+           var xk;
+           null === (xk = mk.worldgen) || void 0 === xk || xk.take(Gk, ck)
+         } catch (Jk) {
+           kk.crash(Lk, Jk)
+         } else try {
+           var Hk;
+           null === (Hk = mk.mesh) || void 0 === Hk || Hk.take(Gk, hk, ck)
+         } catch (Jk) {
+           kk.crash(wk, Jk)
+         }
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L132-L134` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L255) · [Before (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L132-L134)

```diff
-     let BE = null,
-       fE = null,
-       KE = null;
+     const Yk = 1048576;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L136-L147` → after: `L257-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L257-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L257-L263) · [Before (L136-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L136-L147)

```diff
-     function gE() {
-       var EE, mE, XE;
-       return BE ??= {
-         os: (0, OE.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, lE.g)(),
-         oldIosLowMem: (0, cE.g)()
-       }, {
-         ...BE,
-         x32: null !== (EE = (0, LE.z)()) && void 0 !== EE ? EE : void 0,
-         lowRam: null !== (mE = (0, IE.f)()) && void 0 !== mE ? mE : void 0,
-         jsFloor: null !== (XE = (0, UE.d)()) && void 0 !== XE ? XE : void 0
+     function Ok(kk, mk) {
+       let Gk = !1;
+       const Qk = () => {
+         Gk = !1, mk()
+       };
+       return () => {
+         !Gk && kk.cursor >= Yk && (Gk = !0, queueMicrotask(Qk))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L151-L156` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L268-L269) · [Before (L151-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L151-L156)

```diff
-     function WE() {
-       return RE(gE(), (0, DE.h)(), (0, qE.S)("wasm").length > 0, GE())
-     }
- 
-     function xE() {
-       return KE ??= (0, AE.j)(RE(gE(), null, !1, GE()).chunkCap), KE
+     function bk(kk) {
+       return Dk.has(kk.site) ? kk.error instanceof WebAssembly.RuntimeError || (0, hk.l)(kk.error) : !Kk.has(kk.site) && kk.error instanceof Error
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L158` → after: `L271-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L271-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L271-L277) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L158)

```diff
-     const NE = "wasmMemoryRecord",
+     const tk = "events",
+       Bk = [],
+       Nk = "debugLog",
+       Wk = "terrainTextures",
+       Vk = "setShaderPack",
+       zk = "sunShadowTextures",
+       Ak = "joinWarm",
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L160-L162` → after: `L279-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L279-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L279-L283) · [Before (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L160-L162)

```diff
-         halvedAt: null,
-         reloadSpent: !1
-       };
+         Home: 0,
+         Play: 1,
+         Joined: 2
+       },
+       Fk = new TextDecoder;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L164-L166` → after: `L285-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L285-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L285-L348) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L164-L166)

```diff
-     function wE() {
-       let EE = null;
-       try {
+     function fk(kk, mk) {
+       const {
+         site: Gk,
+         error: hk,
+         header: ck
+       } = kk, xk = ck ? (0, Qk.pe)(ck.lastError) : "noFrame", Hk = `CORE-${Gk===gk?xk:Gk}`, Jk = null === hk || void 0 === hk ? "" : ` ${(0,jk.g)(hk)}`, dk = {
+         site: Gk,
+         wasmBuild: mk.wasm,
+         clientVersion: mk.client
+       };
+       return ck && (dk.status = String(ck.status), dk.lastError = xk, dk.lastErrorCode = String(ck.lastError), dk.lastErrorDetail = String(ck.lastErrorDetail), dk.errorCount = String(ck.errorCount), dk.frameIndex = String(ck.frameIndex), dk.tickIndex = String(ck.tickIndex)), {
+         code: Hk,
+         message: `core ${Gk}, last error ${xk};${Jk}`,
+         details: dk
+       }
+     }
+ ... (48 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L168-L169` → after: `L350-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L350-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L350-L751) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L168-L169)

```diff
-         EE = JSON.parse(null !== (mE = (0, CE.t)((0, CE.B)(), NE)) && void 0 !== mE ? mE : "null")
-       } catch {
+         let ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.stopped) return !1;
+         if (!this.writePendingInput()) return !1;
+         const {
+           input: xk,
+           net: Hk,
+           worker: Jk,
+           cmd: dk
+         } = this.rings, Zk = Hk.cursor, jk = mk && !this.drawsHeld;
+         let Mk = Qk.bb.Fatal;
+         const Xk = xk.cursor,
+           lk = Jk.cursor,
+           pk = dk.cursor;
+         let Ck, Rk = null;
+         const Pk = this.handlers.onSends;
+         try {
+ ... (386 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L172-L179` → after: `L754-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L754-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L754-L867) · [Before (L172-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L172-L179)

```diff
-       if ("object" !== typeof EE || null === EE) return FE;
-       const {
-         halvedAt: XE,
-         reloadSpent: uE
-       } = EE;
-       return {
-         halvedAt: "number" === typeof XE && Number.isFinite(XE) ? XE : null,
-         reloadSpent: !0 === uE
+       takeSends(kk) {
+         this.atSendsStop = !0;
+         try {
+           kk()
+         } catch (mk) {
+           this.crashOn(uk, mk)
+         } finally {
+           this.atSendsStop = !1
+         }
+         return !this.stopped
+       }
+       forEachNetOut(kk) {
+         this.forEachOut(Rk, "net-out", Qk.Ab.NetOutPtr, Qk.Ab.NetOutLen, Qk.pc, 0, ((mk, Gk, hk, ck) => {
+           const xk = (0, Qk.Be)(Gk);
+           xk === Qk.qc.Frame ? kk((0, Qk.ye)(Gk), hk) : this.crash(Rk, `net-out record at ${ck} is kind ${xk}, not a frame`)
+         }))
+ ... (98 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L182-L185` → after: `L870-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L870-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L870-L877) · [Before (L182-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L182-L185)

```diff
- 
-     function GE() {
-       return null !== wE().halvedAt
-     }
+   },
+   41770: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => xk,
+       f: () => ck
+     });
+     var Qk = Gk(7574);
+     let hk = null;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L188-L189` → after: `L880-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L880-L882) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L188-L189)

```diff
-       const mE = (0, CE.B)(),
-         XE = JSON.stringify(EE);
+       hk = {
+         scanned: !1
+       };
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L191-L193` → after: `L884-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L884-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L884-L886) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L191-L193)

```diff
-         null === mE || void 0 === mE || mE.setItem(NE, XE)
-       } catch {
-         return !1
+         return kk()
+       } finally {
+         hk = null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L199-L208` → after: `L891-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L891-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L891-L894) · [Before (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L199-L208)

```diff
-       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const XE = wE();
-       return null === XE.halvedAt ? vE({
-         halvedAt: EE,
-         reloadSpent: mE
-       }) ? (KE = null, fE = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : XE.reloadSpent ? "spent" : vE({
-         ...XE,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
+       const kk = hk;
+       if (null === kk) return (0, Qk.e)();
+       const mk = (0, Qk.e)(!kk.scanned);
+       return kk.scanned = !0, mk
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L210-L212` → after: `L896-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L896-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L896-L904) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L210-L212)

```diff
- 
-     function VE() {
-       return fE ??= WE(), fE
+   },
+   41889: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Qk
+     });
+     const Qk = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L215-L217` → after: `L916-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L916-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L916-L930) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L215-L217)

```diff
-     function YE() {
-       var EE;
-       return (null !== (EE = fE) && void 0 !== EE ? EE : WE()).basis
+     function ck(kk, mk) {
+       if (void 0 === kk.builtIn) return function(kk, mk) {
+         const Gk = kk.filter((kk => (0, Qk.o)([kk], mk))),
+           hk = kk => Gk.some((mk => mk[kk]));
+         return {
+           sceneDepth: hk("sceneDepth"),
+           sunShadow: hk("sunShadow"),
+           airShadow: hk("airShadow")
+         }
+       }(kk.variants, mk);
+       return {
+         sceneDepth: (0, hk.j)(mk) && hk.e[kk.builtIn].sceneDepth,
+         sunShadow: !1,
+         airShadow: !1
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L221` → after: `L934-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L934-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L934-L944) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L221)

```diff
-       return EE.setChunkCap(mE.chunkCap)
+       return mk && function(kk) {
+         return Hk.test(kk)
+       }(kk) ? `${kk}_spot` : kk
+     }
+     const Hk = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);
+ 
+     function Jk(kk) {
+       if (void 0 === kk.builtIn) return "compiled";
+       const mk = kk.plantless ? "builtin_plantless" : "builtin",
+         Gk = (0, hk.i)(kk.builtIn);
+       return 0 === Gk ? mk : `${mk}_levers${Gk}`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L224` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L947) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L224)

```diff
-   41334: (EE, mE, XE) => {
+   41421: (kk, mk, Gk) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L226-L229` → after: `L949-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L949-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L949-L951) · [Before (L226-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L226-L229)

```diff
-       e: () => IE,
-       i: () => lE,
-       l: () => CE,
-       p: () => qE
+       c: () => Hk,
+       d: () => ck,
+       g: () => dk
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L231-L236` → after: `L953-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L953-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L953-L954) · [Before (L231-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L231-L236)

```diff
-     var uE = XE(41090);
-     const OE = 216 * uE.f,
-       pE = 92 * uE.e,
-       lE = 64 * uE.f,
-       UE = 136 * uE.f,
-       DE = 16 * uE.f;
+     var Qk = Gk(8);
+     const hk = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L238-L240` → after: `L956-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L956-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L956-L959) · [Before (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L238-L240)

```diff
-     function qE() {
-       var EE, mE;
-       return null !== (EE = null === (mE = performance.memory) || void 0 === mE ? void 0 : mE.Uy) && void 0 !== EE ? EE : null
+     function ck(kk) {
+       if (kk instanceof WebAssembly.RuntimeError) return !0;
+       const mk = kk instanceof Error ? kk.stack : void 0;
+       return "string" === typeof mk && hk.test(mk)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L244-L248` → after: `L964-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L964-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L964-L971) · [Before (L244-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L244-L248)

```diff
-       return "floor" === EE ? UE : lE
-     }
-     class IE {
-       constructor(EE, mE) {
-         this.budgetBytes = EE, this.reads = mE, this.estimate = null, this.shedAt = null, this.peak = null
+       var mk;
+       let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(kk instanceof Error) || !xk.test(kk.message)) return {};
+       if (!("detached" in Gk)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, Qk.cb)(null === (mk = (0, Qk.Y)(Gk, "detached")) || void 0 === mk ? void 0 : mk.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L250` → after: `L973-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L973-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L973-L982) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L250)

```diff
-       read(EE) {
+     }
+     const Jk = 500;
+ 
+     function dk(kk) {
+       let mk = "[object Object]";
+       try {
+         mk = String(kk)
+       } catch {}
+       if ("[object Object]" !== mk) return mk;
+       try {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L252-L298` → after: `L984-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L984-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/303.js#L984-L986) · [Before (L252-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/303.js#L252-L298)

```diff
-         const uE = this.reads.storedChunks(),
-           lE = this.reads.gpuBytes(),
-           UE = Math.max(null !== (mE = this.reads.jsHeapBytes()) && void 0 !== mE ? mE : 0, this.reads.jsHeapFloorBytes),
-           DE = OE + EE + UE + lE + uE * pE;
-         this.estimate = {
-           wasmBytes: EE,
-           jsHeapBytes: UE,
-           gpuBytes: lE,
-           storedChunks: uE,
-           totalBytes: DE
-         }, this.peak = Math.max(null !== (XE = this.peak) && void 0 !== XE ? XE : 0, DE)
-       }
-       peakBytes() {
-         return this.peak
-       }
-       last() {
- ... (31 more removed lines; see GitHub link above)
+         return null !== (Gk = null === (Qk = JSON.stringify(kk)) || void 0 === Qk ? void 0 : Qk.slice(0, Jk)) && void 0 !== Gk ? Gk : mk
+       } catch {
+         return mk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L922` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L16) · [Before (L4-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L922)

```diff
-   43592: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => uE,
-       g: () => OE
-     });
-     const uE = "The world isn't loaded, so no blocks can be seen.",
-       OE = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43540: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => eE,
-       d: () => JE,
-       g: () => oE,
-       k: () => AE
-     });
-     var uE = XE(33),
- ... (903 more removed lines; see GitHub link above)
+   41435: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       ITEM_FILES_WITHOUT_SPRITE: () => Hk,
+       ITEM_SPRITES: () => ck,
+       ITEM_SPRITES_WITHOUT_FILE: () => xk,
+       ITEM_SPRITE_RUNS: () => hk,
+       MAX_SPRITE_ITEM_ID: () => Qk
+     });
+     const Qk = 12794,
+       hk = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       ck = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       xk = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       Hk = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/305.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/305.js#L4-L6)

```diff
-   41536: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => eE
+   41484: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       rasterNametag: () => xk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L8-L18` → after: `L8-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/305.js#L8-L55) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/305.js#L8-L18)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(41542),
-       UE = XE(4435),
-       DE = XE(41540),
-       qE = XE(1897),
-       CE = XE(1412);
-     const IE = new Map;
-     const cE = 128;
-     let LE = 0;
+     var Qk = Gk(41488),
+       hk = Gk(41495),
+       ck = Gk(41578);
+     async function xk(kk) {
+       var mk;
+       await ck.l.load();
+       const Gk = {
+           name: kk.name,
+           info: null,
+           colour: null !== (mk = kk.nameColour) && void 0 !== mk ? mk : "default",
+           ranks: kk.ranks,
+           effects: [],
+           health: null,
+           Jj: null,
+           hideNameSeed: null,
+           player: !kk.isYou && void 0 === kk.relation
+ ... (32 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L20` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/305.js#L57) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/305.js#L20)

```diff
-     function ME(EE) {
+     function ek(kk, mk) {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L22-L23` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/305.js#L59-L61) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/305.js#L22-L23)

```diff
-         src: mE,
-         silhouette: XE
+         canvas: Gk,
+         x: Qk,
+         width: hk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L25-L39` → after: `L63-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L63-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/305.js#L63-L160) · [Before (L25-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/305.js#L25-L39)

```diff
-       const [OE] = (0, uE.useState)((() => LE++)), [pE, lE] = (0, uE.useState)(!1);
-       if (pE) return null;
-       const UE = `AchievementArtOutline${OE}${XE?"Silhouette":""}`;
-       return (0, CE.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, CE.jsxs)("filter", {
-           id: UE,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, CE.jsx)("feComponentTransfer", {
-             in: XE ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
-             children: (0, CE.jsx)("feFuncA", {
-               type: "table",
-               tableValues: "0 1 1 1"
+       if (0 === hk || 0 === Gk.height) return null;
+       if (nk ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === nk) return null;
+       const ck = nk.canvas;
+       ck.height = Math.min(Gk.height, mk), ck.width = Math.max(1, Math.round(hk * ck.height / Gk.height));
+       const xk = nk;
+       return xk.imageSmoothingQuality = "high", xk.drawImage(Gk, Qk, 0, hk, Gk.height, 0, 0, ck.width, ck.height), {
+         cols: ck.width,
+         rows: ck.height,
+         pixels: xk.getImageData(0, 0, ck.width, ck.height).data
+       }
+     }
+     var Xk = Gk(767),
+       Uk = Gk(4606);
+     const gk = 30,
+ ... (82 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L41-L87` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/305.js#L162-L164) · [Before (L41-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/305.js#L41-L87)

```diff
-           }), (0, CE.jsx)("feMorphology", {
-             in: "SourceAlpha",
-             operator: "dilate",
-             radius: 8,
-             result: "outline"
-           }), XE ? (0, CE.jsxs)(CE.Fragment, {
-             children: [(0, CE.jsx)("feComposite", {
-               in: "outline",
-               in2: "art",
-               operator: "out",
-               result: "ring"
-             }), (0, CE.jsx)("feComponentTransfer", {
-               in: "art",
-               children: (0, CE.jsx)("feFuncA", {
-                 type: "linear",
-                 slope: .55
- ... (31 more removed lines; see GitHub link above)
+           })(kk, mk)
+         },
+         readHitMask: () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L89-L129` → after: `L166-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L166-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/305.js#L166-L197) · [Before (L89-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/305.js#L89-L129)

```diff
-           const [XE, OE] = (0, uE.useState)(null);
-           return (0, uE.useEffect)((() => {
-             if (null === EE || IE.has(EE) || !(0, DE.c)(EE)) return;
-             let mE = !0;
-             return (0, DE.g)(EE).then((XE => {
-               null !== XE && (IE.set(EE, XE), mE && OE({
-                 scope: EE,
-                 art: XE
-               }))
-             })), () => {
-               mE = !1
-             }
-           }), [EE]), null === EE ? null : (null === XE || void 0 === XE ? void 0 : XE.scope) === EE ? XE.art : null !== (mE = IE.get(EE)) && void 0 !== mE ? mE : null
-         }(cE ? null : mE),
-         PE = AE && Object.hasOwn(AE, XE) ? AE[XE] : null,
-         oE = cE ? null : function(EE, mE) {
- ... (25 more removed lines; see GitHub link above)
+           null === (kk = Ik) || void 0 === kk || kk();
+           const mk = kk => {
+             Ik = (0, ck.d)((() => {
+               Ik = null;
+               const Gk = nk.dev.canvas(),
+                 Qk = !pk && nk.isReady() && Gk.isConnected ? function(kk) {
+                   const mk = ek({
+                     canvas: kk,
+                     x: 0,
+                     width: kk.width
+                   }, Mk);
+                   if (null === mk || !(0, Zk.d)(mk.pixels)) return null;
+                   const Gk = new Uint8Array(mk.cols * mk.rows);
+                   for (let Qk = 0; Qk < Gk.length; Qk++) Gk[Qk] = 0 !== mk.pixels[4 * Qk + 3] ? 1 : 0;
+                   return {
+                     cols: mk.cols,
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L131` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/305.js#L199) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/305.js#L131)

```diff
-   41540: (EE, mE, XE) => {
+   41458: (kk, mk, Gk) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L136-L187` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/305.js#L204-L205) · [Before (L136-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/305.js#L136-L187)

```diff
-     var uE = XE(4444);
-     const OE = new Map([
-       [uE.bb, () => XE.e(349).then((() => XE(53621))).then((EE => EE.default))]
-     ]);
- 
-     function pE(EE) {
-       return OE.has(EE)
-     }
-     async function lE(EE) {
-       const mE = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE).get(EE);
-       return mE ? mE().catch((mE => (console.error(`Failed to load achievement art for ${EE}`, mE), null))) : null
-     }
-   },
-   41565: (EE, mE, XE) => {
-     XE.d(mE, {
-       A: () => yE,
- ... (36 more removed lines; see GitHub link above)
+     const Qk = 4e5,
+       hk = 2;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L190-L345` → after: `L208-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/305.js#L208-L211) · [Before (L190-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/305.js#L190-L345)

```diff
-       let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const pE = EE(DE[mE], {
-         game: UE(EE, XE),
-         minutes: uE.l
-       });
-       return null === OE ? pE : EE("achievements:countsInWithMaxPerMinute", {
-         where: pE,
-         max: OE
-       })
-     }
- 
-     function CE(EE, mE, XE, pE) {
-       const lE = pE.filter((EE => {
-         var mE;
-         return (null === (mE = (0, OE.f)(EE)) || void 0 === mE ? void 0 : mE.scope) === XE
-       })).length;
- ... (140 more removed lines; see GitHub link above)
+       let [ck, xk] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [kk, mk], Hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qk, Jk = Math.min(Number.isFinite(Gk) && Gk > 0 ? Gk : 1, hk);
+       const dk = Math.max(0, ck, kk) * Math.max(0, xk, mk) * Jk * Jk;
+       return dk > Hk && (Jk *= Math.sqrt(Hk / dk)), [Math.max(1, Math.floor(Math.max(0, kk) * Jk)), Math.max(1, Math.floor(Math.max(0, mk) * Jk))]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/306.js#L4)

```diff
-   41536: (EE, mE, XE) => {
+   44283: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/306.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/306.js#L6)

```diff
-       d: () => eE
+       d: () => xk,
+       e: () => ck
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L68` → after: `L9-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L9-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/306.js#L9-L55) · [Before (L8-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L68)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(41542),
-       UE = XE(4435),
-       DE = XE(41540),
-       qE = XE(1897),
-       CE = XE(1412);
-     const IE = new Map;
-     const cE = 128;
-     let LE = 0;
- 
-     function ME(EE) {
-       let {
-         src: mE,
-         silhouette: XE
- ... (45 more removed lines; see GitHub link above)
+     var Qk = Gk(3021),
+       hk = Gk(757);
+ 
+     function ck(kk, mk) {
+       return null !== kk.gameSource && (0, Qk.k)(mk, kk.gameSource)
+     }
+ 
+     function xk(kk, mk) {
+       if (null === kk.gameSource || "" === kk.gameSource || null === mk) return !0;
+       const Gk = (0, hk.j)(mk) ? (0, hk.t)(mk) : null;
+       return null !== Gk && ck(kk, Gk)
+     }
+   },
+   44218: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Hk
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L71-L73` → after: `L58-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L58-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/306.js#L58-L290) · [Before (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/306.js#L71-L73)

```diff
-           filter: `url(#${UE})`,
-           onError: () => {
-             lE(!0)
+           pixels: xk
+         } = await this.part(kk), Hk = function(kk, mk) {
+           const Gk = new Uint8ClampedArray(kk.length);
+           for (let Qk = 0; Qk < kk.length; Qk += 4) Gk[Qk] = Math.round(kk[Qk] * mk[0] / 255), Gk[Qk + 1] = Math.round(kk[Qk + 1] * mk[1] / 255), Gk[Qk + 2] = Math.round(kk[Qk + 2] * mk[2] / 255), Gk[Qk + 3] = kk[Qk + 3];
+           return Gk
+         }(xk, function(kk) {
+           return [kk >>> 16 & 255, kk >>> 8 & 255, 255 & kk]
+         }(mk)), Jk = `grayscale armour ${Qk.e[kk]}`, dk = () => createImageBitmap(new ImageData(Hk, Gk, ck), {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none"
+         });
+         let Zk;
+         try {
+           Zk = await dk()
+         } catch (jk) {
+           throw new hk.f("decode", Jk, {
+ ... (217 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L75-L78` → after: `L292-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L292-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/306.js#L292-L421) · [Before (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/306.js#L75-L78)

```diff
-         })]
-       })
-     }
-     const eE = (0, uE.memo)((function(EE) {
+           of this.loading.values()) hk.kind === jk.Glb && hk.word === kk && Qk.push(hk);
+         for (let hk = this.ready.length - 1; hk >= 0; hk--) {
+           const {
+             key: mk,
+             id: Gk
+           } = this.ready[hk];
+           mk.kind === jk.Glb && mk.word === kk && (this.ready.splice(hk, 1), null !== Gk && (this.answered.delete(Gk), this.release(Gk)), Qk.push(mk))
+         }
+         this.loadAgain(Qk)
+       }
+       onEvent(kk) {
+         if (this.Xe) return;
+         const mk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
+         for (let Gk = 0; Gk + 8 <= kk.byteLength; Gk += 8) {
+           const kk = mk.getUint8(Gk),
+             Qk = mk.getUint32(Gk + 4, !0);
+ ... (114 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L80-L85` → after: `L423-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/306.js#L423-L425) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/306.js#L80-L85)

```diff
-         scope: mE,
-         id: XE,
-         locked: OE,
-         hidden: cE = !1,
-         lockBadge: LE = !0,
-         className: eE
+         kind: mk,
+         index: Gk,
+         word: Qk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L87-L104` → after: `L427-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L427-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/306.js#L427-L541) · [Before (L87-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/306.js#L87-L104)

```diff
-       const AE = function(EE) {
-           var mE;
-           const [XE, OE] = (0, uE.useState)(null);
-           return (0, uE.useEffect)((() => {
-             if (null === EE || IE.has(EE) || !(0, DE.c)(EE)) return;
-             let mE = !0;
-             return (0, DE.g)(EE).then((XE => {
-               null !== XE && (IE.set(EE, XE), mE && OE({
-                 scope: EE,
-                 art: XE
-               }))
-             })), () => {
-               mE = !1
-             }
-           }), [EE]), null === EE ? null : (null === XE || void 0 === XE ? void 0 : XE.scope) === EE ? XE.art : null !== (mE = IE.get(EE)) && void 0 !== mE ? mE : null
-         }(cE ? null : mE),
- ... (2 more removed lines; see GitHub link above)
+       return `${mk}:${Gk}:${Qk}`
+     }
+ 
+     function pk(kk, mk) {
+       if (null === kk) throw new xk.f("fetch", `no URL for image ${lk(mk)}`, {
+         cause: null
+       });
+       return kk
+     }
+ 
+     function qk(kk, mk, Gk) {
+       var Qk, hk, ck;
+       const xk = new Uint8Array(16),
+         Hk = new DataView(xk.buffer);
+       return Hk.setUint8(0, kk.kind), Hk.setUint8(1, kk.index), Hk.setUint8(2, mk), Hk.setUint32(4, kk.word, !0), Hk.setUint32(8, null !== (Qk = null === Gk || void 0 === Gk ? void 0 : Gk.id) && void 0 !== Qk ? Qk : 0, !0), Hk.setUint16(12, Math.min(null !== (hk = null === Gk ||  … [truncated]
+     }
+ ... (99 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L106-L131` → after: `L543-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L543-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/306.js#L543-L595) · [Before (L106-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/306.js#L106-L131)

```diff
-           return null !== (XE = null === (uE = lE.h.getDefinition((0, UE.c)(EE, mE))) || void 0 === uE ? void 0 : uE.category) && void 0 !== XE ? XE : null
-         }(mE, XE);
-       return (0, CE.jsxs)("span", {
-         className: pE()("AchievementIcon", oE && `AchievementTile-${oE}`, eE, {
-           AchievementIconLocked: OE
-         }),
-         "aria-hidden": "true",
-         children: [(0, CE.jsxs)("span", {
-           className: "AchievementIconFace",
-           children: [cE && (0, CE.jsx)("span", {
-             className: "AchievementIconSecretMark",
-             children: "?"
-           }), null !== PE && (0, CE.jsx)(ME, {
-             src: PE,
-             silhouette: OE
-           }, PE)]
- ... (10 more removed lines; see GitHub link above)
+           return null !== (Gk = null === (Qk = mk()) || void 0 === Qk ? void 0 : Qk.armourAtlasUrl()) && void 0 !== Gk ? Gk : kk.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: Gk => Jk(mk(), (kk => kk.LIFEFORM_ATLAS_PATHS[Gk]), (() => kk.lifeformAtlasUrl(Gk))),
+         groupAtlasUrl: Gk => Jk(mk(), (kk => kk.GROUP_ATLAS_PATHS[Gk]), (() => kk.groupAtlasUrl(Gk))),
+         particleItemUrl: Qk => dk(mk(), (async () => {
+           const kk = await Gk.e(51).then((() => Gk(55429))).catch((() => null));
+           return (null === kk || void 0 === kk ? void 0 : kk.particleItemSprite(Qk)) || null
+         }), (() => kk.particleItemUrl(Qk))),
+         blockImageUrl: Gk => dk(mk(), (async () => {
+           var kk, mk;
+           return null !== (kk = null === (mk = await Hk()) || void 0 === mk ? void 0 : mk.blockImageName(Gk)) && void 0 !== kk ? kk : null
+         }), (() => kk.blockImageUrl(Gk)))
+       }
+     }
+ 
+     function Hk() {
+ ... (37 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L134` → after: `L598-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L598-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/306.js#L598-L600) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/306.js#L134)

```diff
-       g: () => lE
+       e: () => Hk,
+       f: () => hk,
+       h: () => ck
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L136-L154` → after: `L602-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L602-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/306.js#L602-L660) · [Before (L136-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/306.js#L136-L154)

```diff
-     var uE = XE(4444);
-     const OE = new Map([
-       [uE.bb, () => XE.e(349).then((() => XE(53621))).then((EE => EE.default))]
-     ]);
- 
-     function pE(EE) {
-       return OE.has(EE)
-     }
-     async function lE(EE) {
-       const mE = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE).get(EE);
-       return mE ? mE().catch((mE => (console.error(`Failed to load achievement art for ${EE}`, mE), null))) : null
-     }
-   },
-   54761: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       FriendsFeedAchievementIcon: () => IE,
- ... (3 more removed lines; see GitHub link above)
+     const Qk = 1e3;
+ 
+     function hk() {
+       Jk((() => {
+         window.location.reload()
+       }))
+     }
+ 
+     function ck() {
+       return new Promise((() => {}))
+     }
+ 
+     function xk(kk) {
+       Jk((() => {
+         window.location.replace(kk(window.location.href))
+       }))
+ ... (43 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L156-L187` → after: `L662-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L662-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/306.js#L662-L836) · [Before (L156-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/306.js#L156-L187)

```diff
-     var uE = XE(41542),
-       OE = XE(4435),
-       pE = XE(41536),
-       lE = XE(41540),
-       UE = XE(1412);
- 
-     function DE(EE) {
-       var mE, XE;
-       return null !== (mE = null === (XE = uE.h.getDefinition(EE)) || void 0 === XE ? void 0 : XE.title) && void 0 !== mE ? mE : null
-     }
- 
-     function qE(EE) {
-       var mE, XE;
-       return null !== (mE = null === (XE = uE.h.getDefinition(EE)) || void 0 === XE ? void 0 : XE.description) && void 0 !== mE ? mE : null
-     }
- 
- ... (16 more removed lines; see GitHub link above)
+     var Qk = Gk(7163);
+     const hk = 30,
+       ck = 4,
+       xk = 10,
+       Hk = 5,
+       Jk = 3;
+     let dk = 0,
+       Zk = [],
+       jk = !1,
+       Mk = !1,
+       nk = null,
+       ek = !1,
+       Xk = Number.NEGATIVE_INFINITY,
+       Uk = [],
+       gk = [],
+       lk = [];
+ ... (159 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L8)

```diff
-   41549: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => CE,
-       d: () => cE,
-       f: () => IE
+   41484: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       rasterNametag: () => xk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L10-L13` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L34) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/307.js#L10-L13)

```diff
-     var uE = XE(4444);
- 
-     function OE(EE) {
-       return Number.isInteger(EE) && EE > 0 && EE <= uE.p
+     var Qk = Gk(41488),
+       hk = Gk(41495),
+       ck = Gk(41578);
+     async function xk(kk) {
+       var mk;
+       await ck.l.load();
+       const Gk = {
+           name: kk.name,
+           info: null,
+           colour: null !== (mk = kk.nameColour) && void 0 !== mk ? mk : "default",
+           ranks: kk.ranks,
+           effects: [],
+           health: null,
+           Jj: null,
+           hideNameSeed: null,
+           player: !kk.isYou && void 0 === kk.relation
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L15-L23` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L36-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/307.js#L36-L41) · [Before (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/307.js#L15-L23)

```diff
- 
-     function pE(EE, mE, XE, pE) {
-       const DE = (0, uE.mb)(mE);
-       return void 0 === mE.reward || pE && OE(mE.reward) || DE.push(`reward must be an integer 1-${uE.p}, in a set with a reward`), (0, uE.hb)(EE) || DE.push(`id must match ${uE.e} and not be a prototype key`), mE.progress && (Object.hasOwn(XE, mE.progress.counter) || DE.push(`pr … [truncated]
-     }
-     const lE = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
- 
-     function UE(EE) {
-       return void 0 === EE || /(Z|[+-]\d\d:\d\d)$/.test(EE) && !Number.isNaN(Date.parse(EE))
+   },
+   41499: (kk, mk, Gk) => {
+     function Qk(kk, mk, Gk) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, mk).getContext("2d", Gk);
+       const Qk = document.createElement("canvas");
+       return Qk.width = kk, Qk.height = mk, Qk.getContext("2d", Gk)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L27-L30` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/307.js#L45) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/307.js#L27-L30)

```diff
-       return void 0 === mE || void 0 !== EE.retiresAt && Date.parse(EE.retiresAt) <= Date.parse(mE) ? EE : {
-         ...EE,
-         retiresAt: mE
-       }
+       return kk.getContext("2d", mk)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L706-L806` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/307.js#L49-L50) · [Before (L706-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/307.js#L706-L806)

```diff
-       f: () => lE,
-       j: () => DE,
-       m: () => pE
-     });
-     var uE = XE(2108),
-       OE = XE(4444);
- 
-     function pE(EE) {
-       return null !== function(EE) {
-         return (0, uE.d)(EE)
-       }(EE)
-     }
- 
-     function lE(EE, mE) {
-       return pE(mE) ? (0, OE.$)(EE) : 0
-     }
- ... (85 more removed lines; see GitHub link above)
+       i: () => Qk
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L348) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/308.js#L4)

```diff
-   41578: (EE, mE, XE) => {
+   44430: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Hk
+     });
+     var Qk = Gk(41936),
+       hk = Gk(2598),
+       ck = Gk(5201);
+     const xk = 1e3;
+ 
+     function Hk(kk) {
+       let mk;
+       const Gk = () => {
+           clearTimeout(mk);
+           const kk = (0, ck.z)(),
+             Gk = (0, Qk.i)(kk);
+           null !== Gk && (mk = setTimeout(Hk, Math.min(Gk - kk + xk, hk.c)))
+ ... (329 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L6-L9` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/308.js#L350-L351) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/308.js#L6-L9)

```diff
-       getPlayerAchievementsRequest: () => yE,
-       invalidatePlayerAchievements: () => eE,
-       prefetchPlayerAchievements: () => bE,
-       usePlayerAchievements: () => HE
+       AchievementClientState: () => lk,
+       achievementClientState: () => Ck
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L11-L25` → after: `L353-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L353-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/308.js#L353-L618) · [Before (L11-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/308.js#L11-L25)

```diff
-     var uE = XE(86),
-       OE = XE(2246),
-       pE = XE.n(OE),
-       lE = XE(739),
-       UE = XE(756),
-       DE = XE(2433),
-       qE = XE(2032),
-       CE = XE(2266),
-       IE = XE(2260),
-       cE = XE(1441);
-     const LE = new(pE())({
-         ttl: 6e4,
-         max: 100
-       }),
-       ME = new Set;
+     var Qk = Gk(151),
+       hk = Gk(27),
+       ck = Gk(41925),
+       xk = Gk(42511),
+       Hk = Gk(41946),
+       Jk = Gk(4454),
+       dk = Gk(44409),
+       Zk = Gk(44400),
+       jk = Gk(44426),
+       Mk = Gk(44430),
+       nk = Gk(44390),
+       ek = Gk(2579),
+       Xk = Gk(1724),
+       Uk = Gk(1739);
+     class gk {
+       constructor() {
+ ... (250 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L28-L38` → after: `L621-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L621-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/308.js#L621-L691) · [Before (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/308.js#L28-L38)

```diff
-       LE.clear();
-       for (const EE of ME) EE()
-     }
- 
-     function AE(EE) {
-       var mE, XE, uE;
-       return `${null!==(mE=EE.playerUrlId)&&void 0!==mE?mE:""}|${null!==(XE=EE.playerLowerCaseName)&&void 0!==XE?XE:""}|${null!==(uE=EE.achScope)&&void 0!==uE?uE:""}|${!0===EE.achAll}`
-     }
-     const PE = new Set([420, 435]),
-       oE = new WeakSet;
-     const JE = 1500;
+       return {
+         hasRecord: !1,
+         releasedScopes: Zk.b.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, Qk.l)(),
+         claims: (0, Qk.l)(),
+         counters: (0, Qk.l)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, Qk.l)()
+       }
+     }
+ 
+     function qk(kk) {
+ ... (55 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L41-L47` → after: `L694-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L694-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/308.js#L694-L821) · [Before (L41-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/308.js#L41-L47)

```diff
-       const XE = AE(mE),
-         uE = LE.get(XE);
-       if ((null === uE || void 0 === uE ? void 0 : uE.userContext) === EE) return uE.response;
-       const OE = async function(EE, mE) {
-         try {
-           return await EE()
-         } catch (uE) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, hk.g)() || (0, Qk.f)(kk, mk, Gk)
+     }
+ 
+     function dk(kk, mk) {
+       return mk === xk.cb || (0, ck.h)(mk) || ("all" === kk || kk.includes(mk)) && Hk(mk)
+     }
+     const Zk = {
+       writes: !0,
+       ui: !0,
+       disabledScopes: [],
+       releasedSets: (0, hk.g)() ? "all" : [],
+       reason: "",
+       by: "",
+       changedAtMs: 0
+     };
+ ... (112 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L49-L81` → after: `L823-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L823-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/308.js#L823-L913) · [Before (L49-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/308.js#L49-L81)

```diff
-           if (!(uE instanceof lE.d) || 429 !== uE.httpCode) throw uE;
-           if (await (0, UE.N)((0, CE.j)(Math.max(JE, null !== (XE = uE.retryAfterMs) && void 0 !== XE ? XE : 0))), !mE()) throw oE.add(uE), uE;
-           return EE()
-         }
-       }((() => qE.b.makeSocialApiRequest("/social/get-player-achievements", EE, mE)), (() => {
-         var EE;
-         return (null === (EE = LE.get(XE)) || void 0 === EE ? void 0 : EE.response) === OE
-       })).then((EE => function(EE) {
-         var mE, XE;
-         return null === EE.achView ? EE : {
-           ...EE,
-           achReleasedScopes: null !== (mE = EE.achReleasedScopes) && void 0 !== mE ? mE : [],
-           achOwnAll: null !== (XE = EE.achOwnAll) && void 0 !== XE ? XE : null
-         }
-       }(EE)));
-       return LE.set(XE, {
- ... (17 more removed lines; see GitHub link above)
+           return "string" === typeof kk && (null === (mk = (0, hk.j)(kk)) || void 0 === mk ? void 0 : mk.scope) === ck.cb
+         }))),
+         Gk = xk.c.filter((kk => mk.has(kk)));
+       return [...new Set([...Gk, ...mk])].slice(0, Zk)
+     }
+   },
+   44395: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Xk
+     });
+     var Qk = Gk(151),
+       hk = Gk(44400),
+       ck = Gk(4454),
+       xk = Gk(41925),
+       Hk = Gk(4458);
+ 
+ ... (75 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L84-L141` → after: `L916-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L916-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/308.js#L916-L946) · [Before (L84-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/308.js#L84-L141)

```diff
-       TE(EE, yE(mE))
-     }
- 
-     function HE(EE) {
-       const {
-         userContext: mE,
-         isUserContextUpdating: XE
-       } = (0, cE.d)(), OE = null === EE || void 0 === EE ? void 0 : EE.playerUrlId, pE = null === EE || void 0 === EE ? void 0 : EE.playerLowerCaseName, lE = null === EE || void 0 === EE ? void 0 : EE.achScope, UE = null === EE || void 0 === EE ? void 0 : EE.achAll, DE = EE && AE … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [IE, LE] = (0, uE.useState)(0);
-       return (0, uE.useEffect)((() => {
-         const EE = () => {
- ... (42 more removed lines; see GitHub link above)
+       const Gk = "all" === mk ? "*" : [...mk].sort().join(",");
+       let Qk = nk.get(kk);
+       Qk || (Qk = new Map, nk.set(kk, Qk));
+       let hk = Qk.get(Gk);
+       return hk || (Qk.size >= ek && Qk.clear(), hk = new Mk(kk, mk), Qk.set(Gk, hk)), hk
+     }
+   },
+   44409: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Hk
+     });
+     var Qk = Gk(4454),
+       hk = Gk(4458);
+ 
+     function ck(kk, mk) {
+       var Gk, ck;
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/309.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/309.js#L2)

```diff
- export const ids = [308, 309];
+ export const ids = [309];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L12` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L7) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L12)

```diff
-   44011: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => DE,
-       g: () => UE
-     });
-     var uE = XE(4444),
-       OE = XE(1530),
-       pE = XE(41565),
-       lE = XE(1412);
+   41596: (kk, mk, Gk) => {
+     function Qk() {
+       return Gk(41605)
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L14-L15` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/309.js#L9-L10) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/309.js#L14-L15)

```diff
-     function UE(EE) {
-       return `AchievementDifficulty-${EE}`
+     function hk() {
+       return Gk(41611)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L19-L38` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/309.js#L14) · [Before (L19-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/309.js#L19-L38)

```diff
-       let {
-         difficulty: mE,
-         labelShown: XE = !0
-       } = EE;
-       const {
-         t: DE
-       } = (0, OE.F)(), qE = uE.d.indexOf(mE) + 1;
-       return (0, lE.jsxs)("span", {
-         className: `AchievementDifficultyPips ${UE(mE)}`,
-         children: [(0, lE.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: uE.d.map(((EE, mE) => (0, lE.jsx)("span", {
-             className: mE < qE ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, EE)))
-         }), (0, lE.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(kk)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L41-L85` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/309.js#L22-L23) · [Before (L41-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/309.js#L41-L85)

```diff
-   44002: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => UE
-     });
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(1530),
-       lE = XE(1412);
- 
-     function UE(EE) {
-       let {
-         value: mE,
-         target: XE,
-         compact: uE = !1
-       } = EE;
-       const {
- ... (29 more removed lines; see GitHub link above)
+   41605: (kk, mk, Gk) => {
+     kk.exports = Gk.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L87-L839` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/309.js#L25-L27) · [Before (L87-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/309.js#L87-L839)

```diff
-   44034: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => qE
-     });
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(1530),
-       lE = XE(1897),
-       UE = XE(41565),
-       DE = XE(1412);
- 
-     function qE(EE) {
-       let {
-         rarity: mE,
-         className: XE
-       } = EE;
- ... (737 more removed lines; see GitHub link above)
+   41611: (kk, mk, Gk) => {
+     kk.exports = Gk.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/310.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/310.js#L4)

```diff
-   41596: (EE, mE, XE) => {
+   41680: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L10` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/310.js#L9-L12) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/310.js#L10)

```diff
-       i: () => JE
+       k: () => zk,
+       l: () => Kk,
+       o: () => Vk,
+       s: () => Nk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L12-L14` → after: `L14-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L14-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/310.js#L14-L245) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/310.js#L12-L14)

```diff
-     var uE = XE(765),
-       OE = XE(2401),
-       pE = XE(7849);
+     var Qk = Gk(906),
+       hk = Gk(110),
+       ck = Gk(822),
+       xk = Gk(952),
+       Hk = Gk(5954),
+       Jk = Gk(6814),
+       dk = Gk(1155),
+       Zk = Gk(1569),
+       jk = Gk(6816),
+       Mk = Gk(3121),
+       nk = Gk(6829),
+       ek = Gk(41686),
+       Xk = Gk(41694),
+       Uk = Gk(41696);
+     const gk = 1048576,
+       lk = 1024 * gk,
+ ... (216 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L17-L33` → after: `L248-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L248-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/310.js#L248-L297) · [Before (L17-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/310.js#L17-L33)

```diff
-         this.width = EE, this.capacity = mE, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(EE * mE)
-       }
-       push(EE) {
-         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const XE = this.data,
-           uE = this.next * this.width;
-         for (let OE = 0; OE < this.width; OE++) XE[uE + OE] = EE[mE + OE];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
-         const XE = [],
-           uE = (this.next - this.size + this.capacity) % this.capacity;
-         for (let OE = 0; OE < this.size; OE++) {
-           const pE = (uE + OE) % this.capacity * this.width;
- ... (1 more removed lines; see GitHub link above)
+         this.budgetBytes = kk, this.reads = mk, this.estimate = null, this.shedAt = null, this.peak = null
+       }
+       read(kk) {
+         var mk, Gk;
+         const Qk = this.reads.storedChunks(),
+           xk = this.reads.gpuBytes(),
+           Hk = Math.max(null !== (mk = this.reads.jsHeapBytes()) && void 0 !== mk ? mk : 0, this.reads.jsHeapFloorBytes),
+           Jk = hk + kk + Hk + xk + Qk * ck;
+         this.estimate = {
+           wasmBytes: kk,
+           jsHeapBytes: Hk,
+           gpuBytes: xk,
+           storedChunks: Qk,
+           totalBytes: Jk
+         }, this.peak = Math.max(null !== (Gk = this.peak) && void 0 !== Gk ? Gk : 0, Jk)
+       }
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L35-L380` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/310.js#L299) · [Before (L35-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/310.js#L35-L380)

```diff
-         return XE
-       }
-       lines() {
-         return this.rows().map((EE => EE.join(",")))
-       }
-     }
-     const UE = 16,
-       DE = {
-         idle: 0,
-         II: 1,
-         BmE: 2,
-         fmE: 3,
-         jL: 4
-       },
-       qE = {
-         none: 0,
- ... (330 more removed lines; see GitHub link above)
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/311.js#L4)

```diff
-   41605: (EE, mE, XE) => {
+   44035: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/311.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/311.js#L6)

```diff
-       showInterestPopup: () => DE
+       b: () => Qk,
+       c: () => hk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L13` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/311.js#L9-L38) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L13)

```diff
-     XE(7108);
-     var uE = XE(86),
-       OE = XE(1850),
-       pE = XE(7116),
-       lE = XE(6751),
-       UE = XE(1412);
+     const Qk = "The world isn't loaded, so no blocks can be seen.",
+       hk = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43981: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Xk,
+       h: () => pk,
+       i: () => lk,
+       j: () => Uk
+     });
+     var Qk = Gk(27),
+       hk = Gk(43988),
+       ck = Gk(41787),
+       xk = Gk(43995),
+       Hk = Gk(43975),
+       Jk = Gk(44002),
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L17` → after: `L208-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L208-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/311.js#L208-L214) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/311.js#L17)

```diff
-         saved: !1
+         follow(hk) {
+           if (Qk || hk === mk) return;
+           const ck = Gk;
+           if (mk = hk, Gk = null, null === ck || void 0 === ck || ck(), Qk) return;
+           const xk = kk(hk);
+           Qk ? xk() : Gk = xk
+         }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L19-L30` → after: `L216-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L216-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/311.js#L216-L559) · [Before (L19-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/311.js#L19-L30)

```diff
-       return OE.NotificationProvider.showCustomPopup({
-         body: mE => (0, UE.jsx)(qE, {
-           onSave: XE => {
-             EE.saved = !0, (0, lE.l)(XE), mE()
-           },
-           onSkip: mE
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           EE.saved || (0, lE.n)("popup")
+       Hk.add(xk), Jk ??= (0, hk.u)(dk);
+       const Zk = () => {
+           var kk;
+           (Qk = !0, Hk.delete(xk), 0 === Hk.size) && (null === (kk = Jk) || void 0 === kk || kk(), Jk = null);
+           const hk = Gk;
+           mk = null, Gk = null, null === hk || void 0 === hk || hk()
+         },
+         jk = (0, ck.i)();
+       if (null !== jk) try {
+         xk.follow(jk)
+       } catch (Mk) {
+         throw Zk(), Mk
+       }
+       return Zk
+     }
+ 
+ ... (328 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L36-L46` → after: `L600-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L600-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/311.js#L600-L922) · [Before (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/311.js#L36-L46)

```diff
-       let {
-         onSave: mE,
-         onSkip: XE
-       } = EE;
-       return (0, uE.useEffect)((() => {
-         (0, lE.h)()
-       }), []), (0, UE.jsx)(pE.d, {
-         onSave: mE,
-         onSkip: XE,
-         padDefaultFocus: !0
-       })
+       const mk = (0, Hk.e)(kk);
+       return void 0 !== mk && (0, Hk.f)(mk) === kk
+     }
+ 
+     function pk(kk) {
+       var mk;
+       const Gk = null === (mk = (0, Zk.i)()) || void 0 === mk ? void 0 : mk.tables;
+       if (void 0 === Gk || !lk(kk)) return;
+       const Qk = {
+           displayName: Gk.getDisplayName(kk)
+         },
+         hk = Gk.getItemStat(kk, "description");
+       void 0 !== hk && null !== hk && (Qk.description = hk);
+       const {
+         rootName: ck
+       } = Gk.getMetaInfo(kk);
+ ... (307 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L6)

```diff
-   41639: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       PartyStripFigures: () => TE
+   41908: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Xk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L8-L16` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/312.js#L8-L18) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/312.js#L8-L16)

```diff
-     var uE = XE(86),
-       OE = XE(7212),
-       pE = XE(38912),
-       lE = XE(41642),
-       UE = XE(41655),
-       DE = XE(7205),
-       qE = XE(41116),
-       CE = XE(41125),
-       IE = XE(7210);
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(41925),
+       Hk = Gk(4454),
+       Jk = Gk(41917),
+       dk = Gk(1807),
+       Zk = Gk(1322);
+     const jk = new Map;
+     const Mk = 128;
+     let nk = 0;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L19-L127` → after: `L21-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L21-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/312.js#L21-L77) · [Before (L19-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/312.js#L19-L127)

```diff
-       return (0, qE.b)(EE)
-     }
-     class LE {
-       constructor(EE, mE, XE) {
-         this.container = EE, this.onDone = XE, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.KI = () => {
-           this.frame++;
-           let EE = !1,
-             mE = 0;
-           if (this.keys.forEach(((XE, uE) => {
-               var OE;
-               if (void 0 !== IE.e.current().still(XE)) return;
-               mE++;
-               const pE = function(EE, mE, XE) {
-                 const uE = EE.getBoundingClientRect(),
-                   OE = uE.left + mE * uE.width / XE,
-                   pE = uE.left + (mE + 1) * uE.width / XE,
- ... (93 more removed lines; see GitHub link above)
+       let {
+         src: mk,
+         silhouette: Gk
+       } = kk;
+       const [hk] = (0, Qk.useState)((() => nk++)), [ck, xk] = (0, Qk.useState)(!1);
+       if (ck) return null;
+       const Hk = `AchievementArtOutline${hk}${Gk?"Silhouette":""}`;
+       return (0, Zk.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, Zk.jsxs)("filter", {
+           id: Hk,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, Zk.jsx)("feComponentTransfer", {
+             in: Gk ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L130-L132` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/312.js#L80-L85) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/312.js#L130-L132)

```diff
-         people: mE,
-         onShown: XE,
-         onStills: qE
+         scope: mk,
+         id: Gk,
+         locked: hk,
+         hidden: Mk = !1,
+         lockBadge: nk = !0,
+         className: Xk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L134-L154` → after: `L87-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L87-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/312.js#L87-L99) · [Before (L134-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/312.js#L134-L154)

```diff
-       const CE = (0, uE.useRef)(null),
-         IE = (0, uE.useRef)(XE);
-       IE.current = XE;
-       const cE = (0, uE.useRef)(!1),
-         ME = (0, uE.useRef)(null),
-         eE = mE.map((EE => Object.entries((0, OE.k)(EE.cosmetics)))),
-         AE = JSON.stringify(eE),
-         PE = (0, uE.useMemo)((() => {
-           const EE = eE.map(((EE, mE) => ({
-             cosmetics: EE,
-             size: 0 === mE ? DE.d : DE.g,
-             bK: null,
-             animation: lE.i,
-             lift: DE.b
-           })));
-           return {
- ... (5 more removed lines; see GitHub link above)
+       const Uk = function(kk) {
+           var mk;
+           const [Gk, hk] = (0, Qk.useState)(null);
+           return (0, Qk.useEffect)((() => {
+             if (null === kk || jk.has(kk) || !(0, Jk.b)(kk)) return;
+             let mk = !0;
+             return (0, Jk.c)(kk).then((Gk => {
+               null !== Gk && (jk.set(kk, Gk), mk && hk({
+                 scope: kk,
+                 art: Gk
+               }))
+             })), () => {
+               mk = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L156-L175` → after: `L101-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L101-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/312.js#L101-L127) · [Before (L156-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/312.js#L156-L175)

```diff
-           }
-         }), [AE]),
-         TE = void 0 !== qE,
-         yE = oE(mE, !TE),
-         bE = (0, uE.useMemo)((() => void 0 === yE ? PE : {
-           ...PE,
-           emotes: yE
-         }), [PE, yE]);
-       return (0, UE.c)(CE, pE.g, bE), (0, uE.useEffect)((() => {
-         var EE;
-         cE.current = !1, null === (EE = IE.current) || void 0 === EE || EE.call(IE, !1)
-       }), [PE]), (0, uE.useEffect)((() => {
-         if (!TE) return;
-         const EE = new LE(CE.current, mE, qE);
-         return cE.current && EE.drawn(), ME.current = EE, () => {
-           EE.stop(), ME.current = null
- ... (4 more removed lines; see GitHub link above)
+           }), [kk]), null === kk ? null : (null === Gk || void 0 === Gk ? void 0 : Gk.scope) === kk ? Gk.art : null !== (mk = jk.get(kk)) && void 0 !== mk ? mk : null
+         }(Mk ? null : mk),
+         gk = Uk && Object.hasOwn(Uk, Gk) ? Uk[Gk] : null,
+         lk = Mk ? null : function(kk, mk) {
+           var Gk, Qk;
+           return null !== (Gk = null === (Qk = xk.d.getDefinition((0, Hk.g)(kk, mk))) || void 0 === Qk ? void 0 : Qk.category) && void 0 !== Gk ? Gk : null
+         }(mk, Gk);
+       return (0, Zk.jsxs)("span", {
+         className: ck()("AchievementIcon", lk && `AchievementTile-${lk}`, Xk, {
+           AchievementIconLocked: hk
+         }),
+         "aria-hidden": "true",
+         children: [(0, Zk.jsxs)("span", {
+           className: "AchievementIconFace",
+           children: [Mk && (0, Zk.jsx)("span", {
+             className: "AchievementIconSecretMark",
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L179` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/312.js#L131) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/312.js#L179)

```diff
-   41655: (EE, mE, XE) => {
+   41917: (kk, mk, Gk) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L183-L201` → after: `L136-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L136-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/312.js#L136-L146) · [Before (L183-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/312.js#L183-L201)

```diff
-     var uE = XE(86),
-       OE = XE(5680);
- 
-     function pE(EE, mE, XE) {
-       const pE = (0, uE.useRef)(null),
-         {
-           width: lE,
-           height: UE
-         } = (0, OE.d)(EE);
-       (0, uE.useEffect)((() => {
-         const XE = mE(EE.current);
-         return pE.current = XE, () => {
-           XE.close(), pE.current = null
-         }
-       }), [EE, mE]), (0, uE.useEffect)((() => {
-         lE <= 0 || UE <= 0 || pE.current.resize(lE, UE)
- ... (3 more removed lines; see GitHub link above)
+     var Qk = Gk(4458);
+     const hk = new Map([
+       [Qk.cb, () => Gk.e(354).then((() => Gk(54243))).then((kk => kk.default))]
+     ]);
+ 
+     function ck(kk) {
+       return hk.has(kk)
+     }
+     async function xk(kk) {
+       const mk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk).get(kk);
+       return mk ? mk().catch((mk => (console.error(`Failed to load achievement art for ${kk}`, mk), null))) : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L204` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/312.js#L149) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/312.js#L204)

```diff
-   41642: (EE, mE, XE) => {
+   41939: (kk, mk, Gk) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L206` → after: `L151-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L151-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/312.js#L151-L157) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/312.js#L206)

```diff
-       b: () => cE,
+       A: () => Zk,
+       C: () => Uk,
+       F: () => lk,
+       J: () => nk,
+       M: () => gk,
+       Q: () => Sk,
+       R: () => Mk,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L208` → after: `L159-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L159-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/312.js#L159-L169) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/312.js#L208)

```diff
-       i: () => DE
+       f: () => Ik,
+       g: () => dk,
+       k: () => Rk,
+       m: () => pk,
+       o: () => vk,
+       p: () => Pk,
+       q: () => Lk,
+       s: () => Hk,
+       u: () => Ck,
+       y: () => Tk,
+       z: () => qk
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L210-L261` → after: `L171-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L171-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/312.js#L171-L345) · [Before (L210-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/312.js#L210-L261)

```diff
-     var uE = XE(41651),
-       OE = XE(41649);
- 
-     function pE(EE, mE) {
-       let [XE, uE, OE] = EE;
-       return [0, .5, 1].map((EE => ({
-         timeFraction: EE,
-         rotation: {
-           Ep: "catmull-rom-spline",
-           point: [XE, uE, OE + (.5 === EE ? mE : 0)]
-         }
-       })))
-     }
- 
-     function lE(EE, mE, XE) {
-       return {
- ... (36 more removed lines; see GitHub link above)
+     var Qk = Gk(4458),
+       hk = Gk(4454),
+       ck = Gk(41936),
+       xk = Gk(5201);
+ 
+     function Hk(kk, mk) {
+       return kk(`achievements:set_${mk}`)
+     }
+     const Jk = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+ ... (159 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L6)

```diff
-   53979: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       PostMatchWinners: () => LE
+   41908: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Xk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/313.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/313.js#L8-L9)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
+     var Qk = Gk(68),
+       hk = Gk(1291),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L11-L17` → after: `L11-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L11-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/313.js#L11-L77) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/313.js#L11-L17)

```diff
-       lE = XE(38912),
-       UE = XE(41642),
-       DE = XE(41655),
-       qE = XE(2682),
-       CE = XE(41944),
-       IE = XE(41951),
-       cE = XE(1412);
+       xk = Gk(41925),
+       Hk = Gk(4454),
+       Jk = Gk(41917),
+       dk = Gk(1807),
+       Zk = Gk(1322);
+     const jk = new Map;
+     const Mk = 128;
+     let nk = 0;
+ 
+     function ek(kk) {
+       let {
+         src: mk,
+         silhouette: Gk
+       } = kk;
+       const [hk] = (0, Qk.useState)((() => nk++)), [ck, xk] = (0, Qk.useState)(!1);
+       if (ck) return null;
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L21` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/313.js#L80-L85) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/313.js#L21)

```diff
-         view: OE
+         scope: mk,
+         id: Gk,
+         locked: hk,
+         hidden: Mk = !1,
+         lockBadge: nk = !0,
+         className: Xk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L23-L47` → after: `L87-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L87-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/313.js#L87-L125) · [Before (L23-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/313.js#L23-L47)

```diff
-       const LE = (0, qE.k)("players"),
-         ME = (0, uE.useRef)(null),
-         eE = OE.winners.slice(0, (0, CE.x)(OE)),
-         AE = OE.winners.length - eE.length,
-         PE = (0, uE.useMemo)((() => eE.map((EE => ({
-           cosmetics: (0, CE.c)(EE, LE.byId),
-           size: 1.15,
-           bK: null,
-           animation: UE.i
-         })))), [OE.AI]),
-         oE = (0, uE.useMemo)((() => ({
-           figures: PE,
-           shown: PE.map((() => !0))
-         })), [PE]);
-       return (0, DE.c)(ME, lE.g, oE), (0, cE.jsxs)("div", {
-         className: "PostMatchWinners",
- ... (9 more removed lines; see GitHub link above)
+       const Uk = function(kk) {
+           var mk;
+           const [Gk, hk] = (0, Qk.useState)(null);
+           return (0, Qk.useEffect)((() => {
+             if (null === kk || jk.has(kk) || !(0, Jk.b)(kk)) return;
+             let mk = !0;
+             return (0, Jk.c)(kk).then((Gk => {
+               null !== Gk && (jk.set(kk, Gk), mk && hk({
+                 scope: kk,
+                 art: Gk
+               }))
+             })), () => {
+               mk = !1
+             }
+           }), [kk]), null === kk ? null : (null === Gk || void 0 === Gk ? void 0 : Gk.scope) === kk ? Gk.art : null !== (mk = jk.get(kk)) && void 0 !== mk ? mk : null
+         }(Mk ? null : mk),
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L69` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/313.js#L131) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/313.js#L69)

```diff
-   41655: (EE, mE, XE) => {
+   41917: (kk, mk, Gk) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L73-L74` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/313.js#L136-L139) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/313.js#L73-L74)

```diff
-     var uE = XE(86),
-       OE = XE(5680);
+     var Qk = Gk(4458);
+     const hk = new Map([
+       [Qk.cb, () => Gk.e(354).then((() => Gk(54243))).then((kk => kk.default))]
+     ]);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L76-L91` → after: `L141-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L141-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/313.js#L141-L146) · [Before (L76-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/313.js#L76-L91)

```diff
-     function pE(EE, mE, XE) {
-       const pE = (0, uE.useRef)(null),
-         {
-           width: lE,
-           height: UE
-         } = (0, OE.d)(EE);
-       (0, uE.useEffect)((() => {
-         const XE = mE(EE.current);
-         return pE.current = XE, () => {
-           XE.close(), pE.current = null
-         }
-       }), [EE, mE]), (0, uE.useEffect)((() => {
-         lE <= 0 || UE <= 0 || pE.current.resize(lE, UE)
-       }), [lE, UE]), (0, uE.useEffect)((() => {
-         pE.current.show(XE)
-       }), [XE])
+     function ck(kk) {
+       return hk.has(kk)
+     }
+     async function xk(kk) {
+       const mk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk).get(kk);
+       return mk ? mk().catch((mk => (console.error(`Failed to load achievement art for ${kk}`, mk), null))) : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L94-L98` → after: `L149-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/313.js#L149-L154) · [Before (L94-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/313.js#L94-L98)

```diff
-   41642: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => cE,
-       e: () => IE,
-       i: () => DE
+   55328: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       FriendsFeedAchievementIcon: () => jk,
+       getFriendsFeedAchievementDescription: () => dk,
+       getFriendsFeedAchievementTitle: () => Jk,
+       hasFriendsFeedAchievementIcon: () => Zk
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L100-L101` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L156-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/313.js#L156-L160) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/313.js#L100-L101)

```diff
-     var uE = XE(41651),
-       OE = XE(41649);
+     var Qk = Gk(41925),
+       hk = Gk(4454),
+       ck = Gk(41908),
+       xk = Gk(41917),
+       Hk = Gk(1322);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L103-L111` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/313.js#L162-L164) · [Before (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/313.js#L103-L111)

```diff
-     function pE(EE, mE) {
-       let [XE, uE, OE] = EE;
-       return [0, .5, 1].map((EE => ({
-         timeFraction: EE,
-         rotation: {
-           Ep: "catmull-rom-spline",
-           point: [XE, uE, OE + (.5 === EE ? mE : 0)]
-         }
-       })))
+     function Jk(kk) {
+       var mk, Gk;
+       return null !== (mk = null === (Gk = Qk.d.getDefinition(kk)) || void 0 === Gk ? void 0 : Gk.title) && void 0 !== mk ? mk : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L114-L144` → after: `L167-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/313.js#L167-L169) · [Before (L114-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/313.js#L114-L144)

```diff
-     function lE(EE, mE, XE) {
-       return {
-         rO: 3200,
-         loop: !0,
-         dO: {
-           Root: {
-             timeline: [0, .5, 1].map((EE => ({
-               timeFraction: EE,
-               position: {
-                 Ep: "catmull-rom-spline",
-                 point: [0, .5 === EE ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((EE => ({
- ... (15 more removed lines; see GitHub link above)
+     function dk(kk) {
+       var mk, Gk;
+       return null !== (mk = null === (Gk = Qk.d.getDefinition(kk)) || void 0 === Gk ? void 0 : Gk.description) && void 0 !== mk ? mk : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L146-L151` → after: `L171-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L171-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/313.js#L171-L187) · [Before (L146-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/313.js#L146-L151)

```diff
-     const UE = lE([0, 0, 0], [0, 0, 0], .07),
-       DE = (0, OE.d)((0, uE.b)(UE), "mobIdle"),
-       qE = lE([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       CE = lE([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       IE = (0, OE.d)((0, uE.b)(qE), "gunReady"),
-       cE = (0, OE.d)((0, uE.b)(CE), "gunAimed")
+ 
+     function Zk(kk) {
+       const mk = (0, hk.j)(kk);
+       return null !== mk && void 0 !== Qk.d.getDefinition(kk) && (0, xk.b)(mk.scope)
+     }
+ 
+     function jk(kk) {
+       let {
+         achievementKey: mk
+       } = kk;
+       const Gk = (0, hk.j)(mk);
+       return Gk && Qk.d.getDefinition(mk) ? (0, Hk.jsx)(ck.e, {
+         scope: Gk.scope,
+         id: Gk.name,
+         locked: !1
+       }) : null
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   41649: (EE, mE, XE) => {
+   41931: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/314.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/314.js#L6-L7)

```diff
-       d: () => OE,
-       f: () => pE
+       e: () => Zk,
+       f: () => Mk,
+       h: () => jk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/314.js#L10-L24) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/314.js#L9)

```diff
-     const uE = new WeakMap;
+     var Qk = Gk(4458);
+ 
+     function hk(kk) {
+       return Number.isInteger(kk) && kk > 0 && kk <= Qk.m
+     }
+ 
+     function ck(kk, mk, Gk, ck) {
+       const Jk = (0, Qk.lb)(mk);
+       return void 0 === mk.reward || ck && hk(mk.reward) || Jk.push(`reward must be an integer 1-${Qk.m}, in a set with a reward`), (0, Qk.jb)(kk) || Jk.push(`id must match ${Qk.e} and not be a prototype key`), mk.progress && (Object.hasOwn(Gk, mk.progress.counter) || Jk.push(`pr … [truncated]
+     }
+     const xk = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function Hk(kk) {
+       return void 0 === kk || /(Z|[+-]\d\d:\d\d)$/.test(kk) && !Number.isNaN(Date.parse(kk))
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L12-L13` → after: `L27-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L27-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/314.js#L27-L713) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/314.js#L12-L13)

```diff
-       return uE.set(EE, mE), EE
-     }
+       return void 0 === mk || void 0 !== kk.retiresAt && Date.parse(kk.retiresAt) <= Date.parse(mk) ? kk : {
+         ...kk,
+         retiresAt: mk
+       }
+     }
+     const dk = function(kk) {
+         var mk, Gk, dk, Zk, jk;
+         const Mk = null !== (mk = kk.counters) && void 0 !== mk ? mk : {},
+           nk = function(kk) {
+             const mk = [],
+               Gk = kk.scope === Qk.cb;
+             (0, Qk.jb)(kk.scope) || mk.push(`scope must match ${Qk.e} and not be a prototype key`), Gk !== (kk.games === Qk.w) ? mk.push(`games is "${Qk.w}" exactly for the ${Qk.cb} set`) : 0 === kk.games.length && mk.push("games must list at least one analytics id"), Number.isNa … [truncated]
+             const {
+               seedVersion: hk = null
+             } = kk;
+             null === hk || Number.isInteger(hk) && hk > 0 || mk.push("seedVersion must be a positive integer");
+ ... (671 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L16-L31` → after: `L716-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L716-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/314.js#L716-L727) · [Before (L16-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/314.js#L16-L31)

```diff
-       var mE;
-       return null !== (mE = uE.get(EE)) && void 0 !== mE ? mE : null
-     }
-   },
-   41651: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => UE
-     });
-     let uE = function(EE) {
-         return EE[EE.Linear = 0] = "Linear", EE[EE.CatmullRomSpline = 1] = "CatmullRomSpline", EE
-       }({}),
-       OE = function(EE) {
-         return EE[EE.NoLoop = 0] = "NoLoop", EE[EE.LoopOnLastFrame = 1] = "LoopOnLastFrame", EE[EE.HoldOnLastFrame = 2] = "HoldOnLastFrame", EE
-       }({});
-     var pE = XE(460),
-       lE = XE(2595);
+       return null !== function(kk) {
+         return (0, Qk.f)(kk)
+       }(kk)
+     }
+ 
+     function xk(kk, mk) {
+       return ck(mk) ? (0, hk.Y)(kk) : 0
+     }
+ 
+     function Hk(kk, mk, Gk) {
+       return null !== mk || xk(kk, Gk) > 0
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L34-L47` → after: `L730-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/314.js#L730-L733) · [Before (L34-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/314.js#L34-L47)

```diff
-       if ("rO" in EE) return hE.createAnimationScript(EE);
-       return new qE(EE).createAnimationScript()
-     }
-     class DE {
-       createAnimationScript(EE) {
-         const {
-           rO: mE,
-           loop: XE,
-           dO: uE
-         } = EE;
-         return {
-           rO: Math.round(mE),
-           ZO: this.createLoopMode(null !== XE && void 0 !== XE && XE),
-           dO: this.createNodeSkeletonAnimationScript(null !== uE && void 0 !== uE ? uE : null)
+       let mk = null;
+       for (const {
+           startsAtMs: Gk,
+           endsAtMs: hk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L49-L126` → after: `L735-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L735-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/314.js#L735-L748) · [Before (L49-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/314.js#L49-L126)

```diff
-       }
-       createLoopMode(EE) {
-         switch (EE) {
-           case !1:
-             return OE.NoLoop;
-           case !0:
-             return OE.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return OE.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${EE}`)
-       }
-       createNodeSkeletonAnimationScript(EE) {
-         if (null === EE) return null;
-         const mE = {};
-         for (const XE in EE) {
- ... (62 more removed lines; see GitHub link above)
+         of Qk.p)
+         for (const Qk of [Gk, hk]) Qk > kk && (null === mk || Qk < mk) && (mk = Qk);
+       return mk
+     }
+   },
+   41925: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Hk,
+       d: () => Jk
+     });
+     var Qk = Gk(4454),
+       hk = Gk(4458),
+       ck = Gk(41931),
+       xk = Gk(41936);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L129-L196` → after: `L751-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L751-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/314.js#L751-L764) · [Before (L129-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/314.js#L129-L196)

```diff
-         this.animationSchema = EE
-       }
-       createAnimationScript() {
-         const {
-           animation_length: EE,
-           loop: mE,
-           bones: XE
-         } = this.animationSchema;
-         return {
-           rO: Math.round(1e3 * EE),
-           ZO: this.createLoopMode(null !== mE && void 0 !== mE && mE),
-           dO: this.createNodeSkeletonAnimationScript(null !== XE && void 0 !== XE ? XE : null)
-         }
-       }
-       createLoopMode(EE) {
-         switch (EE) {
- ... (52 more removed lines; see GitHub link above)
+         this.sets = kk, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const mk = kk.filter((kk => kk.games === hk.w));
+         if (1 !== mk.length) throw new Error(`Expected one global achievement set, got ${mk.length}`);
+         this.globalSet = mk[0];
+         for (const Gk of kk) this.add(Gk);
+         for (const Gk of this.setsByGame.values()) Gk.sort(((kk, mk) => kk.games.length - mk.games.length))
+       }
+       add(kk) {
+         if (this.setByScope.has(kk.scope) || (0, Qk.h)(kk.scope)) throw new Error(`Achievement set scope ${kk.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(kk.scope, kk), kk.games !== hk.w)
+           for (const Gk of kk.games) {
+             var mk;
+             const Qk = null !== (mk = this.setsByGame.get(Gk)) && void 0 !== mk ? mk : [];
+             Qk.push(kk), this.setsByGame.set(Gk, Qk)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L198-L316` → after: `L766-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L766-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/314.js#L766-L808) · [Before (L198-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/314.js#L198-L316)

```diff
-         }(OE);
-         const pE = [];
-         for (let qE = 0; qE < OE.length; qE++) {
-           var lE, UE, DE;
-           const EE = OE[qE],
-             mE = null !== (lE = OE[qE - 1]) && void 0 !== lE ? lE : EE,
-             uE = null !== (UE = OE[qE + 1]) && void 0 !== UE ? UE : EE,
-             CE = null !== (DE = OE[qE + 2]) && void 0 !== DE ? DE : uE;
-           pE.push({
-             ...EE,
-             ...XE(mE.post, mE.timeFraction, EE.post, EE.timeFraction, uE.pre, uE.timeFraction, CE.pre, CE.timeFraction)
-           })
-         }
-         return pE
-       }
-       createAnimationFrameWithoutPrecomputes(EE, mE, XE) {
- ... (103 more removed lines; see GitHub link above)
+       }
+       getAchievementSet(kk) {
+         var mk;
+         return null !== (mk = this.setByScope.get(kk)) && void 0 !== mk ? mk : null
+       }
+       getAchievementSetsForGame(kk) {
+         var mk;
+         return null !== (mk = this.setsByGame.get(kk)) && void 0 !== mk ? mk : []
+       }
+       getModeKey(kk) {
+         var mk, Gk;
+         return null !== (mk = null === (Gk = this.getAchievementSetsForGame(kk)[0]) || void 0 === Gk ? void 0 : Gk.scope) && void 0 !== mk ? mk : kk
+       }
+       getDefinition(kk) {
+         const mk = (0, Qk.j)(kk),
+           Gk = mk && this.getAchievementSet(mk.scope);
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L6)

```diff
-   41670: (EE, mE, XE) => {
-     XE.d(mE, {
-       settleGuestBackupConflict: () => LE
+   41951: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       getPlayerAchievementsRequest: () => Ck,
+       invalidatePlayerAchievements: () => Xk,
+       prefetchPlayerAchievements: () => Rk,
+       usePlayerAchievements: () => Pk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L8-L25` → after: `L11-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L11-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/315.js#L11-L44) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L25)

```diff
-     var uE = XE(1225),
-       OE = XE(2578),
-       pE = XE(1663),
-       lE = XE(2528),
-       UE = XE(25),
-       DE = XE(2947),
-       qE = XE(1547),
-       CE = XE(1159),
-       IE = XE(1448),
-       cE = XE(2966);
-     async function LE() {
-       try {
-         await lE.b;
-         const mE = await IE.userContextManager.getCurrentUserContext(),
-           XE = CE.d.heldConflict();
-         if (null === XE) return;
- ... (2 more removed lines; see GitHub link above)
+     var Qk = Gk(68),
+       hk = Gk(2161),
+       ck = Gk.n(hk),
+       xk = Gk(730),
+       Hk = Gk(745),
+       Jk = Gk(2349),
+       dk = Gk(1958),
+       Zk = Gk(2174),
+       jk = Gk(2168),
+       Mk = Gk(1355);
+     const nk = new(ck())({
+         ttl: 6e4,
+         max: 100
+       }),
+       ek = new Set;
+ 
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L27-L32` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/315.js#L46) · [Before (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/315.js#L27-L32)

```diff
-           uE = await (0, IE.postJsonWithMetricsCookiesAndJsonResponse)(`${qE.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
-             token: XE.backup.token,
-             unread: XE.unread
-           }, {
-             retries: 2
-           }, mE.getMetricsCookies())
+           return await kk()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L34` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/315.js#L48-L51) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/315.js#L34)

```diff
-           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", EE), void eE("held", XE)
+           var Gk;
+           if (!(Qk instanceof xk.b) || 429 !== Qk.httpCode) throw Qk;
+           if (await (0, Hk.L)((0, Zk.f)(Math.max(pk, null !== (Gk = Qk.retryAfterMs) && void 0 !== Gk ? Gk : 0))), !mk()) throw lk.add(Qk), Qk;
+           return kk()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L36-L56` → after: `L53-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L53-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/315.js#L53-L79) · [Before (L36-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/315.js#L36-L56)

```diff
-         await async function(EE, mE) {
-           if ("reason" in mE) {
-             var XE;
-             return "hasProgress" === mE.reason && (null === (XE = CE.d.heldConflict()) || void 0 === XE ? void 0 : XE.pageAccountId) !== EE.pageAccountId ? void eE("held", EE) : (await CE.d.settle(), void eE("hasProgress" === mE.reason ? "II" : mE.reason, EE))
-           }
-           if (!ME(await IE.userContextManager.getCurrentUserContext(), EE)) return void eE("held", EE);
-           const {
-             backup: uE
-           } = EE;
-           eE("yielded", EE);
-           const {
-             gameAccountReleased: OE
-           } = mE, pE = await (0, cE.g)(uE, {
-             leftKeepsGameAccount: !OE,
-             gameAccountReleased: OE
-           });
- ... (5 more removed lines; see GitHub link above)
+       }((() => dk.b.makeSocialApiRequest("/social/get-player-achievements", kk, mk)), (() => {
+         var kk;
+         return (null === (kk = nk.get(Gk)) || void 0 === kk ? void 0 : kk.response) === hk
+       })).then((kk => function(kk) {
+         var mk, Gk;
+         return null === kk.achView ? kk : {
+           ...kk,
+           achReleasedScopes: null !== (mk = kk.achReleasedScopes) && void 0 !== mk ? mk : [],
+           achOwnAll: null !== (Gk = kk.achOwnAll) && void 0 !== Gk ? Gk : null
+         }
+       }(kk)));
+       return nk.set(Gk, {
+         userContext: kk,
+         response: hk
+       }), hk.catch((kk => {
+         var mk;
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L61-L65` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/315.js#L84) · [Before (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/315.js#L61-L65)

```diff
-       let {
-         whamm: XE,
-         type: pE
-       } = EE;
-       return XE === mE.pageAccountId && null !== pE && (pE === uE.b.ANONYMOUS || (0, OE.c)(pE)) && !(0, UE.h)(UE.e.get("gameState"))
+       qk(kk, Ck(mk))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L68-L79` → after: `L87-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L87-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/315.js#L87-L141) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/315.js#L68-L79)

```diff
-     function eE(EE, mE) {
-       let {
-         unread: XE,
-         pageAccountId: uE,
-         backup: OE
-       } = mE;
-       (0, pE.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: EE,
-         unread: XE ? "1" : "0",
-         page: uE,
-         backup: OE.accountId
-       })
+     function Pk(kk) {
+       const {
+         userContext: mk,
+         isUserContextUpdating: Gk
+       } = (0, Mk.b)(), hk = null === kk || void 0 === kk ? void 0 : kk.playerUrlId, ck = null === kk || void 0 === kk ? void 0 : kk.playerLowerCaseName, xk = null === kk || void 0 === kk ? void 0 : kk.achScope, Hk = null === kk || void 0 === kk ? void 0 : kk.achAll, Jk = kk && Uk … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
+         }
+       }), [jk, nk] = (0, Qk.useState)(0);
+       return (0, Qk.useEffect)((() => {
+         const kk = () => {
+           nk((kk => kk + 1))
+         };
+         return ek.add(kk), () => {
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/316.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/316.js#L2)

```diff
- export const ids = [316];
+ export const ids = [315, 316];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L9)

```diff
-   43686: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       reportLowDroppedToClassic: () => LE,
-       reportShaderPackCouldntRun: () => IE,
-       reportShaderPackFailedInGame: () => cE,
-       reportShaderPackSession: () => ME
+   44447: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Jk,
+       c: () => Hk
```
