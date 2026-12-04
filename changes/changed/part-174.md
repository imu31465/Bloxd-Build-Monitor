# Changed — Bundle Modifications Report (Part 174 / 175)

- **Updated at**: `2026-12-05T00:12 JST`
- **Part**: `174 / 175` (**265** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 173](part-173.md) · [Part 175 →](part-175.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (1424 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1049. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24517-L24553` → after: `L23943-L23945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23943-L23945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23943-L23945) · [Before (L24517-L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24517-L24553)

```diff
-                 }), RI), this.emit("add"), this.#wI()
-               }))
-             }
-             async addAll(II, RI) {
-               return Promise.all(II.map((async II => this.add(II, RI))))
-             }
-             start() {
-               return this.#cI ? (this.#cI = !1, this.#SI(), this) : this
-             }
-             pause() {
-               this.#cI = !0
-             }
-             clear() {
-               this.#II = new this.#OI
-             }
-             async onEmpty() {
- ... (21 more removed lines; see GitHub link above)
+                 }
+               }(Es.b);
+               return xs = Es.b, cs = xs.homeRowSize + ps, ss
```

#### 1050. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24555-L24556` → after: `L23947-L23966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23947-L23966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23947-L23966) · [Before (L24555-L24556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24555-L24556)

```diff
-             get pending() {
-               return this.#lI
+             var xs;
+             return ds[ss]
+           }();
+ 
+           function Us() {
+             return Hs ? Ss : Vs.mc
+           }
+ 
+           function Ts() {
+             return Hs ? 2 : 1
+           }
+ 
+           function ys() {
+             return cs
+           }
+           const Zs = null === vs || void 0 === vs ? void 0 : vs.gameConfigOverrides;
+ ... (4 more added lines; see GitHub link above)
```

#### 1051. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24558-L24559` → after: `L23968-L24079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23968-L24079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23968-L24079) · [Before (L24558-L24559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24558-L24559)

```diff
-             get isPaused() {
-               return this.#cI
+ 
+           function Cs() {
+             return vs
+           }
+ 
+           function As() {
+             var ss;
+             const ds = null !== (ss = Cs().availableGameNamesWithVariation.categoryGroup) && void 0 !== ss ? ss : [];
+             return (0, qs.f)(ds)
+           }
+ 
+           function zs() {
+             const ss = As();
+             return Hs ? function(ss) {
+               return ss.filter((ss => !Ws.has(ss)))
+             }(ss) : ss
+ ... (96 more added lines; see GitHub link above)
```

#### 1052. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24562-L24579` → after: `L24082-L24192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24082-L24192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24082-L24192) · [Before (L24562-L24579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24562-L24579)

```diff
-           var KI = sI(1412),
-             rI = sI.n(KI),
-             dI = sI(43),
-             jI = (sI(1434), sI(1442)),
-             nI = sI(1456),
-             ZI = sI(1463),
-             LI = sI(1655),
-             CI = sI(1672);
-           var FI = sI(2399),
-             iI = sI(1703),
-             mI = sI(1475),
-             VI = sI(1541),
-             DI = sI(744),
-             BI = sI(1525),
-             tI = sI(2192),
-             fI = sI(1468),
- ... (2 more removed lines; see GitHub link above)
+ 
+           function ws(ss) {
+             var ds;
+             if ("crazygames" !== Gs.siteUsed || "true" !== Ys.currentUrl.getSearchParam("isFirstSession") || !Xs.m || (0, fs.j)()) return !1;
+             if ((0, Gs.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === ss && "in" !== rs.i.getItem(Es.classic_home_v1);
+             const xs = null !== (ds = Ns) && void 0 !== ds ? ds : rs.i.getItem(qs);
+             if ("string" === typeof(Ks = xs) && Ks in Es) return xs === ss;
+             var Ks;
+             const ws = "classic_home_v1" === ss ? "cg_first_screen_v1" : "classic_home_v1";
+             return ! function(ss) {
+               const ds = rs.i.getItem(Es[ss]);
+               return "in" === ds || "out" === ds
+             }(ws) && (!(0, Bs.i)(ws) || (Ns = Math.random() < .5 ? ss : ws, rs.i.setItem(qs, Ns), Ns === ss))
+           }
+         }, , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+ ... (95 more added lines; see GitHub link above)
```

#### 1053. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24581-L24623` → after: `L24194-L24197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24194-L24197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24194-L24197) · [Before (L24581-L24623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24581-L24623)

```diff
-             uI = sI(921),
-             NI = sI(2235);
-           const aI = new class {
-             constructor() {
-               this.fellBack = new Set
-             }
-             async post(II, RI) {
-               let sI, WI = null;
-               try {
-                 sI = await RI(II, (RI => {
-                   if (WI = this.refusedReplacement(RI, II), null !== WI) throw RI
-                 }))
-               } catch (QI) {
-                 if (null === WI) throw QI;
-                 return await RI(WI, (() => {}))
-               }
- ... (27 more removed lines; see GitHub link above)
+             Ys = xs(1240),
+             Xs = xs(31),
+             rs = xs(1168);
+           const Es = "onboarding_popup_v1_cohort";
```

#### 1054. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24625-L24626` → after: `L24199-L24200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24199-L24200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24199-L24200) · [Before (L24625-L24626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24625-L24626)

```diff
-           function WR(II) {
-             return II instanceof eI.c && 435 === II.httpCode ? II.responseBody : null
+           function qs() {
+             return Gs.featureFlags.tellsNewPlayers && Ys.m && !(0, Bs.j)() && !fs.e
```

#### 1055. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24628-L24641` → after: `L24202-L24205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24202-L24205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24202-L24205) · [Before (L24628-L24641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24628-L24641)

```diff
-           async function QR(II) {
-             let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {},
-               sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-             for (let QI = 1;; QI++) try {
-               return await II()
-             } catch (WI) {
-               const II = WR(WI);
-               if (3 === QI || null === II) throw WI;
-               if (!0 === II.guestAccountDeleted) RI();
-               else {
-                 if (void 0 === II.pendingAccountDeletion || !sI) throw WI;
-                 await TR(II.pendingAccountDeletion) && RI()
-               }
-             }
+ 
+           function Ns() {
+             const ss = Xs.i.getItem(Es);
+             return "in" === ss || "out" === ss
```

#### 1056. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24643-L24654` → after: `L24207-L24223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24207-L24223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24207-L24223) · [Before (L24643-L24654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24643-L24654)

```diff
-           async function TR(II) {
-             sR ??= {
-               asked: II,
-               purged: eR(II).finally((() => {
-                 sR = null
-               }))
-             };
-             const {
-               asked: RI,
-               purged: sI
-             } = sR;
-             return await sI && RI.name === II.name && RI.purgeAt === II.purgeAt
+           const Ks = "undefined" !== typeof window && rs.A && qs() && !Ns(),
+             ws = "undefined" !== typeof window ? async function() {
+               if (Ns()) return !1;
+               const ss = qs() && await rs.l;
+               return Xs.i.setItem(Es, ss ? "in" : "out"), ss
+             }(): Promise.resolve(!1)
+         }, , , , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             e: () => fs,
+             h: () => Bs
+           });
+           const fs = "undefined" !== typeof window && void 0 !== window.bloxdRecoveryLink;
+ 
+           function Bs() {
+             var ss;
+             const ds = null !== (ss = window.bloxdRecoveryLink) && void 0 !== ss ? ss : null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1057. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24656-L24678` → after: `L24225-L24242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24225-L24242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24225-L24242) · [Before (L24656-L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24656-L24678)

```diff
-           async function eR(II) {
-             const RI = (0, VI.b)(II.name, !GI.featureFlags.canSeeRealPlayerNames),
-               sI = new Date(II.purgeAt).toLocaleDateString();
-             for (;;) {
-               const WI = await iI.NotificationProvider.showPromptPopup({
-                 title: "accountDeletion:pendingTitle",
-                 subtitle: "accountDeletion:pendingSubtitle",
-                 textOpts: {
-                   title: {
-                     playerName: RI
-                   },
-                   subtitle: {
-                     date: sI
-                   }
-                 },
-                 confirmText: "accountDeletion:restore",
- ... (7 more removed lines; see GitHub link above)
+         }, , , , , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             b: () => fs
+           });
+           const fs = {
+             title: "Escape the Forest",
+             availableGameNamesWithVariation: {
+               topGameGroup: [
+                 [
+                   ["ninetyNineNights"]
+                 ]
+               ]
+             },
+             homeRowSize: 1.5,
+             y8AppId: "634d5cecb4439c4ae71e9d1f",
+             gameConfigOverrides: {
+ ... (2 more added lines; see GitHub link above)
```

#### 1058. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24699-L24712` → after: `L24246-L24276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24246-L24276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24246-L24276) · [Before (L24699-L24712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24699-L24712)

```diff
-           async function gR(II, RI) {
-             let sI;
-             try {
-               const WI = await (0, IR.retryTransientHttpFailures)(II, (async () => {
-                 const sI = await (0, hI.e)(`${mI.clientSideServerUrls.indexUrl}${II}`, {
-                   restoreToken: RI
-                 });
-                 if (sI.status >= 500) throw new eI.c(sI.status, `${sI.status} ${II}`, null, null, null, (0, RR.f)(sI));
-                 return sI
-               }));
-               if (WI.ok) return await WI.json();
-               sI = 435 === WI.status ? (await WI.json()).errorMessageForUser : "accountDeletion:promptExpired"
-             } catch (WI) {
-               console.error(`Failed to post ${II}:`, WI), sI = "accountDeletion:failed"
+         }, , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => fs
+           });
+           const fs = {
+             title: "bloxd.io",
+             availableGameNamesWithVariation: {
+               topGameGroup: [
+                 [
+                   ["classic", "classic_creative", "plots", "greenville", "oneBlock", "eviltower", "doodle", "parkour", "hideseek"]
+                 ]
+               ]
+             },
+             homeRowSize: 6,
+             y8AppId: "634d5cecb4439c4ae71e9d1f",
+             gameConfigOverrides: {
+ ... (15 more added lines; see GitHub link above)
```

#### 1059. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24719-L24737` → after: `L24279-L24293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24279-L24293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24279-L24293) · [Before (L24719-L24737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24719-L24737)

```diff
-           var MR = sI(2134),
-             OR = sI(30),
-             lR = sI(203),
-             AR = sI(2147),
-             cR = sI(2169),
-             zR = sI(2254),
-             JR = sI(2281),
-             qR = sI(2298),
-             XR = sI(777);
-           const wR = AR.b.requests["appCheck.getToken"].timeoutMs;
- 
-           function ER(II, RI) {
-             const sI = function(II) {
-               var RI;
-               if (II instanceof eI.c) return String(II.httpCode);
-               if (II instanceof cR.e && "timeout" === II.code) return;
- ... (3 more removed lines; see GitHub link above)
+         }, , (ss, ds, xs) => {
+           xs.d(ds, {
+             b: () => Bs
+           });
+           const fs = new Set(["schematicTester", "testGym"]);
+           const Bs = {
+             title: "bloxd.io",
+             availableGameNamesWithVariation: {
+               topGameGroup: [
+                 [
+                   [...fs]
+                 ]
+               ]
+             },
+             homeRowSize: 11
```

#### 1060. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24739-L24752` → after: `L24295-L24351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24295-L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24295-L24351) · [Before (L24739-L24752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24739-L24752)

```diff
-           async function kR(II) {
-             try {
-               const {
-                 token: II
-               } = await (0, qR.b)(wR);
-               return {
-                 method: "appCheck",
-                 token: II
-               }
-             } catch (RI) {
-               const sI = function(II) {
-                 return II instanceof cR.e && "failed" === II.code ? "failed" : II instanceof cR.e && "timeout" === II.code ? "timeout" : "error"
-               }(RI);
-               return II.reason = sI, "failed" === sI ? console.warn("The app couldn't get an App Check token:", RI) : console.error("Failed to get an App Check token:", RI), ER(sI, RI), null
+         }, , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             b: () => fs
+           });
+           const fs = {
+             title: "staging.bloxd.io",
+             availableGameNamesWithVariation: {
+               topGameGroup: [
+                 [
+                   ["classic_survival", "classic_smp2", "secretSanta", "luckyBedwars", "oneBlock", "bedwars"],
+                   ["classic", "classic_creative", "classic_survivalDayNight", "buildAFactory2", "skyblock", "skywars", "shooting", "pirates", "luckyBattlegrounds"],
+                   ["ninetyNineNights", "skyIslands", "plots", "classic_survivalGuns", "infection", "greenville", "frontline", "snowballForts", "customGames"]
+                 ]
+               ],
+               categoryGroup: ["containmentBreach", "carDash", "cooking", "goalRush", "knockout", "heroesvbrainrots", "hideseek", "clutch", "arcadeMode", "coreDefenders", "simonSays", "bridgeBattle", "eatToGrow", "doodle", "luckyTowers", "fishing", "bingo", "rocketParkour", "dress … [truncated]
+             },
+ ... (41 more added lines; see GitHub link above)
```

#### 1061. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24754-L24797` → after: `L24353-L24356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24353-L24356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24353-L24356) · [Before (L24754-L24797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24754-L24797)

```diff
-           }
-           async function bR(II) {
-             let RI = null;
-             const sI = () => (null === RI && ((0, PI.g)("appCheck_b"), RI = async function() {
-                 try {
-                   return {
-                     method: "b",
-                     token: await jI.b.getRecaptchaToken()
-                   }
-                 } catch (II) {
-                   return console.error("Failed to get token via method B:", II), null
-                 }
-               }()), RI),
-               WI = {
-                 reason: null
-               },
- ... (28 more removed lines; see GitHub link above)
+             if (ds.size !== ss.length) {
+               const xs = new Set(ss),
+                 fs = [...ds].filter((ss => !xs.has(ss)));
+               console.warn("Creator Studio is omitting first-party games whose analytics group has no base config", fs)
```

#### 1062. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24831-L24866` → after: `L24366-L24370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24366-L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24366-L24370) · [Before (L24831-L24866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24831-L24866)

```diff
-           function FR(II, RI) {
-             (0, jR.reportClientAnalyticsEvent)({
-               type: "milestone",
-               milestone: "traffic_check_state",
-               durationMs: (0, nR.b)(RI, rR.V),
-               elementValue: II,
-               ...(0, dR.d)()
-             })
-           }(0, PI.y)((II => {
-             let {
-               trigger: RI,
-               outcome: sI,
-               joinWaited: WI,
-               durationMs: QI,
-               frames: TI
-             } = II;
- ... (20 more removed lines; see GitHub link above)
+           function Ns(ss) {
+             const ds = new Set;
+             for (const xs of ss) {
+               const ss = qs(xs);
+               ss && ds.add(ss)
```

#### 1063. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24868-L24872` → after: `L24372-L24410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24372-L24410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24372-L24410) · [Before (L24868-L24872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24868-L24872)

```diff
-             async logInOnHomepage(II) {
-               if (await this.appVersionPolicySettled, (0, fR.g)()) return void await this.logIn(II);
-               if (console.log("Holding a late Game Center sign-in until the homepage"), null !== this.GO) return void(this.GO.latest = II);
-               const RI = {
-                 latest: II
+             return [...ds].sort()
+           }
+         }, , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => rs,
+             g: () => Xs,
+             h: () => Es
+           });
+           var fs = xs(755),
+             Bs = xs(456),
+             Gs = xs(763);
+           const Ys = ["classic_survivalFactory", "classic_survivalFactoryPersistent"];
+ 
+           function Xs(ss, ds) {
+             return (0, fs.l)(ss) ? rs((0, fs.n)(ss)) : ss !== Gs.g || ds ? Ys.includes(ss) ? "classic_survivalFactory" : "classic" === (0, Bs.rc)(ss) ? ss : (0, Bs.rc)(ss) : "classic_worlds"
+           }
+ ... (23 more added lines; see GitHub link above)
```

#### 1064. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24874-L24891` → after: `L24412-L24413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24412-L24413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24412-L24413) · [Before (L24874-L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24874-L24891)

```diff
-               this.GO = RI, (0, fR.h)((() => {
-                 this.GO = null, this.logIn(RI.latest)
-               }))
-             }
-             async logIn(II) {
-               const RI = this.dropReason(II.accountId);
-               if (null === RI) {
-                 try {
-                   await II.renewIfStale()
-                 } catch (sI) {
-                   return void console.warn("Dropping a late Game Center sign-in: no fresh identity for its player:", sI)
-                 }
-                 await this.logInLate(II)
-               } else console.log(`Dropping a late Game Center sign-in: ${RI}`)
-             }
-             dropReason(II) {
- ... (2 more removed lines; see GitHub link above)
+             for (const fs of Object.values(ss.availableGameNamesWithVariation)) fs && xs(fs);
+             return ds
```

#### 1065. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24893-L24896` → after: `L24415-L24426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24415-L24426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24415-L24426) · [Before (L24893-L24896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24893-L24896)

```diff
-           const NR = {
-             credential: null,
-             asked: !1
-           };
+           xs.d(ds, {
+             e: () => fs
+           })
+         }, , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             e: () => Xs,
+             h: () => fs,
+             j: () => rs,
+             m: () => Es,
+             q: () => Bs
+           });
+           const fs = ["parkourPlace", "holidayPlace"];
```

#### 1066. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24899` → after: `L24429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24429) · [Before (L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24899)

```diff
-             return II.currentType() === MI.c.ANONYMOUS && (0, fR.g)()
+             return fs.includes(ss)
```

#### 1067. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24901-L25010` → after: `L24431-L24523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24431-L24523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24431-L24523) · [Before (L24901-L25010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24901-L25010)

```diff
-           class oR {
-             constructor(II, RI, sI) {
-               this.runLoginJob = II, this.bridge = RI, this.appVersionPolicySettled = sI, this.refresh = void 0, this.silentLink = void 0, this.refresh = new fR.d(RI, {
-                 runLoginJob: II,
-                 postRefresh: (II, RI, sI, WI) => this.logInInQueue((sI => sI.logIn(II, RI, {
-                   onlyExisting: !0
-                 })), {
-                   showUpdating: !1,
-                   shouldProceed: WI,
-                   sameAccountAs: sI
-                 }),
-                 signOut: II => {
-                   this.signOut(II)
-                 }
-               }), this.silentLink = new YR.b(RI, {
-                 runLoginJob: II,
- ... (94 more removed lines; see GitHub link above)
+           const Gs = {
+               parkourPlace: "parkourObby",
+               holidayPlace: "other"
+             },
+             Ys = "classic_playerSchematic|dR2m6qyt6euJs6N6nmMpD",
+             Xs = {
+               parkourPlace: [{
+                 id: "coolParkour",
+                 category: "Cool Parkour",
+                 displayTranslationKey: "customGame:coolParkour",
+                 tintColour: "#3478db",
+                 selectedGames: ["classic_playerSchematic|jIfAJMhswKPXQjVMG5Bo4", "classic_playerSchematic|d9obQf6_rqQKEcaT9Tm2a", "classic_playerSchematic|OU880KInxcJrP66zAlGCU", "classic_playerSchematic|EXTuVGBlNOGyBQqNp4zY6"],
+                 maxGames: 4
+               }, {
+                 id: "progressiveParkour",
+                 category: "Progressive Parkour",
+ ... (77 more added lines; see GitHub link above)
```

#### 1068. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25030-L25058` → after: `L24528-L24644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24528-L24644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24528-L24644) · [Before (L25030-L25058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25030-L25058)

```diff
-             logInLate(II, RI) {
-               return this.logInSilently(II, RI, {
-                 showUpdating: !1,
-                 shouldProceed: RI => {
-                   const sI = !(0, BR.m)() && aR(RI);
-                   return sI || console.log(`Dropping a late ${II} sign-in`), sI
-                 }
-               })
-             }
-             offerSwitch(II, RI, sI) {
-               OR.b.set({
-                 gameAccountSwitchPrompt: {
-                   userContextType: II,
-                   name: sI,
-                   confirm: async () => {
-                     OR.b.set({
- ... (13 more removed lines; see GitHub link above)
+             ss.exports ? (Bs.default = Bs, ss.exports = Bs) : void 0 === (xs = function() {
+               return Bs
+             }.apply(ds, [])) || (ss.exports = xs)
+           }()
+         }, , , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => Ms
+           });
+           var fs = xs(66),
+             Bs = xs(1325),
+             Gs = xs(1331),
+             Ys = xs(2307),
+             Xs = xs(1418),
+             rs = xs(117),
+             Es = xs(1311),
+             qs = xs.n(Es),
+ ... (101 more added lines; see GitHub link above)
```

#### 1069. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25060` → after: `L24646-L24836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24646-L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24646-L24836) · [Before (L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25060)

```diff
-                 }
+                 }), [ss])
+               }(Es), Ms) return null;
+             const uj = Ds((0, as.o)("store:title")),
+               gj = Yj && !hs,
+               ej = gj && (0, vs.jsx)(gs.e, {
+                 delayShow: 0,
+                 hoverOnly: !0,
+                 hideTooltip: Xj,
+                 tooltipInner: (0, vs.jsx)("div", {
+                   children: uj
+                 }),
+                 children: (0, vs.jsxs)("button", {
+                   type: "button",
+                   className: "HomeHeaderAccountButton HomeHeaderStoreButton",
+                   "aria-label": uj,
+                   ...Zs.d,
+ ... (175 more added lines; see GitHub link above)
```

#### 1070. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25062-L25067` → after: `L24838-L24847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24838-L24847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24838-L24847) · [Before (L25062-L25067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25062-L25067)

```diff
-             }
-           }
-           var PR = sI(2394),
-             yR = sI(2348),
-             hR = sI(1872);
-           const Is = `${MI.c.CRAZY_GAMES}:login:cg_page`;
+             })
+           }))
+         }, , , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => Ys,
+             e: () => Bs,
+             h: () => Gs,
+             i: () => Xs
+           });
+           var fs = xs(1192);
```

#### 1071. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25070-L25102` → after: `L24850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24850) · [Before (L25070-L25102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25070-L25102)

```diff
-             II.addAuthListener(function(II) {
-               let RI = !1;
-               const sI = () => {
-                 II.whenOnHomepage((() => {
-                   II.logInGuestWithCrazyGames(II.isOnHomepage).then((RI => {
-                     "offHomepage" === RI ? sI() : "loggedIn" === RI && II.reportLoggedIn()
-                   })).catch((II => {
-                     console.error("Failed to log in with the account logged in on CrazyGames:", II)
-                   }))
-                 }))
-               };
-               return WI => {
-                 null !== WI && void 0 !== WI && WI.username && !RI && (RI = !0, II.isOwnCrazyGamesLogin() ? console.log("CrazyGames login on CrazyGames ignored: our own login had it") : (II.isOnHomepage() || console.log("CrazyGames login during a game: logging in back on the home … [truncated]
-               }
-             }({
-               isOwnCrazyGamesLogin: () => RI.isOwnCrazyGamesLogin(),
- ... (17 more removed lines; see GitHub link above)
+             return ds >= ss
```

#### 1072. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25104-L25153` → after: `L24852-L24854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24852-L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24852-L24854) · [Before (L25104-L25153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25104-L25153)

```diff
-           async function Ts(II, RI) {
-             const sI = II.getMetricsCookies();
-             if ((0, PI.g)("pending"), await MR.appBridge.ready, Ss && II.usesAppCheck() && await (Ws ??= new Promise((II => {
-                 const RI = setTimeout(II, 6e3);
-                 iR.b.then((() => {
-                   clearTimeout(RI), II()
-                 }))
-               })), Ws), II.usesAppCheck()) return (0, PI.g)("appCheck"), bR(sI);
-             jI.b.preload();
-             const WI = {
-                 x: {
-                   a: null,
-                   b: null,
-                   w: null
-                 }
-               },
- ... (34 more removed lines; see GitHub link above)
+ 
+           function Gs(ss, ds) {
+             return ds >= ss && ss <= 600
```

#### 1073. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25155-L25180` → after: `L24856-L24859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24856-L24859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24856-L24859) · [Before (L25155-L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25155-L25180)

```diff
-           class es {
-             constructor(II, RI) {
-               this.prom = II, this.isStored = RI, this.hasDoneOneTimeCleanup = !1
-             }
-             static create(II, RI) {
-               return new es((0, IR.retryTransientHttpFailures)("Traffic code fetch", (() => Ts(II, RI))).then((II => ({
-                 trafficCode: II,
-                 createdAt: Date.now()
-               }))), !1)
-             }
-             static loadFromStorage(II) {
-               return new es(Promise.resolve(II), !0)
-             }
-             async getTrafficCode() {
-               return this.prom.then((II => (this.isStored && (0, JR.o)("cached"), II.trafficCode)))
-             }
- ... (10 more removed lines; see GitHub link above)
+           const Ys = "(orientation: landscape) and (max-height: 500px)";
+ 
+           function Xs() {
+             return (0, fs.m)(fs.h)
```

#### 1074. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25182-L25229` → after: `L24861-L24871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24861-L24871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24861-L24871) · [Before (L25182-L25229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25182-L25229)

```diff
-           const gs = new class {
-             constructor() {
-               this.storageKey = void 0, this.cache = {}, this.hadFreshCodeAtBoot = void 0, this.hadAccountCodeAtBoot = void 0, this.storageKey = "trafficCode_cache";
-               let II = null;
-               try {
-                 var RI;
-                 const sI = JSON.parse(null !== (RI = dI.j.getItem(this.storageKey)) && void 0 !== RI ? RI : "{}");
-                 II = sI;
-                 for (const II in sI) {
-                   const RI = es.loadFromStorage(sI[II]);
-                   this.cache[II] = RI, RI.doOneTimeCleanupIfStale((() => {
-                     delete this.cache[II], this.onCacheUpdated()
-                   }))
-                 }
-               } catch (sI) {
-                 console.error("Failed to load traffic code cache from storage:", sI)
- ... (32 more removed lines; see GitHub link above)
+         }, , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => ws
+           });
+           var fs = xs(66),
+             Bs = xs(88),
+             Gs = xs(19),
+             Ys = xs(1339);
+           let Xs = {
+             userContext: Ys.NULL_USER_CONTEXT,
+             isUserContextUpdating: !0
```

#### 1075. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25231` → after: `L24873-L24944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24873-L24944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24873-L24944) · [Before (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25231)

```diff
-           let Ms = null;
+           const rs = new Set;
+           let Es = !1,
+             qs = 0,
+             Ns = null;
+ 
+           function Ks(ss) {
+             Xs = ss, (0, Bs.unstable_batchedUpdates)((() => {
+               for (const ds of rs) ds(ss)
+             }))
+           }
+ 
+           function ws() {
+             const [ss, ds] = (0, fs.useState)(Xs);
+             return (0, fs.useEffect)((() => (Es || (Es = !0, Gs.k.subscribe("userContextUpdated", (ss => {
+               qs++, Ks({
+                 userContext: ss,
+ ... (56 more added lines; see GitHub link above)
```

#### 1076. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25233-L25239` → after: `L24946-L24947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24946-L24947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24946-L24947) · [Before (L25233-L25239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25233-L25239)

```diff
-           function Os(II) {
-             if (null === Ms) return;
-             const RI = dI.j.getItem("pendingRecentlyPlayedJoin");
-             if (null === RI || null !== RI[3] || RI[1] !== Ms[1] || RI[2] !== Ms[2]) return;
-             const sI = Date.now(),
-               WI = [RI[0], RI[1], RI[2], II ? sI : null, sI];
-             dI.j.setItem("pendingRecentlyPlayedJoin", WI)
+           function ws(ss, ds) {
+             return "bloxd" === ss.type && "bloxd" === ds.type ? ss.gameNameWithVariation === ds.gameNameWithVariation : "custom" === ss.type && "custom" === ds.type && ss.schematicId === ds.schematicId
```

#### 1077. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25241-L25304` → after: `L24949-L24977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24949-L24977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24949-L24977) · [Before (L25241-L25304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25241-L25304)

```diff
-           setInterval((() => {
-             Os(!1)
-           }), 6e4), EI.m.subscribe("leaveGame", (() => {
-             Os(!0), Ms = null
-           }));
-           class ls {
-             constructor(II, RI, sI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI, EI, kI, bI) {
-               let xI = arguments.length > 20 && void 0 !== arguments[20] ? arguments[20] : null,
-                 SI = arguments.length > 21 && void 0 !== arguments[21] && arguments[21];
-               if (this.type = II, this.loggedInInfo = RI, this.playerName = sI, this.cosmetics = QI, this.ranks = TI, this.requiresTrafficCode = OI, this.totalPlayMinutes = qI, this.countryCode = XI, this.appTrafficCodeOn = wI, this.ranksMayChange = EI, this.deleted = bI, this.tr … [truncated]
-                   ...eI
-                 }, this._newPlayerDeal = kI, this._gifting = xI, this.whamm = null !== gI && void 0 !== gI ? gI : function(II) {
-                   var RI;
-                   return II["3PSIDMC"] ? null === (RI = (0, WI.b)(II["3PSIDMC"])) || void 0 === RI ? void 0 : RI.x : null
-                 }(this.metricsCookies), this._superRankInfo = lI, this._ownedCosmeticPacks = AI, this._dailyDrop = cI, this._availableUserContextTypes = MI, this.personalWorldLobbyName = zI, this.recentlyPlayedGames = JI, this.applyPendingJoin(), this.trafficCodePrefetchDeferred) … [truncated]
-                 const II = () => {
- ... (48 more removed lines; see GitHub link above)
+           var Ls = xs(136),
+             Vs = xs(755),
+             Fs = xs(439);
+ 
+           function is(ss, ds, xs) {
+             var fs;
+             const Bs = null === (fs = Ls.d[ds]) || void 0 === fs ? void 0 : fs.recentlyPlayedAs;
+             let Gs;
+             Gs = (0, Vs.l)(ds) ? {
+               type: "custom",
+               name: "",
+               schematicId: (0, Vs.n)(ds),
+               recentLobbies: []
+             } : "classic" === ds && xs && !(0, Fs.G)(xs) ? {
+               type: "bloxd",
+               gameNameWithVariation: "classic_worlds",
+ ... (13 more added lines; see GitHub link above)
```

#### 1078. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25306-L25414` → after: `L24979-L24994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24979-L24994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24979-L24994) · [Before (L25306-L25414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25306-L25414)

```diff
-             }
-             usesAppCheck() {
-               return lR.b && this.appTrafficCodeOn && MR.appBridge.supports("appCheck")
-             }
-             hasTriedAppAttestation() {
-               return this.appAttestationTried
-             }
-             markAppAttestationTried() {
-               this.appAttestationTried = !0
-             }
-             setAppAttestedAuthJwt(II) {
-               this.metricsCookies["3PSIDMCPP"] = II, this.appAttestationTried = !0
-             }
-             hasExpired() {
-               return Date.now() - this.createdAt > 3e6
-             }
- ... (93 more removed lines; see GitHub link above)
+               let Gs = {
+                 ...ds,
+                 recentLobbies: Bs
+               };
+               "custom" === Gs.type && 0 === Gs.name.length && "custom" === (null === fs || void 0 === fs ? void 0 : fs.type) && fs.name.length > 0 && (Gs = {
+                 ...Gs,
+                 name: fs.name
+               });
+               const Ys = ss.filter((ss => !ws(ss, ds)));
+               Ys.unshift(Gs);
+               const Xs = {
+                 bloxd: 0,
+                 custom: 0
+               };
+               return Ys.filter((ss => "bloxd" === ss.type && "classic_worlds" === ss.gameNameWithVariation || (Xs[ss.type]++, Xs[ss.type] <= 10)))
+             }(ss, Gs, !!xs && (0, Fs.q)(xs) === Ks.b.STANDARD && !Bs ? xs : void 0)
```

#### 1079. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25416-L25431` → after: `L24996-L25000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24996-L25000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L24996-L25000) · [Before (L25416-L25431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25416-L25431)

```diff
-           const As = new ls(null, null, null, {}, [], {
-             "3PAPISID": "N/A",
-             "1PAPISID": "N/A",
-             "3PSID": "N/A",
-             "1PSID": "N/A",
-             "3PSIDMC": "N/A",
-             "3PSIDMCPP": "N/A",
-             "3PSIDMCSP": "N/A"
-           }, null, [], !1, null, [], null, null, [], 0, AI.f, !1, !1, null, !1);
-           var cs = function(II) {
-             return II[II.GET = 0] = "GET", II[II.SET = 1] = "SET", II
-           }(cs || {});
-           const zs = "CurrentUserContextIsNullError";
-           class qs extends Error {
-             constructor() {
-               super("Current user context is null"), this.name = zs
+           var Os = xs(19),
+             ps = xs(1350);
+           class us extends Error {
+             constructor(ss) {
+               super(ss), this.name = "TimeoutError"
```

#### 1080. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25434-L25440` → after: `L25003-L25006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25003-L25006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25003-L25006) · [Before (L25434-L25440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25434-L25440)

```diff
- 
-           function Xs(II) {
-             CI.j.firebase().then((RI => null === RI || void 0 === RI ? void 0 : RI.signOut(II))).catch((II => {
-               console.error("Failed to sign out of Firebase:", II), (0, KR.rq)(new Error("Failed to sign out of Firebase"), {
-                 cause: String(II)
-               })
-             }))
+           class gs extends Error {
+             constructor(ss) {
+               super(), this.name = "AbortError", this.message = ss
+             }
```

#### 1081. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25442-L25472` → after: `L25008-L25011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25008-L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25008-L25011) · [Before (L25442-L25472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25442-L25472)

```diff
-           const ws = {
-               [MI.c.GOOGLE]: () => {
-                 Xs(MI.c.GOOGLE)
-               },
-               [MI.c.DISCORD]: () => {
-                 if ((0, YI.isDiscordClient)()) throw new Error("Can't sign out of Discord from within the Discord client.");
-                 CI.j.discord().then((II => {
-                   null !== II && II.signOut()
-                 }))
-               },
-               [MI.c.CRAZY_GAMES]: () => {},
-               [MI.c.APPLE]: () => {
-                 Xs(MI.c.APPLE)
-               },
-               [MI.c.MICROSOFT]: () => {
-                 Xs(MI.c.MICROSOFT)
- ... (15 more removed lines; see GitHub link above)
+           const es = ss => void 0 === globalThis.DOMException ? new gs(ss) : new DOMException(ss),
+             Rs = ss => {
+               const ds = void 0 === ss.reason ? es("This operation was aborted.") : ss.reason;
+               return ds instanceof Error ? ds : es(ds)
```

#### 1082. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25474-L25522` → after: `L25013-L25030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25013-L25030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25013-L25030) · [Before (L25474-L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25474-L25522)

```diff
-           let ks = null;
-           const bs = new class {
-             constructor() {
-               this.currentUserContextIsSetPromise = void 0, this.onCurrentUserContextIsSet = void 0, this.currentUserContextType = null, this.userContexts = new Map, this.isCurrentUserContextUpdating = !1, this.isMakingCrazyGamesContext = !1, this.hadCrazyGamesUser = !1, this.sho … [truncated]
-                 this.onFirstUserContext = II
-               })), this.pQueue = new vI({
-                 concurrency: 1,
-                 timeout: void 0
-               }).on("next", (() => {
-                 if (0 === this.pQueue.sizeBy({
-                     priority: cs.SET
-                   }) && this.shouldPublishUpdate) {
-                   var II, RI;
-                   const sI = null !== (II = this.userContexts.get(this.currentUserContextType)) && void 0 !== II ? II : As;
-                   sI.prefetchDeferredTrafficCode(), (0, jR.setClientAnalyticsUserContext)(null !== (RI = this.userContexts.get(this.currentUserContextType)) && void 0 !== RI ? RI : null), EI.m.QA("userContextUpdated", sI), this.isCurrentUserContextUpdating = !1, this.shouldPublis … [truncated]
-                     null !== II && II.setUserProperties({
- ... (33 more removed lines; see GitHub link above)
+           class Ss {
+             #ss = [];
+             enqueue(ss, ds) {
+               const xs = {
+                 priority: (ds = {
+                   priority: 0,
+                   ...ds
+                 }).priority,
+                 run: ss
+               };
+               if (this.size && this.#ss[this.size - 1].priority >= ds.priority) return void this.#ss.push(xs);
+               const fs = function(ss, ds, xs) {
+                 let fs = 0,
+                   Bs = ss.length;
+                 for (; Bs > 0;) {
+                   const Gs = Math.trunc(Bs / 2);
+ ... (2 more added lines; see GitHub link above)
```

#### 1083. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25524-L25541` → after: `L25032-L25034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25032-L25034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25032-L25034) · [Before (L25524-L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25524-L25541)

```diff
-               }, this.onCurrentUserContextIsNull()
-             }
-             async synchronize(II, RI) {
-               return this.pQueue.add(II, {
-                 priority: RI,
-                 throwOnTimeout: !0
-               })
-             }
-             onCurrentUserContextIsUpdating() {
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, EI.m.QA("userContextIsUpdating"))
-             }
-             onCurrentUserContextIsNull() {
-               this.currentUserContextIsSetPromise = new Promise((II => {
-                 this.onCurrentUserContextIsSet = II
-               }))
-             }
- ... (2 more removed lines; see GitHub link above)
+                 return fs
+               }(this.#ss, xs, ((ss, ds) => ds.priority - ss.priority));
+               this.#ss.splice(fs, 0, xs)
```

#### 1084. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25543-L25545` → after: `L25036-L25038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25036-L25038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25036-L25038) · [Before (L25543-L25545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25543-L25545)

```diff
-             async setCurrentUserContext(II, RI, sI) {
-               let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-               return this.synchronize((() => this.setCurrentUserContextNow(II, RI, sI, WI)), cs.SET)
+             dequeue() {
+               const ss = this.#ss.shift();
+               return ss?.run
```

#### 1085. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25547-L25548` → after: `L25040-L25041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25040-L25041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25040-L25041) · [Before (L25547-L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25547-L25548)

```diff
-             isOwnCrazyGamesLogin() {
-               return this.isMakingCrazyGamesContext || this.hadCrazyGamesUser
+             filter(ss) {
+               return this.#ss.filter((ds => ds.priority === ss.priority)).map((ss => ss.run))
```

#### 1086. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25550-L25552` → after: `L25043-L25044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25043-L25044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25043-L25044) · [Before (L25550-L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25550-L25552)

```diff
-             async logInGuestWithCrazyGames(II) {
-               await this.currentUserContextIsSetPromise;
-               return await this.synchronize((async () => this.currentUserContextType !== MI.c.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
+             get size() {
+               return this.#ss.length
```

#### 1087. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25554-L25561` → after: `L25046-L25074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25046-L25074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25046-L25074) · [Before (L25554-L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25554-L25561)

```diff
-             async setCurrentUserContextNow(II, RI, sI, WI) {
-               let QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-               console.log("Setting current user context to", II), this.onCurrentUserContextIsUpdating();
-               return (RI ? this.createUserContext(II, sI, WI, QI) : this.getOrCreateUserContext(II, sI, WI)).catch((RI => {
-                 throw console.error(`Failed to set current user context to ${II}:`, RI.message), sI !== ss.LINK && tI.d.reloadIfScheduled(), this.currentUserContextType === II ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), RI
-               })).then((RI => {
-                 this.updateCurrentUserContext(II)
-               }))
+           }
+           class bs extends ps {
+             #ds;
+             #xs;
+             #fs = 0;
+             #Bs;
+             #Gs;
+             #Ys = 0;
+             #Xs;
+             #rs;
+             #ss;
+             #Es;
+             #qs = 0;
+             #Ns;
+             #Ks;
+             #ws;
+ ... (13 more added lines; see GitHub link above)
```

#### 1088. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25563-L25564` → after: `L25076-L25077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25076-L25077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25076-L25077) · [Before (L25563-L25564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25563-L25564)

```diff
-             async runLoginJob(II) {
-               return this.synchronize((() => II(this.loginJobContexts)), cs.SET)
+             get #Ls() {
+               return this.#xs || this.#fs < this.#Bs
```

#### 1089. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25566-L25569` → after: `L25079-L25080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25079-L25080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25079-L25080) · [Before (L25566-L25569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25566-L25569)

```diff
-             async loadGuestAtBootStart() {
-               await this.synchronize((async () => {
-                 null === this.tryGetUserContext(MI.c.ANONYMOUS) && await this.createUserContext(MI.c.ANONYMOUS, ss.LOGIN, !1, !1, !0)
-               }), cs.SET)
+             get #Vs() {
+               return this.#qs < this.#Ns
```

#### 1090. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25571-L25579` → after: `L25082-L25083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25082-L25083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25082-L25083) · [Before (L25571-L25579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25571-L25579)

```diff
-             async signOutToGuest(II) {
-               let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-               await this.synchronize((async () => {
-                 const sI = this.currentAccountId(),
-                   WI = null === sI || sI === II;
-                 var QI;
-                 if (WI && this.onCurrentUserContextIsUpdating(), RI || (0, UI.e)() !== II || await (0, uI.t)(), !WI) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (QI = this.userContexts.get(MI.c.ANONYMO … [truncated]
-                 await this.setCurrentUserContextNow(MI.c.ANONYMOUS, !0, ss.LOGIN, !1), this.userContexts.get(MI.c.ANONYMOUS).hasLogin() && (await (0, uI.t)(), await this.setCurrentUserContextNow(MI.c.ANONYMOUS, !0, ss.LOGIN, !1))
-               }), cs.SET)
+             #Fs() {
+               this.#qs--, this.#is(), this.emit("next")
```

#### 1091. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25581-L25583` → after: `L25085-L25086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25085-L25086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25085-L25086) · [Before (L25581-L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25581-L25583)

```diff
-             signOutReturnsToStoredGuest() {
-               const II = this.userContexts.get(MI.c.ANONYMOUS);
-               return (null === II || void 0 === II ? void 0 : II.whamm) === (0, UI.e)() && II.whamm !== this.currentAccountId() && !II.hasLogin()
+             #Os() {
+               this.#ps(), this.#us(), this.#rs = void 0
```

#### 1092. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25585-L25587` → after: `L25088-L25097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25088-L25097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25088-L25097) · [Before (L25585-L25587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25585-L25587)

```diff
-             currentAccountId() {
-               var II, RI;
-               return null !== (II = null === (RI = this.userContexts.get(this.currentUserContextType)) || void 0 === RI ? void 0 : RI.whamm) && void 0 !== II ? II : null
+             get #gs() {
+               const ss = Date.now();
+               if (void 0 === this.#Xs) {
+                 const ds = this.#Ys - ss;
+                 if (!(ds < 0)) return void 0 === this.#rs && (this.#rs = setTimeout((() => {
+                   this.#Os()
+                 }), ds)), !0;
+                 this.#fs = this.#ds ? this.#qs : 0
+               }
+               return !1
```

#### 1093. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25589-L25599` → after: `L25099-L25105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25099-L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25099-L25105) · [Before (L25589-L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25589-L25599)

```diff
-             async getCurrentUserContext() {
-               let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-               await this.currentUserContextIsSetPromise;
-               const RI = this.currentUserContextType;
-               null !== RI && (0, OI.d)(RI) && await xs().refresh.refreshIfDue(RI, this.userContexts.get(RI));
-               const sI = async () => {
-                 if (null === this.currentUserContextType) throw new qs;
-                 if ((0, OI.d)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
-                 if (!II) {
-                   const II = this.tryGetUserContext(this.currentUserContextType);
-                   if (II) return II
+             #is() {
+               if (0 === this.#ss.size) return this.#Xs && clearInterval(this.#Xs), this.#Xs = void 0, this.emit("empty"), 0 === this.#qs && this.emit("idle"), !1;
+               if (!this.#Ks) {
+                 const ss = !this.#gs;
+                 if (this.#Ls && this.#Vs) {
+                   const ds = this.#ss.dequeue();
+                   return !!ds && (this.emit("active"), ds(), ss && this.#us(), !0)
```

#### 1094. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25616` → after: `L25108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25108) · [Before (L25616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25616)

```diff
-               throw new Error("Failed to get current user context after 3 attempts")
+               return !1
```

#### 1095. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25618-L25623` → after: `L25110-L25113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25110-L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25110-L25113) · [Before (L25618-L25623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25618-L25623)

```diff
-             async getEarliestUserContext() {
-               var II;
-               const RI = this.peekCurrentUserContext();
-               if (null !== RI) return RI;
-               const sI = await this.firstUserContext;
-               return null !== (II = this.peekCurrentUserContext()) && void 0 !== II ? II : sI
+             #us() {
+               this.#xs || void 0 !== this.#Xs || (this.#Xs = setInterval((() => {
+                 this.#ps()
+               }), this.#Gs), this.#Ys = Date.now() + this.#Gs)
```

#### 1096. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25625-L25626` → after: `L25115-L25119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25115-L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25115-L25119) · [Before (L25625-L25626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25625-L25626)

```diff
-             peekCurrentUserContext() {
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : this.tryGetUserContext(this.currentUserContextType)
+             #ps() {
+               0 === this.#fs && 0 === this.#qs && this.#Xs && (clearInterval(this.#Xs), this.#Xs = void 0), this.#fs = this.#ds ? this.#qs : 0, this.#es()
+             }
+             #es() {
+               for (; this.#is(););
```

#### 1097. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25628-L25630` → after: `L25121-L25122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25121-L25122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25121-L25122) · [Before (L25628-L25630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25628-L25630)

```diff
-             peekCurrentUserContextOwner() {
-               var II;
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (II = this.userContexts.get(this.currentUserContextType)) && void 0 !== II ? II : null
+             get concurrency() {
+               return this.#Ns
```

#### 1098. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25632-L25635` → after: `L25124-L25126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25124-L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25124-L25126) · [Before (L25632-L25635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25632-L25635)

```diff
-             async getOrCreateUserContext(II, RI) {
-               var sI;
-               let WI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-               return null !== (sI = this.tryGetUserContext(II)) && void 0 !== sI ? sI : await this.createUserContext(II, RI, WI)
+             set concurrency(ss) {
+               if (!("number" === typeof ss && ss >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${ss}\` (${typeof ss})`);
+               this.#Ns = ss, this.#es()
```

#### 1099. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25637-L25639` → after: `L25128-L25135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25128-L25135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25128-L25135) · [Before (L25637-L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25637-L25639)

```diff
-             tryGetUserContext(II) {
-               const RI = this.userContexts.get(II);
-               return RI && !((0, OI.d)(II) ? RI.isPastHardExpiry() : RI.hasExpired()) ? RI : null
+             async #Rs(ss) {
+               return new Promise(((ds, xs) => {
+                 ss.addEventListener("abort", (() => {
+                   xs(ss.reason)
+                 }), {
+                   once: !0
+                 })
+               }))
```

#### 1100. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25641-L25661` → after: `L25137-L25149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25137-L25149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25137-L25149) · [Before (L25641-L25661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25641-L25661)

```diff
-             async createUserContext(II, RI) {
-               let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-                 WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-                 QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-               if (RI === ss.LINK && II === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${II}`);
-               if ((0, OI.d)(II)) throw new Error(`${II} logs in only through GameAccountLogin`);
-               const TI = () => {
-                   switch (RI) {
-                     case ss.LOGIN:
-                       return this.getOrCreateUserContext(MI.c.ANONYMOUS, RI);
-                     case ss.LINK:
-                       return this.getOrCreateUserContext(this.currentUserContextType, RI)
-                   }
-                 },
-                 gI = II === MI.c.CRAZY_GAMES;
-               return gI && (this.isMakingCrazyGamesContext = !0), await (async () => {
- ... (5 more removed lines; see GitHub link above)
+             async add(ss) {
+               let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+               return ds = {
+                 timeout: this.timeout,
+                 throwOnTimeout: this.#ws,
+                 ...ds
+               }, new Promise(((xs, fs) => {
+                 this.#ss.enqueue((async () => {
+                   this.#qs++, this.#fs++;
+                   try {
+                     ds.signal?.throwIfAborted();
+                     let fs = ss({
+                       signal: ds.signal
```

#### 1101. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25663-L25676` → after: `L25151-L25180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25151-L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25151-L25180) · [Before (L25663-L25676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25663-L25676)

```diff
-                   case MI.c.GOOGLE:
-                   case MI.c.APPLE:
-                   case MI.c.MICROSOFT: {
-                     const WI = TI(),
-                       QI = async function(II, RI) {
-                         const sI = await CI.j.firebase();
-                         if (null === sI) throw new Error("Firebase SDK is not available.");
-                         const WI = await async function(II, RI, sI, WI, QI) {
-                           const TI = II.canSignIn(RI);
-                           if (!sI || !TI) {
-                             const sI = await II.getCurrentUser(RI);
-                             if (null !== sI) return sI
-                           }
-                           if (!TI) throw QI();
+                     ds.timeout && (fs = function(ss, ds) {
+                       const {
+                         milliseconds: xs,
+                         fallback: fs,
+                         message: Bs,
+                         customTimers: Gs = {
+                           setTimeout: setTimeout,
+                           clearTimeout: clearTimeout
+                         }
+                       } = ds;
+                       let Ys;
+                       const Xs = new Promise(((Xs, rs) => {
+                         if ("number" !== typeof xs || 1 !== Math.sign(xs)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${xs}\``);
+                         if (ds.signal) {
+                           const {
+                             signal: ss
+ ... (14 more added lines; see GitHub link above)
```

#### 1102. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25678` → after: `L25182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25182) · [Before (L25678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25678)

```diff
-                             return await II.signInWithPopup(RI)
+                             Xs(await ss)
```

#### 1103. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25680-L25715` → after: `L25184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25184) · [Before (L25680-L25715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25680-L25715)

```diff
-                             throw WI(eI)
-                           }
-                         }(sI, II, RI, (sI => {
-                           const WI = "string" === typeof(null === sI || void 0 === sI ? void 0 : sI.code) && (null === sI || void 0 === sI ? void 0 : sI.code.startsWith("auth/"));
-                           let QI, TI, eI = RI || !(0, GI.isMobileApp)(),
-                             gI = "failed";
-                           return WI ? "auth/popup-closed-by-user" === sI.code || "auth/cancelled-popup-request" === sI.code ? (eI = !1, QI = sI.code, gI = "sign_in_closed") : (QI = (0, HR.u)(sI.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === sI.code ? gI … [truncated]
-                             forceSignOut: !0,
-                             showPopup: eI,
-                             failure: gI,
-                             providerCode: TI
-                           })
-                         }), (() => new Cs(II, "auth:signInUnavailableInApp", {
-                           showPopup: RI
-                         })));
-                         if (null === WI) throw new Cs(II, "No Firebase user", {
- ... (20 more removed lines; see GitHub link above)
+                             rs(ds)
```

#### 1104. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25717-L25787` → after: `L25186-L25195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25186-L25195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25186-L25195) · [Before (L25717-L25787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25717-L25787)

```diff
-                         }
-                         const {
-                           accessToken: WI,
-                           displayName: QI,
-                           doesAccountExist: TI
-                         } = await rI()((async () => {
-                           const sI = await RI.askDiscordUserForAuthorization(),
-                             WI = await II,
-                             QI = RI.getInstanceId();
-                           return await os(`${mI.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
-                             authorizationCode: sI,
-                             bloxdClientEnvironment: pR.e.clientEnvironment,
-                             instanceId: QI
-                           }, {
-                             retries: 0
-                           }, WI.getMetricsCookies()).catch(VR.m)
- ... (55 more removed lines; see GitHub link above)
+                         })()
+                       })).finally((() => {
+                         Xs.clear()
+                       }));
+                       return Xs.clear = () => {
+                         Gs.clearTimeout.call(void 0, Ys), Ys = void 0
+                       }, Xs
+                     }(Promise.resolve(fs), {
+                       milliseconds: ds.timeout
+                     })), ds.signal && (fs = Promise.race([fs, this.#Rs(ds.signal)]));
```

#### 1105. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25789-L25888` → after: `L25197-L25202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25197-L25202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25197-L25202) · [Before (L25789-L25888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25789-L25888)

```diff
-                     return await async function(II, RI, sI, WI, QI) {
-                       if (!II) throw new Cs(MI.c.DISCORD, "No Discord token");
-                       let TI = null;
-                       if ((0, YI.isDiscordClient)()) {
-                         const II = await CI.j.discordActivity();
-                         TI = II.getInstanceId()
-                       }
-                       const gI = RI.getMetricsCookies();
-                       let OI = !1;
-                       const {
-                         anonymizedAccountInfo: lI,
-                         name: cI,
-                         cosmetics: zI,
-                         ranks: JI,
-                         availableUserContextTypes: qI,
-                         guilds: XI,
- ... (84 more removed lines; see GitHub link above)
+                     xs(Bs), this.emit("completed", Bs)
+                   } catch (Bs) {
+                     if (Bs instanceof us && !ds.throwOnTimeout) return void xs();
+                     fs(Bs), this.emit("error", Bs)
+                   } finally {
+                     this.#Fs()
```

#### 1106. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25890-L25898` → after: `L25204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25204) · [Before (L25890-L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25890-L25898)

```diff
-                   default:
-                     throw new Error(`Unknown user context type: ${II}`)
-                 }
-               })().finally((() => {
-                 gI && (this.isMakingCrazyGamesContext = !1)
-               })).then((RI => (this.userContexts.set(II, RI), dI.j.setItem("recentlyPlayedGames", RI.getRecentlyPlayedGames()), this.onFirstUserContext(RI), RI))).catch((RI => {
-                 throw this.userContexts.delete(II), new Error(`Failed to create ${II} user context: ${RI.message}`, {
-                   cause: RI
-                 })
+                 }), ds), this.emit("add"), this.#is()
```

#### 1107. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25901-L25951` → after: `L25207-L25208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25207-L25208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25207-L25208) · [Before (L25901-L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25901-L25951)

```diff
-           };
- 
-           function xs() {
-             return ks ??= new oR((II => bs.runLoginJob(II)), MR.appBridge, iR.b), ks
-           }
-           const Ss = "mobileIos" === YI.siteUsed;
-           ! function() {
-             if (!(0, GI.isMobileApp)()) return;
-             const II = EI.m.subscribe("userContextUpdated", (RI => {
-               null !== RI.type && (EI.m.unsubscribe(II), console.log(`Boot login: ${RI.type}, set ${Math.round(performance.now())} ms after page start`))
-             }))
-           }(), async function() {
-             var II, RI, sI, WI, QI;
-             (function(II) {
-               if (null !== yI || II || (0, GI.isMobileApp)() || (0, YI.isDiscordClient)() || !(0, nI.i)()) return;
-               const RI = (0, uI.k)((0, uI.o)());
- ... (35 more removed lines; see GitHub link above)
+             async addAll(ss, ds) {
+               return Promise.all(ss.map((async ss => this.add(ss, ds))))
```

#### 1108. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25953-L25958` → after: `L25210-L25233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25210-L25233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25210-L25233) · [Before (L25953-L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25953-L25958)

```diff
-             const lI = await CI.j.msn();
-             null !== (null !== (QI = await (null === lI || void 0 === lI ? void 0 : lI.getSignedInUser())) && void 0 !== QI ? QI : null) && TI.push(MI.c.MSN);
-             Ss && (0 === TI.length && await MR.appBridge.ready, vR.e.markHomepageLoadEnd());
-             for (const MI of TI) try {
-               return await bs.setCurrentUserContext(MI, !0, ss.LOGIN), void bs.getCurrentUserContext().then((II => xs().silentLink.attempt(II))).catch((II => {
-                 console.error("Failed to link the game account silently:", II)
+             start() {
+               return this.#Ks ? (this.#Ks = !1, this.#es(), this) : this
+             }
+             pause() {
+               this.#Ks = !0
+             }
+             clear() {
+               this.#ss = new this.#Es
+             }
+             async onEmpty() {
+               0 !== this.#ss.size && await this.#Ss("empty")
+             }
+             async onSizeLessThan(ss) {
+               this.#ss.size < ss || await this.#Ss("next", (() => this.#ss.size < ss))
+             }
+             async onIdle() {
+ ... (8 more added lines; see GitHub link above)
```

#### 1109. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25984-L26045` → after: `L25236-L25237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25236-L25237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25236-L25237) · [Before (L25984-L26045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L25984-L26045)

```diff
-           }
-           async function ds(II) {
-             let {
-               atBootStart: RI = !1,
-               trafficCodeWaitsForLogin: sI = !1,
-               canPrompt: QI = !0
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const TI = await (0, uI.w)(),
-               eI = As.getMetricsCookies(),
-               OI = II => {
-                 const RI = dI.e.getItem(II);
-                 return (0, dI.u)(RI) ? RI : eI[II.replaceAll("_", "").replace("Secure-", "")]
-               },
-               lI = {
-                 "3PAPISID": OI("__Secure-3PAPISID"),
-                 "1PAPISID": OI("__Secure-1PAPISID"),
- ... (46 more removed lines; see GitHub link above)
+             get size() {
+               return this.#ss.size
```

#### 1110. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26047-L26052` → after: `L25239-L25240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25239-L25240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25239-L25240) · [Before (L26047-L26052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26047-L26052)

```diff
-           }
-           class Cs extends DR.d {
-             constructor(II, RI) {
-               var sI;
-               let WI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-               WI.forceSignOut && ws[II](), WI.showPopup && 0 === Zs && is(II, RI), super(`Failed to log in with ${II}: ${RI}`, null !== (sI = WI.failure) && void 0 !== sI ? sI : "failed", RI, WI.providerCode)
+             sizeBy(ss) {
+               return this.#ss.filter(ss).length
```

#### 1111. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26054-L26190` → after: `L25242-L25243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25242-L25243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25242-L25243) · [Before (L26054-L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26054-L26190)

```diff
-           }
- 
-           function Fs(II, RI, sI, WI) {
-             var QI;
-             if (WI === ss.LINK && sI.type === MI.c.ANONYMOUS && "linkedElsewhere" === (null === (QI = (0, mR.p)(RI)) || void 0 === QI ? void 0 : QI.errorCode)) throw new Cs(II, "its login is on another account", {
-               forceSignOut: !(0, OI.d)(II),
-               failure: "linkedElsewhere"
-             })
-           }
- 
-           function is(II, RI) {
-             const sI = MI.f[II];
-             iI.NotificationProvider.showAlertPopup({
-               title: "auth:loginFailed",
-               subtitle: RI,
-               confirmText: "general:ok",
- ... (121 more removed lines; see GitHub link above)
+             get pending() {
+               return this.#qs
```

#### 1112. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26192-L26264` → after: `L25245-L25278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25245-L25278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25245-L25278) · [Before (L26192-L26264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26192-L26264)

```diff
-           }
-           async function ts(II, RI, sI, WI) {
-             const QI = MI.f[II],
-               TI = WI.getMetricsCookies(),
-               {
-                 availableUserContextTypes: eI,
-                 error: gI
-               } = await os(`${mI.clientSideServerUrls.indexUrl}${RI}`, sI, {
-                 retries: 3
-               }, TI).catch((II => (console.error(`Bad response from the server when trying to get ${QI} context:`, II), {
-                 error: `An error occurred when logging in with ${QI}! Please report on discord what steps you took to get this error message.`
-               })));
-             if (gI) throw new Cs(II, gI, {
-               showPopup: !0,
-               failure: "server"
-             });
- ... (57 more removed lines; see GitHub link above)
+             get isPaused() {
+               return this.#Ks
+             }
+           }
+           var Ws = xs(1357),
+             cs = xs.n(Ws),
+             Hs = xs(31),
+             vs = (xs(1389), xs(1395)),
+             Us = xs(1410),
+             Ts = xs(1414),
+             ys = xs(1587),
+             Zs = xs(1607);
+           var Cs = xs(2304),
+             As = xs(1636),
+             zs = xs(1429),
+             as = xs(744),
+ ... (18 more added lines; see GitHub link above)
```

#### 1113. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26266` → after: `L25280-L25281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25280-L25281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25280-L25281) · [Before (L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26266)

```diff
-                 console.error("Failed to sign out of external auth provider:", sI)
+                 if (null === fs) throw Bs;
+                 return await ds(fs, (() => {}))
```

#### 1114. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26268` → after: `L25283-L25310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25283-L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25283-L25310) · [Before (L26268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26268)

```diff
-           }
+               return fs = !0 === xs.deleted ? this.deletedReplacement(ss) : null, null === fs ? xs : await ds(fs, (() => {}))
+             }
+             refusedReplacement(ss, ds) {
+               if (!(ss instanceof Ys.e && 401 === ss.httpCode)) return null;
+               const xs = (0, Ps.f)();
+               if (xs !== ds) return xs;
+               const fs = (0, Ps.q)(ds),
+                 Bs = null === fs ? null : this.freshGuest("refusedRecovery");
+               return null !== Bs && (console.error(`guest_token_fallback: the index refused recovered guest ${fs}'s token, so the page plays as a fresh guest`), (0, ns.h)((0, Ps.i)(Bs))), Bs
+             }
+             deletedReplacement(ss) {
+               const ds = (0, Ps.f)();
+               if (ds !== ss) return ds;
+               const xs = "none" === Ps.d.state() ? null : this.freshGuest("deleted");
+               return null !== xs && console.warn(`guest_token_fallback: the page's guest ${(0,Ps.i)(ss)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), xs
+             }
+ ... (12 more added lines; see GitHub link above)
```

#### 1115. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26271-L26342` → after: `L25313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25313) · [Before (L26271-L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26271-L26342)

```diff
-             console.error("Failed to set current user context to anonymous:", II.message), tI.d.isReloading || EI.m.QA("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
-           }
-           let Ns = function(II) {
-             return II[II.json = 0] = "json", II[II.blob = 1] = "blob", II
-           }({});
-           async function as(II, RI, WI, QI, TI) {
-             let gI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               MI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {};
-             const OI = {
-               randomize: !0,
-               maxTimeout: 3e4,
-               ...WI
-             };
-             let lI = !1;
-             const AI = !gI,
-               cI = new RR.e,
- ... (56 more removed lines; see GitHub link above)
+             return ss instanceof Ys.e && 435 === ss.httpCode ? ss.responseBody : null
```

#### 1116. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26344-L26364` → after: `L25315-L25326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25315-L25326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25315-L25326) · [Before (L26344-L26364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26344-L26364)

```diff
-         }, , , , , , , , II => {
-           II.exports = function II(RI, sI) {
-             if (RI === sI) return !0;
-             if (RI && sI && "object" == typeof RI && "object" == typeof sI) {
-               if (RI.constructor !== sI.constructor) return !1;
-               var WI, QI, TI;
-               if (Array.isArray(RI)) {
-                 if ((WI = RI.length) != sI.length) return !1;
-                 for (QI = WI; 0 !== QI--;)
-                   if (!II(RI[QI], sI[QI])) return !1;
-                 return !0
-               }
-               if (RI.constructor === RegExp) return RI.source === sI.source && RI.flags === sI.flags;
-               if (RI.valueOf !== Object.prototype.valueOf) return RI.valueOf() === sI.valueOf();
-               if (RI.toString !== Object.prototype.toString) return RI.toString() === sI.toString();
-               if ((WI = (TI = Object.keys(RI)).length) !== Object.keys(sI).length) return !1;
- ... (5 more removed lines; see GitHub link above)
+           async function Bj(ss) {
+             let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {},
+               xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+             for (let Bs = 1;; Bs++) try {
+               return await ss()
+             } catch (fs) {
+               const ss = Jj(fs);
+               if (3 === Bs || null === ss) throw fs;
+               if (!0 === ss.guestAccountDeleted) ds();
+               else {
+                 if (void 0 === ss.pendingAccountDeletion || !xs) throw fs;
+                 await Gj(ss.pendingAccountDeletion) && ds()
```

#### 1117. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26390-L26392` → after: `L25330-L25341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25330-L25341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25330-L25341) · [Before (L26390-L26392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26390-L26392)

```diff
- 
-           function gI() {
-             this._events = new WI, this._eventsCount = 0
+           async function Gj(ss) {
+             fj ??= {
+               asked: ss,
+               purged: Yj(ss).finally((() => {
+                 fj = null
+               }))
+             };
+             const {
+               asked: ds,
+               purged: xs
+             } = fj;
+             return await xs && ds.name === ss.name && ds.purgeAt === ss.purgeAt
```

#### 1118. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26394-L26450` → after: `L25343-L25365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25343-L25365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25343-L25365) · [Before (L26394-L26450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26394-L26450)

```diff
-           Object.create && (WI.prototype = Object.create(null), (new WI).__proto__ || (sI = !1)), gI.prototype.eventNames = function() {
-             var II, WI, QI = [];
-             if (0 === this._eventsCount) return QI;
-             for (WI in II = this._events) RI.call(II, WI) && QI.push(sI ? WI.slice(1) : WI);
-             return Object.getOwnPropertySymbols ? QI.concat(Object.getOwnPropertySymbols(II)) : QI
-           }, gI.prototype.listeners = function(II) {
-             var RI = sI ? sI + II : II,
-               WI = this._events[RI];
-             if (!WI) return [];
-             if (WI.AA) return [WI.AA];
-             for (var QI = 0, TI = WI.length, eI = new Array(TI); QI < TI; QI++) eI[QI] = WI[QI].AA;
-             return eI
-           }, gI.prototype.listenerCount = function(II) {
-             var RI = sI ? sI + II : II,
-               WI = this._events[RI];
-             return WI ? WI.AA ? 1 : WI.length : 0
- ... (41 more removed lines; see GitHub link above)
+           async function Yj(ss) {
+             const ds = (0, sj.c)(ss.name, !ks.featureFlags.canSeeRealPlayerNames),
+               xs = new Date(ss.purgeAt).toLocaleDateString();
+             for (;;) {
+               const fs = await As.NotificationProvider.showPromptPopup({
+                 title: "accountDeletion:pendingTitle",
+                 subtitle: "accountDeletion:pendingSubtitle",
+                 textOpts: {
+                   title: {
+                     playerName: ds
+                   },
+                   subtitle: {
+                     date: xs
+                   }
+                 },
+                 confirmText: "accountDeletion:restore",
+ ... (7 more added lines; see GitHub link above)
```

#### 1119. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26453-L26466` → after: `L25385-L25399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25385-L25399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25385-L25399) · [Before (L26453-L26466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26453-L26466)

```diff
-             return !0
-           }, gI.prototype.on = function(II, RI, sI) {
-             return TI(this, II, RI, sI, !1)
-           }, gI.prototype.once = function(II, RI, sI) {
-             return TI(this, II, RI, sI, !0)
-           }, gI.prototype.removeListener = function(II, RI, WI, QI) {
-             var TI = sI ? sI + II : II;
-             if (!this._events[TI]) return this;
-             if (!RI) return eI(this, TI), this;
-             var gI = this._events[TI];
-             if (gI.AA) gI.AA !== RI || QI && !gI.once || WI && gI.context !== WI || eI(this, TI);
-             else {
-               for (var MI = 0, OI = [], lI = gI.length; MI < lI; MI++)(gI[MI].AA !== RI || QI && !gI[MI].once || WI && gI[MI].context !== WI) && OI.push(gI[MI]);
-               OI.length ? this._events[TI] = 1 === OI.length ? OI[0] : OI : eI(this, TI)
+           }
+           async function Xj(ss, ds) {
+             let xs;
+             try {
+               const fs = await (0, dj.retryTransientHttpFailures)(ss, (async () => {
+                 const xs = await (0, jj.f)(`${zs.clientSideServerUrls.indexUrl}${ss}`, {
+                   restoreToken: ds
+                 });
+                 if (xs.status >= 500) throw new Ys.e(xs.status, `${xs.status} ${ss}`, null, null, null, (0, xj.i)(xs));
+                 return xs
+               }));
+               if (fs.ok) return await fs.json();
+               xs = 435 === fs.status ? (await fs.json()).errorMessageForUser : "accountDeletion:promptExpired"
+             } catch (fs) {
+               console.error(`Failed to post ${ss}:`, fs), xs = "accountDeletion:failed"
```

#### 1120. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26468-L26480` → after: `L25401-L25439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25401-L25439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25401-L25439) · [Before (L26468-L26480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26468-L26480)

```diff
-             return this
-           }, gI.prototype.VX = function(II) {
-             var RI;
-             return II ? (RI = sI ? sI + II : II, this._events[RI] && eI(this, RI)) : (this._events = new WI, this._eventsCount = 0), this
-           }, gI.prototype.off = gI.prototype.removeListener, gI.prototype.addListener = gI.prototype.on, gI.prefixed = sI, gI.EventEmitter = gI, II.exports = gI
-         }, , , , , , , , (II, RI, sI) => {
-           const WI = sI(1414),
-             QI = ["Failed to fetch", "NetworkError when attempting to fetch resource.", "The Internet connection appears to be offline.", "Network request failed"];
-           class TI extends Error {
-             constructor(II) {
-               super(), II instanceof Error ? (this.originalError = II, ({
-                 message: II
-               } = II)) : (this.originalError = new Error(II), this.originalError.stack = this.stack), this.name = "AbortError", this.message = II
+             return await As.NotificationProvider.showAlertPopup({
+               title: xs,
+               confirmText: "general:ok"
+             }).getResult(), null
+           }
+           var rj = xs(2037),
+             Ej = xs(16),
+             qj = xs(836),
+             Nj = xs(2053),
+             Kj = xs(2076),
+             wj = xs(2156),
+             Lj = xs(2180),
+             Vj = xs(2195),
+             Fj = xs(1015);
+           const ij = Nj.e.requests["appCheck.getToken"].timeoutMs;
+ 
+ ... (23 more added lines; see GitHub link above)
```

#### 1121. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26483-L26505` → after: `L25442-L25448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25442-L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25442-L25448) · [Before (L26483-L26505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26483-L26505)

```diff
-           const eI = (II, RI) => new Promise(((sI, eI) => {
-             RI = {
-               onFailedAttempt: () => {},
-               retries: 10,
-               ...RI
-             };
-             const gI = WI.operation(RI);
-             gI.attempt((async WI => {
-               try {
-                 sI(await II(WI))
-               } catch (OI) {
-                 if (!(OI instanceof Error)) return void eI(new TypeError(`Non-error was thrown: "${OI}". You should only throw errors.`));
-                 if (OI instanceof TI) gI.stop(), eI(OI.originalError);
-                 else if (OI instanceof TypeError && (MI = OI.message, !QI.includes(MI))) gI.stop(), eI(OI);
-                 else {
-                   ((II, RI, sI) => {
- ... (7 more removed lines; see GitHub link above)
+           async function uj(ss) {
+             let ds = null;
+             const xs = () => (null === ds && ((0, hs.i)("appCheck_b"), ds = async function() {
+                 try {
+                   return {
+                     method: "b",
+                     token: await vs.b.getRecaptchaToken()
```

#### 1122. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26507` → after: `L25450-L25451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25450-L25451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25450-L25451) · [Before (L26507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26507)

```diff
-                   gI.retry(OI) || eI(gI.mainError())
+                 } catch (ss) {
+                   return console.error("Failed to get token via method B:", ss), null
```

#### 1123. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26509-L26557` → after: `L25453-L25462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25453-L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25453-L25462) · [Before (L26509-L26557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26509-L26557)

```diff
-               }
-               var MI
-             }))
-           }));
-           II.exports = eI, II.exports.default = eI, II.exports.AbortError = TI
-         }, , (II, RI, sI) => {
-           II.exports = sI(1422)
-         }, , , , , , , , (II, RI, sI) => {
-           var WI = sI(1429);
-           RI.operation = function(II) {
-             var sI = RI.timeouts(II);
-             return new WI(sI, {
-               forever: II && (II.forever || II.retries === 1 / 0),
-               unref: II && II.unref,
-               maxRetryTime: II && II.maxRetryTime
-             })
- ... (33 more removed lines; see GitHub link above)
+               }()), ds),
+               fs = {
+                 reason: null
+               },
+               Bs = pj(fs),
+               Gs = await Promise.race([Bs, (0, as.Z)(2500).then((() => "tooSlow"))]),
+               Ys = "tooSlow" === Gs ? await (Xs = [Bs, xs()], new Promise((ss => {
+                 let ds = Xs.length;
+                 for (const xs of Xs) xs.then((xs => {
+                   ds--, null === xs && 0 !== ds || ss(xs)
```

#### 1124. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26559` → after: `L25464-L25484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25464-L25484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25464-L25484) · [Before (L26559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26559)

```diff
-               }.bind(II, gI), II[eI].options = sI
+               }))) : Gs;
+             var Xs;
+             const rs = fs.reason;
+             let Es = !1;
+             if ("appCheck" === (null === Ys || void 0 === Ys ? void 0 : Ys.method)) {
+               const ds = await async function(ss, ds) {
+                 try {
+                   const {
+                     trafficCode: xs
+                   } = await xx(`${zs.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
+                     appCheckToken: ss
+                   }, {
+                     retries: 0
+                   }, ds);
+                   return xs
+                 } catch (xs) {
+ ... (5 more added lines; see GitHub link above)
```

#### 1125. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26562` → after: `L25493-L25516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25493-L25516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25493-L25516) · [Before (L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26562)

```diff
-         }, , , , , , , II => {
+           async function gj(ss, ds) {
+             const {
+               trafficCode: xs
+             } = await xx(`${zs.clientSideServerUrls.indexUrl}/index/traffic-code`, {
+               x: ss
+             }, {
+               retries: 0
+             }, ds, {
+               [Ys.U]: Fj.r.client
+             });
+             return xs
+           }
+           var ej = xs(2203),
+             Rj = xs(456),
+             Sj = xs(2209),
+             bj = xs(1538),
+ ... (8 more added lines; see GitHub link above)
```

#### 1126. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26564-L26566` → after: `L25518-L25553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25518-L25553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25518-L25553) · [Before (L26564-L26566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26564-L26566)

```diff
-             "boolean" === typeof RI && (RI = {
-               forever: RI
-             }), this._originalTimeouts = JSON.parse(JSON.stringify(II)), this._timeouts = II, this._options = RI || {}, this._maxRetryTime = RI && RI.maxRetryTime || 1 / 0, this._fn = null, this._errors = [], this._attempts = 1, this._operationTimeout = null, this._operationTimeo … [truncated]
+             (0, Hj.reportClientAnalyticsEvent)({
+               type: "milestone",
+               milestone: "traffic_check_state",
+               durationMs: (0, vj.b)(ds, Wj._),
+               elementValue: ss,
+               ...(0, cj.c)()
+             })
+           }(0, hs.A)((ss => {
+             let {
+               trigger: ds,
+               outcome: xs,
+               joinWaited: fs,
+               durationMs: Bs,
+               frames: Gs
+             } = ss;
+             if (!Uj.d || Tj >= 3) return;
+ ... (20 more added lines; see GitHub link above)
```

#### 1127. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26568-L26610` → after: `L25555-L25570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25555-L25570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25555-L25570) · [Before (L26568-L26610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26568-L26610)

```diff
-           II.exports = RI, RI.prototype.reset = function() {
-             this._attempts = 1, this._timeouts = this._originalTimeouts.slice(0)
-           }, RI.prototype.stop = function() {
-             this._timeout && clearTimeout(this._timeout), this._timer && clearTimeout(this._timer), this._timeouts = [], this._cachedTimeouts = null
-           }, RI.prototype.retry = function(II) {
-             if (this._timeout && clearTimeout(this._timeout), !II) return !1;
-             var RI = (new Date).getTime();
-             if (II && RI - this._operationStart >= this._maxRetryTime) return this._errors.push(II), this._errors.unshift(new Error("RetryOperation timeout occurred")), !1;
-             this._errors.push(II);
-             var sI = this._timeouts.shift();
-             if (void 0 === sI) {
-               if (!this._cachedTimeouts) return !1;
-               this._errors.splice(0, this._errors.length - 1), sI = this._cachedTimeouts.slice(-1)
-             }
-             var WI = this;
-             return this._timer = setTimeout((function() {
- ... (27 more removed lines; see GitHub link above)
+ 
+           function Qj(ss) {
+             ss.then((() => {
+               Ij("discord_login", performance.now(), "discord_login_ok")
+             }), (ss => {
+               Ij("discord_login", performance.now(), function(ss) {
+                 switch ((0, oj.u)(ss)) {
+                   case "sign_in_closed":
+                     return "discord_login_closed";
+                   case "server":
+                     return "discord_login_server";
+                   default:
+                     return "discord_login_failed"
+                 }
+               }(ss))
+             }))
```

#### 1128. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26612-L26631` → after: `L25572-L25625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25572-L25625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25572-L25625) · [Before (L26612-L26631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26612-L26631)

```diff
-         }, , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             b: () => QI
-           });
-           var WI = sI(43);
-           let QI;
-           (() => {
-             const II = performance.now.bind(performance),
-               RI = Object.getPrototypeOf(crypto).getRandomValues.bind(crypto),
-               sI = new Uint32Array(64);
-             let TI = sI.length;
-             const eI = window.Reflect.apply;
-             let gI = -1 / 0,
-               MI = 0;
-             window.Reflect.apply = function() {
-               if (void 0 === QI) {
- ... (4 more removed lines; see GitHub link above)
+           async function kj(ss, ds) {
+             const xs = await Zs.l.discordActivity(),
+               fs = xs.getCachedAccessToken();
+             if (null !== fs) return {
+               accessToken: fs,
+               preferDiscordName: null
+             };
+             const {
+               accessToken: Bs,
+               displayName: Gs,
+               doesAccountExist: Ys
+             } = await cs()((async () => {
+               const fs = performance.now(),
+                 Bs = await xs.askDiscordUserForAuthorization().catch((ss => {
+                   ! function(ss) {
+                     var ds;
+ ... (38 more added lines; see GitHub link above)
```

#### 1129. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26646-L26663` → after: `L25628-L25629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25628-L25629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25628-L25629) · [Before (L26646-L26663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26646-L26663)

```diff
-               detach: () => {
-                 for (const sI of Array.from(II.querySelectorAll("iframe"))) null !== sI.parentNode && eI.test(sI.src) && (RI.push({
-                   frame: sI,
-                   parent: sI.parentNode,
-                   next: sI.nextSibling
-                 }), sI.remove())
-               },
-               reattach: () => {
-                 const II = RI;
-                 RI = [];
-                 for (const {
-                     frame: RI,
-                     parent: sI,
-                     next: WI
-                   }
-                   of II.reverse()) sI.insertBefore(RI, null !== WI && WI.parentNode === sI ? WI : null);
- ... (2 more removed lines; see GitHub link above)
+               accessToken: Bs,
+               preferDiscordName: Xs
```

#### 1130. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26666-L26673` → after: `L25632-L25667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25632-L25667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25632-L25667) · [Before (L26666-L26673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26666-L26673)

```diff
-           const MI = /\/recaptcha\/(releases\/|api\.js)/;
- 
-           function OI() {
-             var II;
-             const RI = Error.stackTraceLimit;
-             Error.stackTraceLimit = 6;
-             const sI = null !== (II = (new Error).stack) && void 0 !== II ? II : "";
-             return Error.stackTraceLimit = RI, MI.test(sI)
+           var Pj = xs(2243),
+             nj = xs(2249),
+             Mj = xs(2259),
+             tj = xs(2291),
+             hj = xs(2300),
+             Dj = xs(2294);
+           class sd {
+             constructor(ss, ds, xs) {
+               this.bridge = ss, this.appVersionPolicySettled = ds, this.logInLate = xs, this.er = null, ss.on("gameCenter.signedIn", (ds => {
+                 (0, Dj.e)("gameCenter", ds), this.logInOnHomepage(new nj.e(ss, ds))
+               }))
+             }
+             async logInOnHomepage(ss) {
+               if (await this.appVersionPolicySettled, (0, Mj.c)()) return void await this.logIn(ss);
+               if (console.log("Holding a late Game Center sign-in until the homepage"), null !== this.er) return void(this.er.latest = ss);
+               const ds = {
+ ... (20 more added lines; see GitHub link above)
```

#### 1131. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26675-L26679` → after: `L25669-L25672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25669-L25672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25669-L25672) · [Before (L26675-L26679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26675-L26679)

```diff
-           const lI = "6LcPavIpAAAAANyg3LnQvmaWqESD8DUTRgQ7TRDk";
-           window.recaptchaQuieter ??= function() {
-             let II = !1,
-               RI = !1,
-               sI = 0;
+           const jd = {
+             credential: null,
+             asked: !1
+           };
```

#### 1132. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26681-L26682` → after: `L25674-L25694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25674-L25694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25674-L25694) · [Before (L26681-L26682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26681-L26682)

```diff
-             function WI() {
-               return RI && 0 === sI
+           function dd(ss) {
+             return ss.currentType() === rs.c.ANONYMOUS && (0, Mj.c)()
+           }
+           class xd {
+             constructor(ss, ds, xs) {
+               this.runLoginJob = ss, this.bridge = ds, this.appVersionPolicySettled = xs, this.refresh = void 0, this.silentLink = void 0, this.refresh = new Mj.b(ds, {
+                 runLoginJob: ss,
+                 postRefresh: (ss, ds, xs, fs) => this.logInInQueue((xs => xs.logIn(ss, ds, {
+                   onlyExisting: !0
+                 })), {
+                   showUpdating: !1,
+                   shouldProceed: fs,
+                   sameAccountAs: xs
+                 }),
+                 signOut: ss => {
+                   this.signOut(ss)
+ ... (5 more added lines; see GitHub link above)
```

#### 1133. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26684-L26691` → after: `L25696-L25723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25696-L25723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25696-L25723) · [Before (L26684-L26691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26684-L26691)

```diff
-             let QI = () => {},
-               eI = () => {},
-               gI = () => {},
-               MI = null;
- 
-             function OI(II) {
-               const RI = WI();
-               II(), RI && !WI() ? eI() : !RI && WI() && QI()
+             async attemptAutologin() {
+               let ss, ds = !1;
+               try {
+                 await this.bridge.ready;
+                 const xs = (0, Pj.f)(this.bridge);
+                 if (null === xs || (0, Pj.j)()) return !1;
+                 this.runLoginJob((ss => ss.loadGuest())).catch((ss => {
+                   console.error("Failed to load the guest user context:", ss)
+                 }));
+                 const fs = this.signInSilently(xs, (() => !ds || (0, Mj.c)())).then((ss => {
+                     let {
+                       credential: ds
+                     } = ss;
+                     return null !== ds && (0, hj.h)(ds.accountId) ? (console.log(`Not logging in with ${xs}: the player kept playing as a guest`), null) : ds
+                   })),
+                   Bs = await Promise.race([fs, new Promise((xs => {
+ ... (12 more added lines; see GitHub link above)
```

#### 1134. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26693-L26713` → after: `L25725-L25735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25725-L25735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25725-L25735) · [Before (L26693-L26713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26693-L26713)

```diff
-             return {
-               install: function(RI) {
-                 let {
-                   timers: sI,
-                   listeners: OI,
-                   isCalledFromRecaptcha: lI,
-                   frames: AI,
-                   isAppElement: cI
-                 } = RI;
-                 if (II) return;
-                 II = !0;
-                 const zI = sI.setInterval.bind(sI),
-                   JI = sI.requestAnimationFrame.bind(sI),
-                   qI = sI.cancelAnimationFrame.bind(sI),
-                   XI = OI.addEventListener,
-                   wI = OI.removeEventListener,
- ... (5 more removed lines; see GitHub link above)
+             async logInFromPlayerAction(ss, ds) {
+               const xs = Pj.e[ss];
+               if (await this.appVersionPolicySettled, !(0, Pj.m)(this.bridge, ss)) throw new Aj.l("unavailable");
+               await this.logInInQueue((async fs => {
+                 const Bs = await this.bridge.request(`${xs}.signIn`, {});
+                 if ((0, Dj.e)(xs, Bs), "reason" in Bs) throw new Aj.l(Bs.reason);
+                 const Gs = (0, nj.i)(this.bridge, Bs);
+                 if (ds) try {
+                   return await fs.link(ss, Gs)
+                 } catch (Xs) {
+                   throw "linkedElsewhere" === (0, oj.u)(Xs) && (0, hj.l)(Gs.accountId, !1), Xs
```

#### 1135. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26715-L26734` → after: `L25737-L25762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25737-L25762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25737-L25762) · [Before (L26715-L26734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26715-L26734)

```diff
-                 sI.setInterval = function(II, RI) {
-                   for (var QI = arguments.length, TI = new Array(QI > 2 ? QI - 2 : 0), eI = 2; eI < QI; eI++) TI[eI - 2] = arguments[eI];
-                   return "function" === typeof II && lI() ? zI((() => {
-                     WI() || II.apply(sI, TI)
-                   }), RI) : zI(II, RI, ...TI)
-                 };
-                 const bI = new Map;
-                 sI.requestAnimationFrame = II => {
-                   if (!WI() || "function" !== typeof II || !kI(II)) return JI(II);
-                   const RI = JI((sI => {
-                     WI() ? bI.set(RI, II) : II(sI)
-                   }));
-                   return RI
-                 }, sI.cancelAnimationFrame = II => {
-                   bI.delete(II), qI(II)
-                 };
- ... (4 more removed lines; see GitHub link above)
+                 const Ys = await fs.logIn(ss, Gs, {
+                   confirmSwitch: !0
+                 });
+                 return (0, hj.l)(Gs.accountId, !0), Ys
+               }), {
+                 showUpdating: !0
+               })
+             }
+             signOut(ss) {
+               (0, Pj.f)(this.bridge) === ss && ((0, Pj.k)(), this.bridge.request(`${Pj.e[ss]}.signOut`, {}).catch((ds => {
+                 console.warn(`Failed to sign the app's ${ss} sign-in out:`, ds)
+               })))
+             }
+             async signInSilently(ss, ds) {
+               const xs = Pj.e[ss];
+               try {
+ ... (10 more added lines; see GitHub link above)
```

#### 1136. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26736-L26759` → after: `L25764-L25811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25764-L25811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25764-L25811) · [Before (L26736-L26759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26736-L26759)

```diff
-                 OI.addEventListener = function(II, RI, sI) {
-                   var QI;
-                   let TI;
-                   SI(II, RI) && (TI = xI.get(RI), void 0 === TI && !cI(this) && kI(RI) && (TI = function(II) {
-                     return function(RI) {
-                       WI() || ("function" === typeof II ? II.call(this, RI) : II.handleEvent(RI))
-                     }
-                   }(RI), xI.set(RI, TI), function() {
-                     var II;
-                     null === (II = MI) || void 0 === II || II.markStarted(), MI = null
-                   }(), WI() && !HI && (HI = !0, setTimeout((() => {
-                     HI = !1, WI() && AI.detach()
-                   }), 0)))), XI.call(this, II, null !== (QI = TI) && void 0 !== QI ? QI : RI, sI)
-                 }, OI.removeEventListener = function(II, RI, sI) {
-                   var WI;
-                   wI.call(this, II, null !== (WI = function(II, RI) {
- ... (8 more removed lines; see GitHub link above)
+               } catch (fs) {
+                 return console.warn(`The app's silent ${ss} sign-in failed:`, fs), jd
+               }
+             }
+             async logInInQueue(ss, ds) {
+               let {
+                 showUpdating: xs,
+                 shouldProceed: fs,
+                 sameAccountAs: Bs
+               } = ds;
+               return !0 === await this.runLoginJob((async ds => {
+                 const Gs = () => void 0 === fs || fs(ds);
+                 if (!Gs()) return !1;
+                 const Ys = ds.currentType(),
+                   Xs = () => {
+                     xs && ds.switchTo(Ys)
+ ... (32 more added lines; see GitHub link above)
```

#### 1137. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26761-L26779` → after: `L25813-L25835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25813-L25835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25813-L25835) · [Before (L26761-L26779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26761-L26779)

```diff
-                 gI = () => {
-                   vI(), AI.reattach() && function() {
-                     let II = () => {};
-                     const RI = new Promise((RI => {
-                       II = RI
-                     }));
-                     MI = {
-                       started: RI,
-                       markStarted: II
-                     }
-                   }()
-                 }, QI = () => {
-                   vI(), AI.detach()
-                 }, eI = () => {
-                   for (const II of bI.keys()) JI((RI => {
-                     const sI = bI.get(II);
- ... (3 more removed lines; see GitHub link above)
+               })
+             }
+             offerSwitch(ss, ds, xs) {
+               Ej.c.set({
+                 gameAccountSwitchPrompt: {
+                   userContextType: ss,
+                   name: xs,
+                   confirm: async () => {
+                     Ej.c.set({
+                       gameAccountSwitchPrompt: null
+                     }), (0, hj.l)(ds.accountId, !0);
+                     await this.logInInQueue((xs => xs.logIn(ss, ds, {
+                       confirmSwitch: !0
+                     })), {
+                       showUpdating: !0,
+                       shouldProceed: dd
+ ... (7 more added lines; see GitHub link above)
```

#### 1138. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26781-L26784` → after: `L25837-L25854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25837-L25854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25837-L25854) · [Before (L26781-L26784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26781-L26784)

```diff
-               },
-               setQuiet: II => {
-                 OI((() => {
-                   RI = II
+               })
+             }
+           }
+           var fd = xs(2302),
+             Jd = xs(2252),
+             Bd = xs(1807);
+           const Gd = `${rs.c.CRAZY_GAMES}:login:cg_page`;
+ 
+           function Yd(ss, ds) {
+             ss.addAuthListener(function(ss) {
+               let ds = !1;
+               const xs = () => {
+                 ss.whenOnHomepage((() => {
+                   ss.logInGuestWithCrazyGames(ss.isOnHomepage).then((ds => {
+                     "offHomepage" === ds ? xs() : "loggedIn" === ds && ss.reportLoggedIn()
+                   })).catch((ss => {
+ ... (2 more added lines; see GitHub link above)
```

#### 1139. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26786-L26795` → after: `L25856-L25893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25856-L25893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25856-L25893) · [Before (L26786-L26795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26786-L26795)

```diff
-               },
-               holdAwake: () => {
-                 OI((() => {
-                   sI++
-                 })), gI();
-                 let II = !1;
-                 return () => {
-                   II || (II = !0, OI((() => {
-                     sI--
-                   })))
+               };
+               return fs => {
+                 null !== fs && void 0 !== fs && fs.username && !ds && (ds = !0, ss.isOwnCrazyGamesLogin() ? console.log("CrazyGames login on CrazyGames ignored: our own login had it") : (ss.isOnHomepage() || console.log("CrazyGames login during a game: logging in back on the home … [truncated]
+               }
+             }({
+               isOwnCrazyGamesLogin: () => ds.isOwnCrazyGamesLogin(),
+               logInGuestWithCrazyGames: ss => ds.logInGuestWithCrazyGames(ss),
+               isOnHomepage: Mj.c,
+               whenOnHomepage: Mj.d,
+               reportLoggedIn: () => {
+                 (0, Bd.reportAnalyticsClick)({
+                   id: "auth.login_done",
+                   value: Gd
+                 })
+               }
+             }))
+ ... (22 more added lines; see GitHub link above)
```

#### 1140. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26798` → after: `L25896-L25899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25896-L25899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25896-L25899) · [Before (L26798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26798)

```diff
-               whenReady: II => {
+               Bs = (0, Us.k)();
+             if (Bs) {
+               (0, hs.i)("a");
+               const xs = function(ss) {
```

#### 1141. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26800-L26805` → after: `L25901-L25969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25901-L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25901-L25969) · [Before (L26800-L26805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26800-L26805)

```diff
-                 return null === RI ? Promise.resolve() : new Promise((sI => {
-                   const WI = setTimeout((() => {
-                     MI === RI && (MI = null), sI()
-                   }), II);
-                   RI.started.then((() => {
-                     clearTimeout(WI), sI()
+                 if (Ds = null, null === ds) return null;
+                 if (ds.cData !== ss) return ds.stop.abort(), null;
+                 if (ds.timedOut) return null;
+                 if (null !== ds.issuedAt) {
+                   const ss = Date.now() - ds.issuedAt;
+                   if (ss < 0 || ss > 24e4) return null
+                 }
+                 return ds.token
+               }(ss.whamm);
+               fs.x.a = await (null !== xs && void 0 !== xs ? xs : Ts.m.whenTurnstileLoaded().then((() => Ts.m.getTurnstileToken(ss.whamm, ds)))).catch((ss => (console.error("Failed to get token via method A:", ss), (0, Ts.f)(ss) || (0, Us.l)(), null)))
+             }
+             var Gs, Xs;
+             null !== fs.x.a ? fs.x.w = null !== (Gs = null === (Xs = (0, ys.d)()) || void 0 === Xs ? void 0 : Xs.id) && void 0 !== Gs ? Gs : null : ((0, hs.i)(Bs ? "a_b" : "b"), fs.x.b = await Ed());
+             const rs = null !== fs.x.a ? "a" : Bs ? "a_b" : "b";
+             for (const Ys in fs.x)(0, as.P)(fs.x[Ys]) && delete fs.x[Ys];
+             if (0 === Object.keys(fs.x).length) throw new ej.c("No anti-bot token, as both methods failed");
+ ... (53 more added lines; see GitHub link above)
```

#### 1142. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26810-L26811` → after: `L25993-L26006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25993-L26006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L25993-L26006) · [Before (L26810-L26811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26810-L26811)

```diff
-           }();
-           const AI = window.recaptchaQuieter;
+             getCacheKey(ss) {
+               return null === ss.whamm ? null : (0, Us.n)(ss.whamm, ss.type)
+             }
+             async onCacheUpdated() {
+               const ss = {};
+               for (const ds in this.cache) ss[ds] = await this.cache[ds].getTimestampedTrafficCode();
+               Hs.i.setItem(this.storageKey, JSON.stringify(ss))
+             }
+             async invalidate(ss) {
+               var ds;
+               const xs = this.getCacheKey(ss);
+               null !== (null !== (ds = this.cache[xs]) && void 0 !== ds ? ds : null) && (delete this.cache[xs], await this.onCacheUpdated())
+             }
+           };
```

#### 1143. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26814-L26828` → after: `L26009-L26075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26009-L26075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26009-L26075) · [Before (L26814-L26828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26814-L26828)

```diff
-           function zI() {
-             if (null === cI) {
-               const II = document.getElementById("root");
-               AI.install({
-                 timers: window,
-                 listeners: EventTarget.prototype,
-                 isCalledFromRecaptcha: OI,
-                 frames: gI(document),
-                 isAppElement: RI => null !== II && RI instanceof Node && II.contains(RI)
-               }), cI = new Promise(((II, RI) => {
-                 window.onRecaptchaLoaded = II, (0, QI.b)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${lI}`, {}, !1).catch((II => {
-                   console.warn("Failed to load recaptcha:", II), cI = null, RI(II)
-                 }))
-               })).then((() => {
-                 console.log("Recaptcha libraries loaded")
+           function Ld(ss) {
+             if (null === wd) return;
+             const ds = Hs.i.getItem("pendingRecentlyPlayedJoin");
+             if (null === ds || null !== ds[3] || ds[1] !== wd[1] || ds[2] !== wd[2]) return;
+             const xs = Date.now(),
+               fs = [ds[0], ds[1], ds[2], ss ? xs : null, xs];
+             Hs.i.setItem("pendingRecentlyPlayedJoin", fs)
+           }
+           setInterval((() => {
+             Ld(!1)
+           }), 6e4), Os.k.subscribe("leaveGame", (() => {
+             Ld(!0), wd = null
+           }));
+           class Vd {
+             constructor(ss, ds, xs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, ps, us) {
+               let gs = arguments.length > 20 && void 0 !== arguments[20] ? arguments[20] : null,
+ ... (51 more added lines; see GitHub link above)
```

#### 1144. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26831-L26859` → after: `L26078-L26080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26078-L26080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26078-L26080) · [Before (L26831-L26859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26831-L26859)

```diff
-             return cI
-           }
- 
-           function JI(II, RI, sI) {
-             return new Promise(((WI, QI) => {
-               const TI = setTimeout((() => {
-                 QI(new Error(`Recaptcha didn't ${sI} within ${RI} ms`))
-               }), RI);
-               Promise.resolve(II).finally((() => {
-                 clearTimeout(TI)
-               })).then(WI, QI)
-             }))
-           }
-           const qI = {
-               preload: () => {
-                 zI().catch((() => {}))
- ... (13 more removed lines; see GitHub link above)
+             getMetricsCookies() {
+               return {
+                 ...this.metricsCookies
```

#### 1145. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26867-L26917` → after: `L26083-L26190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26083-L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26083-L26190) · [Before (L26867-L26917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26867-L26917)

```diff
-         }, , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             b: () => TI
-           });
-           var WI = sI(35),
-             QI = sI(30);
- 
-           function TI(II, RI) {
-             let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-             return new Promise((function(TI, eI) {
-               const gI = () => {
-                 console.log("Executing", II);
-                 const sI = document.createElement("script");
-                 sI.src = II, sI.async = !0, sI.type = "text/javascript", sI.onload = TI, sI.onerror = RI => {
-                   eI(new Error(`Failed to load script ${II}`, {
-                     cause: RI
- ... (35 more removed lines; see GitHub link above)
+             usesAppCheck() {
+               return qj.b && this.appTrafficCodeOn && rj.appBridge.supports("appCheck")
+             }
+             hasTriedAppAttestation() {
+               return this.appAttestationTried
+             }
+             markAppAttestationTried() {
+               this.appAttestationTried = !0
+             }
+             setAppAttestedAuthJwt(ss) {
+               this.metricsCookies["3PSIDMCPP"] = ss, this.appAttestationTried = !0
+             }
+             hasExpired() {
+               return Date.now() - this.createdAt > 3e6
+             }
+             isPastHardExpiry() {
+ ... (92 more added lines; see GitHub link above)
```

#### 1146. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26919-L26921` → after: `L26192-L26208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26192-L26208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26192-L26208) · [Before (L26919-L26921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26919-L26921)

```diff
- 
-           function AI(II, RI) {
-             return `${OI}${btoa(II)}${lI(RI)}`
+           const Fd = new Vd(null, null, null, {}, [], {
+             "3PAPISID": "N/A",
+             "1PAPISID": "N/A",
+             "3PSID": "N/A",
+             "1PSID": "N/A",
+             "3PSIDMC": "N/A",
+             "3PSIDMCPP": "N/A",
+             "3PSIDMCSP": "N/A"
+           }, null, [], !1, null, [], null, null, [], 0, Ns.f, !1, !1, null, !1);
+           var id = function(ss) {
+             return ss[ss.GET = 0] = "GET", ss[ss.SET = 1] = "SET", ss
+           }(id || {});
+           const Od = "CurrentUserContextIsNullError";
+           class pd extends Error {
+             constructor() {
+               super("Current user context is null"), this.name = Od
+ ... (1 more added lines; see GitHub link above)
```

#### 1147. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26925-L26942` → after: `L26212-L26216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26212-L26216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26212-L26216) · [Before (L26925-L26942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26925-L26942)

```diff
-             if ("object" !== typeof II || null === II) return !1;
-             const RI = lI(WI.c.ANONYMOUS);
-             return Object.keys(II).some((II => II.startsWith(OI) && !II.endsWith(RI)))
-           }
-           const zI = "trafficCode_b_until";
- 
-           function JI() {
-             QI.j.setItem(zI, (Date.now() + 6048e5).toString())
-           }
- 
-           function qI() {
-             if (!TI.featureFlags.useTurnstile) return !1;
-             const II = QI.j.getItem(zI);
-             try {
-               return (II ? parseInt(II) : 0) < Date.now()
-             } catch {
- ... (2 more removed lines; see GitHub link above)
+             Zs.l.firebase().then((ds => null === ds || void 0 === ds ? void 0 : ds.signOut(ss))).catch((ss => {
+               console.error("Failed to sign out of Firebase:", ss), (0, bj.Zw)(new Error("Failed to sign out of Firebase"), {
+                 cause: String(ss)
+               })
+             }))
```

#### 1148. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26944-L26959` → after: `L26218-L26240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26218-L26240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26218-L26240) · [Before (L26944-L26959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26944-L26959)

```diff
-         }, , (II, RI, sI) => {
-           sI.d(RI, {
-             c: () => WI,
-             f: () => eI,
-             i: () => TI,
-             m: () => QI
-           });
-           let WI = function(II) {
-             return II.ANONYMOUS = "ANONYMOUS", II.GOOGLE = "FIREBASE", II.DISCORD = "DISCORD", II.CRAZY_GAMES = "CRAZY_GAMES", II.APPLE = "APPLE", II.MICROSOFT = "MICROSOFT", II.MSN = "MSN", II.PLAY_GAMES = "PLAY_GAMES", II.GAME_CENTER = "GAME_CENTER", II
-           }({});
-           const QI = [WI.GAME_CENTER, WI.PLAY_GAMES],
-             TI = {
-               [WI.GOOGLE]: "google.com",
-               [WI.APPLE]: "apple.com",
-               [WI.MICROSOFT]: "microsoft.com",
-               [WI.PLAY_GAMES]: "playgames.google.com"
+           const gd = {
+               [rs.c.GOOGLE]: () => {
+                 ud(rs.c.GOOGLE)
+               },
+               [rs.c.DISCORD]: () => {
+                 Zs.l.discord().then((ss => {
+                   null !== ss && ss.signOut()
+                 }))
+               },
+               [rs.c.CRAZY_GAMES]: () => {},
+               [rs.c.APPLE]: () => {
+                 ud(rs.c.APPLE)
+               },
+               [rs.c.MICROSOFT]: () => {
+                 ud(rs.c.MICROSOFT)
+               },
+ ... (7 more added lines; see GitHub link above)
```

#### 1149. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26962-L26969` → after: `L26243-L26299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26243-L26299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26243-L26299) · [Before (L26962-L26969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26962-L26969)

```diff
-               [WI.GOOGLE]: "Google",
-               [WI.DISCORD]: "Discord",
-               [WI.CRAZY_GAMES]: "CrazyGames",
-               [WI.APPLE]: "Apple",
-               [WI.MICROSOFT]: "Microsoft",
-               [WI.MSN]: "MSN Play",
-               [WI.PLAY_GAMES]: "Google Play Games",
-               [WI.GAME_CENTER]: "Game Center"
+               [rs.c.GOOGLE]: "/index/google/login",
+               [rs.c.APPLE]: "/index/apple/login",
+               [rs.c.MICROSOFT]: "/index/microsoft/login",
+               [rs.c.GAME_CENTER]: "/index/game-center/login",
+               [rs.c.PLAY_GAMES]: "/index/play-games/login"
+             };
+           let Rd = null;
+           const Sd = new class {
+             constructor() {
+               this.currentUserContextIsSetPromise = void 0, this.onCurrentUserContextIsSet = void 0, this.currentUserContextType = null, this.userContexts = new Map, this.isCurrentUserContextUpdating = !1, this.isMakingCrazyGamesContext = !1, this.hadCrazyGamesUser = !1, this.sho … [truncated]
+                 this.onFirstUserContext = ss
+               })), this.pQueue = new bs({
+                 concurrency: 1,
+                 timeout: void 0
+               }).on("next", (() => {
+                 if (0 === this.pQueue.sizeBy({
+ ... (41 more added lines; see GitHub link above)
```

#### 1150. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26971-L27000` → after: `L26301-L26305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26301-L26305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26301-L26305) · [Before (L26971-L27000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L26971-L27000)

```diff
-         }, , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             b: () => IR,
-             f: () => FI,
-             i: () => UI,
-             g: () => KI
-           });
-           var WI = sI(73),
-             QI = sI(117),
-             TI = sI(1468),
-             eI = sI(1667),
-             gI = sI(381),
-             MI = sI(1658),
-             OI = sI(1548),
-             lI = sI(1587),
-             AI = sI(1448),
- ... (14 more removed lines; see GitHub link above)
+             async synchronize(ss, ds) {
+               return this.pQueue.add(ss, {
+                 priority: ds,
+                 throwOnTimeout: !0
+               })
```

#### 1151. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27002-L27003` → after: `L26307-L26308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26307-L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26307-L26308) · [Before (L27002-L27003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27002-L27003)

```diff
-             started(II) {
-               return II.startTime >= this.fromMs && II.startTime <= this.toMs
+             onCurrentUserContextIsUpdating() {
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, Os.k.EE("userContextIsUpdating"))
```

#### 1152. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27005-L27006` → after: `L26310-L26313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26310-L26313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26310-L26313) · [Before (L27005-L27006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27005-L27006)

```diff
-             addFrame(II) {
-               this.started(II) && (this.blockedMs += II.blockingDuration, this.longestMs = Math.max(this.longestMs, II.duration))
+             onCurrentUserContextIsNull() {
+               this.currentUserContextIsSetPromise = new Promise((ss => {
+                 this.onCurrentUserContextIsSet = ss
+               }))
```

#### 1153. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27008-L27014` → after: `L26315-L26316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26315-L26316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26315-L26316) · [Before (L27008-L27014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27008-L27014)

```diff
-             addTask(II) {
-               this.started(II) && function(II) {
-                 var RI, sI, WI;
-                 if ("cross-origin-descendant" !== II.name) return !1;
-                 const QI = null !== (RI = null === (sI = II.attribution) || void 0 === sI || null === (WI = sI[0]) || void 0 === WI ? void 0 : WI.containerSrc) && void 0 !== RI ? RI : "";
-                 return "" === QI || QI.startsWith("https://challenges.cloudflare.com/")
-               }(II) && (this.challengeTaskMs += II.duration)
+             updateCurrentUserContext(ss) {
+               ss !== this.currentUserContextType && null === ss && this.onCurrentUserContextIsNull(), this.currentUserContextType = ss, this.shouldPublishUpdate = !0
```

#### 1154. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27016-L27017` → after: `L26318-L26320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26318-L26320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26318-L26320) · [Before (L27016-L27017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27016-L27017)

```diff
-             end(II) {
-               this.toMs = II
+             async setCurrentUserContext(ss, ds, xs) {
+               let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+               return this.synchronize((() => this.setCurrentUserContextNow(ss, ds, xs, fs)), id.SET)
```

#### 1155. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27019-L27023` → after: `L26322-L26389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26322-L26389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26322-L26389) · [Before (L27019-L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27019-L27023)

```diff
-             read() {
-               return {
-                 blockedMs: this.blockedMs,
-                 longestMs: this.longestMs,
-                 crossOriginTaskMs: this.watchesTasks ? this.challengeTaskMs : null
+             isOwnCrazyGamesLogin() {
+               return this.isMakingCrazyGamesContext || this.hadCrazyGamesUser
+             }
+             async logInGuestWithCrazyGames(ss) {
+               await this.currentUserContextIsSetPromise;
+               return await this.synchronize((async () => this.currentUserContextType !== rs.c.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
+             }
+             async setCurrentUserContextNow(ss, ds, xs, fs) {
+               let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+               console.log("Setting current user context to", ss), this.onCurrentUserContextIsUpdating();
+               return (ds ? this.createUserContext(ss, xs, fs, Bs) : this.getOrCreateUserContext(ss, xs, fs)).catch((ds => {
+                 throw console.error(`Failed to set current user context to ${ss}:`, ds.message), xs !== Xd.LINK && os.i.reloadIfScheduled(), this.currentUserContextType === ss ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), ds
+               })).then((ds => {
+                 this.updateCurrentUserContext(ss)
+               }))
+             }
+ ... (52 more added lines; see GitHub link above)
```

#### 1156. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27026-L27032` → after: `L26393-L26398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26393-L26398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26393-L26398) · [Before (L27026-L27032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27026-L27032)

```diff
-           }
- 
-           function pI(II, RI) {
-             try {
-               return (0, kI.c)(II, RI)
-             } catch {
-               return null
+             async getEarliestUserContext() {
+               var ss;
+               const ds = this.peekCurrentUserContext();
+               if (null !== ds) return ds;
+               const xs = await this.firstUserContext;
+               return null !== (ss = this.peekCurrentUserContext()) && void 0 !== ss ? ss : xs
```

#### 1157. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27034-L27040` → after: `L26400-L26574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26400-L26574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26400-L26574) · [Before (L27034-L27040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27034-L27040)

```diff
-           }
-           var vI = sI(1575);
-           const KI = "turnstileWidgetPopup";
-           class rI {
-             constructor(II, RI, sI, WI) {
-               this.resolveInternal = II, this.rejectInternal = RI, this.cData = sI, this.trigger = WI, this.settled = !1, this.outcome = "stopped", this.onFulfilled = void 0, this.onFulfilledPromise = new Promise((II => {
-                 this.onFulfilled = II
+             peekCurrentUserContext() {
+               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : this.tryGetUserContext(this.currentUserContextType)
+             }
+             peekCurrentUserContextOwner() {
+               var ss;
+               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (ss = this.userContexts.get(this.currentUserContextType)) && void 0 !== ss ? ss : null
+             }
+             async getOrCreateUserContext(ss, ds) {
+               var xs;
+               let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+               return null !== (xs = this.tryGetUserContext(ss)) && void 0 !== xs ? xs : await this.createUserContext(ss, ds, fs)
+             }
+             tryGetUserContext(ss) {
+               const ds = this.userContexts.get(ss);
+               return ds && !((0, Es.e)(ss) ? ds.isPastHardExpiry() : ds.hasExpired()) ? ds : null
+             }
+ ... (159 more added lines; see GitHub link above)
```

#### 1158. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27043-L27068` → after: `L26577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26577) · [Before (L27043-L27068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27043-L27068)

```diff
-             resolve(II) {
-               this.outcome = this.settled ? this.outcome : "passed", this.settled = !0, this.resolveInternal(II), this.onFulfilled()
-             }
-             reject(II) {
-               let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "failed";
-               this.outcome = this.settled ? this.outcome : RI, this.settled = !0, this.rejectInternal(II), this.onFulfilled()
-             }
-           }
-           const dI = new eI.e;
-           let jI = !1,
-             nI = 0,
-             ZI = 0,
-             LI = !1;
-           class CI extends Error {
-             constructor(II) {
-               super("Turnstile not loaded after 15 s, script " + (II ? "loaded" : "pending"))
- ... (10 more removed lines; see GitHub link above)
+           };
```

#### 1159. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27071-L27091` → after: `L26580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26580) · [Before (L27071-L27091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27071-L27091)

```diff
-             nI++, aI();
-             let II = !1;
-             return () => {
-               II || (II = !0, nI--, aI())
-             }
-           }
- 
-           function tI(II) {
-             const RI = BI();
-             ! function(II) {
-               let RI = !1,
-                 sI = !1;
-               const WI = () => {
-                 RI = !0, xI -= sI ? 1 : 0
-               };
-               II.then(WI, WI), setTimeout((() => {
- ... (5 more removed lines; see GitHub link above)
+             return Rd ??= new xd((ss => Sd.runLoginJob(ss)), rj.appBridge, Cj.b), Rd
```

#### 1160. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27093-L27104` → after: `L26582-L26600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26582-L26600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26582-L26600) · [Before (L27093-L27104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27093-L27104)

```diff
- 
-           function fI() {
-             if (0 === ZI && iI) return () => {};
-             let II = !1,
-               RI = null;
-             const sI = DI;
-             return (0, wI.h)(gI.v).then((WI => {
-               if (!0 === WI && !II && DI === sI) {
-                 let II = null;
-                 const sI = () => {
-                   var RI;
-                   mI.delete(sI), null === (RI = II) || void 0 === RI || RI()
+           const Wd = "mobileIos" === Is.siteUsed;
+           ! function() {
+             if (!(0, ks.isMobileApp)()) return;
+             const ss = Os.k.subscribe("userContextUpdated", (ds => {
+               null !== ds.type && (Os.k.unsubscribe(ss), console.log(`Boot login: ${ds.type}, set ${Math.round(performance.now())} ms after page start`))
+             }))
+           }(), async function() {
+             var ss, ds, xs, fs, Bs;
+             (function(ss) {
+               if (null !== Ds || ss || (0, ks.isMobileApp)() || (0, Is.isDiscordClient)() || !(0, Us.k)()) return;
+               const ds = (0, Ps.i)((0, Ps.o)());
+               if (null === ds) return;
+               const xs = new AbortController,
+                 fs = {
+                   cData: ds,
+                   stop: xs,
+ ... (3 more added lines; see GitHub link above)
```

#### 1161. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27106-L27138` → after: `L26602-L26626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26602-L26626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26602-L26626) · [Before (L27106-L27138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27106-L27138)

```diff
-                 mI.add(sI), II = BI(), RI = sI
-               }
-             }), cI.rq), () => {
-               var sI;
-               II = !0, null === (sI = RI) || void 0 === sI || sI()
-             }
-           }
-           const YI = {
-               turnstileReadyPromise: Promise.resolve(),
-               whenTurnstileLoaded: async () => {},
-               getTurnstileToken: async () => "[TURNSTILE_DISABLED]",
-               showWidgetPopupWhile: () => {},
-               waitOnCheckFromPlay: () => () => {}
-             },
-             UI = QI.featureFlags.useTurnstile ? function() {
-               let II = !1,
- ... (17 more removed lines; see GitHub link above)
+               fs.token.catch((ss => {
+                 fs.timedOut = (0, Ts.f)(ss)
+               })), (0, hs.i)("a"), Ds = fs
+             })(Kd.hadFreshCodeAtBoot), Wd && queueMicrotask((() => {
+               Sd.loadGuestAtBootStart().catch((ss => {
+                 console.error("Failed to load the guest user context at boot:", ss)
+               }))
+             }));
+             const Gs = [],
+               Ys = await Zs.l.firebase();
+             null !== (null !== (ss = await (null === Ys || void 0 === Ys ? void 0 : Ys.getCurrentUser(rs.c.GOOGLE))) && void 0 !== ss ? ss : null) && Gs.push(rs.c.GOOGLE);
+             null !== (null !== (ds = await (null === Ys || void 0 === Ys ? void 0 : Ys.getCurrentUser(rs.c.APPLE))) && void 0 !== ds ? ds : null) && Gs.push(rs.c.APPLE);
+             null !== (null !== (xs = await (null === Ys || void 0 === Ys ? void 0 : Ys.getCurrentUser(rs.c.MICROSOFT))) && void 0 !== xs ? xs : null) && Gs.push(rs.c.MICROSOFT);
+             const Xs = await Zs.l.crazyGames();
+             null !== Xs && Yd(Xs, Sd);
+             null !== (null !== (fs = await (null === Xs || void 0 === Xs ? void 0 : Xs.getCurrentUser().catch((ss => (console.error("Failed to get the current CrazyGames user:", ss), null))))) && void 0 !== fs ? fs : null) && Gs.push(rs.c.CRAZY_GAMES);
+ ... (9 more added lines; see GitHub link above)
```

#### 1162. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27140-L27201` → after: `L26628-L26654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26628-L26654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26628-L26654) · [Before (L27140-L27201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27140-L27201)

```diff
-                     console.error(II), (0, cI.rq)(II), sI && WI && (0, XI.j)(), QI(II)
-                   }))
-                 })),
-                 TI = new Promise(((WI, TI) => {
-                   const eI = setTimeout((() => {
-                     sI = !0, iI = !0;
-                     const RI = new CI(II);
-                     console.error(RI), (0, cI.rq)(RI), (0, zI.h)(II), TI(RI)
-                   }), 15e3);
-                   QI.then((() => {
-                     RI = !0, iI = !0, clearTimeout(eI), console.log("Turnstile libraries loaded"), WI()
-                   }), (II => {
-                     RI = !0, iI = !0, clearTimeout(eI), TI(II)
-                   }))
-                 }));
-               return TI.catch((() => {})), {
- ... (46 more removed lines; see GitHub link above)
+                     console.error("Failed to read the Discord Activity's channel:", ss)
+                   })))
+                 }))
+               }(Es);
+             else {
+               (await Zs.l.discord()).hasCurrentUser() && Gs.push(rs.c.DISCORD)
+             }
+             const qs = await Zs.l.msn();
+             null !== (null !== (Bs = await (null === qs || void 0 === qs ? void 0 : qs.getSignedInUser())) && void 0 !== Bs ? Bs : null) && Gs.push(rs.c.MSN);
+             Wd && (0 === Gs.length && await rj.appBridge.ready, Sj.c.markHomepageLoadEnd());
+             for (const rs of Gs) try {
+               return await Sd.setCurrentUserContext(rs, !0, Xd.LOGIN), void Sd.getCurrentUserContext().then((ss => bd().silentLink.attempt(ss))).catch((ss => {
+                 console.error("Failed to link the game account silently:", ss)
+               }))
+             } catch (Ns) {
+               console.error(`Failed to set initial user context to ${rs}:`, Ns)
+ ... (11 more added lines; see GitHub link above)
```

#### 1163. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27203-L27204` → after: `L26656-L26661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26656-L26661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26656-L26661) · [Before (L27203-L27204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27203-L27204)

```diff
-           let oI = null,
-             PI = 0;
+           const Ud = new Promise((ss => {
+               Os.k.JF("updateBloxd", (() => {
+                 ss()
+               }))
+             })),
+             Td = (0, Is.isDiscordClient)() ? new URLSearchParams(location.search).get("instance_id") : null;
```

#### 1164. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27207-L27213` → after: `L26664-L26665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26664-L26665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26664-L26665) · [Before (L27207-L27213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27207-L27213)

```diff
-             if (null !== oI) {
-               try {
-                 window.turnstile.remove(oI)
-               } catch (II) {
-                 console.error("Failed to remove Turnstile widget:", II)
-               }
-               oI = null
+             return null === Is.subsiteUsed ? {} : {
+               [Ys.M]: Is.subsiteUsed
```

#### 1165. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27216-L27286` → after: `L26668-L26687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26668-L26687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26668-L26687) · [Before (L27216-L27286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27216-L27286)

```diff
-           const hI = (0, WI.memo)((function() {
-               const {
-                 t: II
-               } = (0, TI.H)(), RI = async () => {
-                 var II, RI;
-                 const sI = await dI.dequeue();
-                 if (sI.settled) return;
-                 jI = !0, LI = !1, aI(!0), yI();
-                 const WI = ++PI,
-                   QI = {
-                     sitekey: null !== (II = null === (RI = (0, EI.e)()) || void 0 === RI ? void 0 : RI.siteKey) && void 0 !== II ? II : MI.f,
-                     theme: "dark",
-                     action: "Greenlight",
-                     retry: "never",
-                     "refresh-expired": "never",
-                     cData: sI.cData,
- ... (55 more removed lines; see GitHub link above)
+           async function Zd(ss) {
+             let {
+               atBootStart: ds = !1,
+               trafficCodeWaitsForLogin: xs = !1,
+               canPrompt: Bs = !0
+             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+             const Gs = await (0, Ps.w)(),
+               Ys = Fd.getMetricsCookies(),
+               Es = ss => {
+                 const ds = Hs.c.getItem(ss);
+                 return (0, Hs.r)(ds) ? ds : Ys[ss.replaceAll("_", "").replace("Secure-", "")]
+               },
+               qs = {
+                 "3PAPISID": Es("__Secure-3PAPISID"),
+                 "1PAPISID": Es("__Secure-1PAPISID"),
+                 "3PSID": Es("__Secure-3PSID"),
+ ... (4 more added lines; see GitHub link above)
```

#### 1166. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27288-L27424` → after: `L26689-L26737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26689-L26737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26689-L26737) · [Before (L27288-L27424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27288-L27424)

```diff
-               return (0, WI.useEffect)((() => {
-                 UI.turnstileReadyPromise.then((async () => {
-                   for (;;) await RI(), dI.SA() && (jI = !1, aI())
-                 }), (() => {}))
-               }), []), (0, vI.jsx)("div", {
-                 id: GI,
-                 className: "TurnstileWidgetBody",
-                 style: {
-                   display: "none"
-                 },
-                 children: (0, vI.jsxs)(OI.c, {
-                   hide: () => {},
-                   ignoreBackgroundPress: !0,
-                   disablePadClose: !0,
-                   children: [(0, vI.jsx)("div", {
-                     className: "TurnstileWidgetHeader SmallTextBold",
- ... (121 more removed lines; see GitHub link above)
+             qs["3PSIDMCSP"] === Ys["3PSIDMCSP"] && (qs["3PSIDMCSP"] = (0, fs.e)((0, Cs.k)(Xs.b))), (0, Ps.E)(qs["3PSIDMC"], {
+               fromRecovery: !1
+             }), ds || Sj.c.markHomepageLoadEnd(), cd && (await Ud, cd = !1), Os.k.unsubscribe(Hd);
+             const Ks = await Bj((() => Ms.post(qs["3PSIDMC"], ((ss, xs) => (qs["3PSIDMC"] = ss, xx(`${zs.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === Td ? {} : {
+                 instanceId: Td
+               }, {
+                 retries: ds ? 0 : 3,
+                 onFailedAttempt: xs
+               }, qs, yd()))))), (() => {
+                 qs["3PSIDMC"] = (0, Ps.H)()
+               }), Bs).catch((ss => {
+                 throw console.error("Bad response from the server when trying to flush cookie metrics:", ss), new Error("Failed to flush cookie metrics")
+               })),
+               {
+                 name: ws,
+                 cosmetics: Ls,
+ ... (33 more added lines; see GitHub link above)
```

#### 1167. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27432-L27433` → after: `L26741-L26795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26741-L26795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26741-L26795) · [Before (L27432-L27433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27432-L27433)

```diff
-           function wI(II) {
-             return dI(qI[II])
+           function od(ss, ds, xs, fs) {
+             var Bs;
+             if (fs === Xd.LINK && xs.type === rs.c.ANONYMOUS && "linkedElsewhere" === (null === (Bs = (0, Aj.t)(ds)) || void 0 === Bs ? void 0 : Bs.errorCode)) throw new ld(ss, "its login is on another account", {
+               forceSignOut: !(0, Es.e)(ss),
+               failure: "linkedElsewhere"
+             })
+           }
+ 
+           function md(ss, ds) {
+             const xs = rs.k[ss];
+             As.NotificationProvider.showAlertPopup({
+               title: "auth:loginFailed",
+               subtitle: ds,
+               confirmText: "general:ok",
+               textOpts: {
+                 title: {
+ ... (39 more added lines; see GitHub link above)
```

#### 1168. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27435-L27437` → after: `L26797-L26823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26797-L26823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26797-L26823) · [Before (L27435-L27437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27435-L27437)

```diff
- 
-           function EI(II, RI, sI) {
-             return vI(II, RI, sI)
+           async function Qd(ss, ds, xs, fs) {
+             let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+             const {
+               name: Gs,
+               cosmetics: Ys,
+               availableUserContextTypes: Xs,
+               "3PSIDMCPP": Es,
+               whamm: qs,
+               ranks: Ks,
+               superRankInfo: ws,
+               ranksMayChange: Ls,
+               ownedCosmeticPacks: Vs,
+               dailyDrop: Fs,
+               newPlayerDeal: is,
+               newPlayerDealNotNew: Os,
+               gifting: ps,
+ ... (11 more added lines; see GitHub link above)
```

#### 1169. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27439-L27443` → after: `L26825-L26877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26825-L26877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26825-L26877) · [Before (L27439-L27443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27439-L27443)

```diff
- 
-           function kI(II, RI) {
-             var sI, WI;
-             const [QI, TI] = RI.split(":");
-             return Boolean(null === (sI = qI[II].translations) || void 0 === sI || null === (WI = sI[QI]) || void 0 === WI ? void 0 : WI[TI])
+           async function kd(ss, ds, xs, fs, Bs) {
+             if (!ss) throw new ld(rs.c.DISCORD, "No Discord token");
+             const Gs = ds.getMetricsCookies();
+             let Xs = !1;
+             const {
+               name: Es,
+               cosmetics: qs,
+               ranks: Ks,
+               availableUserContextTypes: ws,
+               guilds: Ls,
+               "3PSIDMCPP": Vs,
+               whamm: Fs,
+               error: is,
+               superRankInfo: Os,
+               ranksMayChange: ps,
+               ownedCosmeticPacks: us,
+ ... (37 more added lines; see GitHub link above)
```

#### 1170. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27445-L27447` → after: `L26879-L26911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26879-L26911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26879-L26911) · [Before (L27445-L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27445-L27447)

```diff
- 
-           function bI(II, RI) {
-             return kI(II, RI) ? II : lI.b.ENGLISH
+           async function Pd(ss, ds) {
+             const xs = (ss, ds) => {
+                 var xs;
+                 return new oj.f(String(null !== (xs = null === ds || void 0 === ds ? void 0 : ds.message) && void 0 !== xs ? xs : ds), "failed", void 0, (0, oj.i)(ss, ds), {
+                   cause: ds
+                 })
+               },
+               fs = null !== await ss.getCurrentUser().catch((ss => {
+                 throw xs("user", ss)
+               })) ? "token" : await async function(ss) {
+                 try {
+                   return null !== await ss.signInWithPopup() ? "token" : "no_user"
+                 } catch (ds) {
+                   if ((0, oj.n)(ds)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
+                   const ss = (0, oj.F)(ds);
+                   throw new ld(rs.c.CRAZY_GAMES, null !== ss ? ds.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
+ ... (17 more added lines; see GitHub link above)
```

#### 1171. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27449-L27451` → after: `L26913-L26928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26913-L26928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26913-L26928) · [Before (L27449-L27451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27449-L27451)

```diff
- 
-           function xI(II, RI, sI, WI) {
-             return new Date(sI).toLocaleString(bI(II, RI), WI)
+           async function nd(ss) {
+             const ds = await Zs.l.msn();
+             if (null === ds) throw Error("MSN Play SDK is not available.");
+             const xs = await ds.getSignedInUser();
+             if (null !== xs) return xs;
+             if (!ss) throw new ld(rs.c.MSN, "Not signed in to MSN Play");
+             try {
+               return await ds.signIn()
+             } catch (Bs) {
+               var fs;
+               const ss = "SERVICE_REQUEST_FAILED" === (null === Bs || void 0 === Bs ? void 0 : Bs.code);
+               throw new ld(rs.c.MSN, ss ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (fs = null === Bs || void 0 === Bs ? void 0 : Bs.message) && void 0 !== fs ? fs : Bs), {
+                 showPopup: ss,
+                 failure: void 0 === (null === Bs || void 0 === Bs ? void 0 : Bs.code) ? "sign_in_closed" : "failed"
+               })
+             }
```

#### 1172. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27453-L27455` → after: `L26930-L26945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26930-L26945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26930-L26945) · [Before (L27453-L27455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27453-L27455)

```diff
- 
-           function SI(II) {
-             Object.assign(qI[lI.b.ENGLISH].translations, II)
+           async function Md(ss, ds, xs, fs) {
+             const Bs = rs.k[ss],
+               Gs = fs.getMetricsCookies(),
+               {
+                 availableUserContextTypes: Ys,
+                 error: Xs
+               } = await xx(`${zs.clientSideServerUrls.indexUrl}${ds}`, xs, {
+                 retries: 3
+               }, Gs).catch((ss => (console.error(`Bad response from the server when trying to get ${Bs} context:`, ss), {
+                 error: `An error occurred when logging in with ${Bs}! Please report on discord what steps you took to get this error message.`
+               })));
+             if (Xs) throw new ld(ss, Xs, {
+               showPopup: !0,
+               failure: "server"
+             });
+             return Ys
```

#### 1173. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27457-L27459` → after: `L26947-L26982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26947-L26982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26947-L26982) · [Before (L27457-L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27457-L27459)

```diff
- 
-           function HI(II, RI, sI) {
-             return rI(II, RI, sI)
+           async function td(ss, ds, xs, fs, Bs) {
+             const Gs = rs.k[ss],
+               Ys = fs.getMetricsCookies(),
+               {
+                 name: Xs,
+                 cosmetics: Es,
+                 ranks: qs,
+                 availableUserContextTypes: Ks,
+                 "3PSIDMCPP": ws,
+                 whamm: Ls,
+                 error: Vs,
+                 superRankInfo: Fs,
+                 ranksMayChange: is,
+                 ownedCosmeticPacks: Os,
+                 dailyDrop: ps,
+                 newPlayerDeal: us,
+ ... (20 more added lines; see GitHub link above)
```

#### 1174. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27462-L27463` → after: `L26985-L26986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26985-L26986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26985-L26986) · [Before (L27462-L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27462-L27463)

```diff
-           function pI(II, RI, sI) {
-             return KI(rI(II, RI, sI), !0)
+           function hd(ss) {
+             return Sd.setCurrentUserContext(rs.c.ANONYMOUS, ss, Xd.LOGIN).catch(sx)
```

#### 1175. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27466-L27467` → after: `L26989-L26998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26989-L26998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L26989-L26998) · [Before (L27466-L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27466-L27467)

```diff
-           function vI(II, RI, sI) {
-             return KI(rI(II, RI, sI), !1)
+           function Dd(ss) {
+             let {
+               keepGameAccounts: ds
+             } = ss;
+             for (const [fs, Bs] of Object.entries(gd))
+               if (!ds || !(0, Es.e)(fs)) try {
+                 Bs()
+               } catch (xs) {
+                 console.error("Failed to sign out of external auth provider:", xs)
+               }
```

#### 1176. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27470-L27472` → after: `L27001-L27002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27001-L27002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27001-L27002) · [Before (L27470-L27472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27470-L27472)

```diff
-           function KI(II, RI) {
-             const sI = II.map((II => "string" === typeof II ? II : `[[${II.icon}]]`)).join("");
-             return RI ? sI : (0, cI.Ib)(sI)
+           function sx(ss) {
+             console.error("Failed to set current user context to anonymous:", ss.message), os.i.isReloading || Os.k.EE("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
```

#### 1177. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27474-L27492` → after: `L27004-L27027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27004-L27027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27004-L27027) · [Before (L27474-L27492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27474-L27492)

```diff
- 
-           function rI(II, RI, sI) {
-             const WI = qI[II];
-             if (!RI) return [""];
-             if (2 !== RI.split(":").length || RI.includes(" ")) return [RI];
-             const QI = II => {
-                 if (!II) return {
-                   value: "",
-                   found: !1
-                 };
-                 if (2 !== II.split(":").length) return {
-                   value: II,
-                   found: !1
-                 };
-                 const RI = II.split(":")[0],
-                   sI = II.split(":")[1];
- ... (3 more removed lines; see GitHub link above)
+           let jx = function(ss) {
+             return ss[ss.json = 0] = "json", ss[ss.blob = 1] = "blob", ss
+           }({});
+           async function dx(ss, ds, fs, Bs, Gs) {
+             let Xs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               rs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {};
+             const Es = {
+               randomize: !0,
+               maxTimeout: 3e4,
+               ...fs
+             };
+             let qs = !1;
+             const Ns = !Xs,
+               Ks = new xj.e,
+               ws = await cs()((async () => {
+                 Xs || (Xs = await Sd.getCurrentUserContext(qs).then((ss => ss.getMetricsCookies())), qs = !1);
+ ... (8 more added lines; see GitHub link above)
```

#### 1178. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27494-L27500` → after: `L27029-L27035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27029-L27035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27029-L27035) · [Before (L27494-L27500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27494-L27500)

```diff
-                 const QI = qI[lI.b.ENGLISH];
-                 return QI.translations && QI.translations[RI] && QI.translations[RI][sI] ? {
-                   value: QI.translations[RI][sI],
-                   found: !0
-                 } : {
-                   value: II,
-                   found: !1
+                 let ws;
+                 if (Bs === jx.json) ws = async () => (0, jj.f)(ss, await Es(), rs, fs);
+                 else {
+                   const {
+                     encodeBinaryMessageWithMetricsCookies: ds
+                   } = await xs.e(163).then((() => xs(8449))), fs = ds(await Es()).toString("base64");
+                   ws = () => (0, jj.c)(ss, fs, rs)
```

#### 1179. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27502-L27525` → after: `L27037-L27040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27037-L27040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27037-L27040) · [Before (L27502-L27525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27502-L27525)

```diff
-               },
-               {
-                 value: TI,
-                 found: eI
-               } = QI(RI);
-             if (!eI) return console.error(`Missing translation key: ${RI}`), [RI];
-             const gI = /\{{([A-Za-z0-9]+)}}/gm,
-               MI = /\$t\(([^$()]+)\)/gm,
-               OI = /^\$duration\((\d{1,15})\)$/,
-               AI = sI => (0, zI.rb)(bI(II, RI), Number(sI));
-             return (0, cI.yc)(TI).map((II => "string" === typeof II ? (II => {
-               let RI, WI = II;
-               for (; null !== (RI = gI.exec(II));) {
-                 var TI;
-                 const II = RI[1],
-                   eI = String(null !== (TI = null === sI || void 0 === sI ? void 0 : sI[II]) && void 0 !== TI ? TI : ""),
- ... (8 more removed lines; see GitHub link above)
+                 const Ls = fs.retries > 0 ? await Ks.send(ws) : await ws();
+                 if (Ls.ok) {
+                   const ss = jx[Gs];
+                   return await Ls[ss]()
```

#### 1180. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27527-L27530` → after: `L27042-L27058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27042-L27058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27042-L27058) · [Before (L27527-L27530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27527-L27530)

```diff
-                 WI = WI.replace(`{{${II}}}`, cI)
-               }
-               return WI
-             })(II) : II))
+                 if (401 === Ls.status && Ns) qs = !0, Xs = null;
+                 else {
+                   if (420 === Ls.status) {
+                     os.i.schedule();
+                     const ss = (0, ms.B)(ls.h.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new Ys.e(Ls.status, ss, ss, null)
+                   }
+                   if (435 === Ls.status) {
+                     var Vs, Fs;
+                     const ss = await Ls.json();
+                     return new Ys.e(Ls.status, Ls.status.toString(), null !== (Vs = ss.errorMessageForUser) && void 0 !== Vs ? Vs : null, null !== (Fs = ss.errorMessageTranslationParams) && void 0 !== Fs ? Fs : null, ss)
+                   }
+                 }
+                 throw new Ys.e(Ls.status, `${Ls.status} ${new URL(ss,location.href).pathname}`, null, null, null, (0, xj.i)(Ls))
+               }), Es);
+             if (ws instanceof Ys.e) throw ws;
+ ... (1 more added lines; see GitHub link above)
```

#### 1181. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27532-L27537` → after: `L27060-L27063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27060-L27063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27060-L27063) · [Before (L27532-L27537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27532-L27537)

```diff
- 
-           function dI(II) {
-             var RI;
-             return (0, AI.L)(II.translations) && (0, AI.L)(II.translationFetchInFlightPromise) ? (II.translationFetchInFlightPromise = fetch(II.translationsUrl).then((async RI => RI.ok ? RI.json() : (console.error(`Error fetching translations from ${II.translationsUrl}`), {}))).c … [truncated]
-               II.translations = RI
-             })), II.translationFetchInFlightPromise) : null !== (RI = II.translationFetchInFlightPromise) && void 0 !== RI ? RI : Promise.resolve()
+           async function xx(ss, ds, xs) {
+             let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+               Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+             return await dx(ss, ds, xs, jx.json, jx.json, fs, Bs)
```

#### 1182. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27539-L27545` → after: `L27065-L27068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27065-L27068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27065-L27068) · [Before (L27539-L27545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27539-L27545)

```diff
-           const jI = new Map;
- 
-           function nI(II) {
-             let RI = jI.get(II);
-             return RI || (RI = {
-               code: II
-             }, jI.set(II, RI)), RI
+           async function fx(ss, ds, xs, fs) {
+             let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
+             return await dx(ss, ds, xs, jx.json, fs, Bs, Gs)
```

#### 1183. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27547-L27548` → after: `L27070-L27103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27070-L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27070-L27103) · [Before (L27547-L27548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27547-L27548)

```diff
-           let ZI = null;
-           const LI = new Set;
+           async function Jx(ss, ds, xs, fs) {
+             let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
+             return await dx(ss, ds, xs, jx.blob, fs, Bs, Gs)
+           }
+         }, , , , , , , ss => {
+           ss.exports = function ss(ds, xs) {
+             if (ds === xs) return !0;
+             if (ds && xs && "object" == typeof ds && "object" == typeof xs) {
+               if (ds.constructor !== xs.constructor) return !1;
+               var fs, Bs, Gs;
+               if (Array.isArray(ds)) {
+                 if ((fs = ds.length) != xs.length) return !1;
+                 for (Bs = fs; 0 !== Bs--;)
+                   if (!ss(ds[Bs], xs[Bs])) return !1;
+                 return !0
+ ... (18 more added lines; see GitHub link above)
```

#### 1184. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27550-L27553` → after: `L27105-L27108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27105-L27108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27105-L27108) · [Before (L27550-L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27550-L27553)

```diff
-           function CI() {
-             if (null !== ZI) return nI(ZI);
-             const II = lI.e.get().getCurrentLanguageCode();
-             return nI(qI[II].translations ? II : lI.b.ENGLISH)
+           function fs() {}
+ 
+           function Bs(ss, ds, xs) {
+             this.FE = ss, this.context = ds, this.once = xs || !1
```

#### 1185. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27556-L27562` → after: `L27111-L27115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27111-L27115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27111-L27115) · [Before (L27556-L27562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27556-L27562)

```diff
-           function FI(II) {
-             if (ZI === II) return;
-             ZI = II;
-             const RI = nI(II);
-             (0, QI.unstable_batchedUpdates)((() => {
-               for (const II of LI) II(RI)
-             }))
+           function Gs(ss, ds, fs, Gs, Ys) {
+             if ("function" !== typeof fs) throw new TypeError("The listener must be a function");
+             var Xs = new Bs(fs, Gs || ss, Ys),
+               rs = xs ? xs + ds : ds;
+             return ss._events[rs] ? ss._events[rs].FE ? ss._events[rs] = [ss._events[rs], Xs] : ss._events[rs].push(Xs) : (ss._events[rs] = Xs, ss._eventsCount++), ss
```

#### 1186. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27565-L27568` → after: `L27118-L27119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27118-L27119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27118-L27119) · [Before (L27565-L27568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27565-L27568)

```diff
-           function iI(II) {
-             qI[II].translations ? FI(II) : wI(II).then((() => {
-               lI.e.get().getCurrentLanguageCode() === II && FI(II)
-             }))
+           function Ys(ss, ds) {
+             0 === --ss._eventsCount ? ss._events = new fs : delete ss._events[ds]
```

#### 1187. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27572-L27580` → after: `L27123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27123) · [Before (L27572-L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27572-L27580)

```diff
-             const [II, RI] = (0, WI.useState)(CI);
-             (0, WI.useEffect)((() => (null === ZI && (ZI = CI().code, (0, lI.g)(iI), iI(lI.e.get().getCurrentLanguageCode())), LI.add(RI), RI(CI()), () => {
-               LI.delete(RI)
-             })), []);
-             return {
-               t: (0, WI.useCallback)(((RI, sI) => vI(II.code, RI, sI)), [II.code]),
-               tSegments: (0, WI.useCallback)(((RI, sI) => rI(II.code, RI, sI)), [II.code]),
-               selectedLanguage: II
-             }
+             this._events = new fs, this._eventsCount = 0
```

#### 1188. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27582-L27602` → after: `L27125-L27182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27125-L27182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27125-L27182) · [Before (L27582-L27602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27582-L27602)

```diff
-         }, , , II => {
-           II.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
-         }, , , , (II, RI, sI) => {
-           sI.r(RI), sI.d(RI, {
-             clientSideServerUrls: () => qI
-           });
-           var WI = sI(1517),
-             QI = sI(259),
-             TI = sI(1488),
-             eI = sI(157),
-             gI = sI(1483),
-             MI = sI(1498),
-             OI = sI(43),
-             lI = sI(1485);
-           const AI = "staticServerIndex";
-           class cI {
- ... (5 more removed lines; see GitHub link above)
+           Object.create && (fs.prototype = Object.create(null), (new fs).__proto__ || (xs = !1)), Xs.prototype.eventNames = function() {
+             var ss, fs, Bs = [];
+             if (0 === this._eventsCount) return Bs;
+             for (fs in ss = this._events) ds.call(ss, fs) && Bs.push(xs ? fs.slice(1) : fs);
+             return Object.getOwnPropertySymbols ? Bs.concat(Object.getOwnPropertySymbols(ss)) : Bs
+           }, Xs.prototype.listeners = function(ss) {
+             var ds = xs ? xs + ss : ss,
+               fs = this._events[ds];
+             if (!fs) return [];
+             if (fs.FE) return [fs.FE];
+             for (var Bs = 0, Gs = fs.length, Ys = new Array(Gs); Bs < Gs; Bs++) Ys[Bs] = fs[Bs].FE;
+             return Ys
+           }, Xs.prototype.listenerCount = function(ss) {
+             var ds = xs ? xs + ss : ss,
+               fs = this._events[ds];
+             return fs ? fs.FE ? 1 : fs.length : 0
+ ... (42 more added lines; see GitHub link above)
```

#### 1189. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27604-L27613` → after: `L27184-L27197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27184-L27197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27184-L27197) · [Before (L27604-L27613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27604-L27613)

```diff
-             async check(II) {
-               if (1 === this.count) return;
-               if (null === await zI(II)) return;
-               const RI = 1 + Math.floor(this.random() * (this.count - 1)),
-                 sI = RI >= this.index ? RI + 1 : RI;
-               this.storage.setItem(AI, sI), await new Promise((II => {
-                 setTimeout(II, 3e3)
-               }));
-               const WI = await zI(II);
-               null !== WI ? console.warn(`Static server ${this.index} failed its check twice (${WI}); static server ${sI} from the next page load`) : this.storage.setItem(AI, this.index)
+             return !0
+           }, Xs.prototype.on = function(ss, ds, xs) {
+             return Gs(this, ss, ds, xs, !1)
+           }, Xs.prototype.once = function(ss, ds, xs) {
+             return Gs(this, ss, ds, xs, !0)
+           }, Xs.prototype.removeListener = function(ss, ds, fs, Bs) {
+             var Gs = xs ? xs + ss : ss;
+             if (!this._events[Gs]) return this;
+             if (!ds) return Ys(this, Gs), this;
+             var Xs = this._events[Gs];
+             if (Xs.FE) Xs.FE !== ds || Bs && !Xs.once || fs && Xs.context !== fs || Ys(this, Gs);
+             else {
+               for (var rs = 0, Es = [], qs = Xs.length; rs < qs; rs++)(Xs[rs].FE !== ds || Bs && !Xs[rs].once || fs && Xs[rs].context !== fs) && Es.push(Xs[rs]);
+               Es.length ? this._events[Gs] = 1 === Es.length ? Es[0] : Es : Ys(this, Gs)
```

#### 1190. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27615-L27633` → after: `L27199-L27211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27199-L27211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27199-L27211) · [Before (L27615-L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27615-L27633)

```diff
-           }
-           async function zI(II) {
-             const RI = await (0, lI.v)(`${II}/version`, {
-               cache: "no-store"
-             }, 3e4, (async II => II.status));
-             return null === RI ? "no answer" : RI >= 200 && RI < 300 ? null : `HTTP ${RI}`
-           }
-           var JI = sI(299);
-           const qI = new class {
-             constructor() {
-               this.indexUrl = gI.e.urls.index, this.staticUrl = (() => {
-                 if ((0, QI.n)()) return "/no-cdn-static";
-                 const II = new cI((0, QI.g)() ? 1 : 8, OI.j);
-                 console.log("Using static server index", II.index);
-                 let RI = `https://static${II.index}.bloxd.io`;
-                 return (0, eI.isDiscordClient)() ? RI = `https://${gI.e.discordDomain}/bloxd-static/${II.index}` : (0, QI.g)() && (RI = `https://static${II.index}.preprod.bloxd.io`), (0, JI.e)((() => {
- ... (3 more removed lines; see GitHub link above)
+             return this
+           }, Xs.prototype.DL = function(ss) {
+             var ds;
+             return ss ? (ds = xs ? xs + ss : ss, this._events[ds] && Ys(this, ds)) : (this._events = new fs, this._eventsCount = 0), this
+           }, Xs.prototype.off = Xs.prototype.removeListener, Xs.prototype.addListener = Xs.prototype.on, Xs.prefixed = xs, Xs.EventEmitter = Xs, ss.exports = Xs
+         }, , , , , , , (ss, ds, xs) => {
+           const fs = xs(1363),
+             Bs = ["Failed to fetch", "NetworkError when attempting to fetch resource.", "The Internet connection appears to be offline.", "Network request failed"];
+           class Gs extends Error {
+             constructor(ss) {
+               super(), ss instanceof Error ? (this.originalError = ss, ({
+                 message: ss
+               } = ss)) : (this.originalError = new Error(ss), this.originalError.stack = this.stack), this.name = "AbortError", this.message = ss
```

#### 1191. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27635-L27636` → after: `L27213-L27290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27213-L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27213-L27290) · [Before (L27635-L27636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27635-L27636)

```diff
-             getSocialUrl(II) {
-               return (0, eI.isDiscordClient)() ? `https://${gI.e.discordDomain}/social/${II}` : (0, TI.G)(II)
+           }
+           const Ys = (ss, ds) => new Promise(((xs, Ys) => {
+             ds = {
+               onFailedAttempt: () => {},
+               retries: 10,
+               ...ds
+             };
+             const Xs = fs.operation(ds);
+             Xs.attempt((async fs => {
+               try {
+                 xs(await ss(fs))
+               } catch (Es) {
+                 if (!(Es instanceof Error)) return void Ys(new TypeError(`Non-error was thrown: "${Es}". You should only throw errors.`));
+                 if (Es instanceof Gs) Xs.stop(), Ys(Es.originalError);
+                 else if (Es instanceof TypeError && (rs = Es.message, !Bs.includes(rs))) Xs.stop(), Ys(Es);
+                 else {
+ ... (62 more added lines; see GitHub link above)
```

#### 1192. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27638-L27654` → after: `L27292-L27311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27292-L27311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27292-L27311) · [Before (L27638-L27654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27638-L27654)

```diff
-             getServerWebSocketUrlFromServerUrl(II) {
-               let RI = "";
-               if ((0, eI.isDiscordClient)()) {
-                 const sI = function(II) {
-                   if ((0, QI.n)()) return "game";
-                   const RI = (0, MI.Y)(II);
-                   if (null === RI) return null;
-                   const {
-                     subDomain: sI,
-                     domain: WI
-                   } = RI;
-                   return `game/${WI}/${sI}`
-                 }(II);
-                 if (null === sI) return console.error("Invalid gameServerUrl for Discord client:", II), WI.b.error("Badly formatted IP. Please report this error on Discord.");
-                 RI = `wss://${gI.e.discordDomain}/${sI}`
-               } else RI = `${qI.wsUrlPrefix}${II}`;
- ... (1 more removed lines; see GitHub link above)
+           }
+         }, , , , , , , , , ss => {
+           function ds(ss, ds) {
+             "boolean" === typeof ds && (ds = {
+               forever: ds
+             }), this._originalTimeouts = JSON.parse(JSON.stringify(ss)), this._timeouts = ss, this._options = ds || {}, this._maxRetryTime = ds && ds.maxRetryTime || 1 / 0, this._fn = null, this._errors = [], this._attempts = 1, this._operationTimeout = null, this._operationTimeo … [truncated]
+           }
+           ss.exports = ds, ds.prototype.reset = function() {
+             this._attempts = 1, this._timeouts = this._originalTimeouts.slice(0)
+           }, ds.prototype.stop = function() {
+             this._timeout && clearTimeout(this._timeout), this._timer && clearTimeout(this._timer), this._timeouts = [], this._cachedTimeouts = null
+           }, ds.prototype.retry = function(ss) {
+             if (this._timeout && clearTimeout(this._timeout), !ss) return !1;
+             var ds = (new Date).getTime();
+             if (ss && ds - this._operationStart >= this._maxRetryTime) return this._errors.push(ss), this._errors.unshift(new Error("RetryOperation timeout occurred")), !1;
+             this._errors.push(ss);
+ ... (4 more added lines; see GitHub link above)
```

#### 1193. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27656-L27657` → after: `L27313-L27339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27313-L27339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27313-L27339) · [Before (L27656-L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27656-L27657)

```diff
-             getHttpUrlFromWebSocketUrl(II) {
-               return II.replace("wss://", "https://").replace("ws://", "http://")
+             var fs = this;
+             return this._timer = setTimeout((function() {
+               fs._attempts++, fs._operationTimeoutCb && (fs._timeout = setTimeout((function() {
+                 fs._operationTimeoutCb(fs._attempts)
+               }), fs._operationTimeout), fs._options.unref && fs._timeout.unref()), fs._fn(fs._attempts)
+             }), xs), this._options.unref && this._timer.unref(), !0
+           }, ds.prototype.attempt = function(ss, ds) {
+             this._fn = ss, ds && (ds.timeout && (this._operationTimeout = ds.timeout), ds.cb && (this._operationTimeoutCb = ds.cb));
+             var xs = this;
+             this._operationTimeoutCb && (this._timeout = setTimeout((function() {
+               xs._operationTimeoutCb()
+             }), xs._operationTimeout)), this._operationStart = (new Date).getTime(), this._fn(this._attempts)
+           }, ds.prototype.try = function(ss) {
+             console.log("Using RetryOperation.try() is deprecated"), this.attempt(ss)
+           }, ds.prototype.start = function(ss) {
+             console.log("Using RetryOperation.start() is deprecated"), this.attempt(ss)
+ ... (11 more added lines; see GitHub link above)
```

#### 1194. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27662` → after: `L27345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27345) · [Before (L27662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27662)

```diff
-             e: () => OI
+             b: () => Bs
```

#### 1195. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27664-L27677` → after: `L27347-L27360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27347-L27360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27347-L27360) · [Before (L27664-L27677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27664-L27677)

```diff
-           var WI = sI(406),
-             QI = sI(237),
-             TI = sI(245),
-             eI = sI(259);
-           const gI = !1;
-           var MI = sI(157);
-           const OI = new class {
-             constructor(II) {
-               this.HA = II, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
-               const RI = this.getIndexUrl(),
-                 sI = this.getS3Url(RI);
-               this.urls = {
-                 index: RI,
-                 s3: sI
+           var fs = xs(31);
+           let Bs;
+           (() => {
+             const ss = performance.now.bind(performance),
+               ds = Object.getPrototypeOf(crypto).getRandomValues.bind(crypto),
+               xs = new Uint32Array(64);
+             let Gs = xs.length;
+             const Ys = window.Reflect.apply;
+             let Xs = -1 / 0,
+               rs = 0;
+             window.Reflect.apply = function() {
+               if (void 0 === Bs) {
+                 const Ys = ss();
+                 Ys - Xs >= 1e3 && (Xs = Ys, rs = 0), (rs < 2 || 32 * (Gs === xs.length && (ds(xs), Gs = 0), xs[Gs++] / 2 ** 32) * (rs / 2) ** 2 < 1) && ((0, fs.p)() && (Bs = "2 "), rs += ss() - Ys)
```

#### 1196. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27680-L27681` → after: `L27364-L27394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27364-L27394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27364-L27394) · [Before (L27680-L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27680-L27681)

```diff
-             getClientEnvironment() {
-               return gI ? WI.e.LOCAL : this.HA.isPreprod ? WI.e.PREPROD : WI.e.PRODUCTION
+           })()
+         }, , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             b: () => Fs
+           });
+           var fs = xs(117),
+             Bs = xs(1403);
+           const Gs = /^(pointer|mouse|touch|key|wheel|scroll|click|dblclick|contextmenu|focus|paste)/;
+           const Ys = /^https:\/\/www\.(recaptcha\.net|google\.com)\/recaptcha\/(api2|enterprise)\//;
+ 
+           function Xs(ss) {
+             let ds = [];
+             return {
+               detach: () => {
+                 for (const xs of Array.from(ss.querySelectorAll("iframe"))) null !== xs.parentNode && Ys.test(xs.src) && (ds.push({
+                   frame: xs,
+ ... (15 more added lines; see GitHub link above)
```

#### 1197. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27683-L27685` → after: `L27396-L27413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27396-L27413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27396-L27413) · [Before (L27683-L27685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27683-L27685)

```diff
-             getIndexUrl() {
-               var II;
-               return null !== (II = this.HA.client) && void 0 !== II && II.isDiscord ? `https://${this.discordDomain}/index` : eI.e ? "https://bloxd.io" : (0, eI.n)() ? `http://${TI.c.localDomain}:${eI.k.indexServerPort}` : this.HA.urls.productionIndexUrl()
+           }
+           const rs = /\/recaptcha\/(releases\/|api\.js)/;
+ 
+           function Es() {
+             var ss;
+             const ds = Error.stackTraceLimit;
+             Error.stackTraceLimit = 6;
+             const xs = null !== (ss = (new Error).stack) && void 0 !== ss ? ss : "";
+             return Error.stackTraceLimit = ds, rs.test(xs)
+           }
+           const qs = "6LcPavIpAAAAANyg3LnQvmaWqESD8DUTRgQ7TRDk";
+           window.recaptchaQuieter ??= function() {
+             let ss = !1,
+               ds = !1,
+               xs = 0;
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 1198. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27687-L27689` → after: `L27415-L27422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27415-L27422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27415-L27422) · [Before (L27687-L27689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27687-L27689)

```diff
-             getS3Url(II) {
-               var RI;
-               return null !== (RI = this.HA.client) && void 0 !== RI && RI.isDiscord ? `https://${this.discordDomain}/s3` : gI && TI.c.useLocalDatabase ? `${II}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+             let Bs = () => {},
+               Ys = () => {},
+               Xs = () => {},
+               rs = null;
+ 
+             function Es(ss) {
+               const ds = fs();
+               ss(), ds && !fs() ? Ys() : !ds && fs() && Bs()
```

#### 1199. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27691-L27707` → after: `L27424-L27538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27424-L27538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27424-L27538) · [Before (L27691-L27707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27691-L27707)

```diff
-             getDiscordClientId() {
-               if (gI) {
-                 const II = "REACT_APP_SECRET_DEV_DISCORD_CLIENT_ID",
-                   RI = {
-                     NODE_ENV: "production",
-                     PUBLIC_URL: "",
-                     WDS_SOCKET_HOST: void 0,
-                     WDS_SOCKET_PATH: void 0,
-                     WDS_SOCKET_PORT: void 0,
-                     FAST_REFRESH: !0,
-                     REACT_APP_DEV_URLS: "false"
-                   } [II];
-                 if (RI) {
-                   if (null !== RI.match(/^\d{19}$/)) return RI;
-                   console.warn(`The ${II} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${II} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
- ... (1 more removed lines; see GitHub link above)
+             return {
+               install: function(ds) {
+                 let {
+                   timers: xs,
+                   listeners: Es,
+                   isCalledFromRecaptcha: qs,
+                   frames: Ns,
+                   isAppElement: Ks
+                 } = ds;
+                 if (ss) return;
+                 ss = !0;
+                 const ws = xs.setInterval.bind(xs),
+                   Ls = xs.requestAnimationFrame.bind(xs),
+                   Vs = xs.cancelAnimationFrame.bind(xs),
+                   Fs = Es.addEventListener,
+                   is = Es.removeEventListener,
+ ... (99 more added lines; see GitHub link above)
```

#### 1200. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27711-L27712` → after: `L27541-L27560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27541-L27560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27541-L27560) · [Before (L27711-L27712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27711-L27712)

```diff
-             getDiscordEmojiId() {
-               return gI ? "1329514793236955187" : "1329515631804022864"
+           }();
+           const Ns = window.recaptchaQuieter;
+           let Ks = null;
+ 
+           function ws() {
+             if (null === Ks) {
+               const ss = document.getElementById("root");
+               Ns.install({
+                 timers: window,
+                 listeners: EventTarget.prototype,
+                 isCalledFromRecaptcha: Es,
+                 frames: Xs(document),
+                 isAppElement: ds => null !== ss && ds instanceof Node && ss.contains(ds)
+               }), Ks = new Promise(((ss, ds) => {
+                 window.onRecaptchaLoaded = ss, (0, Bs.d)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${qs}`, {}, !1).catch((ss => {
+                   console.warn("Failed to load recaptcha:", ss), Ks = null, ds(ss)
+ ... (4 more added lines; see GitHub link above)
```

#### 1201. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27714-L27717` → after: `L27562-L27591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27562-L27591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27562-L27591) · [Before (L27714-L27717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27714-L27717)

```diff
-           }({
-             isPreprod: (0, eI.g)(),
-             client: {
-               isDiscord: (0, MI.isDiscordClient)()
+             return Ks
+           }
+ 
+           function Ls(ss, ds, xs) {
+             return new Promise(((fs, Bs) => {
+               const Gs = setTimeout((() => {
+                 Bs(new Error(`Recaptcha didn't ${xs} within ${ds} ms`))
+               }), ds);
+               Promise.resolve(ss).finally((() => {
+                 clearTimeout(Gs)
+               })).then(fs, Bs)
+             }))
+           }
+           const Vs = {
+               preload: () => {
+                 ws().catch((() => {}))
+ ... (14 more added lines; see GitHub link above)
```

#### 1202. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27719-L27720` → after: `L27593-L27596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27593-L27596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27593-L27596) · [Before (L27719-L27720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27719-L27720)

```diff
-             urls: {
-               productionIndexUrl: () => window.location.origin
+             Fs = fs.featureFlags.useRecaptcha ? Vs : {
+               preload: () => {},
+               getRecaptchaToken: async () => "[RECAPTCHA_DISABLED]",
+               setQuiet: () => {}
```

#### 1203. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27722-L27723` → after: `L27598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27598) · [Before (L27722-L27723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27722-L27723)

```diff
-           })
-         }, , (II, RI, sI) => {
+         }, , , , , , , , (ss, ds, xs) => {
```

#### 1204. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27725-L27726` → after: `L27600-L27627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27600-L27627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27600-L27627) · [Before (L27725-L27726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27725-L27726)

```diff
-             C: () => gI,
-             e: () => lI,
+             d: () => Gs
+           });
+           var fs = xs(19),
+             Bs = xs(16);
+ 
+           function Gs(ss, ds) {
+             let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+             return new Promise((function(Gs, Ys) {
+               const Xs = () => {
+                 console.log("Executing", ss);
+                 const xs = document.createElement("script");
+                 xs.src = ss, xs.async = !0, xs.type = "text/javascript", xs.onload = Gs, xs.onerror = ds => {
+                   Ys(new Error(`Failed to load script ${ss}`, {
+                     cause: ds
+                   }))
+                 };
+ ... (12 more added lines; see GitHub link above)
```

#### 1205. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27728-L27733` → after: `L27629-L27631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27629-L27631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27629-L27631) · [Before (L27728-L27733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27728-L27733)

```diff
-             m: () => OI,
-             p: () => QI,
-             s: () => MI,
-             v: () => AI,
-             y: () => cI,
-             z: () => eI
+             k: () => Vs,
+             l: () => Ls,
+             n: () => Ns
```

#### 1206. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27735` → after: `L27633-L27636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27633-L27636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27633-L27636) · [Before (L27735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27735)

```diff
-           const WI = new WeakMap;
+           var fs = xs(1412),
+             Bs = xs(31),
+             Gs = xs(117);
+           const Ys = 2376e5;
```

#### 1207. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27738` → after: `L27639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27639) · [Before (L27738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27738)

```diff
-             II.signal.aborted || WI.set(II.signal, RI), II.abort(RI)
+             return ds < ss || ds - ss > Ys
```

#### 1208. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27741-L27746` → after: `L27642-L27643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27642-L27643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27642-L27643) · [Before (L27741-L27746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27741-L27746)

```diff
-           function TI(II) {
-             var RI;
-             const sI = null !== (RI = null === II || void 0 === II ? void 0 : II.reason) && void 0 !== RI ? RI : II && WI.get(II);
-             if (void 0 !== sI && null !== sI) return sI;
-             const QI = new DOMException("signal is aborted without reason", "AbortError");
-             return null !== II && void 0 !== II && II.aborted && WI.set(II, QI), QI
+           function rs(ss, ds) {
+             return "object" !== typeof ss || null === ss || !Object.values(ss).some((ss => "number" === typeof(null === ss || void 0 === ss ? void 0 : ss.createdAt) && !Xs(ss.createdAt, ds)))
```

#### 1209. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27750` → after: `L27648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27648) · [Before (L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27750)

```diff
-             if (null !== II && void 0 !== II && II.aborted) throw TI(II)
+             return `_${btoa(ss)}`
```

#### 1210. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27753-L27758` → after: `L27651-L27652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27651-L27652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27651-L27652) · [Before (L27753-L27758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27753-L27758)

```diff
-           function gI(II) {
-             if ("function" === typeof AbortSignal.timeout) return AbortSignal.timeout(II);
-             const RI = new AbortController;
-             return setTimeout((() => {
-               QI(RI, new DOMException("signal timed out", "TimeoutError"))
-             }), II), RI.signal
+           function Ns(ss, ds) {
+             return `${Es}${btoa(ss)}${qs(ds)}`
```

#### 1211. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27762-L27771` → after: `L27656-L27658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27656-L27658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27656-L27658) · [Before (L27762-L27771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27762-L27771)

```diff
-             if ("function" === typeof AbortSignal.any) return AbortSignal.any(II);
-             const RI = new AbortController,
-               sI = II.find((II => II.aborted));
-             if (void 0 !== sI) return QI(RI, TI(sI)), RI.signal;
-             const WI = sI => {
-               for (const RI of II) RI.removeEventListener("abort", WI);
-               QI(RI, TI(sI.target))
-             };
-             for (const QI of II) QI.addEventListener("abort", WI);
-             return RI.signal
+             if ("object" !== typeof ss || null === ss) return !1;
+             const ds = qs(fs.c.ANONYMOUS);
+             return Object.keys(ss).some((ss => ss.startsWith(Es) && !ss.endsWith(ds)))
```

#### 1212. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27774-L27786` → after: `L27662-L27672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27662-L27672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27662-L27672) · [Before (L27774-L27786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27774-L27786)

```diff
-           function OI(II, RI) {
-             const sI = new AbortController,
-               WI = () => {
-                 sI.abort()
-               },
-               QI = setTimeout(WI, II);
-             return null !== RI && void 0 !== RI && RI.aborted && WI(), null === RI || void 0 === RI || RI.addEventListener("abort", WI, {
-               once: !0
-             }), {
-               signal: sI.signal,
-               clear: () => {
-                 clearTimeout(QI), null === RI || void 0 === RI || RI.removeEventListener("abort", WI)
-               }
+           function Ls() {
+             Bs.i.setItem(ws, (Date.now() + 6048e5).toString())
+           }
+ 
+           function Vs() {
+             if (!Gs.featureFlags.useTurnstile) return !1;
+             const ss = Bs.i.getItem(ws);
+             try {
+               return (ss ? parseInt(ss) : 0) < Date.now()
+             } catch {
+               return !1
```

#### 1213. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27790-L27795` → after: `L27732-L27733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27732-L27733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27732-L27733) · [Before (L27790-L27795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27790-L27795)

```diff
-             constructor(II) {
-               this.outer = II, this.controller = new AbortController, this.onOuterAbort = () => {
-                 QI(this.controller, TI(this.outer))
-               }, null !== II && void 0 !== II && II.aborted ? this.onOuterAbort() : null === II || void 0 === II || II.addEventListener("abort", this.onOuterAbort, {
-                 once: !0
-               })
+             constructor(ss, ds) {
+               this.fromMs = ss, this.watchesTasks = ds, this.blockedMs = 0, this.longestMs = 0, this.challengeTaskMs = 0, this.toMs = 1 / 0
```

#### 1214. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27797-L27798` → after: `L27735-L27736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27735-L27736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27735-L27736) · [Before (L27797-L27798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27797-L27798)

```diff
-             get signal() {
-               return this.controller.signal
+             started(ss) {
+               return ss.startTime >= this.fromMs && ss.startTime <= this.toMs
```

#### 1215. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27800-L27802` → after: `L27738-L27739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27738-L27739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27738-L27739) · [Before (L27800-L27802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27800-L27802)

```diff
-             unfollow() {
-               var II;
-               null === (II = this.outer) || void 0 === II || II.removeEventListener("abort", this.onOuterAbort)
+             addFrame(ss) {
+               this.started(ss) && (this.blockedMs += ss.blockingDuration, this.longestMs = Math.max(this.longestMs, ss.duration))
```

#### 1216. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27804-L27818` → after: `L27741-L27757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27741-L27757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27741-L27757) · [Before (L27804-L27818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27804-L27818)

```diff
-           }
-           async function AI(II, RI, sI, WI) {
-             const QI = new AbortController,
-               TI = setTimeout((() => {
-                 QI.abort()
-               }), sI);
-             try {
-               return await WI(await fetch(II, {
-                 ...RI,
-                 signal: QI.signal
-               }))
-             } catch {
-               return null
-             } finally {
-               clearTimeout(TI)
+             addTask(ss) {
+               this.started(ss) && function(ss) {
+                 var ds, xs, fs;
+                 if ("cross-origin-descendant" !== ss.name) return !1;
+                 const Bs = null !== (ds = null === (xs = ss.attribution) || void 0 === xs || null === (fs = xs[0]) || void 0 === fs ? void 0 : fs.containerSrc) && void 0 !== ds ? ds : "";
+                 return "" === Bs || Bs.startsWith("https://challenges.cloudflare.com/")
+               }(ss) && (this.challengeTaskMs += ss.duration)
+             }
+             end(ss) {
+               this.toMs = ss
+             }
+             read() {
+               return {
+                 blockedMs: this.blockedMs,
+                 longestMs: this.longestMs,
+                 crossOriginTaskMs: this.watchesTasks ? this.challengeTaskMs : null
+ ... (1 more added lines; see GitHub link above)
```

#### 1217. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27821-L27827` → after: `L27760-L27761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27760-L27761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27760-L27761) · [Before (L27821-L27827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27821-L27827)

```diff
-           async function cI(II, RI) {
-             let sI;
-             const WI = new Promise((II => {
-               sI = setTimeout((() => {
-                 II(null)
-               }), RI)
-             }));
+ 
+           function Ss(ss, ds) {
```

#### 1218. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27829-L27831` → after: `L27763-L27765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27763-L27765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27763-L27765) · [Before (L27829-L27831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27829-L27831)

```diff
-               return await Promise.race([II, WI])
-             } finally {
-               clearTimeout(sI)
+               return (0, ps.c)(ss, ds)
+             } catch {
+               return null
```

#### 1219. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27834-L27898` → after: `L27768-L27782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27768-L27782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27768-L27782) · [Before (L27834-L27898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27834-L27898)

```diff
-         }, , , (II, RI, sI) => {
-           sI.d(RI, {
-             b: () => bI,
-             e: () => pI,
-             h: () => mI,
-             l: () => JI,
-             o: () => qI,
-             r: () => wI,
-             t: () => CI,
-             u: () => xI,
-             v: () => FI,
-             x: () => jI,
-             A: () => KI,
-             D: () => dI,
-             G: () => HI,
-             H: () => vI,
- ... (49 more removed lines; see GitHub link above)
+           var bs = xs(1518);
+           const Ws = "turnstileWidgetPopup";
+           class cs {
+             constructor(ss, ds, xs, fs) {
+               this.resolveInternal = ss, this.rejectInternal = ds, this.cData = xs, this.trigger = fs, this.settled = !1, this.outcome = "stopped", this.onFulfilled = void 0, this.onFulfilledPromise = new Promise((ss => {
+                 this.onFulfilled = ss
+               }))
+             }
+             resolve(ss) {
+               this.outcome = this.settled ? this.outcome : "passed", this.settled = !0, this.resolveInternal(ss), this.onFulfilled()
+             }
+             reject(ss) {
+               let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "failed";
+               this.outcome = this.settled ? this.outcome : ds, this.settled = !0, this.rejectInternal(ss), this.onFulfilled()
+             }
```

#### 1220. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27900-L27902` → after: `L27784-L27792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27784-L27792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27784-L27792) · [Before (L27900-L27902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27900-L27902)

```diff
- 
-           function xI(II) {
-             return SI(II)
+           const Hs = new Ys.e;
+           let vs = !1,
+             Us = 0,
+             Ts = 0,
+             ys = !1;
+           class Zs extends Error {
+             constructor(ss) {
+               super("Turnstile not loaded after 15 s, script " + (ss ? "loaded" : "pending"))
+             }
```

#### 1221. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27906-L27907` → after: `L27796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27796) · [Before (L27906-L27907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27906-L27907)

```diff
-             const RI = Object.keys(QI.k.socialServerPorts).map((II => Number(II)));
-             return RI[(0, WI.d)(II, 0, RI.length)]
+             return ss instanceof Zs
```

#### 1222. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27910-L27911` → after: `L27803-L27808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27803-L27808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27803-L27808) · [Before (L27910-L27911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27910-L27911)

```diff
-           function HI(II) {
-             return (0, QI.n)() ? `http://${eI.c.localDomain}:${QI.k.socialServerPorts[II]}` : (0, QI.g)() ? `https://social${II}.preprod.bloxd.io` : `https://social${II}.bloxd.io`
+           function os() {
+             Us++, ts();
+             let ss = !1;
+             return () => {
+               ss || (ss = !0, Us--, ts())
+             }
```

#### 1223. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27915` → after: `L27812-L27824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27812-L27824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27812-L27824) · [Before (L27915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27915)

```diff
-             return `social_updates_${II}`
+             const ds = os();
+             ! function(ss) {
+               let ds = !1,
+                 xs = !1;
+               const fs = () => {
+                 ds = !0, gs -= xs ? 1 : 0
+               };
+               ss.then(fs, fs), setTimeout((() => {
+                 xs = !ds, gs += xs ? 1 : 0, es ||= xs
+               }), 0)
+             }(ss), ls++;
+             for (const xs of [...zs]) xs();
+             ss.then(ds, ds)
```

#### 1224. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27924-L27925` → after: `L27827-L27844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27827-L27844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27827-L27844) · [Before (L27924-L27925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27924-L27925)

```diff
-           function ZI(II) {
-             return II.replace(/[^0-9a-zA-Z]/g, "").toUpperCase()
+           function Is() {
+             if (0 === Ts && As) return () => {};
+             let ss = !1,
+               ds = null;
+             const xs = ls;
+             return (0, is.g)(Xs.u).then((fs => {
+               if (!0 === fs && !ss && ls === xs) {
+                 let ss = null;
+                 const xs = () => {
+                   var ds;
+                   zs.delete(xs), null === (ds = ss) || void 0 === ds || ds()
+                 };
+                 zs.add(xs), ss = os(), ds = xs
+               }
+             }), Ks.Zw), () => {
+               var xs;
+ ... (2 more added lines; see GitHub link above)
```

#### 1225. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27927-L27929` → after: `L27846-L27908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27846-L27908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27846-L27908) · [Before (L27927-L27929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27927-L27929)

```diff
-           const LI = 3,
-             CI = 6,
-             FI = "socialBar:profanePartyCode";
+           const Qs = {
+               turnstileReadyPromise: Promise.resolve(),
+               whenTurnstileLoaded: async () => {},
+               getTurnstileToken: async () => "[TURNSTILE_DISABLED]",
+               showWidgetPopupWhile: () => {},
+               waitOnCheckFromPlay: () => () => {}
+             },
+             ks = Bs.featureFlags.useTurnstile ? function() {
+               let ss = !1,
+                 ds = !1,
+                 xs = !1,
+                 fs = !1;
+               const Bs = new Promise(((ds, Bs) => {
+                   window.onTurnstileLoaded = () => {
+                     ds()
+                   }, async function(ss) {
+ ... (47 more added lines; see GitHub link above)
```

#### 1226. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27931-L27936` → after: `L27910-L27934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27910-L27934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27910-L27934) · [Before (L27931-L27936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27931-L27936)

```diff
-           function iI(II) {
-             const RI = [];
-             if ((0, TI.L)(II)) return RI.push("Party Code is empty"), RI;
-             II.length < LI && RI.push("Party Code is too short, must be at least 3 digits long"), II.length > CI && RI.push("Party Code is too long, must be at most 6 digits long"), II.match(/^[0-9A-Z]+$/) || RI.push("Party Code must only contain uppercase alphanumeric characters … [truncated]
-             const sI = Number.parseInt(II[0], 36);
-             return Object.keys(QI.k.socialServerPorts).includes(String(sI)) || RI.push("First digit of Party Code must be valid Social Server index"), 0 === RI.length && cI(II) && RI.push(FI), RI
+           function ts() {
+             const ss = Us > 0;
+             let ds = Ms;
+             vs ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === Ms ? ds = "silent" : "shown" !== Ms ? ss ? ds = ys ? "shown" : "silent" : "hidden" === Ms && (0, Vs.c)() && (ds = "silent") : !ss && as && (ds = "silent") : ds = "hidden", ds !== Ms && … [truncated]
+                 console.log("Setting turnstile widget popup state to", ss), Ms = ss;
+                 const ds = document.getElementById(Ps);
+                 if (ds) {
+                   const xs = function(ss, ds) {
+                     const xs = "silent" === ss;
+                     return {
+                       display: "hidden" === ss ? "none" : "block",
+                       opacity: xs && !ds ? "0" : "",
+                       visibility: xs && ds ? "hidden" : "",
+                       pointerEvents: xs ? "none" : ""
+                     }
+                   }(ss, (0, Vs.c)());
+ ... (9 more added lines; see GitHub link above)
```

#### 1227. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27939-L27959` → after: `L27939-L27947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27939-L27947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L27939-L27947) · [Before (L27939-L27959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27939-L27959)

```diff
-           function mI(II) {
-             let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-             const sI = Object.keys(QI.k.socialServerPorts),
-               TI = (0, WI.d)(II, 0, Object.keys(QI.k.socialServerPorts).length),
-               eI = parseInt(sI[TI.toString()]).toString(36).toUpperCase(),
-               gI = 36 ** (RI - 1),
-               MI = (0, WI.d)(II, 0, gI);
-             for (let WI = 0; WI < gI; WI++) {
-               const II = `${eI}${((MI+WI)%gI).toString(36).toUpperCase()}`;
-               if (!cI(II)) return II
-             }
-             throw new Error(`Every Party Code with prefix ${eI} is profane`)
-           }
-         }, , , , (II, RI, sI) => {
-           function WI(II, RI, sI) {
-             if (RI === sI) return RI;
- ... (5 more removed lines; see GitHub link above)
+           function sj() {
+             if (null !== hs) {
+               try {
+                 window.turnstile.remove(hs)
+               } catch (ss) {
+                 console.error("Failed to remove Turnstile widget:", ss)
+               }
+               hs = null
+             }
```

#### 1228. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27985-L27994` → after: `L28053-L28057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28053-L28057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28053-L28057) · [Before (L27985-L27994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27985-L27994)

```diff
-             fb: () => mI,
-             j: () => MR,
-             jb: () => ZI,
-             mb: () => rI,
-             n: () => nI,
-             o: () => eR,
-             pb: () => KI,
-             rb: () => xI,
-             s: () => bI,
-             tb: () => VI,
+             i: () => Vs,
+             m: () => is,
+             q: () => us,
+             t: () => Ls.i,
+             F: () => Fs,
```

#### 1229. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27996` → after: `L28059-L28061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28059-L28061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28059-L28061) · [Before (L27996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27996)

```diff
-             xb: () => SI
+             y: () => Rs,
+             B: () => Os,
+             I: () => zs
```

#### 1230. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27998-L28003` → after: `L28063-L28070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28063-L28070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28063-L28070) · [Before (L27998-L28003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L27998-L28003)

```diff
-           var WI = sI(1333),
-             QI = sI(1504),
-             TI = sI(1012),
-             eI = sI(421),
-             gI = sI(1326),
-             MI = sI(1509),
+           var fs = xs(66),
+             Bs = xs(88);
+           const Gs = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
+           var Ys = xs(1423);
+           const Xs = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAABBSURBVChTY/xepvSfgUzABKXJAhRpZvwPBFA2ChD274KyGBjebiyDstAASDM6EPLrxEqjg4FzNqNdp8eQiyoGBgAre0gr8ZXz2wAAAABJRU5ErkJggg==",
+             rs = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsQAAA7EAZUrDhsAAABOSURBVChTY3xi7fKfAQ1IrZFleBbyGMrDDZigNFgDDMA0IothA2DNMEXoignZDtYMU4SumCibQQBZI0wTUTajA0KaYACrZmLBkNTMwAAAOzUZkzVS4XoAAAAASUVO … [truncated]
+           var Es = xs(1429),
+             qs = xs(1477),
```

#### 1231. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28005-L28038` → after: `L28072-L28088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28072-L28088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28072-L28088) · [Before (L28005-L28038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28005-L28038)

```diff
-             lI = sI(1511),
-             AI = sI(724),
-             cI = sI(406),
-             zI = sI(747),
-             JI = sI(252);
-           const qI = 20,
-             XI = 1e6;
- 
-           function wI(II) {
-             return !(0, OI.L)((0, eI.Ne)(II))
-           }
- 
-           function EI(II) {
-             return "string" === typeof II && "" !== II && !wI(II)
-           }
- 
- ... (18 more removed lines; see GitHub link above)
+             Ks = xs(447),
+             ws = xs(456),
+             Ls = xs(1492);
+           const Vs = {
+             [qs.d.ARABIC]: {
+               flagImg: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAABWSURBVChTY7Tr9PjPQCZggtLkAZDNIIwMcPGRaRCG22zf5QllMTAcLNsO5iOLYQMsUBqsAQRgGpD5MMNgNAxQFGAYmmE2ogNsXiDaZnQng8BAxTMDAwB4ck … [truncated]
+               translationsUrl: `${Es.clientSideServerUrls.staticUrl}/translations/ar.json`
+             },
+             [qs.d.GERMAN]: {
+               flagImg: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAIAAADkeZOuAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAAuSURBVChTY5QQUWUgGjBBaeIAaaoZn1i7QJlEAFq6hER3/3ueCGUSAWjnEgYGAJUvBAx2fQtUAAAAAElFTkSuQmCC",
+               translationsUrl: `${Es.clientSideServerUrls.staticUrl}/translations/de.json`
+             },
+             [qs.d.ENGLISH]: {
+               flagImg: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAIAAADkeZOuAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAACNSURBVChTY/z//z8DA4OwfxeQhIC3G8ue2rhKH9mNLHjp7W4gyQKUAFJvj4A4yNJwAFEH1AwkWfSEQaovIemBA2R1UIOALsEET6xdoCxUwAiUAGkiDjBBaS … [truncated]
+               translations: {
+                 ...Ys,
+ ... (1 more added lines; see GitHub link above)
```

#### 1232. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28040-L28057` → after: `L28090-L28157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28090-L28157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28090-L28157) · [Before (L28040-L28057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28040-L28057)

```diff
-               return II.toLowerCase()
-             }
-             return II
-           }
- 
-           function SI(II) {
-             var RI, sI;
-             const WI = [],
-               QI = II.baseOptions.name;
-             var eI;
-             "string" === typeof QI && (EI(QI) && "" !== QI.trim() && xI(QI) === QI && (eI = QI, !(0, JI.d)(eI)) || WI.push("Lobby name is not valid"));
-             const gI = II.baseOptions.gameNameWithVariation;
-             HI(gI) || WI.push("Game name is not valid");
-             var MI;
-             if (null === (RI = null === (sI = (0, TI.j)(gI)) || void 0 === sI ? void 0 : sI.canCreateCustomLobbies) || void 0 === RI || RI || WI.push("This game does not support creating custom lobbies"), II.listedOptions.emojis && (MI = II.listedOptions.emojis, /^[\p{Emoji}]{1,3 … [truncated]
-               const RI = II.worldOptions.voidDeathHeight,
- ... (2 more removed lines; see GitHub link above)
+             },
+             [qs.d.SPANISH]: {
+               flagImg: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAABRSURBVChTY3xi7fKfgUzABKXJAoz/nidSx+ZnIY/BmFgA18woMQ9MSx/ZDWcTAig2S62RZXhq4wrlEQZwzcL+XWAngwwAsYkBFAXYQMUzAwMALfEZwog6R6 … [truncated]
+               translationsUrl: `${Es.clientSideServerUrls.staticUrl}/translations/es.json`
+             },
+             [qs.d.FRENCH]: {
+               flagImg: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAAAqSURBVChTYxTy6/zPgAbebiyDshDgqY0rlIUATFCaLDCqmUQwJDUzMAAAgMwFdqnsgaQAAAAASUVORK5CYII=",
+               translationsUrl: `${Es.clientSideServerUrls.staticUrl}/translations/fr.json`
+             },
+             [qs.d.HINDI]: {
+               flagImg: Xs,
+               translationsUrl: `${Es.clientSideServerUrls.staticUrl}/translations/hi.json`
+             },
+             [qs.d.INDONESIAN]: {
+               flagImg: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAAAjSURBVChTY3xi7fKfgUzABKXJAkNUM+N/IICySQYjL8AYGAB2QwZxbkPKmQAAAABJRU5ErkJggg==",
+               translationsUrl: `${Es.clientSideServerUrls.staticUrl}/translations/id.json`
+ ... (52 more added lines; see GitHub link above)
```

#### 1233. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28059-L28063` → after: `L28159-L28162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28159-L28162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28159-L28162) · [Before (L28059-L28063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28059-L28063)

```diff
-             return WI
-           }
- 
-           function HI(II) {
-             return II !== WI.h && (void 0 !== (0, JI.c)(TI.b, II) || (0, gI.k)(II))
+           };
+           async function Fs(ss, ds, xs) {
+             const fs = Vs[ss];
+             return await Hs(fs), bs(ss, ds, xs)
```

#### 1234. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28067-L28106` → after: `L28166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28166) · [Before (L28067-L28106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28067-L28106)

```diff
-             let RI;
-             try {
-               const sI = /^[a-z]+:\/\//i.test(II) ? II : `https://${II}`;
-               RI = new URL(sI).hostname
-             } catch {
-               return null
-             }
-             const sI = RI.split(".");
-             if (3 !== sI.length) return null;
-             const [WI, QI, TI] = sI;
-             if (!/^[A-Za-z0-9-]+$/.test(WI)) return null;
-             const eI = Object.values(cI.f).find((II => II === `${QI}.${TI}`));
-             return void 0 === eI ? null : {
-               subDomain: WI,
-               domain: QI,
-               topLevelDomain: TI,
- ... (24 more removed lines; see GitHub link above)
+             return Hs(Vs[ss])
```

#### 1235. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28110-L28125` → after: `L28169-L28170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28169-L28170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28169-L28170) · [Before (L28110-L28125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28110-L28125)

```diff
-           function nI(II, RI) {
-             function sI(RI) {
-               if (RI) {
-                 if (Array.isArray(RI))
-                   for (const II of RI) sI(II);
-                 if (RI.name && !jI.has(RI.type) && II.add(RI.name), RI.type)
-                   if ("object" === typeof RI.type) sI(RI.type);
-                   else {
-                     if ("string" !== typeof RI.type) throw new Error(`Unknown schema type. typeof schema.type: ${typeof RI.type}. schema.type: ${RI.type}`);
-                     if ("record" === RI.type && RI.fields)
-                       for (const WI of RI.fields) WI.name && II.add(WI.name), WI.type && sI(WI);
-                     "array" === RI.type && RI.items && sI(RI.items), "map" === RI.type && RI.values && sI(RI.values)
-                   }
-               }
-             }
-             for (const WI of Object.values(RI)) sI(WI)
+           function Os(ss, ds, xs) {
+             return bs(ss, ds, xs)
```

#### 1236. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28129-L28130` → after: `L28174-L28176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28174-L28176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28174-L28176) · [Before (L28129-L28130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28129-L28130)

```diff
-             const sI = II.indexOf(RI);
-             return -1 !== sI && (II[sI] = II[II.length - 1], II.pop(), !0)
+             var xs, fs;
+             const [Bs, Gs] = ds.split(":");
+             return Boolean(null === (xs = Vs[ss].translations) || void 0 === xs || null === (fs = xs[Bs]) || void 0 === fs ? void 0 : fs[Gs])
```

#### 1237. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28133-L28134` → after: `L28179-L28180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28179-L28180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28179-L28180) · [Before (L28133-L28134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28133-L28134)

```diff
-           function LI(II) {
-             return II.replace(/\u2591/g, "")
+           function us(ss, ds) {
+             return ps(ss, ds) ? ss : qs.d.ENGLISH
```

#### 1238. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28137-L28138` → after: `L28183-L28184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28183-L28184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28183-L28184) · [Before (L28137-L28138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28137-L28138)

```diff
-           function CI(II) {
-             return ArrayBuffer.isView(II) && !(II instanceof DataView)
+           function gs(ss, ds, xs, fs) {
+             return new Date(xs).toLocaleString(us(ss, ds), fs)
```

#### 1239. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28142-L28145` → after: `L28188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28188) · [Before (L28142-L28145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28142-L28145)

```diff
-             if (CI(II)) return [...II];
-             if ("object" === typeof II)
-               for (const RI in II) II[RI] = FI(II[RI]);
-             return II
+             Object.assign(Vs[qs.d.ENGLISH].translations, ss)
```

#### 1240. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28148-L28151` → after: `L28191-L28192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28191-L28192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28191-L28192) · [Before (L28148-L28151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28148-L28151)

```diff
-           function iI(II) {
-             const RI = {};
-             for (const sI in II) isNaN(Number(sI)) && (RI[sI] = II[sI]);
-             return RI
+           function Rs(ss, ds, xs) {
+             return cs(ss, ds, xs)
```

#### 1241. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28154-L28155` → after: `L28195-L28196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28195-L28196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28195-L28196) · [Before (L28154-L28155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28154-L28155)

```diff
-           function mI(II) {
-             return II.replace(/\W/g, "")
+           function Ss(ss, ds, xs) {
+             return Ws(cs(ss, ds, xs), !0)
```

#### 1242. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28159` → after: `L28200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28200) · [Before (L28159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28159)

```diff
-             return II < RI ? Math.min(II + sI, RI) : Math.max(II - sI, RI)
+             return Ws(cs(ss, ds, xs), !1)
```

#### 1243. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28162-L28163` → after: `L28203-L28205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28203-L28205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28203-L28205) · [Before (L28162-L28163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28162-L28163)

```diff
-           function DI(II) {
-             return 24 * II
+           function Ws(ss, ds) {
+             const xs = ss.map((ss => "string" === typeof ss ? ss : `[[${ss.icon}]]`)).join("");
+             return ds ? xs : (0, Ks.Kb)(xs)
```

#### 1244. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28166-L28167` → after: `L28208-L28263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28208-L28263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28208-L28263) · [Before (L28166-L28167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28166-L28167)

```diff
-           function BI(II) {
-             return 20 * II
+           function cs(ss, ds, xs) {
+             const fs = Vs[ss];
+             if (!ds) return [""];
+             if (2 !== ds.split(":").length || ds.includes(" ")) return [ds];
+             const Bs = ss => {
+                 if (!ss) return {
+                   value: "",
+                   found: !1
+                 };
+                 if (2 !== ss.split(":").length) return {
+                   value: ss,
+                   found: !1
+                 };
+                 const ds = ss.split(":")[0],
+                   xs = ss.split(":")[1];
+                 if (fs.translations && fs.translations[ds] && fs.translations[ds][xs]) return {
+ ... (40 more added lines; see GitHub link above)
```

#### 1245. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28173-L28186` → after: `L28266-L28270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28266-L28270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28266-L28270) · [Before (L28173-L28186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28173-L28186)

```diff
-           function hI(...II) {
-             for (RR(II[yI[13]] = yI[2], II[yI[5]] = 'GHhK+"w_u|}*.^5gsj/1l7Mp0!eLU%qF$&Nm@SYkn:PR`ZfrQ?xXD(Oi,JWv]I4yoaTd3tbCV[~EBAc>96z)#{8;2<=', II[yI[0]] = "" + (II[yI[1]] || ""), II[yI[4]] = II[yI[0]].length, II[yI[10]] = [], II[yI[8]] = yI[1], II[-yI[9]] = yI[1], II[yI[7]] = … [truncated]
-               if (II[-yI[6]] = II[yI[5]].indexOf(II[yI[0]][II[-yI[3]]]), II[-yI[6]] !== -yI[2])
-                 if (II[yI[7]] < yI[1]) II[yI[7]] = II[-yI[6]];
-                 else {
-                   RR(II[yI[7]] += 91 * II[-yI[6]], II[yI[8]] |= II[yI[7]] << II[-yI[9]], II[-yI[9]] += (8191 & II[yI[7]]) > 88 ? 13 : 14);
-                   do {
-                     RR(II[yI[10]].push(II[yI[8]] & yI[12]), II[yI[8]] >>= yI[11], II[-yI[9]] -= yI[11])
-                   } while (II[-yI[9]] > yI[28]);
-                   II[yI[7]] = -yI[2]
-                 } return II[yI[7]] > -yI[2] && II[yI[10]].push((II[yI[8]] | II[yI[7]] << II[-yI[9]]) & yI[12]),
-               function(...II) {
-                 return II[yI[13]] = yI[2], typeof GI !== yI[19] && GI ? (new GI).decode(new uI(II[yI[1]])) : typeof NI !== yI[19] && NI ? NI.from(II[yI[1]]).toString("utf-8") : PI(II[yI[1]])
-               }(II[yI[10]])
+           function Hs(ss) {
+             var ds;
+             return (0, Ns.P)(ss.translations) && (0, Ns.P)(ss.translationFetchInFlightPromise) ? (ss.translationFetchInFlightPromise = fetch(ss.translationsUrl).then((async ds => ds.ok ? ds.json() : (console.error(`Error fetching translations from ${ss.translationsUrl}`), {}))).c … [truncated]
+               ss.translations = ds
+             })), ss.translationFetchInFlightPromise) : null !== (ds = ss.translationFetchInFlightPromise) && void 0 !== ds ? ds : Promise.resolve()
```

#### 1246. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28189-L28190` → after: `L28274-L28278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28274-L28278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28274-L28278) · [Before (L28189-L28190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28189-L28190)

```diff
-           function IR(...II) {
-             return II[yI[13]] = yI[2], typeof fI[II[yI[1]]] === yI[19] ? fI[II[yI[1]]] = hI(YI[II[yI[1]]]) : fI[II[yI[1]]]
+           function Us(ss) {
+             let ds = vs.get(ss);
+             return ds || (ds = {
+               code: ss
+             }, vs.set(ss, ds)), ds
```

#### 1247. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28194-L28204` → after: `L28284-L28286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28284-L28286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28284-L28286) · [Before (L28194-L28204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28194-L28204)

```diff
-             RR = function() {}
-           }
- 
-           function sR(II, RI, sI) {
-             return [{
-               entityName: RI,
-               ranks: II,
-               style: {
-                 colour: sI ? AI.u[sI] : void 0
-               }
-             }]
+             if (null !== Ts) return Us(Ts);
+             const ss = qs.h.get().getCurrentLanguageCode();
+             return Us(Vs[ss].translations ? ss : qs.d.ENGLISH)
```

#### 1248. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28208-L28209` → after: `L28290-L28295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28290-L28295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28290-L28295) · [Before (L28208-L28209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28208-L28209)

```diff
-             let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-             return II > 999999 ? `${(II/1e6).toFixed(RI)}m` : II > 999 ? `${(II/1e3).toFixed(RI)}k` : II.toString()
+             if (Ts === ss) return;
+             Ts = ss;
+             const ds = Us(ss);
+             (0, Bs.unstable_batchedUpdates)((() => {
+               for (const ss of ys) ss(ds)
+             }))
```

#### 1249. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28295` → after: `L28299-L28301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28299-L28301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28299-L28301) · [Before (L28295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28295)

```diff
-             return QR(II, (II => TR[II] ? TR[II] : (console.error(`Unknown particle system option key: ${II}.`), II)))
+             Vs[ss].translations ? Cs(ss) : is(ss).then((() => {
+               qs.h.get().getCurrentLanguageCode() === ss && Cs(ss)
+             }))
```

#### 1250. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28298-L28300` → after: `L28304-L28312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28304-L28312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28304-L28312) · [Before (L28298-L28300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28298-L28300)

```diff
-           function gR(II, RI) {
-             for (let sI = 0; sI < RI.length; sI++) {
-               RI[sI].join("|") === II.join("|") && (RI.splice(sI, 1), sI--)
+           function zs() {
+             const [ss, ds] = (0, fs.useState)(Zs);
+             (0, fs.useEffect)((() => (null === Ts && (Ts = Zs().code, (0, qs.i)(As), As(qs.h.get().getCurrentLanguageCode())), ys.add(ds), ds(Zs()), () => {
+               ys.delete(ds)
+             })), []);
+             return {
+               t: (0, fs.useCallback)(((ds, xs) => bs(ss.code, ds, xs)), [ss.code]),
+               tSegments: (0, fs.useCallback)(((ds, xs) => cs(ss.code, ds, xs)), [ss.code]),
+               selectedLanguage: ss
```

#### 1251. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28303-L28305` → after: `L28315-L28316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28315-L28316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28315-L28316) · [Before (L28303-L28305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28303-L28305)

```diff
-           const MR = 1,
-             OR = 20,
-             lR = 10
+         }, , , , , ss => {
+           ss.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
```

#### 1252. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28307-L28312` → after: `L28318-L28319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28318-L28319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28318-L28319) · [Before (L28307-L28312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28307-L28312)

```diff
-           sI.d(RI, {
-             b: () => QI,
-             d: () => TI,
-             g: () => eI,
-             i: () => gI,
-             l: () => MI
+           xs.r(ds), xs.d(ds, {
+             clientSideServerUrls: () => Vs
```

#### 1253. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28314-L28317` → after: `L28321-L28329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28321-L28329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28321-L28329) · [Before (L28314-L28317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28314-L28317)

```diff
-           var WI = sI(406);
-           let QI = function(II) {
-             return II.DM = "DM", II.GUILD = "GUILD", II
-           }({});
+           var fs = xs(1469),
+             Bs = xs(427),
+             Gs = xs(1455),
+             Ys = xs(803),
+             Xs = xs(1437),
+             rs = xs(439),
+             Es = xs(31),
+             qs = xs(1446);
+           const Ns = "staticServerIndex";
```

#### 1254. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28319-L28332` → after: `L28331-L28335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28331-L28335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28331-L28335) · [Before (L28319-L28332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28319-L28332)

```diff
-             constructor(II) {
-               this.type = II
-             }
-             static isSnowflake(II) {
-               return II.length >= this.MIN_SNOWFLAKE_LENGTH && /\d+/.test(II)
-             }
-             static isLobbyName(II, RI) {
-               const sI = RI.split("-"),
-                 WI = sI.slice(0, -1).join("-"),
-                 QI = sI[sI.length - 1];
-               return II === WI && this.isSnowflake(QI)
-             }
-             static getLobbyName(II, RI) {
-               return `${II}-${RI=RI.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
+             constructor(ss, ds) {
+               let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+               this.count = ss, this.storage = ds, this.random = xs, this.index = void 0;
+               const fs = ds.getItem(Ns);
+               "number" === typeof fs && Number.isInteger(fs) && fs >= 1 && fs <= ss ? this.index = fs : (null !== fs && console.warn(`Stored static server ${String(fs)} is not one of 1-${ss}; picking again`), this.index = 1 + Math.floor(xs() * ss), ds.setItem(Ns, this.index))
```

#### 1255. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28334-L28342` → after: `L28337-L28346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28337-L28346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28337-L28346) · [Before (L28334-L28342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28334-L28342)

```diff
-             static from(II) {
-               switch (II.type) {
-                 case QI.DM:
-                   return new eI(II);
-                 case QI.GUILD:
-                   return new gI(II);
-                 default:
-                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(II)}`)
-               }
+             async check(ss) {
+               if (1 === this.count) return;
+               if (null === await ws(ss)) return;
+               const ds = 1 + Math.floor(this.random() * (this.count - 1)),
+                 xs = ds >= this.index ? ds + 1 : ds;
+               this.storage.setItem(Ns, xs), await new Promise((ss => {
+                 setTimeout(ss, 3e3)
+               }));
+               const fs = await ws(ss);
+               null !== fs ? console.warn(`Static server ${this.index} failed its check twice (${fs}); static server ${xs} from the next page load`) : this.storage.setItem(Ns, this.index)
```

#### 1256. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28345-L28351` → after: `L28349-L28366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28349-L28366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28349-L28366) · [Before (L28345-L28351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28345-L28351)

```diff
-           TI.MIN_SNOWFLAKE_LENGTH = 16;
-           class eI extends TI {
-             constructor(II) {
-               super(II.type), this.channelId = void 0, this.channelName = void 0, this.channelId = II.channelId, this.channelName = II.channelName
-             }
-             static lobbyNameIsDm(II) {
-               return TI.isLobbyName(eI.DM_LOBBY_NAME_PREFIX, II)
+           async function ws(ss) {
+             const ds = await (0, qs.l)(`${ss}/version`, {
+               cache: "no-store"
+             }, 3e4, (async ss => ss.status));
+             return null === ds ? "no answer" : ds >= 200 && ds < 300 ? null : `HTTP ${ds}`
+           }
+           var Ls = xs(883);
+           const Vs = new class {
+             constructor() {
+               this.indexUrl = Xs.b.urls.index, this.staticUrl = (() => {
+                 if ((0, Bs.l)()) return "/no-cdn-static";
+                 const ss = new Ks((0, Bs.e)() ? 1 : 8, Es.i);
+                 console.log("Using static server index", ss.index);
+                 let ds = `https://static${ss.index}.bloxd.io`;
+                 return (0, Ys.isDiscordClient)() ? ds = `https://${Xs.b.discordDomain}/bloxd-static/${ss.index}` : (0, Bs.e)() && (ds = `https://static${ss.index}.preprod.bloxd.io`), (0, Ls.d)((() => {
+                   ss.check(ds)
+ ... (2 more added lines; see GitHub link above)
```

#### 1257. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28353-L28354` → after: `L28368-L28369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28368-L28369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28368-L28369) · [Before (L28353-L28354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28353-L28354)

```diff
-             getLobbyName() {
-               return TI.getLobbyName(eI.DM_LOBBY_NAME_PREFIX, this.channelId)
+             getSocialUrl(ss) {
+               return (0, Ys.isDiscordClient)() ? `https://${Xs.b.discordDomain}/social/${ss}` : (0, Gs.P)(ss)
```

#### 1258. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28356-L28357` → after: `L28371-L28387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28371-L28387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28371-L28387) · [Before (L28356-L28357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28356-L28357)

```diff
-             getLobbyPlayingString() {
-               return this.channelName
+             getServerWebSocketUrlFromServerUrl(ss) {
+               let ds = "";
+               if ((0, Ys.isDiscordClient)()) {
+                 const xs = function(ss) {
+                   if ((0, Bs.l)()) return "game";
+                   const ds = (0, rs.X)(ss);
+                   if (null === ds) return null;
+                   const {
+                     subDomain: xs,
+                     domain: fs
+                   } = ds;
+                   return `game/${fs}/${xs}`
+                 }(ss);
+                 if (null === xs) return console.error("Invalid gameServerUrl for Discord client:", ss), fs.c.error("Badly formatted IP. Please report this error on Discord.");
+                 ds = `wss://${Xs.b.discordDomain}/${xs}`
+               } else ds = `${Vs.wsUrlPrefix}${ss}`;
+ ... (1 more added lines; see GitHub link above)
```

#### 1259. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28359-L28364` → after: `L28389-L28390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28389-L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28389-L28390) · [Before (L28359-L28364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28359-L28364)

```diff
-             getSerialisableParams() {
-               return {
-                 type: QI.DM,
-                 channelId: this.channelId,
-                 channelName: this.channelName
-               }
+             getHttpUrlFromWebSocketUrl(ss) {
+               return ss.replace("wss://", "https://").replace("ws://", "http://")
```

#### 1260. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28367-L28368` → after: `L28393-L28403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28393-L28403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28393-L28403) · [Before (L28367-L28368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28367-L28368)

```diff
-           eI.DM_LOBBY_NAME_PREFIX = "discord-dm";
-           class gI extends TI {
+         }, , , , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             b: () => Es
+           });
+           var fs = xs(447),
+             Bs = xs(856),
+             Gs = xs(418),
+             Ys = xs(427);
+           const Xs = !1;
+           var rs = xs(803);
+           const Es = new class {
```

#### 1261. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28370` → after: `L28405-L28411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28405-L28411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28405-L28411) · [Before (L28370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28370)

```diff
-               super(II.type), this.guildId = void 0, this.guildName = void 0, this.guildId = II.guildId, this.guildName = II.guildName
+               this.vE = ss, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               const ds = this.getIndexUrl(),
+                 xs = this.getS3Url(ds);
+               this.urls = {
+                 index: ds,
+                 s3: xs
+               }
```

#### 1262. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28372-L28373` → after: `L28413-L28414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28413-L28414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28413-L28414) · [Before (L28372-L28373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28372-L28373)

```diff
-             static lobbyNameIsGuild(II) {
-               return TI.isLobbyName(gI.GUILD_LOBBY_NAME_PREFIX, II)
+             getClientEnvironment() {
+               return Xs ? fs.e.LOCAL : this.vE.isPreprod ? fs.e.PREPROD : fs.e.PRODUCTION
```

#### 1263. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28375-L28376` → after: `L28416-L28418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28416-L28418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28416-L28418) · [Before (L28375-L28376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28375-L28376)

```diff
-             getLobbyName() {
-               return TI.getLobbyName(gI.GUILD_LOBBY_NAME_PREFIX, this.guildId)
+             getIndexUrl() {
+               var ss;
+               return null !== (ss = this.vE.client) && void 0 !== ss && ss.isDiscord ? `https://${this.discordDomain}/index` : Ys.d ? "https://bloxd.io" : (0, Ys.l)() ? `http://${Gs.d.localDomain}:${Ys.h.indexServerPort}` : this.vE.urls.productionIndexUrl()
```

#### 1264. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28378-L28379` → after: `L28420-L28422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28420-L28422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28420-L28422) · [Before (L28378-L28379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28378-L28379)

```diff
-             getLobbyPlayingString() {
-               return `Discord Server: ${this.guildName}`
+             getS3Url(ss) {
+               var ds;
+               return null !== (ds = this.vE.client) && void 0 !== ds && ds.isDiscord ? `https://${this.discordDomain}/s3` : Xs && Gs.d.useLocalDatabase ? `${ss}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 1265. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28381-L28385` → after: `L28424-L28440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28424-L28440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28424-L28440) · [Before (L28381-L28385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28381-L28385)

```diff
-             getSerialisableParams() {
-               return {
-                 type: QI.GUILD,
-                 guildId: this.guildId,
-                 guildName: this.guildName
+             getDiscordClientId() {
+               if (Xs) {
+                 const ss = "REACT_APP_SECRET_DEV_DISCORD_CLIENT_ID",
+                   ds = {
+                     NODE_ENV: "production",
+                     PUBLIC_URL: "",
+                     WDS_SOCKET_HOST: void 0,
+                     WDS_SOCKET_PATH: void 0,
+                     WDS_SOCKET_PORT: void 0,
+                     FAST_REFRESH: !0,
+                     REACT_APP_DEV_URLS: "false"
+                   } [ss];
+                 if (ds) {
+                   if (null !== ds.match(/^\d{19}$/)) return ds;
+                   console.warn(`The ${ss} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${ss} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+ ... (1 more added lines; see GitHub link above)
```

#### 1266. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28388-L28395` → after: `L28444-L28456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28444-L28456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28444-L28456) · [Before (L28388-L28395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28388-L28395)

```diff
-           }
-           gI.GUILD_LOBBY_NAME_PREFIX = "discord-guild";
-           const MI = {
-             [WI.e.LOCAL]: "http://localhost:3000/auth-callback/discord",
-             [WI.e.PREPROD]: "https://preprod.bloxd.io/auth-callback/discord",
-             [WI.e.PRODUCTION]: "https://bloxd.io/auth-callback/discord"
-           }
-         }, , , , , (II, RI, sI) => {
+             getDiscordEmojiId() {
+               return Xs ? "1329514793236955187" : "1329515631804022864"
+             }
+           }({
+             isPreprod: (0, Ys.e)(),
+             client: {
+               isDiscord: (0, rs.isDiscordClient)()
+             },
+             urls: {
+               productionIndexUrl: () => window.location.origin
+             }
+           })
+         }, , , , , , , , , (ss, ds, xs) => {
```

#### 1267. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28397` → after: `L28458-L28460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28458-L28460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28458-L28460) · [Before (L28397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28397)

```diff
-             c: () => eI,
+             d: () => qs,
+             e: () => Gs,
+             f: () => Es,
```

#### 1268. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28399-L28404` → after: `L28462-L28466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28462-L28466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28462-L28466) · [Before (L28399-L28404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28399-L28404)

```diff
-             j: () => lI,
-             k: () => gI,
-             o: () => MI,
-             s: () => OI,
-             w: () => QI,
-             y: () => TI
+             h: () => rs,
+             l: () => Ns,
+             p: () => Ks,
+             t: () => Ys,
+             v: () => Xs
```

#### 1269. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28406` → after: `L28468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28468) · [Before (L28406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28406)

```diff
-           const WI = /^[1-9][0-9]{0,15}$/;
+           const fs = new WeakMap;
```

#### 1270. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28408-L28409` → after: `L28470-L28471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28470-L28471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28470-L28471) · [Before (L28408-L28409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28408-L28409)

```diff
-           function QI(II) {
-             return WI.test(II)
+           function Bs(ss, ds) {
+             ss.signal.aborted || fs.set(ss.signal, ds), ss.abort(ds)
```

#### 1271. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28414` → after: `L28475-L28479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28475-L28479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28475-L28479) · [Before (L28414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28414)

```diff
-             return II.normalize("NFC").replace(/\[[^\]]*\]/g, " ").split(/[\s_-]+/u).map((II => II.replace(/[^\p{L}\p{M}\p{N}]/gu, ""))).filter((II => II.length > 0)).join("-")
+             var ds;
+             const xs = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.reason) && void 0 !== ds ? ds : ss && fs.get(ss);
+             if (void 0 !== xs && null !== xs) return xs;
+             const Bs = new DOMException("signal is aborted without reason", "AbortError");
+             return null !== ss && void 0 !== ss && ss.aborted && fs.set(ss, Bs), Bs
```

#### 1272. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28418-L28423` → after: `L28483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28483) · [Before (L28418-L28423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28418-L28423)

```diff
-             const RI = eI(II);
-             return RI.length >= TI ? RI : null
-           }
- 
-           function MI(II, RI, sI) {
-             return sI ? `/${II}/${RI}/${encodeURIComponent(sI)}` : `/${II}/${RI}`
+             if (null !== ss && void 0 !== ss && ss.aborted) throw Gs(ss)
```

#### 1273. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28426-L28427` → after: `L28486-L28491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28486-L28491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28486-L28491) · [Before (L28426-L28427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28426-L28427)

```diff
-           function OI(II, RI, sI) {
-             return RI === sI.urlId && II !== sI.path ? sI.path : null
+           function Xs(ss) {
+             if ("function" === typeof AbortSignal.timeout) return AbortSignal.timeout(ss);
+             const ds = new AbortController;
+             return setTimeout((() => {
+               Bs(ds, new DOMException("signal timed out", "TimeoutError"))
+             }), ss), ds.signal
```

#### 1274. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28431-L28432` → after: `L28495-L28504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28495-L28504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28495-L28504) · [Before (L28431-L28432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28431-L28432)

```diff
-             var RI;
-             return II.urlId ? MI("player", II.urlId, null !== (RI = gI(II.name)) && void 0 !== RI ? RI : II.name) : `/player/${encodeURIComponent(II.name)}`
+             if ("function" === typeof AbortSignal.any) return AbortSignal.any(ss);
+             const ds = new AbortController,
+               xs = ss.find((ss => ss.aborted));
+             if (void 0 !== xs) return Bs(ds, Gs(xs)), ds.signal;
+             const fs = xs => {
+               for (const ds of ss) ds.removeEventListener("abort", fs);
+               Bs(ds, Gs(xs.target))
+             };
+             for (const Bs of ss) Bs.addEventListener("abort", fs);
+             return ds.signal
```

#### 1275. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28437-L28440` → after: `L28507-L28533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28507-L28533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28507-L28533) · [Before (L28437-L28440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28437-L28440)

```diff
-           function zI(II) {
-             var RI;
-             const sI = null === (RI = AI.exec(II)) || void 0 === RI ? void 0 : RI[1];
-             if (void 0 === sI) {
+           function Es(ss, ds) {
+             const xs = new AbortController,
+               fs = () => {
+                 xs.abort()
+               },
+               Bs = setTimeout(fs, ss);
+             return null !== ds && void 0 !== ds && ds.aborted && fs(), null === ds || void 0 === ds || ds.addEventListener("abort", fs, {
+               once: !0
+             }), {
+               signal: xs.signal,
+               clear: () => {
+                 clearTimeout(Bs), null === ds || void 0 === ds || ds.removeEventListener("abort", fs)
+               }
+             }
+           }
+           class qs {
+ ... (11 more added lines; see GitHub link above)
```

#### 1276. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28442-L28445` → after: `L28535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28535) · [Before (L28442-L28445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28442-L28445)

```diff
-               const RI = null === (WI = cI.exec(II)) || void 0 === WI ? void 0 : WI[1];
-               return void 0 !== RI && QI(RI) ? {
-                 urlId: RI
-               } : null
+               null === (ss = this.outer) || void 0 === ss || ss.removeEventListener("abort", this.onOuterAbort)
```

#### 1277. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28447` → after: `L28537-L28542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28537-L28542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28537-L28542) · [Before (L28447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28447)

```diff
-             let TI;
+           }
+           async function Ns(ss, ds, xs, fs) {
+             const Bs = new AbortController,
+               Gs = setTimeout((() => {
+                 Bs.abort()
+               }), xs);
```

#### 1278. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28449` → after: `L28544-L28547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28544-L28547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28544-L28547) · [Before (L28449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28449)

```diff
-               TI = decodeURIComponent(sI)
+               return await fs(await fetch(ss, {
+                 ...ds,
+                 signal: Bs.signal
+               }))
```

#### 1279. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28457` → after: `L28554-L28567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28554-L28567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28554-L28567) · [Before (L28457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28457)

```diff
-         }, , (II, RI, sI) => {
+           async function Ks(ss, ds) {
+             let xs;
+             const fs = new Promise((ss => {
+               xs = setTimeout((() => {
+                 ss(null)
+               }), ds)
+             }));
+             try {
+               return await Promise.race([ss, fs])
+             } finally {
+               clearTimeout(xs)
+             }
+           }
+         }, , , , , , , , , (ss, ds, xs) => {
```

#### 1280. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28468-L28470` → after: `L28571-L28573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28571-L28573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28571-L28573) · [Before (L28468-L28470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28468-L28470)

```diff
-             j: () => lI,
-             m: () => TI,
-             o: () => AI,
+             k: () => zs,
+             n: () => Ls,
+             r: () => Vs,
```

#### 1281. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28472-L28475` → after: `L28575-L28586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28575-L28586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28575-L28586) · [Before (L28472-L28475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28472-L28475)

```diff
-             t: () => kI,
-             u: () => WI,
-             y: () => QI,
-             z: () => EI
+             v: () => Zs,
+             z: () => gs,
+             A: () => Cs,
+             E: () => vs,
+             I: () => Ws,
+             M: () => Hs,
+             P: () => Rs,
+             T: () => bs,
+             U: () => Us,
+             X: () => cs,
+             Y: () => Ts,
+             Z: () => As
```

#### 1282. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28477-L28481` → after: `L28588-L28619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28588-L28619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28588-L28619) · [Before (L28477-L28481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28477-L28481)

```diff
-           const WI = "engineFishingWaitingFish",
-             QI = "engineFurnaceSmoke";
-           let TI = function(II) {
-             return II[II.CANT_WALK_THROUGH = 0] = "CANT_WALK_THROUGH", II[II.CAN_WALK_THROUGH = 1] = "CAN_WALK_THROUGH", II[II.DEFAULT_WALK_THROUGH = 2] = "DEFAULT_WALK_THROUGH", II
-           }({});
+           var fs = xs(1461),
+             Bs = xs(427),
+             Gs = xs(744),
+             Ys = xs(418);
+           const Xs = new Set(["AMONG", "APRON", "BANAL", "BASS", "CANAL", "CHORE", "DRAPE", "ESSEX", "GRAPE", "KNOB", "LASS", "MASS", "PARSE", "PASS", "SASS", "SCRAP", "SCUM", "SHORE", "SNOB", "SPOON"]),
+             rs = new Map([
+               ["A", "4"],
+               ["B", "8"],
+               ["E", "3"],
+               ["G", "69"],
+               ["I", "1"],
+               ["L", "1"],
+               ["O", "0"],
+               ["S", "5"],
+               ["T", "7"],
+               ["Z", "2"]
+ ... (16 more added lines; see GitHub link above)
```

#### 1283. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28484-L28489` → after: `L28622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28622) · [Before (L28484-L28489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28484-L28489)

```diff
-             return Array.from({
-               length: 10
-             }, ((RI, sI) => {
-               var WI;
-               return null !== (WI = null === II || void 0 === II ? void 0 : II[sI]) && void 0 !== WI ? WI : ""
-             }))
+             return !(0, Gs.P)(ss) && Date.now() - ss < Ls
```

#### 1284. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28491-L28503` → after: `L28624-L28653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28624-L28653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28624-L28653) · [Before (L28491-L28503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28491-L28503)

```diff
-           let gI = function(II) {
-             return II[II.TouchDownLong = 0] = "TouchDownLong", II[II.TouchShort = 1] = "TouchShort", II[II.DownFirePrimary = 2] = "DownFirePrimary", II[II.UpFirePrimary = 3] = "UpFirePrimary", II[II.DownFireSecondary = 4] = "DownFireSecondary", II[II.UpFireSecondary = 5] = "UpFir … [truncated]
-           }({});
-           const MI = ["skin", "hat", "head", "eyebrows", "eyes", "back", "body", "legs", "shoes", "cape", "nameColour", "profileEffect", "emote", "pet", "aura", "hands"],
-             OI = ["skin", "eyes", "eyebrows", "head", "hat"],
-             lI = 6,
-             AI = ["development", "npc", "default", "superRank", "y2k", "spring", "astro", "highSociety", "bee", "medieval", "halloween2026", "christmas2026", "y2kAlice", "y2kRoy", "y2kEla", "y2kTilly", "springHarry", "springGnome", "springPoppy", "springDaisy", "astroZara", "astr … [truncated]
-           let cI = function(II) {
-             return II[II.Bunnyhop = 0] = "Bunnyhop", II[II.BounceRedMushroom = 1] = "BounceRedMushroom", II[II.BounceBrownMushroom = 2] = "BounceBrownMushroom", II[II.BunnyhopBounce = 3] = "BunnyhopBounce", II[II.JumpPad = 4] = "JumpPad", II
-           }({});
-           const zI = "index.js",
-             JI = "index.ts",
-             qI = 10,
+           const Fs = Object.values(Bs.h.socialServerPorts);
+           if (new Set(Fs).size !== Fs.length) throw new Error("Duplicate Social Server ports detected. Please use unique ports for each Social Server in socialServers.");
+           const is = 100,
+             Os = 100,
+             ps = 200;
+ 
+           function us(ss) {
+             return (0, ws.b)(ss) ? ps : Os
+           }
+ 
+           function gs(ss) {
+             return es(ss)
+           }
+ 
+           function es(ss) {
+             const ds = Object.keys(Bs.h.socialServerPorts).map((ss => Number(ss)));
+ ... (14 more added lines; see GitHub link above)
```

#### 1285. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28505-L28507` → after: `L28655-L28684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28655-L28684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28655-L28684) · [Before (L28505-L28507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28505-L28507)

```diff
-             wI = -1e5,
-             EI = -100,
-             kI = ["Spawn Block (Yellow)", "Spawn Block (White)", "Spawn Block (Red)", "Spawn Block (Purple)", "Spawn Block (Pink)", "Spawn Block (Orange)", "Spawn Block (Magenta)", "Spawn Block (Lime)", "Spawn Block (Light Gray)", "Spawn Block (Light Blue)", "Spawn Block (Green)" … [truncated]
+             Us = 4100;
+ 
+           function Ts(ss) {
+             return ss.replace(/[^0-9a-zA-Z]/g, "").toUpperCase()
+           }
+           const ys = 3,
+             Zs = 6,
+             Cs = "socialBar:profanePartyCode";
+ 
+           function As(ss) {
+             const ds = [];
+             if ((0, Gs.P)(ss)) return ds.push("Party Code is empty"), ds;
+             ss.length < ys && ds.push("Party Code is too short, must be at least 3 digits long"), ss.length > Zs && ds.push("Party Code is too long, must be at most 6 digits long"), ss.match(/^[0-9A-Z]+$/) || ds.push("Party Code must only contain uppercase alphanumeric characters … [truncated]
+             const xs = Number.parseInt(ss[0], 36);
+             return Object.keys(Bs.h.socialServerPorts).includes(String(xs)) || ds.push("First digit of Party Code must be valid Social Server index"), 0 === ds.length && Ks(ss) && ds.push(Cs), ds
+           }
+ ... (14 more added lines; see GitHub link above)
```

#### 1286. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28585-L28587` → after: `L28774-L28776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28774-L28776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28774-L28776) · [Before (L28585-L28587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28585-L28587)

```diff
-             b: () => MI,
-             e: () => cI,
-             g: () => zI
+             d: () => rs,
+             h: () => Ks,
+             i: () => ws
```

#### 1287. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28589` → after: `L28778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28778) · [Before (L28589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28589)

```diff
-           var WI = sI(37),
+           var fs = xs(23),
```

#### 1288. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28591` → after: `L28780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28780) · [Before (L28591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28591)

```diff
-             TI = sI(43),
+             Gs = xs(31),
```

#### 1289. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28593` → after: `L28782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28782) · [Before (L28593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28593)

```diff
-             gI = sI(1532);
+             Xs = xs(1484);
```

#### 1290. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28605-L28606` → after: `L28794-L28795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28794-L28795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28794-L28795) · [Before (L28605-L28606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28605-L28606)

```diff
-                 sI = TI.j.getItem(lI);
-               if ((0, eI.L)(sI) || RI.push(sI), "undefined" !== typeof navigator) {
+                 xs = Gs.i.getItem(qs);
+               if ((0, Ys.P)(xs) || ds.push(xs), "undefined" !== typeof navigator) {
```

#### 1291. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28612` → after: `L28801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28801) · [Before (L28612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28612)

```diff
-               const WI = null !== (II = this.getBestLanguageCodeFromCandidates(RI)) && void 0 !== II ? II : MI.ENGLISH;
+               const fs = null !== (ss = this.getBestLanguageCodeFromCandidates(ds)) && void 0 !== ss ? ss : rs.ENGLISH;
```

#### 1292. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28620` → after: `L28809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28809) · [Before (L28620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28620)

```diff
-               null !== RI ? this.setCurrentLanguageCode(RI) : console.error(`Failed set language: could not infer language from "${II}"`)
+               null !== ds ? this.setCurrentLanguageCode(ds) : console.error(`Failed set language: could not infer language from "${ss}"`)
```

#### 1293. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28623` → after: `L28812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28812) · [Before (L28623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28623)

```diff
-               II !== this.currentLanguageCode && (this.currentLanguageCode = II, TI.j.setItem(lI, II), "undefined" !== typeof document && (document.documentElement.lang = II), OI.emit("languageCodeUpdated", II))
+               ss !== this.currentLanguageCode && (this.currentLanguageCode = ss, Gs.i.setItem(qs, ss), "undefined" !== typeof document && (document.documentElement.lang = ss), Es.emit("languageCodeUpdated", ss))
```

#### 1294. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28650` → after: `L28839-L29298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28839-L29298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L28839-L29298) · [Before (L28650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28650)

```diff
-           const HI = ["b", 5, 0, 1, "i", 115, "a", "j", 184, 149, 8, 255, "length", 64, "d", "e", "undefined", void 0, 3, 2, 63, 6, "fromCodePoint", 7, 12, "push", 207, 141, 78, 91, "f", 8191, 88, 13, 14, 4, 113, 77, 161, "c", 244, 42, 135, 17, 18, 100, "h", 9, "g", 199];
+           const Rs = ["b", 0, 1, "h", 44, 152, "i", 7, 130, 62, 4, 8, 255, "length", "c", "d", "a", "undefined", void 0, 2, 3, 223, 63, 6, "fromCodePoint", 12, "push", 56, 129, 127, !1, !0, 28, 9, 91, "e", 238, 8191, 88, 13, 14, 33554432, 67108864, 94, null, 60, 112];
+ 
+           function Ss(...ss) {
+             return ss[Rs[13]] = Rs[2], typeof is !== Rs[17] && is ? (new is).decode(new Os(ss[Rs[1]])) : typeof ps !== Rs[17] && ps ? ps.from(ss[Rs[1]]).toString("utf-8") : es(ss[Rs[1]])
+           }
+ 
+           function bs() {}
+           if (Ws(Ls = {}, Vs = ["?j2zG1#<Isad:*l]Jr&)t13;8Y;r%~q;Gca", "bW6r/FU.i6!T>XYT@zi&ZM~*289J(#7]];Ri$Xl", '>yyeNw_j#8O`a=";B0~rq"$)YL$g1,fEq7tZn0PJ&Xk"l&i#])rZ3ecTZ|7', 'U,M%!o]sLY_C}XV#~j$)Kkq"E|', '^_m"~C&VHk6qgIO$gJ/R=4ojxLpteK:pSK!H<SnV^ke{)G', 'k|xR+Ux.FW]`d,b2>rD&e= … [truncated]
+               Ws(ss[Rs[13]] = Rs[1], ss[Rs[16]] = [function() {
+                 return globalThis
+               }, function() {
+                 return global
+               }, function() {
+                 return window
+               }, function() {
+                 return new Function("return this")()
+ ... (444 more added lines; see GitHub link above)
```

#### 1295. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28652-L28654` → after: `L29300-L29305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29300-L29305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29300-L29305) · [Before (L28652-L28654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28652-L28654)

```diff
-           function pI(...II) {
-             return II[HI[12]] = HI[3], typeof wI !== HI[16] && wI ? (new wI).decode(new EI(II[HI[2]])) : typeof kI !== HI[16] && kI ? kI.from(II[HI[2]]).toString("utf-8") : SI(II[HI[2]])
-           }
+                     function Fs(ss) {
+                       var ds, xs = Array(ss.length >> Ks[19]);
+                       for (ds = Ks[1]; ds < xs.length; ds++) xs[ds] = Ks[1];
+                       for (ds = Ks[1]; ds < ss.length * Ks[3]; ds += Ks[3]) xs[ds >> Ks[36]] |= (ss.charCodeAt(ds / Ks[3]) & Ks[11]) << Ks[81] - ds % Ks[80];
+                       return xs
+                     }
```

#### 1296. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28656-L28696` → after: `L29307-L29311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29307-L29311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29307-L29311) · [Before (L28656-L28696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28656-L28696)

```diff
-           function vI() {}
-           KI(JI = {}, qI = ["0PGwmGdzh](Nj+`pL_|<<aL", "*o+<8GGY6l3B)kx", "9B57L2JH7H$zk+|K.EFX<370ASbWv>J{axEj$30{vS4zOK]@", "0yyXx9H=z*M", "YSauX*>:a5m`)XU@lrn7/5fzB{[rz", ']AZO#wFlO|"Up"SsD#sXFa{$5~@1WX}X??|B8YE4#{', "6P*;TMj7Q|Wz!_J{W}!XENAF", "I5`4>7Iz", "N]sq!!w(p5/Z0?vy]`b … [truncated]
-             KI(II[HI[12]] = HI[2], II[HI[6]] = [function() {
-               return globalThis
-             }, function() {
-               return global
-             }, function() {
-               return window
-             }, function() {
-               return new Function("return this")()
-             }], II[HI[3]] = HI[17], II[HI[13]] = []);
-             try {
-               KI(II[HI[3]] = Object, II[HI[13]][HI[25]]("".__proto__.constructor.name))
-             } catch (qI) {}
-             II: for (II[HI[14]] = HI[2]; II[HI[14]] < II[HI[6]][HI[12]]; II[HI[14]]++) try {
-               for (II[HI[3]] = II[HI[6]][II[HI[14]]](), II[HI[15]] = HI[2]; II[HI[15]] < II[HI[13]][HI[12]]; II[HI[15]]++)
- ... (25 more removed lines; see GitHub link above)
+                     function is(ss) {
+                       var ds, xs = "";
+                       for (ds = Ks[1]; ds < ss.length * Ks[80]; ds += Ks[3]) xs += String.fromCharCode(ss[ds >> Ks[36]] >>> Ks[81] - ds % Ks[80] & Ks[11]);
+                       return xs
+                     }
```

#### 1297. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28698-L28722` → after: `L29313-L29314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29313-L29314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29313-L29314) · [Before (L28698-L28722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28698-L28722)

```diff
-             function dI(...II) {
-               return II[HI[12]] = HI[3], typeof JI[II[HI[2]]] === HI[16] ? JI[II[HI[2]]] = rI(qI[II[HI[2]]]) : JI[II[HI[2]]]
-             }
-             const jI = window[dI(HI[36])];
-             window[dI(HI[36])] = function() {
-               if (function(...II) {
-                   return II[HI[12]] = HI[3], typeof JI[II[HI[2]]] === HI[16] ? JI[II[HI[2]]] = function(...II) {
-                     for (KI(II[HI[12]] = HI[3], II[HI[40]] = 'viAGVch[<Jxj]Y!Tb0pN8UyP}=q|og"m2~F*^Es.9RQI%)3?&LwlDer/,k({OSHZW1t>zK@B4+n#XuC$a_5fM7`;6d:', II[HI[0]] = "" + (II[HI[2]] || ""), II[HI[39]] = II[HI[0]].length, II[HI[42]] = [], II[HI[37]] = HI[2], II[-HI[37]] = HI[2], … [truncated]
-                       if (II[HI[4]] = II[HI[40]].indexOf(II[HI[0]][II[HI[38]]]), II[HI[4]] !== -HI[3])
-                         if (II[HI[41]] < HI[2]) II[HI[41]] = II[HI[4]];
-                         else {
-                           KI(II[HI[41]] += II[HI[4]] * HI[29], II[HI[37]] |= II[HI[41]] << II[-HI[37]], II[-HI[37]] += (II[HI[41]] & HI[31]) > HI[32] ? HI[33] : HI[34]);
-                           do {
-                             KI(II[HI[42]].push(II[HI[37]] & HI[11]), II[HI[37]] >>= HI[10], II[-HI[37]] -= HI[10])
-                           } while (II[-HI[37]] > HI[23]);
-                           II[HI[41]] = -HI[3]
- ... (9 more removed lines; see GitHub link above)
+                     function Os(...ss) {
+                       return ss[Ks[12]] = Ks[19], ss[Ks[1]] >>> ss[Ks[2]] | ss[Ks[1]] << Ks[80] - ss[Ks[2]]
```

#### 1298. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28739-L28741` → after: `L29317-L29319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29317-L29319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29317-L29319) · [Before (L28739-L28741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28739-L28741)

```diff
-                 function RI(...RI) {
-                   return RI[HI[12]] = HI[3], typeof JI[RI[HI[2]]] === HI[16] ? JI[RI[HI[2]]] = II(qI[RI[HI[2]]]) : JI[RI[HI[2]]]
-                 }
+                     function us(...ss) {
+                       return ss[Ks[12]] = Ks[19], ss[Ks[1]] >>> ss[Ks[2]]
+                     }
```

#### 1299. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28743-L28749` → after: `L29321-L29322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29321-L29322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29321-L29322) · [Before (L28743-L28749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28743-L28749)

```diff
-                 function sI(...II) {
-                   KI(II[HI[12]] = HI[2], II[HI[0]] = function(II) {
-                     var RI, sI, WI, QI, TI, eI, gI = HI[2];
-                     for (KI(RI = {}, sI = HI[2], WI = HI[2], QI = HI[2], TI = II.length), eI = HI[2]; eI < TI; eI++) {
-                       var MI;
-                       for (KI(RI = {}, sI = HI[2], WI = HI[3]), MI = eI + HI[3]; MI < TI; MI++) II[eI].x !== II[MI].x || II[eI].y !== II[MI].y ? (RI[QI = II[eI].y === II[MI].y ? Number.MAX_SAFE_INTEGER : (II[eI].x - II[MI].x) / (II[eI].y - II[MI].y)] || (RI[QI] = HI[2]), KI(RI[QI … [truncated]
-                       KI(sI += WI, gI = Math.max(gI, sI))
+                     function gs(ss, ds, xs) {
+                       return ss & ds ^ ~ss & xs
```

#### 1300. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28760-L28771` → after: `L29325-L29327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29325-L29327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29325-L29327) · [Before (L28760-L28771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28760-L28771)

```diff
-           function KI() {
-             KI = function() {}
-           }
-         }, , , , , , , (II, RI, sI) => {
-           let WI, QI, TI;
-           sI.d(RI, {
-             d: () => TI,
-             f: () => WI,
-             g: () => QI
-           }), (() => {
-             var II, RI, sI, eI, gI, MI, OI, lI, AI;
-             const cI = [0, 1, 8, 255, "length", "c", 2, "e", "b", "f", "undefined", void 0, "d", "a", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, 53, !1, 5, 4, "v2", !0, 78, "i", 83, 147, 10, 34, 124, 127, 128, "h", 136, "g", 173, 179, 155, 125, 126, "ty", 132 … [truncated]
+                     function es(...ss) {
+                       return ss[Ks[12]] = Ks[4], ss[Ks[1]] & ss[Ks[2]] ^ ss[Ks[1]] & ss[Ks[19]] ^ ss[Ks[2]] & ss[Ks[19]]
+                     }
```

#### 1301. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28773-L28775` → after: `L29329-L29331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29329-L29331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29329-L29331) · [Before (L28773-L28775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28773-L28775)

```diff
-             function zI(...II) {
-               return II[cI[4]] = cI[1], typeof eI !== cI[10] && eI ? (new eI).decode(new gI(II[cI[0]])) : typeof MI !== cI[10] && MI ? MI.from(II[cI[0]]).toString("utf-8") : AI(II[cI[0]])
-             }
+                     function Rs(...ss) {
+                       return ss[Ks[12]] = Ks[2], Os(ss[Ks[1]], Ks[19]) ^ Os(ss[Ks[1]], Ks[33]) ^ Os(ss[Ks[1]], 22)
+                     }
```

#### 1302. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28777-L28819` → after: `L29333-L29334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29333-L29334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29333-L29334) · [Before (L28777-L28819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28777-L28819)

```diff
-             function JI() {}
-             wI(II = {}, RI = [".;+#SE,nx.PzIvl_ZC/>i`R7", "kj%&49fEu8hzZhy>)VT#C$q,h)&ZrJBLEJDN|AI2:;FP|`{LvEQ;!:z7", "W8T&.i.u*;v.ev}LD8h1;E[6EJ;i[7Ql6aA>z", "K8]#Htb395J^[7fOU#_%`ApL%G)OwX`qsh6;", '[),jK{kza.]g|`zpK<nN]Znn*+A>iv5qAbV#9:"}ub>BYXH%sh^@lBl*bLen*', "5<a!/sj*", "Wh& … [truncated]
-               wI(II[cI[4]] = cI[0], II[cI[8]] = [function() {
-                 return globalThis
-               }, function() {
-                 return global
-               }, function() {
-                 return window
-               }, function() {
-                 return new Function("return this")()
-               }], II[cI[5]] = cI[11], II[cI[6]] = []);
-               try {
-                 wI(II[cI[5]] = Object, II[cI[6]][cI[19]]("".__proto__.constructor.name))
-               } catch (RI) {}
-               II: for (II[cI[7]] = cI[0]; II[cI[7]] < II[cI[8]][cI[4]]; II[cI[7]]++) try {
-                 for (II[cI[5]] = II[cI[8]][II[cI[7]]](), II[cI[9]] = cI[0]; II[cI[9]] < II[cI[6]][cI[4]]; II[cI[9]]++)
- ... (27 more removed lines; see GitHub link above)
+                     function Ss(...ss) {
+                       return ss[Ks[12]] = Ks[2], Os(ss[Ks[1]], Ks[21]) ^ Os(ss[Ks[1]], 11) ^ Os(ss[Ks[1]], Ks[82])
```

#### 1303. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28864-L28866` → after: `L29337-L29339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29337-L29339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29337-L29339) · [Before (L28864-L28866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28864-L28866)

```diff
-               function kI(...sI) {
-                 return sI[cI[4]] = cI[1], typeof II[sI[cI[0]]] === cI[10] ? II[sI[cI[0]]] = EI(RI[sI[cI[0]]]) : II[sI[cI[0]]]
-               }
+                     function bs(...ss) {
+                       return ss[Ks[12]] = Ks[2], Os(ss[Ks[1]], Ks[23]) ^ Os(ss[Ks[1]], Ks[78]) ^ us(ss[Ks[1]], Ks[4])
+                     }
```

#### 1304. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28882-L28891` → after: `L29342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29342) · [Before (L28882-L28891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28882-L28891)

```diff
-                       for (wI(II[cI[4]] = cI[1], II[cI[13]] = '<YEDqmlLonTfF5&BW.6}`e7uAG1Pas+O!z3]#>J~(N*UcQ@){gt:C$rIhy0Xi^MK;%S[x,?Rbd=vpk2wj984_"H|ZV/', II[cI[8]] = "" + (II[cI[0]] || ""), II[cI[5]] = II[cI[8]].length, II[cI[29]] = [], II[cI[7]] = cI[0], II[cI[15]] = cI[0], I … [truncated]
-                         if (II[-cI[42]] = II[cI[13]].indexOf(II[cI[8]][II[cI[41]]]), II[-cI[42]] !== -cI[1])
-                           if (II[cI[43]] < cI[0]) II[cI[43]] = II[-cI[42]];
-                           else {
-                             wI(II[cI[43]] += II[-cI[42]] * cI[20], II[cI[7]] |= II[cI[43]] << II[cI[15]], II[cI[15]] += (II[cI[43]] & cI[21]) > cI[22] ? cI[23] : cI[24]);
-                             do {
-                               wI(II[cI[29]].push(II[cI[7]] & cI[3]), II[cI[7]] >>= cI[2], II[cI[15]] -= cI[2])
-                             } while (II[cI[15]] > cI[17]);
-                             II[cI[43]] = -cI[1]
-                           } return II[cI[43]] > -cI[1] && II[cI[29]].push((II[cI[7]] | II[cI[43]] << II[cI[15]]) & cI[3]), zI(II[cI[29]])
+                       return ss[Ks[12]] = Ks[2], Os(ss[Ks[1]], 17) ^ Os(ss[Ks[1]], Ks[27]) ^ us(ss[Ks[1]], Ks[83])
```

#### 1305. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28895` → after: `L29346-L29351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29346-L29351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29346-L29351) · [Before (L28895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28895)

```diff
-                       return sI[cI[4]] = cI[1], typeof II[sI[cI[0]]] === cI[10] ? II[sI[cI[0]]] = WI(RI[sI[cI[0]]]) : II[sI[cI[0]]]
+                       var ds, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, ws, Ls;
+                       for (ps(ss[Ks[12]] = Ks[19], ss[Ks[19]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ss[Ks[0]] = new Array(Ks[84])), ps(ss[Ks[1]][ss[Ks[2]] >> Ks[36]] |= Ks[44] << Ks[81] - ss[Ks[2]] % Ks[80], … [truncated]
+                         for (ps(ds = ss[Ks[19]][Ks[1]], fs = ss[Ks[19]][Ks[2]], Bs = ss[Ks[19]][Ks[19]], Gs = ss[Ks[19]][Ks[4]], Ys = ss[Ks[19]][Ks[10]], Xs = ss[Ks[19]][Ks[36]], rs = ss[Ks[19]][Ks[21]], Es = ss[Ks[19]][Ks[23]]), Ns = Ks[1]; Ns < Ks[84]; Ns++) ps(Ns < Ks[63] ? ss … [truncated]
+                         ps(ss[Ks[19]][Ks[1]] = Hs(ds, ss[Ks[19]][Ks[1]]), ss[Ks[19]][Ks[2]] = Hs(fs, ss[Ks[19]][Ks[2]]), ss[Ks[19]][Ks[19]] = Hs(Bs, ss[Ks[19]][Ks[19]]), ss[Ks[19]][Ks[4]] = Hs(Gs, ss[Ks[19]][Ks[4]]), ss[Ks[19]][Ks[10]] = Hs(Ys, ss[Ks[19]][Ks[10]]), ss[Ks[19]][Ks[ … [truncated]
+                       }
+                       return ss[Ks[19]]
```

#### 1306. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28898-L28905` → after: `L29354-L29364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29354-L29364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29354-L29364) · [Before (L28898-L28905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28898-L28905)

```diff
-                     function TI() {
-                       console.log((function(...II) {
-                         for (wI(II[cI[4]] = cI[1], II[cI[1]] = cI[0], II[-cI[45]] = {}, II[cI[25]] = cI[0], II[-cI[46]] = cI[0], II[cI[28]] = cI[0], II[-cI[44]] = II[cI[0]].length), II[cI[17]] = cI[0]; II[cI[17]] < II[-cI[44]]; II[cI[17]]++) {
-                           for (wI(II[-cI[45]] = {}, II[cI[25]] = cI[0], II[-cI[46]] = cI[1]), II[cI[2]] = II[cI[17]] + cI[1]; II[cI[2]] < II[-cI[44]]; II[cI[2]]++) II[cI[0]][II[cI[17]]].x !== II[cI[0]][II[cI[2]]].x || II[cI[0]][II[cI[17]]].y !== II[cI[0]][II[cI[2]]].y ? (II[cI[0] … [truncated]
-                           wI(II[cI[25]] += II[-cI[46]], II[cI[1]] = Math.max(II[cI[1]], II[cI[25]]))
-                         }
-                         return II[cI[1]]
-                       }))
+                     function Hs(ss, ds) {
+                       var xs = (ss & Ks[85]) + (ds & Ks[85]);
+                       return (ss >> Ks[63]) + (ds >> Ks[63]) + (xs >> Ks[63]) << Ks[63] | xs & Ks[85]
+                     }
+                     return ps(xs[Ks[12]] = Ks[1], xs[Ks[5]] = Ks[1], xs[Ks[72]] = ""), xs[Ks[26]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, - … [truncated]
+                       hex: fs,
+                       b64: Gs,
+                       any: Ys,
+                       hex_hmac: Bs,
+                       b64_hmac: Gs,
+                       any_hmac: Ys
```

#### 1307. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28907` → after: `L29366-L29417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29366-L29417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29366-L29417) · [Before (L28907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28907)

```diff
-                     QI(129) + "K" in JI && TI(), qI = "v6"
+                   }(), console.log(xs[Ks[82]]))
+                 }(), Rs),
+                 [gs(Ks[99])]: (...xs) => {
+                   if (xs[Ks[12]] = Ks[2], gs(151) + "z" in Fs && function(...ss) {
+                       ps(ss[Ks[12]] = Ks[1], ss[Ks[9]] = function(...ss) {
+                         for (ps(ss[Ks[12]] = Ks[2], ss[Ks[87]] = ss[Ks[1]].length, ss[Ks[19]] = [], ss[Ks[4]] = Ks[1]), ss[-Ks[86]] = Ks[1]; ss[-Ks[86]] < ss[Ks[87]]; ss[-Ks[86]]++) ss[Ks[19]].push(ss[-Ks[86]] !== Ks[1] && ss[Ks[1]][ss[-Ks[86]]] > ss[Ks[1]][ss[-Ks[86]] - Ks[2]] ? … [truncated]
+                         for (ss[Ks[88]] = ss[Ks[87]] - Ks[2]; ss[Ks[88]] >= Ks[1]; ss[Ks[88]]--) ss[Ks[88]] !== ss[Ks[87]] - Ks[2] && ss[Ks[1]][ss[Ks[88]]] > ss[Ks[1]][ss[Ks[88]] + Ks[2]] && (ss[Ks[19]][ss[Ks[88]]] = Math.max(ss[Ks[19]][ss[Ks[88]]], ss[Ks[19]][ss[Ks[88]] + Ks[2]] … [truncated]
+                         return ss[Ks[4]]
+                       }, console.log(ss[Ks[9]]))
+                     }(), is === Ks[43]) {
+                     gs(152) in Fs && (module.exports = async (xs = (...xs) => {
+                       throw xs[Ks[12]] = Ks[1], new Error(function(...xs) {
+                         if (xs[Ks[12]] = Ks[2], typeof ss[xs[Ks[1]]] === Ks[14]) return ss[xs[Ks[1]]] = function(...ss) {
+                           for (ps(ss[Ks[12]] = Ks[2], ss[Ks[2]] = 'TC@3l^`xwd(yKh"$M/*{SjG8X=s~)p2W+6Jv<9_YD>7[0i|BQO;A#Ra5f,F&ec?bq1!N]z:H4EIP%}knguLVUomZtr.', ss[Ks[0]] = "" + (ss[Ks[1]] || ""), ss[Ks[4]] = ss[Ks[0]].length, ss[-Ks[89]] = [], ss[Ks[36]] = Ks[1], ss[Ks[9]] = Ks[ … [truncated]
+                             if (ss[-Ks[90]] = ss[Ks[2]].indexOf(ss[Ks[0]][ss[Ks[3]]]), ss[-Ks[90]] !== -Ks[2])
+                               if (ss[Ks[7]] < Ks[1]) ss[Ks[7]] = ss[-Ks[90]];
+ ... (36 more added lines; see GitHub link above)
```

#### 1308. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28909` → after: `L29419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29419) · [Before (L28909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28909)

```diff
-                   xI = sI
+                   Rs = xs[Ks[1]]
```

#### 1309. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28911` → after: `L29421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29421) · [Before (L28911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28911)

```diff
-                 [kI(cI[55]) + kI(cI[56])]: cI[31]
+                 [gs(Ks[103]) + gs(Ks[104])]: Ks[47]
```

#### 1310. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28913-L28923` → after: `L29423-L29462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29423-L29462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29423-L29462) · [Before (L28913-L28923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28913-L28923)

```diff
-               let SI = window[kI(cI[50])];
-               Object[kI(cI[47]) + kI(cI[48]) + cI[49]](window, kI(cI[50]), {
-                 [kI(cI[39])]: () => SI,
-                 [kI(cI[40])]: (...sI) => {
-                   if (sI[cI[4]] = cI[1], qI === cI[30]) {
-                     function WI(II) {
-                       var RI, sI, WI, QI, TI, eI, gI;
-                       for (wI(RI = "" + (II || ""), sI = RI.length, WI = [], QI = cI[0], TI = cI[0], eI = -cI[1]), gI = cI[0]; gI < sI; gI++) {
-                         var MI = '5FmSu=/.kGoh(cA+|x6?Br]s;8Ei93&vdf~!I)el$P}Tyn:ZO*%`X"H@J1K^>w4pz[0jC{RQ2DU_V#YgN7,Wat<bqLM'.indexOf(RI[gI]);
-                         if (MI !== -cI[1])
-                           if (eI < cI[0]) eI = MI;
+               let Ss = window[gs(Ks[48])];
+               Object[gs(Ks[93]) + gs(Ks[69]) + Ks[94]](window, gs(Ks[48]), {
+                 [gs(Ks[95])]: (...ss) => (ss[Ks[12]] = Ks[1], gs(161) in Fs && function(...ss) {
+                   function ds(...ss) {
+                     return ss[Ks[12]] = Ks[2], ss[Ks[1]][Ks[2]] * Ks[97] + (ss[Ks[1]][Ks[1]] < Ks[1] ? Ks[96] | ss[Ks[1]][Ks[1]] : ss[Ks[1]][Ks[1]])
+                   }
+ 
+                   function xs(...ss) {
+                     switch (ss[Ks[12]] = Ks[2], ((ss[Ks[1]] & Ks[96]) !== Ks[1]) * Ks[2] + (ss[Ks[1]] < Ks[1]) * Ks[19]) {
+                       case Ks[1]:
+                         return [ss[Ks[1]] % Ks[96], Math.trunc(ss[Ks[1]] / Ks[97])];
+                       case Ks[2]:
+                         return [ss[Ks[1]] % Ks[96] - Ks[96], Math.trunc(ss[Ks[1]] / Ks[97]) + Ks[2]];
+                       case Ks[19]:
+                         return [((ss[Ks[1]] + Ks[96]) % Ks[96] + Ks[96]) % Ks[96], Math.round(ss[Ks[1]] / Ks[97])];
+                       case Ks[4]:
+ ... (24 more added lines; see GitHub link above)
```

#### 1311. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28925` → after: `L29464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29464) · [Before (L28925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28925)

```diff
-                             wI(eI += MI * cI[20], QI |= eI << TI, TI += (eI & cI[21]) > cI[22] ? cI[23] : cI[24]);
+                             ps(ss[-Ks[24]] += ss[Ks[102]] * Ks[30], ss[Ks[8]] |= ss[-Ks[24]] << ss[Ks[7]], ss[Ks[7]] += (ss[-Ks[24]] & Ks[31]) > Ks[32] ? Ks[33] : Ks[34]);
```

#### 1312. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28927-L28932` → after: `L29466-L29469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29466-L29469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29466-L29469) · [Before (L28927-L28932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28927-L28932)

```diff
-                               wI(WI.push(QI & cI[3]), QI >>= cI[2], TI -= cI[2])
-                             } while (TI > cI[17]);
-                             eI = -cI[1]
-                           }
-                       }
-                       return eI > -cI[1] && WI.push((QI | eI << TI) & cI[3]), zI(WI)
+                               ps(ss[Ks[10]].push(ss[Ks[8]] & Ks[11]), ss[Ks[8]] >>= Ks[3], ss[Ks[7]] -= Ks[3])
+                             } while (ss[Ks[7]] > Ks[23]);
+                             ss[-Ks[24]] = -Ks[2]
+                           } return ss[-Ks[24]] > -Ks[2] && ss[Ks[10]].push((ss[Ks[8]] | ss[-Ks[24]] << ss[Ks[7]]) & Ks[11]), Ls(ss[Ks[10]])
```

#### 1313. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28936` → after: `L29473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L29473) · [Before (L28936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L28936)

```diff
-                       return sI[cI[4]] = cI[1], typeof II[sI[cI[0]]] === cI[10] ? II[sI[cI[0]]] = WI(RI[sI[cI[0]]]) : II[sI[cI[0]]]
+                       return xs[Ks[12]] = Ks[2], typeof ss[xs[Ks[1]]] === Ks[14] ? ss[xs[Ks[1]]] = fs(ds[xs[Ks[1]]]) : ss[xs[Ks[1]]]
```
