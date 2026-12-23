# Changed — Bundle Modifications Report (Part 022 / 099)

- **Updated at**: `2026-12-24T01:04 JST`
- **Part**: `22 / 99` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/147.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/147.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39)

#### 4. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L240-L253` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L60) · [Before (L240-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L240-L253)

```diff
-       let {
-         allowed: mk,
-         notAllowed: Gk
-       } = kk;
-       return (0, Hk.jsxs)("ul", {
-         className: "PolicyList",
-         children: [mk.map((kk => (0, Hk.jsx)(Jk, {
-           textKey: kk,
-           allowed: !0
-         }, kk))), Gk.map((kk => (0, Hk.jsx)(Jk, {
-           textKey: kk,
-           allowed: !1
-         }, kk)))]
-       })
+       return "ownTooFew" === VV.kind && 0 === VV.owned && VV.delegated > 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L259` → after: `L64-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L64-L71) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L259)

```diff
-       f: () => gk
+       f: () => fV,
+       i: () => kV,
+       j: () => lV
+     })
+   },
+   10060: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => rV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L261-L286` → after: `L73-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L73-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L73-L94) · [Before (L261-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L261-L286)

```diff
-     var Qk = Gk(68),
-       hk = Gk(3931),
-       ck = Gk(1424),
-       xk = Gk(7941),
-       Hk = Gk(1807),
-       Jk = Gk(1762),
-       dk = Gk(1913),
-       Zk = Gk(7970),
-       jk = Gk(7973),
-       Mk = Gk(1322);
-     const nk = hk.G.map((kk => `worldBuilder:publishingPolicy_${kk}`)),
-       ek = Object.keys(hk.I).map((kk => `worldBuilder:publishingPolicy_${kk}`));
- 
-     function Xk(kk) {
-       let {
-         onScrolledToEnd: mk
- ... (10 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(10066),
+       lV = FV(10068),
+       fV = FV(10076),
+       KV = FV(10078),
+       yV = FV(7623),
+       IV = FV(1565),
+       dV = FV(1897),
+       XV = FV(1988),
+       MV = FV(10083),
+       LV = FV(1979),
+       jV = FV(10036),
+       RV = FV(1472),
+       eV = FV(4886),
+       gV = FV(10091),
+       YV = FV(10094),
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L290` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L98-L100) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L290)

```diff
-         onAnswer: mk
+         noneSold: GV,
+         startOnCores: FV,
+         loadingLevels: kV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L336-L348` → after: `L104-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L104-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L104-L134) · [Before (L336-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L336-L348)

```diff
-       } = (0, ck.F)(), [mk, Gk] = (0, Qk.useState)(!1);
-       return (0, Mk.jsxs)(Mk.Fragment, {
-         children: [(0, Mk.jsxs)(dk.ab, {
-           className: "PublishingPolicyLink",
-           onClick: () => {
-             Gk(!0)
-           },
-           children: [(0, Mk.jsx)(Hk.c, {
-             name: "shield-halved"
-           }), " ", kk("worldBuilder:publishingPolicy")]
-         }), mk && (0, Mk.jsx)(Jk.i, {
-           close: () => {
-             Gk(!1)
+       } = (0, IV.D)(), {
+         plans: lV,
+         loadFailed: KV,
+         retry: yV,
+         purchaseUnderWay: dV,
+         subscribeHeld: MV,
+         notice: LV,
+         subscribePlan: jV
+       } = (0, fV.e)(tV.c);
+       return KV ? (0, AV.jsx)(qV.h, {
+         retry: yV
+       }) : 0 === (null === lV || void 0 === lV ? void 0 : lV.length) ? GV : null === lV && 0 === kV.length ? null === GV ? null : (0, AV.jsx)("div", {
+         className: "MemberCoresPageMessage",
+         children: (0, AV.jsx)(XV.c, {})
+       }) : (0, AV.jsxs)("section", {
+         className: "MemberCoresSection",
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L350-L457` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L136-L139) · [Before (L350-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L350-L457)

```diff
-           exitButton: !0,
-           className: "PublishingPolicyPopup",
-           title: "worldBuilder:publishingPolicy",
-           children: (0, Mk.jsx)(Xk, {})
-         })]
-       })
-     }
-   },
-   7939: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Xk,
-       f: () => Uk,
-       g: () => lk
-     });
-     Gk(68);
-     var Qk = Gk(1291),
- ... (92 more removed lines; see GitHub link above)
+           startOnCores: FV,
+           onChoose: VV => {
+             jV(VV, "memberCores")
+           }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L465-L468` → after: `L153-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L153-L156) · [Before (L465-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L465-L468)

```diff
-         schematicData: Qk,
-         updateSchematicData: hk,
-         publishFormEnabled: Zk,
-         formEnabled: nk
+         management: GV,
+         renewalMoves: FV,
+         ownedCores: iV,
+         delegations: KV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L471-L621` → after: `L159-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L159-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L159-L181) · [Before (L471-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L471-L621)

```diff
-         t: Uk
-       } = (0, jk.F)(), lk = !Zk, pk = {
-         tpRequests: {
-           isEnabled: () => !Qk.disableTpRequests,
-           pT: kk => hk("disableTpRequests", !kk)
-         },
-         spawnProtection: {
-           isEnabled: () => !Qk.disableSpawnProtection,
-           pT: kk => hk("disableSpawnProtection", !kk)
-         },
-         spawnReset: {
-           isEnabled: () => !!Qk.enableSpawnReset,
-           pT: kk => hk("enableSpawnReset", kk)
-         },
-         smpMarketplace: {
-           isEnabled: () => !!Qk.enableSmpMarketplace,
- ... (135 more removed lines; see GitHub link above)
+         t: yV,
+         selectedLanguage: dV
+       } = (0, IV.D)(), [XV, MV] = (0, kV.useState)(!1), {
+         plans: LV,
+         loadFailed: jV,
+         retry: RV
+       } = (0, fV.e)(tV.c), {
+         subscription: eV,
+         levels: gV,
+         movingTo: YV
+       } = FV, {
+         busy: wV,
+         change: oV
+       } = GV, OV = VV => (0, DV.d)(dV.code, VV, eV.info.currentPeriodEnd), TV = null === LV ? null : (0, lV.d)(LV, gV), UV = gV.every((VV => VV < iV)), JV = eV.actions.planChangedToday;
+       return (0, AV.jsxs)("section", {
+         className: "MemberCoresSection",
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L623-L626` → after: `L183-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L183-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L183-L193) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L623-L626)

```diff
-               children: (0, ek.jsx)(Jk.k, {
-                 checked: Qk.hideLobbyCode,
-                 setChecked: kk => hk("hideLobbyCode", kk),
-                 disabled: lk
+               analyticsClick: {
+                 id: "store.member_cores_renewal",
+                 value: "keep"
+               },
+               onClick: () => {
+                 oV({
+                   changeAtRenewalTo: null
+                 })
+               },
+               children: yV("memberCores:keepPlan", {
+                 cores: (0, cV.G)(iV)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L630-L638` → after: `L197-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L197-L204) · [Before (L630-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L630-L638)

```diff
-         }), (0, ek.jsx)(Xk, {
-           icon: "layer-group",
-           title: Uk("worldBuilder:pluginsSection"),
-           disabled: !nk,
-           children: (0, ek.jsx)(Mk.e, {
-             callbacks: pk,
-             disabled: lk,
-             advancedMode: !0,
-             hideWrapper: !0
+         }), !XV && gV.length > 0 && 0 !== (null === TV || void 0 === TV ? void 0 : TV.length) && (0, AV.jsx)(mV.c, {
+           className: "MemberCoresRenewalLink",
+           disabled: wV || JV,
+           onClick: () => {
+             MV(!0)
+           },
+           children: UV ? yV("memberCores:moveDown") : yV("memberCores:changeAtRenewal", {
+             date: OV("memberCores:changeAtRenewal")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L640-L869` → after: `L206-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L206-L212) · [Before (L640-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L640-L869)

```diff
-         })]
-       })
-     }
-   },
-   7932: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       j: () => gm,
-       e: () => Um,
-       i: () => Xm,
-       n: () => lm
-     });
-     var Qk = Gk(68),
-       hk = Gk(1757),
-       ck = Gk(1913),
-       xk = Gk(2214),
-       Hk = Gk(1424),
- ... (214 more removed lines; see GitHub link above)
+         }), XV && jV && (0, AV.jsx)(qV.h, {
+           retry: RV
+         }), XV && !jV && (0, AV.jsx)(qV.d, {
+           plans: TV,
+           loadingLevels: gV,
+           actionLabel: () => yV("memberCores:moveOn", {
+             date: OV("memberCores:moveOn")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L871-L874` → after: `L214-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L214-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L214-L219) · [Before (L871-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L871-L874)

```diff
-           placeholderText: Mk("thumbnail:thumbnailName"),
-           defaultValue: lk,
-           onValueChange: kk => {
-             pk(kk)
+           busy: wV,
+           notice: null,
+           closed: JV,
+           analyticsClick: {
+             id: "store.member_cores_renewal",
+             value: "move"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L876-L919` → after: `L221-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L221-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L221-L244) · [Before (L876-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L876-L919)

```diff
-           maxLength: jk.e
-         }), Gm && (0, Ok.jsx)("div", {
-           className: "ThumbnailUploadError",
-           children: Mk("thumbnail:nameRequired", {
-             min: jk.f,
-             max: jk.e
-           })
-         }), (0, Ok.jsxs)("label", {
-           className: "ThumbnailUploadCheckbox",
-           children: [(0, Ok.jsx)(Rk.d, {
-             checked: qk,
-             onChange: kk => {
-               Pk(kk.target.checked)
-             }
-           }), Mk("thumbnail:setAsThumbnailOnceApproved")]
-         }), bk && (0, Ok.jsx)("div", {
- ... (28 more removed lines; see GitHub link above)
+           quiet: !0,
+           startOnCores: Math.max(...gV),
+           onChoose: VV => {
+             oV({
+               changeAtRenewalTo: VV.pkg.productId
+             }, (() => async function(VV, GV, FV, kV, iV) {
+               const lV = (0, cV.G)(VV.cores),
+                 fV = (0, cV.G)(GV),
+                 KV = FV.length > 0,
+                 yV = 1 === FV.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
+                 dV = (0, aV.d)(((VV, GV) => (0, IV.A)(kV, VV, GV)), VV.pkg, "long");
+               return !0 === await BV.NotificationProvider.showPromptPopup({
+                 title: "memberCores:moveTitle",
+                 subtitle: KV ? yV : "memberCores:moveKeeps",
+                 textOpts: {
+                   title: {
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L921-L922` → after: `L246-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L246-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L246-L254) · [Before (L921-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L921-L922)

```diff
-                     key: "thumbnail:failedToUploadImage",
-                     reportCode: Gk
+                     owned: fV,
+                     cores: lV,
+                     price: dV
+                   },
+                   confirmText: {
+                     cores: lV
+                   },
+                   cancelText: {
+                     cores: fV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1022-L1158` → after: `L257-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L257-L267) · [Before (L1022-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1022-L1158)

```diff
-                 onThumbnailReady: async (kk, mk, Gk) => {
-                   await ck(kk, mk, Gk), nk(!0), qk.current = setTimeout(hk, Wk)
-                 }
-               })]
-             }), (0, Ok.jsxs)("div", {
-               className: "ThumbnailUploadPolicy",
-               children: [(0, Ok.jsx)("h3", {
-                 className: "ThumbnailUploadPolicyTitle",
-                 children: xk("thumbnail:uploadPolicy")
-               }), (0, Ok.jsx)(ik.d, {
-                 allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
-                 notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
-               }), (0, Ok.jsxs)("label", {
-                 className: Xk()("ThumbnailUploadCheckbox Policy", {
-                   ValidationError: gk && !ek
-                 }),
- ... (121 more removed lines; see GitHub link above)
+                 confirmText: "memberCores:moveConfirm",
+                 confirmTooltip: "",
+                 cancelText: "memberCores:keepPlan",
+                 cancelTooltip: "",
+                 tone: KV ? "destructive" : "neutral",
+                 unlockPointerKey: "memberCoresRenewalMove"
+               }).getResult()
+             }(VV, iV, (0, pV.d)(KV, VV.cores), dV.code, eV.info.currentPeriodEnd))).then((VV => {
+               MV(VV)
+             }))
+           }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1166-L1169` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L277) · [Before (L1166-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1166-L1169)

```diff
-         rejected: {
-           thumbnail: Gk,
-           rejection: Qk
-         }
+         whereToLook: FV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1173-L1208` → after: `L281-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L281-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L281-L294) · [Before (L1173-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1173-L1208)

```diff
-       } = (0, Hk.F)(), ck = null !== (mk = (0, yk.e)(fk, Qk.policyId)) && void 0 !== mk ? mk : fk["custom-game-bad-thumbnail"], xk = new Date(Qk.at).toLocaleDateString();
-       return (0, Ok.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, Ok.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== Gk.preview && (0, Ok.jsx)("img", {
-             src: Gk.preview,
-             alt: Gk.name
-           }), null === Gk.preview && (0, Ok.jsx)(Zk.c, {
-             name: "image-slash"
-           })]
-         }), (0, Ok.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
-           children: [(0, Ok.jsx)("div", {
-             className: "RejectedThumbnailName",
-             children: Gk.name
- ... (20 more removed lines; see GitHub link above)
+       } = (0, IV.D)(), iV = null !== (GV = (0, wV.e)()) && void 0 !== GV ? GV : [];
+       return 0 !== iV.length || FV ? (0, AV.jsxs)("section", {
+         className: "MemberCoresSection",
+         children: [0 === iV.length && (0, AV.jsx)("div", {
+           className: "MemberCoresNote",
+           children: kV("memberCores:emptyNote")
+         }), iV.length > 0 && (0, AV.jsxs)(AV.Fragment, {
+           children: [(0, AV.jsx)("h2", {
+             className: "MemberCoresSectionTitle",
+             children: kV("memberCores:storePitch")
+           }), (0, AV.jsx)(gV.b, {
+             games: iV,
+             layout: "page",
+             analyticsValue: "page_game"
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1211-L1224` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L297) · [Before (L1211-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1211-L1224)

```diff
-       })
-     }
-     var km = Gk(1439);
- 
-     function mm(kk) {
-       return null !== kk.preview ? kk.preview : kk.approved ? `${km.clientSideServerUrls.s3Url}/${(0,Uk.i)(kk.id)}` : null
-     }
- 
-     function Gm(kk) {
-       return null !== kk.pendingKey ? {
-         pendingKey: kk.pendingKey
-       } : {
-         thumbnailId: kk.id
-       }
+       }) : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1227-L1234` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L300-L301) · [Before (L1227-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1227-L1234)

```diff
-     function Qm(kk) {
-       var mk, Gk;
-       let {
-         schematicData: xk,
-         updateSchematicData: dk,
-         publishFormEnabled: jk,
-         onClose: Mk
-       } = kk;
+     function rV() {
+       var VV, GV, FV, gV, tV;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1237-L1238` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L304) · [Before (L1237-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1237-L1238)

```diff
-       } = (0, Hk.F)(), {
-         userContext: ek,
+       } = (0, IV.D)(), {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1240-L1336` → after: `L306-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L306-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L306-L323) · [Before (L1240-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1240-L1336)

```diff
-       } = (0, pk.b)(), Ck = (0, lk.b)(), [Rk, Pk] = (0, Qk.useState)([]), [Lk, ik] = (0, Qk.useState)([]), [Ik, Tk] = (0, Qk.useState)(!0), [vk, Sk] = (0, Qk.useState)(!1), [uk, Dk] = (0, Qk.useState)(null !== (mk = xk.customThumbnailId) && void 0 !== mk ? mk : null), [ak, wk] =  … [truncated]
- 
-       function Nk(kk, mk) {
-         tk.current && (clearTimeout(tk.current), tk.current = null), wk(kk), null !== kk && mk && (tk.current = setTimeout((() => {
-           wk(null), tk.current = null
-         }), 5e3))
-       }(0, Qk.useEffect)((() => () => {
-         clearTimeout(bk.current), clearTimeout(tk.current)
-       }), []);
-       const Wk = (0, Qk.useCallback)((() => {
-         Tk(!0), gk.b.getOwnedThumbnails(ek).then((kk => {
-           const mk = [],
-             Gk = [];
-           for (const Qk of kk.thumbnails) Qk.rejection ? mk.push({
-             thumbnail: Qk,
-             rejection: Qk.rejection
- ... (81 more removed lines; see GitHub link above)
+       } = (0, RV.e)(), {
+         data: pV,
+         failed: aV
+       } = (0, iV.j)(), BV = (0, KV.h)(lV.i, !0), mV = (0, fV.k)(BV), DV = (0, fV.g)(BV), CV = (0, EV.e)(), rV = (0, jV.e)(null !== (VV = null === CV || void 0 === CV ? void 0 : CV.gamePath) && void 0 !== VV ? VV : null), [ZV, WV] = (0, kV.useState)(!1), vV = null !== (GV = null = … [truncated]
+         className: "MemberCoresPageMessage",
+         children: (0, AV.jsx)("div", {
+           className: "MemberCoresPageMessageText",
+           children: qV("memberCores:noCores")
+         })
+       });
+       return (0, AV.jsxs)("div", {
+         className: "MemberCoresPage",
+         children: [(0, AV.jsx)("div", {
+           className: "MemberCoresPageBackground",
+           children: (0, AV.jsx)("div", {
+             className: "MemberCoresPageBackgroundTexture",
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1338-L1354` → after: `L325-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L325-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L325-L373) · [Before (L1338-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1338-L1354)

```diff
-           }), (0, Ok.jsxs)("div", {
-             className: "ThumbnailGrid",
-             children: [(0, Ok.jsxs)(zk.c, {
-               level: 3,
-               surface: "raised",
-               className: Xk()("ThumbnailGridItem ThumbnailGridItemDefault", {
-                 ThumbnailGridItemSelected: null === uk
-               }),
-               onClick: () => fk(null),
-               children: [(0, Ok.jsx)(qk.d, {
-                 game: {
-                   schematicId: xk.schematicId,
-                   imageBlurhash: xk.imageBlurhash
-                 }
-               }), (0, Ok.jsx)("div", {
-                 className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
- ... (1 more removed lines; see GitHub link above)
+           })
+         }), (0, AV.jsx)("div", {
+           className: "MemberCoresPageHeader",
+           children: (0, AV.jsx)(LV.c, {
+             onClick: rV,
+             children: null === CV ? qV("general:back") : qV("memberCores:backToGame", {
+               game: CV.gameName
+             })
+           })
+         }), (0, AV.jsxs)("div", {
+           className: "MemberCoresPageBody",
+           children: [(0, AV.jsx)("h1", {
+             className: "MemberCoresPageTitle FullyFancyText",
+             children: qV("memberCores:title")
+           }), xV && (0, AV.jsx)("div", {
+             className: "MemberCoresPageMessage",
+ ... (33 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1356-L1367` → after: `L375-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L375-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L375-L381) · [Before (L1356-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1356-L1367)

```diff
-             }), Ik && (0, Ok.jsx)(Jk.b, {}), Rk.map((kk => {
-               var mk;
-               const Gk = mm(kk);
-               return (0, Ok.jsxs)(zk.c, {
-                 level: 3,
-                 surface: "raised",
-                 className: Xk()("ThumbnailGridItem", {
-                   ThumbnailGridItemSelected: kk.approved && uk === kk.id,
-                   ThumbnailGridItemPending: !kk.approved
-                 }),
-                 onClick: () => {
-                   kk.approved && fk(kk.id)
+             }), NV && (0, AV.jsxs)("div", {
+               className: "MemberCoresReturn",
+               children: [(0, AV.jsx)(LV.h, {
+                 className: "MemberCoresButton MemberCoresReturnToJoin",
+                 analyticsClick: {
+                   id: "creator_purchase.back_to_join",
+                   value: CV.sku
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1369-L1446` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L383-L385) · [Before (L1369-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1369-L1446)

```diff
-                 children: [null !== Gk && (0, Ok.jsx)("img", {
-                   src: Gk,
-                   alt: kk.name
-                 }), (0, Ok.jsx)(ck.S, {
-                   className: "ThumbnailDeleteButton",
-                   onClick: mk => async function(kk, mk) {
-                     kk.stopPropagation();
-                     const Gk = await hk.NotificationProvider.showCustomPopup({
-                         body: kk => (0, Ok.jsx)(Ak, {
-                           imageUrl: mm(mk),
-                           thumbnailName: mk.name,
-                           onClose: mk => {
-                             mk && (Bk.current = !0), kk()
-                           }
-                         }),
-                         middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
- ... (62 more removed lines; see GitHub link above)
+                 onClick: rV,
+                 children: qV("memberCores:backToGame", {
+                   game: CV.gameName
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1452-L1453` → after: `L388-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L388-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L388-L391) · [Before (L1452-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1452-L1453)

```diff
-                 className: "ThumbnailGridItemLabel",
-                 children: nk("thumbnail:uploadThumbnail")
+                 className: "MemberCoresNote",
+                 children: qV("memberCores:joinOnReturn", {
+                   membership: CV.membership
+                 })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1460-L1641` → after: `L431-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L431-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L431-L436) · [Before (L1460-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1460-L1641)

```diff
-     var hm = Gk(3021),
-       cm = Gk(8023),
-       xm = Gk(8032),
-       Hm = Gk(8039);
- 
-     function Jm(kk) {
-       let {
-         schematicData: mk,
-         setTexturePack: Gk,
-         initializeTexturePack: hk,
-         publishFormEnabled: ck
-       } = kk;
-       const {
-         t: xk
-       } = (0, Hk.F)(), [Jk, dk] = (0, Qk.useState)(null), [Zk, jk] = (0, Qk.useState)(null), [Mk, nk] = (0, Qk.useState)(!1), ek = (0, lk.b)(), Uk = ck && !Mk, gk = mk.customTexturePackKey;
- 
- ... (166 more removed lines; see GitHub link above)
+   },
+   10120: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => iV
+     });
+     var kV = FV(1565);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1643-L1679` → after: `L438-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L438-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L438-L447) · [Before (L1643-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1643-L1679)

```diff
-     function Um(kk) {
-       let {
-         editor: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, Hk.F)(), {
-         schematicData: Qk,
-         formEnabled: hk,
-         hasUnsavedChanges: xk,
-         publishSuspendedUntil: jk
-       } = mk, Mk = (0, Lk.h)(), nk = !0 === Qk.gamePublished ? jk : null, ek = hk && xk && null === nk;
-       return (0, Ok.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== nk && (0, Ok.jsx)("div", {
-           className: "SchematicPageFooterNotice",
- ... (21 more removed lines; see GitHub link above)
+     function iV(VV, GV, FV) {
+       const iV = (0, kV.p)(VV, GV),
+         lV = FV.map((VV => {
+           let {
+             membershipName: GV,
+             game: FV
+           } = VV;
+           return null === FV ? GV : (0, kV.A)(iV, "memberCores:membershipInGame", {
+             membership: GV,
+             game: FV.name
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1681-L1750` → after: `L449-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L449-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L449-L452) · [Before (L1681-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1681-L1750)

```diff
-         })]
-       })
-     }
- 
-     function gm(kk) {
-       let {
-         schematic: mk,
-         onSchematicUpdate: Gk,
-         onClose: hk,
-         inSourceWorld: xk,
-         presetGameCategory: Jk
-       } = kk;
-       const {
-         t: dk
-       } = (0, Hk.F)();
- 
- ... (54 more removed lines; see GitHub link above)
+         }));
+       return new Intl.ListFormat(iV, {
+         type: "conjunction"
+       }).format(lV)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1753` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L455) · [Before (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1753)

```diff
-   7957: (kk, mk, Gk) => {
+   7988: (VV, GV, FV) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1757-L1758` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L459) · [Before (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1757-L1758)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(1414),
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1760-L1768` → after: `L461-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L461-L467) · [Before (L1760-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1760-L1768)

```diff
-       xk = Gk(1424),
-       Hk = Gk(1807),
-       Jk = Gk(1913),
-       dk = Gk(1770),
-       Zk = Gk(1922),
-       jk = Gk(7965),
-       Mk = Gk(1762),
-       nk = Gk(7982),
-       ek = Gk(1322);
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1772-L1774` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L471) · [Before (L1772-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1772-L1774)

```diff
-         editor: mk,
-         className: Gk,
-         publishRefusal: hk = null
+         game: GV
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1776-L1785` → after: `L473-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L473-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L473-L476) · [Before (L1776-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1776-L1785)

```diff
-       const {
-         t: Xk
-       } = (0, xk.F)(), {
-         schematicData: Uk,
-         formEnabled: gk,
-         publishFormEnabled: lk,
-         publishSuspendedUntil: pk
-       } = mk, qk = !gk || !lk, Ck = (0, nk.h)(), [Rk, Pk] = (0, Qk.useState)(!1), Lk = () => {
-         Pk(!1)
-       };
+       const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
+         LV = void 0 !== MV.blurhash;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1787-L1797` → after: `L478-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L478-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L478-L483) · [Before (L1787-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1787-L1797)

```diff
-         className: ck()("PublishButtonContainer", Gk),
-         children: [mk.canEditSourceWorld && (0, ek.jsxs)(Jk.d, {
-           onClick: mk.editSourceWorld,
-           disabled: !gk,
-           children: [(0, ek.jsx)(Hk.c, {
-             name: "edit"
-           }), " ", Xk("worldBuilder:editSourceWorld")]
-         }), !Uk.gamePublished && (0, ek.jsx)(dk.h, {
-           tooltipInner: (0, ek.jsx)("div", {
-             className: "PublishButtonTooltip",
-             children: null !== hk && void 0 !== hk ? hk : Xk("worldBuilder:publishAsGameDescription")
+         className: "SchematicImageContainer",
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
+           loaderType: "Secondary"
+         }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
+           className: iV()("SchematicImage", dV.h, {
+             SchematicImageFadeIn: MV.fadeIn && !LV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1799-L1809` → after: `L485-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L485-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L485-L492) · [Before (L1799-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1799-L1809)

```diff
-           children: (0, ek.jsxs)(Jk.k, {
-             onClick: () => {
-               if (!0 !== Uk.isStarterAutoExport) return mk.saveSchematic(!0);
-               Pk(!0)
-             },
-             disabled: qk || null !== hk || null !== pk,
-             children: [(0, ek.jsx)(Hk.c, {
-               name: "rocket-launch"
-             }), " ", Xk("worldBuilder:publishAsGame"), " ", (0, ek.jsx)(Hk.c, {
-               name: "info-circle"
-             })]
+           style: (0, dV.g)(MV),
+           children: (0, XV.jsx)(dV.d, {
+             image: MV
+           })
+         }), MV.failed && (0, XV.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, XV.jsx)(lV.e, {
+             name: "face-dizzy"
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1851-L1877` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L498) · [Before (L1851-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1851-L1877)

```diff
-   8023: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => xk,
-       g: () => ck
-     });
-     var Qk = Gk(1439),
-       hk = Gk(1958);
-     async function ck(kk, mk) {
-       try {
-         return await hk.b.getGame(kk, mk, !0)
-       } catch (Gk) {
-         if ((0, hk.f)(Gk)) throw Gk;
-         return console.error("Failed to get game, asking again", Gk), await hk.b.getGame(kk, mk, !0)
-       }
-     }
-     async function xk(kk) {
- ... (11 more removed lines; see GitHub link above)
+   10038: (VV, GV, FV) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1879-L1881` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L500) · [Before (L1879-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1879-L1881)

```diff
-       c: () => Hk,
-       f: () => Jk,
-       h: () => dk
+       d: () => KV
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1883-L1928` → after: `L502-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L502-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L502-L505) · [Before (L1883-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1883-L1928)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1958),
-       ck = Gk(1424),
-       xk = Gk(1355);
- 
-     function Hk() {
-       let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: mk
-       } = (0, xk.b)(), [Gk, ck] = (0, Qk.useState)((() => ({
-         loading: kk && mk.isLoggedIn(),
-         eligibility: null
-       })));
-       if ((0, Qk.useEffect)((() => {
-           if (!kk || !mk.isLoggedIn()) return void ck({
-             loading: !1,
- ... (30 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(2645),
+       fV = FV(1422);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1931-L1938` → after: `L508-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L508-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L508-L513) · [Before (L1931-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1931-L1938)

```diff
-       const {
-         t: kk,
-         selectedLanguage: mk
-       } = (0, ck.F)();
-       return (Gk, Qk) => kk(Gk, {
-         date: (0, ck.e)(mk.code, Gk, Qk, {
-           dateStyle: "medium",
-           timeStyle: "short"
+       const VV = (0, iV.o)();
+       (0, kV.useEffect)((() => {
+         lV.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), fV.f.close({
+           gameState: "landingPage"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L1940-L2107` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L515) · [Before (L1940-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L1940-L2107)

```diff
-       })
-     }
- 
-     function dk() {
-       const {
-         t: kk,
-         selectedLanguage: mk
-       } = (0, ck.F)();
-       return Gk => {
-         const Qk = "worldBuilder:publishSuspended";
-         return kk(Qk, {
-           date: (0, ck.e)(mk.code, Qk, Gk, {
-             dateStyle: "medium",
-             timeStyle: "short",
-             timeZone: "UTC"
-           })
- ... (152 more removed lines; see GitHub link above)
+       }), [VV.key])
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2110` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L518) · [Before (L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L2110)

```diff
-   7970: (kk, mk, Gk) => {
+   10036: (VV, GV, FV) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2112` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L520) · [Before (L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L2112)

```diff
-       c: () => Jk
+       e: () => yV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2114-L2118` → after: `L522-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L522-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L522-L526) · [Before (L2114-L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L2114-L2118)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
-       ck = Gk.n(hk),
-       xk = Gk(7014),
-       Hk = Gk(1322);
+     var kV = FV(797),
+       iV = FV(2043),
+       lV = FV(7053),
+       fV = FV(10038),
+       KV = FV(1472);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2120-L2127` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L528-L530) · [Before (L2120-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L2120-L2127)

```diff
-     function Jk(kk) {
-       let {
-         children: mk,
-         className: Gk,
-         padDefaultFocus: hk = !1,
-         onScrolledToEnd: Jk
-       } = kk;
-       const dk = (0, Qk.useRef)(null),
+     function yV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+       const GV = (0, iV.useNavigatePreserveSearch)(),
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2129-L2142` → after: `L532-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L532-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L532-L541) · [Before (L2129-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L2129-L2142)

```diff
-           after: Zk
-         } = (0, xk.d)(dk, "y");
-       return (0, Qk.useEffect)((() => {
-         Zk || null === Jk || void 0 === Jk || Jk()
-       }), [Zk, Jk]), (0, Hk.jsx)("div", {
-         ref: dk,
-         className: ck()("ScrollToEndText", Gk, {
-           ScrollToEndTextMoreBelow: Zk
-         }),
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         "data-pad-default-focus": hk || void 0,
-         children: mk
-       })
+           userContext: FV
+         } = (0, KV.e)();
+       (0, fV.d)();
+       const yV = () => {
+         const lV = (0, iV.getPreviousLocation)();
+         null !== VV ? GV(lV === VV ? -1 : VV) : null === lV || lV.startsWith("/play") ? GV((0, kV.h)({
+           name: FV.getPlayerName()
+         })) : GV(-1)
+       };
+       return (0, lV.e)(yV), yV
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2144-L2145` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/147.js#L543) · [Before (L2144-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/147.js#L2144-L2145)

```diff
-   },
-   7945: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/148.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/148.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L2)

```diff
- export const ids = [148];
+ export const ids = [148, 277];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L4)

```diff
-   38766: (kk, mk, Gk) => {
+   42647: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L6)

```diff
-       b: () => Jk
+       b: () => YV,
+       f: () => qV,
+       g: () => tV,
+       k: () => gV,
+       o: () => OV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L12` → after: `L12-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L12-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L12-L146) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L8-L12)

```diff
-     var Qk = Gk(1291),
-       hk = Gk.n(Qk),
-       ck = Gk(68),
-       xk = Gk(7014),
-       Hk = Gk(1322);
+     var kV = FV(76),
+       iV = FV(89),
+       lV = FV(4056),
+       fV = FV(42242),
+       KV = FV(12934),
+       yV = FV(2645),
+       IV = FV(5006),
+       dV = FV(1754),
+       XV = FV(21),
+       MV = FV(481),
+       LV = FV(1428),
+       jV = FV(1966),
+       RV = FV(12943),
+       eV = (FV(42217), FV(1444));
+     const gV = Object.entries(lV.g),
+       YV = 3e4;
+ ... (119 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L16-L17` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L150) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L16-L17)

```diff
-         locked: mk,
-         children: Gk
+         index: GV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L19-L29` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L152-L171) · [Before (L19-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L19-L29)

```diff
-       const Qk = (0, ck.useRef)(null),
-         Jk = (0, xk.d)(Qk, "y");
-       return (0, Hk.jsx)("div", {
-         ref: Qk,
-         className: hk()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: Jk.before,
-           CreateCustomLobbyBodyMoreBelow: Jk.after
-         }),
-         "data-pad-ignore": mk || void 0,
-         children: Gk
-       })
+       const FV = gV[GV];
+       if (void 0 === FV) return null;
+       const [, kV] = FV;
+       return (0, iV.createPortal)((0, eV.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, eV.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, eV.jsx)(kV, {
+             className: "ChatMessageBackground",
+             simple: !0
+           }), (0, eV.jsx)("div", {
+             className: "TextFromServer",
+             children: (0, eV.jsx)("div", {
+               className: "IndividualText",
+               children: "Bloxd: gg"
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L32-L49` → after: `L174-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L174-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L174-L199) · [Before (L32-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L32-L49)

```diff
-   42014: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       showFirstWorldSetupV2Popup: () => Uk
-     });
-     Gk(7945), Gk(38751);
-     var Qk = Gk(7066),
-       hk = Gk(68),
-       ck = Gk(3070),
-       xk = Gk(1424),
-       Hk = Gk(1757),
-       Jk = Gk(38766),
-       dk = Gk(7949),
-       Zk = Gk(1913),
-       jk = Gk(1533),
-       Mk = Gk(2983),
-       nk = Gk(38760),
- ... (2 more removed lines; see GitHub link above)
+   42367: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => eV,
+       f: () => YV,
+       i: () => LV,
+       m: () => oV,
+       o: () => MV,
+       q: () => wV,
+       t: () => gV
+     });
+     var kV = FV(39246),
+       iV = FV(4327),
+       lV = FV(4334),
+       fV = FV(12809),
+       KV = FV(1966),
+       yV = FV(6679),
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L52-L64` → after: `L202-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L202-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L202-L233) · [Before (L52-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L52-L64)

```diff
-       const mk = {
-         requested: !1,
-         closed: !1
-       };
-       Hk.NotificationProvider.showCustomPopup({
-         body: Gk => (0, Xk.jsx)(gk, {
-           flow: mk,
-           close: Gk,
-           ...kk
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         onClose: () => {
-           mk.closed = !0, mk.requested || (0, ek.m)("none")
+       var GV;
+       let {
+         show: FV
+       } = VV;
+       (0, KV.f)(iV.d, (0, iV.A)());
+       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
+       return (0, IV.useEffect)((() => {
+         var VV;
+         FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
+       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
+         showing: FV,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === yV || void 0 === yV ? void 0 : yV.content
+       })
+     }
+     const jV = new Map;
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L71-L76` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L244-L245) · [Before (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L71-L76)

```diff
-         flow: mk,
-         close: Gk,
-         onCreating: Hk,
-         onCreated: Uk,
-         onFailedClosed: gk,
-         join: lk
+         children: GV,
+         placement: FV = "bottom"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L79-L80` → after: `L296-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L296-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L296-L308) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L79-L80)

```diff
-         t: pk
-       } = (0, xk.F)(), [qk, Ck] = (0, hk.useState)(Qk.n), [Rk, Pk] = (0, hk.useState)(!1), [Lk, ik] = (0, hk.useState)(""), Ik = (0, Mk.b)();
+         loadingOverlayVisible: VV,
+         menuStack: GV
+       } = (0, jV.l)(["loadingOverlayVisible", "menuStack"]), FV = (0, IV.c)();
+       return VV || GV.length > 0 || FV
+     }
+ 
+     function AV(VV, GV, FV) {
+       const iV = (0, kV.useRef)(FV);
+       iV.current = FV;
+       const lV = (0, kV.useRef)({
+         card: VV,
+         ms: 0
+       });
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L82-L96` → after: `L310-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L310-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L310-L321) · [Before (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L82-L96)

```diff
-         (0, ek.y)()
-       }), []);
-       const Tk = kk => ({
-         isEnabled: () => qk.plugins[kk],
-         pT: mk => {
-           (0, ek.q)({
-             plugin: kk,
-             enabled: mk
-           }), Ck({
-             ...qk,
-             plugins: {
-               ...qk.plugins,
-               [kk]: mk
-             }
-           })
+         if (GV || null === VV) return;
+         lV.current.card !== VV && (lV.current = {
+           card: VV,
+           ms: 0
+         });
+         const FV = lV.current,
+           kV = performance.now(),
+           fV = setTimeout((() => {
+             iV.current()
+           }), tV - FV.ms);
+         return () => {
+           clearTimeout(fV), FV.ms += performance.now() - kV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L98` → after: `L323-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L323-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L323-L373) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L98)

```diff
-       });
+       }), [GV, VV])
+     }
+     const TV = (0, kV.memo)((function() {
+       const {
+         isTouchScreen: VV
+       } = (0, jV.l)(["isTouchScreen"]), GV = (0, eV.x)();
+       (0, fV.d)();
+       const FV = (0, yV.l)("showBasicMovementControls"),
+         [iV, IV] = (0, kV.useState)("movement"),
+         XV = "movement" === iV,
+         LV = GV && !1 !== FV;
+       (0, kV.useEffect)((() => {
+         "padActions" !== iV || LV || IV("done")
+       }), [iV, LV]);
+       const RV = qV();
+       AV("done" === iV ? null : iV, RV, (() => {
+ ... (35 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L100-L106` → after: `L375-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L375-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L375-L388) · [Before (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L100-L106)

```diff
-         className: "CreateCustomLobby",
-         children: [(0, Xk.jsx)(jk.d, {
-           children: pk("homePage:myWorld")
-         }), (0, Xk.jsx)(Jk.b, {
-           locked: Rk,
-           children: (0, Xk.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
+         className: "KeyControlDiv",
+         children: [(0, OV.jsx)("div", {
+           className: "KeyHeader",
+           children: "Move"
+         }), VV && (0, OV.jsx)(RV.e, {
+           noaAction: "forward"
+         }), !VV && (0, OV.jsxs)(OV.Fragment, {
+           children: [(0, OV.jsx)("div", {
+             className: "WasdKeysTopRow",
+             children: (0, OV.jsx)(RV.e, {
+               noaAction: "forward"
+             })
+           }), (0, OV.jsxs)("div", {
+             className: "WasdKeysBottomRow",
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L108-L131` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L390) · [Before (L108-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L108-L131)

```diff
-               value: qk.defaultGamemode,
-               onChange: kk => {
-                 (0, Qk.o)(kk) && kk !== qk.defaultGamemode && ((0, ek.q)({
-                   defaultGamemode: kk
-                 }), Ck({
-                   ...qk,
-                   defaultGamemode: kk
-                 }))
-               },
-               showAll: !1,
-               disabled: Rk
-             }), (0, Xk.jsx)(nk.g, {
-               mapTypes: Qk.g,
-               value: qk.mapType,
-               onChange: kk => {
-                 (0, Qk.q)(kk) && kk !== qk.mapType && ((0, ek.q)({
- ... (8 more removed lines; see GitHub link above)
+               noaAction: "left"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L133-L139` → after: `L392-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L392-L394) · [Before (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L133-L139)

```diff
-               callbacks: {
-                 dayNight: Tk("dayNight"),
-                 fallDamage: Tk("fallDamage"),
-                 survivalGuns: Tk("survivalGuns")
-               },
-               disabled: Rk,
-               advancedMode: !1
+               noaAction: "backward"
+             }), (0, OV.jsx)(RV.e, {
+               noaAction: "right"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L185-L197` → after: `L407-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L407-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L407-L434) · [Before (L185-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L185-L197)

```diff
-       } = (0, xk.F)(), hk = (kk.advancedMode ? dk.map((mk => [mk, kk.callbacks[mk]])) : ck.h.map((mk => [mk, kk.callbacks[mk]]))).map((kk => {
-         let [Gk, Qk] = kk;
-         return (0, Jk.jsx)(jk, {
-           plugin: Gk,
-           callbacks: Qk,
-           disabled: mk
-         }, Gk)
-       }));
-       return Gk ? (0, Jk.jsx)("div", {
-         className: "PluginsGrid",
-         children: hk
-       }) : (0, Jk.jsxs)("div", {
-         className: "BloxdForm",
+       } = (0, wV.D)(), kV = (0, yV.l)("useInventory");
+       return (0, OV.jsxs)("div", {
+         className: lV()("ControlsTutorialDiv", {
+           Covered: GV
+         }),
+         children: [(0, OV.jsx)(aV, {
+           header: FV("controller:tutorialMine"),
+           noaAction: "primary-fire"
+         }), (0, OV.jsx)(aV, {
+           header: FV("controller:tutorialPlace"),
+           noaAction: "alt-fire"
+         }), !1 !== kV && (0, OV.jsx)(aV, {
+           header: FV("controller:tutorialInventory"),
+           noaAction: "OpenInventory"
+         }), (0, OV.jsx)(aV, {
+           header: FV("controller:tutorialPause"),
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L199-L203` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L436) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L199-L203)

```diff
-           className: "SectionTitle",
-           children: Qk("worldBuilder:pluginsSection")
-         }), (0, Jk.jsx)(Hk.c, {
-           level: 2,
-           className: "PluginsGrid SectionBody",
+           className: "KeyHeader",
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L211-L216` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L446) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L211-L216)

```diff
-         plugin: mk,
-         callbacks: {
-           isEnabled: Gk,
-           pT: Qk
-         },
-         disabled: ck
+         showingMovementControls: GV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L219-L250` → after: `L449-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L449-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L449-L487) · [Before (L219-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L219-L250)

```diff
-         t: dk
-       } = (0, xk.F)(), Zk = Gk();
-       return (0, Jk.jsxs)(Hk.c, {
-         level: 2,
-         className: hk()("PluginCard", {
-           PluginCardEnabled: Zk,
-           PluginCardDisabledForm: ck
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": ck || void 0,
-         onClick: () => {
-           ck || Qk(!Zk)
-         },
-         children: [(0, Jk.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, Jk.jsx)("img", {
- ... (16 more removed lines; see GitHub link above)
+         isTouchScreen: FV
+       } = (0, jV.l)(["isTouchScreen"]), iV = (0, eV.x)(), lV = (0, YV.b)("OpenShop"), [fV, KV] = (0, kV.useState)(!1), IV = `SeenShopControls|${(0,LV.g)("connectedGame",(VV=>VV.gameNameWithVariation))}`, RV = () => (!(0, eV.k)() || null !== (0, gV.e)("OpenShop")) && !MV.j.getItem … [truncated]
+         KV(!1)
+       }), 7e3));
+       (0, kV.useEffect)((() => {
+         let VV;
+         const GV = dV.i.subscribe("showShopTutorial", (() => {
+           RV() && (VV = wV())
+         }));
+         return () => {
+           clearTimeout(VV), dV.i.unsubscribe(GV)
+         }
+       }), [GV]);
+       const oV = (0, kV.useRef)();
+       return (0, yV.h)("currencyAmounts", (VV => {
+         if (RV()) {
+ ... (23 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L254-L270` → after: `L519-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L519-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L519-L546) · [Before (L254-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L254-L270)

```diff
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
-       },
-       nk = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
- ... (1 more removed lines; see GitHub link above)
+       "aurora-cyan": iV,
+       "aurora-green": lV,
+       "aurora-ridge": fV,
+       "aurora-violet": KV,
+       "bee-comb": yV,
+       "candy-cane": IV,
+       "halloween-bat-body": dV,
+       "halloween-bat-wing": XV,
+       "halloween-bat-wing-right": MV,
+       "halloween-hills-far": LV,
+       "halloween-hills-near": jV,
+       "halloween-manor": RV,
+       "halloween-manor-windows": eV,
+       "halloween-tree": gV,
+       "jingle-bell": YV,
+       "jingle-bow": wV,
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L272` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L548) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L272)

```diff
-   38760: (kk, mk, Gk) => {
+   42156: (VV, GV, FV) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L274-L275` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L550) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L274-L275)

```diff
-       e: () => Zk,
-       g: () => jk
+       b: () => hg
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L277-L278` → after: `L552-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L552-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L552-L556) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L277-L278)

```diff
-     var Qk = Gk(1500),
-       hk = (Gk(68), Gk(1291)),
+     FV(42147);
+     var kV = FV(2526),
+       iV = FV(1996),
+       lV = FV(76),
+       fV = FV(1414),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L280-L283` → after: `L558-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L558-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L558-L815) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L280-L283)

```diff
-       xk = Gk(7066),
-       Hk = Gk(439),
-       Jk = Gk(1424),
-       dk = Gk(1322);
+       yV = FV(42162),
+       IV = FV(1966),
+       dV = FV(2605),
+       XV = FV(1444);
+ 
+     function MV() {
+       const VV = 2e3,
+         [GV, FV] = (0, lV.useState)(null),
+         [kV, iV] = (0, lV.useState)(null),
+         fV = (0, lV.useRef)(null);
+       (0, IV.d)("showBottomMessage", (GV => {
+         let {
+           message: FV,
+           timeoutLength: kV = VV,
+           type: lV,
+           raised: KV
+ ... (242 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L287-L290` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L819) · [Before (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L287-L290)

```diff
-         value: mk,
-         onChange: Gk,
-         showAll: hk,
-         disabled: Zk = !1
+         goals: GV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L294` → after: `L823-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L823-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L823-L826) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L294)

```diff
-       } = (0, Jk.F)();
+       } = (0, tV.D)(), {
+         steps: kV,
+         current: iV
+       } = GV, lV = kV.filter((VV => VV.done)).length, fV = kV[iV];
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L296-L297` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L828-L829) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L296-L297)

```diff
-         className: ck()("BloxdForm GamemodeForm", {
-           BasicOptions: !hk
+         className: KV()("StarterGoalsCard", {
+           AllDone: void 0 === fV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L299-L319` → after: `L831-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L831-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L831-L855) · [Before (L299-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L299-L319)

```diff
-         children: [(0, dk.jsx)("div", {
-           className: "SectionTitle",
-           children: jk("classic:defaultGamemode")
-         }), (0, dk.jsx)(Qk.c, {
-           level: 2,
-           className: "SectionBody",
-           children: xk.y.map((kk => hk || (0, xk.o)(kk) ? (0, dk.jsx)("button", {
-             type: "button",
-             className: ck()("WorldGamemode", {
-               Selected: mk === kk
-             }),
-             disabled: Zk,
-             onClick: () => {
-               Gk(kk)
-             },
-             style: {
- ... (5 more removed lines; see GitHub link above)
+         children: [(0, XV.jsxs)("div", {
+           className: "StarterGoalsHeader",
+           children: [(0, XV.jsx)("span", {
+             children: FV("classicGame:starterGoalsTitle")
+           }), (0, XV.jsxs)("span", {
+             children: [lV, "/", kV.length]
+           })]
+         }), fV && (0, XV.jsxs)("div", {
+           className: "StarterGoalsStep",
+           children: [(0, XV.jsx)("div", {
+             className: "StarterGoalsIcon",
+             children: (0, XV.jsx)(CV.e, {
+               itemName: fV.icon,
+               amount: 0
+             })
+           }), (0, XV.jsxs)("div", {
+ ... (9 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L325-L330` → after: `L968-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L968-L972) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L325-L330)

```diff
-         mapTypes: mk,
-         value: Gk,
-         onChange: hk,
-         showAll: Zk,
-         disabled: jk = !1,
-         children: Mk
+         idx: GV,
+         draggedInfo: FV,
+         specialItemInfo: kV,
+         craftFlyHoldbackInfo: iV,
+         ...lV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L332-L334` → after: `L974-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L974-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L974-L1027) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L332-L334)

```diff
-       const {
-         t: nk
-       } = (0, Jk.F)();
+       const fV = GV === sV ? kV : null;
+       return (0, XV.jsx)(GG, {
+         idx: GV,
+         draggedHeld: bV(FV, GV),
+         specialHeld: bV(kV, GV),
+         craftHeld: bV(iV, GV),
+         specialName: null === fV || void 0 === fV ? void 0 : fV.name,
+         specialAmount: null === fV || void 0 === fV ? void 0 : fV.amount,
+         specialAttributes: null === fV || void 0 === fV ? void 0 : fV.attributes,
+         ...lV
+       })
+     }
+     const GG = (0, lV.memo)((function(VV) {
+       var GV, FV, kV;
+       let {
+         idx: iV,
+ ... (38 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L336-L337` → after: `L1029-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L1029-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L1029-L1033) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L336-L337)

```diff
-         className: ck()("BloxdForm MapTypeForm", {
-           BasicOptions: !Zk
+         className: KV()("InvenItem", {
+           Highlighted: EV && uV,
+           Selected: wV,
+           HotbarHighlighted: oV,
+           HoverDisabled: OV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L339-L359` → after: `L1035-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L1035-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L1035-L1157) · [Before (L339-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L339-L359)

```diff
-         children: [(0, dk.jsx)("div", {
-           className: "SectionTitle",
-           children: nk("customLobby:mapType")
-         }), (0, dk.jsx)(Qk.c, {
-           level: 2,
-           className: "SectionBody",
-           children: mk.map((kk => Zk || (0, xk.q)(kk) ? (0, dk.jsx)("button", {
-             type: "button",
-             className: ck()("MapType", {
-               Selected: Gk === kk
-             }),
-             disabled: jk,
-             onClick: () => {
-               hk(kk)
-             },
-             style: {
- ... (5 more removed lines; see GitHub link above)
+         onPointerEnter: () => {
+           null === lV || void 0 === lV || lV(!0)
+         },
+         onPointerLeave: () => {
+           null === lV || void 0 === lV || lV(!1)
+         },
+         onPointerDown: fV,
+         onPointerUp: yV,
+         "data-inven-idx": iV,
+         children: [EV && (0, XV.jsx)(CV.e, {
+           itemName: null !== (kV = cV) && void 0 !== kV ? kV : TV,
+           amount: UV,
+           enchantmentTier: mV,
+           bar: DV
+         }), EV && qV && (0, XV.jsx)("div", {
+           className: "InvenItemNewDot"
+ ... (107 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L363-L364` → after: `L21864-L21866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR21864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L21864-L21866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/148.js#L21864-L21866) · [Before (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/148.js#L363-L364)

```diff
-   7945: () => {},
-   38751: () => {}
+   24135: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/149.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/149.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L4)

```diff
-   38766: (kk, mk, Gk) => {
+   8022: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L6)

```diff
-       b: () => Jk
+       e: () => MV,
+       g: () => XV,
+       k: () => LV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L8` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L10-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L8)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1649),
+       iV = (FV(8027), FV(1565)),
+       lV = FV(1414),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L10-L12` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L14-L17) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L10-L12)

```diff
-       ck = Gk(68),
-       xk = Gk(7014),
-       Hk = Gk(1322);
+       KV = FV(1878),
+       yV = (FV(76), FV(6816)),
+       IV = FV(1897),
+       dV = FV(1444);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L16-L17` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L21-L26) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L16-L17)

```diff
-         locked: mk,
-         children: Gk
+         children: GV,
+         label: FV,
+         className: lV,
+         circleInfoText: yV,
+         disabled: XV,
+         onLabelClick: MV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L19-L25` → after: `L28-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L28-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L28-L34) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L19-L25)

```diff
-       const Qk = (0, ck.useRef)(null),
-         Jk = (0, xk.d)(Qk, "y");
-       return (0, Hk.jsx)("div", {
-         ref: Qk,
-         className: hk()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: Jk.before,
-           CreateCustomLobbyBodyMoreBelow: Jk.after
+       const {
+         t: LV
+       } = (0, iV.D)(), jV = (0, dV.jsxs)(kV.e, {
+         level: 2,
+         surface: "panel",
+         className: fV()("Label", {
+           ClickableLabel: void 0 !== MV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L27-L28` → after: `L36-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L36-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L36-L52) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L27-L28)

```diff
-         "data-pad-ignore": mk || void 0,
-         children: Gk
+         onClick: MV,
+         children: [LV(FV), yV && (0, dV.jsx)(IV.e, {
+           name: "circle-info"
+         })]
+       });
+       return (0, dV.jsxs)("div", {
+         className: fV()("LabeledInput", {
+           [lV]: lV,
+           DisabledLabelInput: XV
+         }),
+         children: [yV && (0, dV.jsx)(KV.i, {
+           tooltipInner: (0, dV.jsx)("div", {
+             className: "LabeledInputTooltip",
+             children: LV(yV)
+           }),
+           children: jV
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L53-L70` → after: `L57-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L57-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L57-L70) · [Before (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L53-L70)

```diff
-       const mk = {
-         requested: !1,
-         closed: !1,
-         requestClose: () => {}
-       };
-       Hk.NotificationProvider.showCustomPopup({
-         body: Gk => (0, Uk.jsx)(lk, {
-           flow: mk,
-           close: Gk,
-           ...kk
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         ignoreBackgroundPress: !0,
-         onExitButton: () => {
-           mk.requestClose("x")
-         },
- ... (2 more removed lines; see GitHub link above)
+       let {
+         checked: GV,
+         setChecked: FV,
+         disabled: iV = !1,
+         ariaLabel: lV
+       } = VV;
+       return (0, dV.jsx)(kV.e, {
+         level: 2,
+         surface: "panel",
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": iV || void 0,
+         onClick: VV => {
+           iV || FV(!GV)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L72-L74` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L72-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L72-L79) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L72-L74)

```diff
-         onClose: () => {
-           mk.closed = !0, mk.requested || (0, Xk.m)("none")
-         }
+         children: (0, dV.jsx)(yV.e, {
+           checked: GV,
+           onChange: VV => {
+             FV(VV.target.checked)
+           },
+           disabled: iV,
+           ariaLabel: lV
+         })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L80-L85` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L85-L87) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L80-L85)

```diff
-         flow: mk,
-         close: Gk,
-         onCreating: Hk,
-         onCreated: gk,
-         onFailedClosed: lk,
-         join: pk
+         checked: GV,
+         setChecked: FV,
+         disabled: kV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L87-L107` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L89-L91) · [Before (L87-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L87-L107)

```diff
-       const {
-         t: qk
-       } = (0, xk.F)(), [Ck, Rk] = (0, hk.useState)(Qk.n), [Pk, Lk] = (0, hk.useState)(!1), [ik, Ik] = (0, hk.useState)(!1), [Tk, vk] = (0, hk.useState)(""), Sk = (0, hk.useRef)(performance.now()), uk = (0, nk.b)();
-       (0, hk.useEffect)((() => {
-         (0, Xk.y)()
-       }), []);
-       const Dk = () => (performance.now() - Sk.current) / 1e3,
-         ak = kk => ({
-           isEnabled: () => Ck.plugins[kk],
-           pT: mk => {
-             (0, Xk.q)({
-               plugin: kk,
-               enabled: mk
-             }), Rk({
-               ...Ck,
-               plugins: {
- ... (5 more removed lines; see GitHub link above)
+       return (0, dV.jsx)("div", {
+         className: fV()("SwitchContainer", {
+           SwitchContainerDisabled: kV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L109-L197` → after: `L93-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L93-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L93-L102) · [Before (L109-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L109-L197)

```diff
-         wk = kk => {
-           (0, Xk.h)(kk, Dk()), mk.requested = !0, Ik(!0), Hk(!0), vk(""), (0, Xk.u)(Ck), ck.b.createPersonalWorld(Ck).then((kk => {
-             Hk(!1);
-             const Qk = gk(kk);
-             !mk.closed && uk.current ? (Gk(), pk(kk)) : Qk || (0, Xk.m)("Sj")
-           }), (kk => {
-             if (console.error("Failed to create personal world:", kk), Hk(!1), mk.requested = !1, mk.closed || !uk.current) return (0, Xk.m)("none"), void lk(kk);
-             vk(kk.message), Ik(!1)
-           }))
-         };
-       (0, hk.useLayoutEffect)((() => {
-         mk.requestClose = kk => {
-           if (mk.requested || Tk) return (0, Xk.h)(kk, Dk()), void Gk();
-           wk(kk)
-         }
-       }));
- ... (73 more removed lines; see GitHub link above)
+         onClick: () => {
+           kV || FV(!GV)
+         },
+         children: (0, dV.jsx)(yV.e, {
+           checked: GV,
+           onChange: VV => {
+             FV(VV.target.checked)
+           },
+           disabled: !!kV
+         })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L201` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L106) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L201)

```diff
-   7949: (kk, mk, Gk) => {
+   8036: (VV, GV, FV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L205` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L110) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L205)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L207-L211` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L112-L116) · [Before (L207-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L207-L211)

```diff
-       ck = Gk(7066),
-       xk = Gk(1424),
-       Hk = Gk(1500),
-       Jk = Gk(1322);
-     const dk = [...ck.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       lV = FV(7126),
+       fV = FV(1565),
+       KV = FV(1649),
+       yV = FV(1444);
+     const IV = [...lV.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L219` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L124) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L219)

```diff
-       } = (0, xk.F)(), hk = (kk.advancedMode ? dk.map((mk => [mk, kk.callbacks[mk]])) : ck.h.map((mk => [mk, kk.callbacks[mk]]))).map((kk => {
+       } = (0, fV.D)(), iV = (VV.advancedMode ? IV.map((GV => [GV, VV.callbacks[GV]])) : lV.k.map((GV => [GV, VV.callbacks[GV]]))).map((VV => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L235` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L140) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L235)

```diff
-         }), (0, Jk.jsx)(Hk.c, {
+         }), (0, yV.jsx)(KV.e, {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L248` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L153) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L248)

```diff
-           pT: Qk
+           Um: kV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L254-L255` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L159-L160) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L254-L255)

```diff
-       } = (0, xk.F)(), Zk = Gk();
-       return (0, Jk.jsxs)(Hk.c, {
+       } = (0, fV.D)(), dV = FV();
+       return (0, yV.jsxs)(KV.e, {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L269` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L174) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L269)

```diff
-             src: `/textures/games/classic/customGames/${mk}.png`,
+             src: `/textures/games/classic/customGames/${GV}.png`,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L306` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L211) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L306)

```diff
-   38760: (kk, mk, Gk) => {
+   8060: (VV, GV, FV) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L308-L309` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L213) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L308-L309)

```diff
-       e: () => Zk,
-       g: () => jk
+       c: () => IV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L311-L312` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L215) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L311-L312)

```diff
-     var Qk = Gk(1500),
-       hk = (Gk(68), Gk(1291)),
+     var kV = FV(1414),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L314-L317` → after: `L217-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L217-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L217-L286) · [Before (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L314-L317)

```diff
-       xk = Gk(7066),
-       Hk = Gk(439),
-       Jk = Gk(1424),
-       dk = Gk(1322);
+       lV = FV(1565),
+       fV = FV(1897),
+       KV = FV(1444);
+ 
+     function yV(VV) {
+       let {
+         textKey: GV,
+         allowed: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, lV.D)();
+       return (0, KV.jsxs)("li", {
+         className: iV()("PolicyListItem", FV ? "Allowed" : "NotAllowed"),
+         children: [(0, KV.jsx)(fV.e, {
+           name: FV ? "check" : "x"
+ ... (54 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L321-L324` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L290) · [Before (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L321-L324)

```diff
-         value: mk,
-         onChange: Gk,
-         showAll: hk,
-         disabled: Zk = !1
+         onAnswer: GV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L328` → after: `L336-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L336-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L336-L419) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L328)

```diff
-       } = (0, Jk.F)();
+       } = (0, lV.D)(), [GV, FV] = (0, kV.useState)(!1);
+       return (0, MV.jsxs)(MV.Fragment, {
+         children: [(0, MV.jsxs)(IV.W, {
+           className: "PublishingPolicyLink",
+           onClick: () => {
+             FV(!0)
+           },
+           children: [(0, MV.jsx)(KV.e, {
+             name: "shield-halved"
+           }), " ", VV("worldBuilder:publishingPolicy")]
+         }), GV && (0, MV.jsx)(yV.i, {
+           close: () => {
+             FV(!1)
+           },
+           exitButton: !0,
+           className: "PublishingPolicyPopup",
+ ... (68 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L330-L331` → after: `L421-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L421-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L421-L444) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L330-L331)

```diff
-         className: ck()("BloxdForm GamemodeForm", {
-           BasicOptions: !hk
+         className: "ManageStackedField",
+         children: [void 0 !== GV && (0, jV.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: GV
+         }), iV, kV && (0, jV.jsx)("div", {
+           className: "ManageStackedFieldProblem",
+           children: kV
+         }), !kV && FV && (0, jV.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: FV
+         })]
+       })
+     }
+ 
+     function gV(VV) {
+       let {
+ ... (8 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L335-L336` → after: `L1312-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1312-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L1312-L1316) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L335-L336)

```diff
-           children: jk("classic:defaultGamemode")
-         }), (0, dk.jsx)(Qk.c, {
+           children: [LV("thumbnail:gameThumbnail"), CV && (0, uV.jsx)("span", {
+             className: RV()("ThumbnailActionMsg", `ThumbnailActionMsg--${CV.type}`),
+             children: CV.text
+           })]
+         }), (0, uV.jsxs)(nV.e, {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L339-L342` → after: `L1319-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1319-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L1319-L1500) · [Before (L339-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L339-L342)

```diff
-           children: xk.y.map((kk => hk || (0, xk.o)(kk) ? (0, dk.jsx)("button", {
-             type: "button",
-             className: ck()("WorldGamemode", {
-               Selected: mk === kk
+           children: [AV.length > 0 && (0, uV.jsx)(bV, {
+             rejectedThumbnails: AV,
+             isAcknowledging: aV,
+             onAcknowledge: async function() {
+               BV(!0);
+               const VV = await Promise.allSettled(AV.map((VV => {
+                 let {
+                   thumbnail: GV
+                 } = VV;
+                 return gV.e.deleteSchematicThumbnail(jV, GG(GV))
+               })));
+               if (!OV.current) return;
+               BV(!1);
+               const GV = VV.filter((VV => "rejected" === VV.status));
+               GV.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", GV), SV({
+                 text: LV("thumbnail:failedToHideRejections"),
+ ... (166 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L346-L349` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L1503) · [Before (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L346-L349)

```diff
-               Gk(kk)
-             },
-             style: {
-               "--background-image": `url(${Hk.z[kk]})`
+               eV && (IV(null), FV(null), XV(null))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L351-L352` → after: `L1505-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1505-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L1505-L1520) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L351-L352)

```diff
-             children: Hk.y[kk]
-           }, kk) : null))
+             children: (0, uV.jsx)("div", {
+               className: "TexturePackName",
+               children: "No Override"
+             })
+           }), Object.values(kG.r).map((VV => (0, uV.jsx)(lG.d, {
+             id: VV,
+             isSelected: VV === yV,
+             setSelected: wV,
+             disabled: !eV
+           }, VV)))]
+         }), yV === kG.r.CUSTOM && (0, uV.jsx)(fG.c, {
+           folderName: dV,
+           onTexturePackUpdated: wV,
+           disabled: !eV,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L359-L364` → after: `L1532-L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1532-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L1532-L1577) · [Before (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L359-L364)

```diff
-         mapTypes: mk,
-         value: Gk,
-         onChange: hk,
-         showAll: Zk,
-         disabled: jk = !1,
-         children: Mk
+         gameCategory: FV,
+         setGameCategory: kV,
+         disabled: iV
+       } = VV;
+       const fV = null !== (GV = (0, IG.Db)(FV)) && void 0 !== GV ? GV : "other";
+       return (0, uV.jsxs)("div", {
+         className: "GameCategoryPicker",
+         children: [(0, uV.jsx)(dG.g, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: iV,
+           children: (0, uV.jsx)(XG.b, {
+             options: IG.lb.map((VV => ({
+               value: VV,
+               label: IG.jb[VV]
+             }))),
+ ... (30 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L368-L371` → after: `L1581-L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1581-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L1581-L1745) · [Before (L368-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L368-L371)

```diff
-       } = (0, Jk.F)();
-       return (0, dk.jsxs)("div", {
-         className: ck()("BloxdForm MapTypeForm", {
-           BasicOptions: !Zk
+       } = (0, KV.D)(), {
+         schematicData: iV,
+         updateSchematicData: lV,
+         publishFormEnabled: yV,
+         formEnabled: IV
+       } = GV;
+       return (0, uV.jsxs)(uV.Fragment, {
+         children: [(0, uV.jsxs)(MV.b, {
+           icon: "pen-to-square",
+           title: kV("worldBuilder:basicsSection"),
+           disabled: !IV,
+           children: [(0, uV.jsx)(MV.c, {
+             label: kV("general:name"),
+             caption: kV("worldBuilder:schematicNameTagsHint"),
+             children: (0, uV.jsx)(fV.c, {
+               className: "SchematicPageName",
+ ... (149 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L373-L384` → after: `L1747-L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1747-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L1747-L1799) · [Before (L373-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L373-L384)

```diff
-         children: [(0, dk.jsx)("div", {
-           className: "SectionTitle",
-           children: nk("customLobby:mapType")
-         }), (0, dk.jsx)(Qk.c, {
-           level: 2,
-           className: "SectionBody",
-           children: mk.map((kk => Zk || (0, xk.q)(kk) ? (0, dk.jsx)("button", {
-             type: "button",
-             className: ck()("MapType", {
-               Selected: Gk === kk
-             }),
-             disabled: jk,
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: kV,
+         unlockPointerKey: "schematicPagePopup"
+       })
+     }
+   },
+   8038: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => RV
+     });
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(1565),
+       KV = FV(1897),
+       yV = FV(1979),
+ ... (37 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L386` → after: `L1801-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1801-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L1801-L1802) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L386)

```diff
-               hk(kk)
+               if (!0 !== eV.isStarterAutoExport) return GV.saveSchematic(!0);
+               qV(!0)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L388-L389` → after: `L1804-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1804-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L1804-L2053) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L388-L389)

```diff
-             style: {
-               "--background-image": `url(${Hk.o[kk]})`
+             disabled: oV || null !== iV || null !== wV,
+             children: [(0, jV.jsx)(KV.e, {
+               name: "rocket-launch"
+             }), " ", RV("worldBuilder:publishAsGame"), " ", (0, jV.jsx)(KV.e, {
+               name: "info-circle"
+             })]
+           })
+         }), !0 === eV.gamePublished && (0, jV.jsxs)(jV.Fragment, {
+           children: [(0, jV.jsx)(IV.i, {
+             tooltipInner: (0, jV.jsx)("div", {
+               className: "PublishButtonTooltip",
+               children: RV("worldBuilder:unpublishAsGameDescription")
+             }),
+             children: (0, jV.jsxs)(yV.N, {
+               onClick: GV.unpublishSchematic,
+               disabled: oV,
+ ... (234 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L391-L393` → after: `L2055-L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2055-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L2055-L2141) · [Before (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L391-L393)

```diff
-             children: Hk.k[kk]
-           }, kk) : null))
-         }), Mk]
+             confirmText: "general:ok"
+           });
+           setTimeout((() => {
+             aV("Enter")
+           }), 1e3)
+         }))
+       }
+       return {
+         schematicData: TV,
+         updateSchematicData: WV,
+         setTexturePack: mV,
+         initializeTexturePack: vV,
+         updateState: pV,
+         formEnabled: EV,
+         publishFormEnabled: rV,
+         hasUnsavedChanges: ZV,
+ ... (71 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L397-L398` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/149.js#L2145) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/149.js#L397-L398)

```diff
-   7945: () => {},
-   38751: () => {}
+   8027: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/150.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/150.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L4-L6)

```diff
-   9681: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       default: () => am
+   38885: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => yV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L8-L32` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L8-L12) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L8-L32)

```diff
-     Gk(7901);
-     var Qk = Gk(68),
-       hk = Gk(1991),
-       ck = Gk(7888),
-       xk = Gk(1424),
-       Hk = Gk(1807),
-       Jk = Gk(1922),
-       dk = Gk(1913),
-       Zk = Gk(1347),
-       jk = Gk(1355),
-       Mk = Gk(1111),
-       nk = Gk(9685),
-       ek = Gk(9692),
-       Xk = Gk(7884),
-       Uk = Gk(9708),
-       gk = (Gk(9701), Gk(9720)),
- ... (9 more removed lines; see GitHub link above)
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(7080),
+       KV = FV(1444);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L36` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L16-L17) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L36)

```diff
-         canEdit: mk
+         locked: GV,
+         children: FV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L38-L55` → after: `L19-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L19-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L19-L28) · [Before (L38-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L38-L55)

```diff
-       const {
-         t: Gk
-       } = (0, xk.F)();
-       return (0, ik.jsxs)(pk.c, {
-         level: 2,
-         surface: "panel",
-         className: "StudioMonetiseSection StudioMonetiseNoGames",
-         children: [(0, ik.jsx)(Hk.c, {
-           name: "gamepad"
-         }), (0, ik.jsx)("p", {
-           children: Gk(mk ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
-         }), mk && (0, ik.jsxs)(lk.LinkPreserveSearch, {
-           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
-           to: qk.u.myGames,
-           children: [Gk("creatorMonetise:noGamesLink"), (0, ik.jsx)(Hk.c, {
-             name: "arrow-right"
- ... (2 more removed lines; see GitHub link above)
+       const kV = (0, lV.useRef)(null),
+         yV = (0, fV.g)(kV, "y");
+       return (0, KV.jsx)("div", {
+         ref: kV,
+         className: iV()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: yV.before,
+           CreateCustomLobbyBodyMoreBelow: yV.after
+         }),
+         "data-pad-ignore": GV || void 0,
+         children: FV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L60-L97` → after: `L52-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L52-L65) · [Before (L60-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L60-L97)

```diff
-       let {
-         game: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, xk.F)(), Qk = mk.products.filter((kk => "membership" === kk.kind)).length, hk = mk.products.filter(gk.e).length, ck = mk.products.filter(Pk.z).length;
-       return (0, ik.jsx)("li", {
-         children: (0, ik.jsxs)(lk.LinkPreserveSearch, {
-           className: "StudioMonetiseGame",
-           to: (0, Lk.d)(mk.schematicId),
-           children: [(0, ik.jsxs)("span", {
-             className: "StudioMonetiseGameText",
-             children: [(0, ik.jsx)("span", {
-               className: "StudioMonetiseGameTitle",
-               children: mk.published ? mk.name : Gk("creatorMonetise:gameDraft", {
-                 name: mk.name
- ... (22 more removed lines; see GitHub link above)
+       const GV = {
+         requested: !1,
+         closed: !1
+       };
+       KV.NotificationProvider.showCustomPopup({
+         body: FV => (0, RV.jsx)(gV, {
+           flow: GV,
+           close: FV,
+           ...VV
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         onClose: () => {
+           GV.closed = !0, GV.requested || (0, jV.m)("none")
+         }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L103-L105` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L71-L76) · [Before (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L103-L105)

```diff
-         owner: mk,
-         justAccepted: Gk,
-         state: Qk
+         flow: GV,
+         close: FV,
+         onCreating: KV,
+         onCreated: eV,
+         onFailedClosed: gV,
+         join: YV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L109-L145` → after: `L80-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L80-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L80-L139) · [Before (L109-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L109-L145)

```diff
-       } = (0, xk.F)(), ck = null === mk, dk = "loaded" === Qk.status ? Qk.data : null, Zk = null === dk ? 0 : (0, Rk.d)(dk);
-       return (0, ik.jsxs)(ik.Fragment, {
-         children: [Gk && (0, ik.jsxs)("div", {
-           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
-           children: [(0, ik.jsx)(Hk.c, {
-             name: "circle-check"
-           }), hk("creatorMonetise:accepted")]
-         }), "monetiseRevoked" === (null === mk || void 0 === mk ? void 0 : mk.tab) && (0, ik.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, ik.jsx)(Hk.c, {
-             name: "ban"
-           }), hk("creatorMonetise:offForCreator")]
-         }), "loading" === Qk.status && (0, ik.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, ik.jsx)(Jk.b, {})
-         }), "error" === Qk.status && (0, ik.jsx)("div", {
- ... (21 more removed lines; see GitHub link above)
+       } = (0, fV.D)(), [oV, OV] = (0, iV.useState)(kV.u), [tV, qV] = (0, iV.useState)(!1), [AV, TV] = (0, iV.useState)(""), cV = (0, MV.d)();
+       (0, iV.useEffect)((() => {
+         (0, jV.w)()
+       }), []);
+       const pV = VV => ({
+         isEnabled: () => oV.plugins[VV],
+         Um: GV => {
+           (0, jV.p)({
+             plugin: VV,
+             enabled: GV
+           }), OV({
+             ...oV,
+             plugins: {
+               ...oV.plugins,
+               [VV]: GV
+             }
+ ... (44 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L147-L151` → after: `L141-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L141-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L141-L161) · [Before (L147-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L147-L151)

```diff
-           }), (0, ik.jsx)("ul", {
-             className: "StudioMonetiseGames",
-             children: dk.map((kk => (0, ik.jsx)(vk, {
-               game: kk
-             }, kk.schematicId)))
+           })
+         }), (0, RV.jsxs)("div", {
+           className: "CreateCustomLobbyFooter",
+           children: [(0, RV.jsx)(dV.h, {
+             className: "CreateCustomLobbyButton",
+             padDefaultFocus: !0,
+             loading: tV,
+             onClick: () => {
+               GV.requested = !0, qV(!0), KV(!0), TV(""), (0, jV.s)(oV), lV.d.createPersonalWorld(oV).then((VV => {
+                 KV(!1);
+                 const kV = eV(VV);
+                 !GV.closed && cV.current ? (FV(), YV(VV)) : kV || (0, jV.m)("tX")
+               }), (VV => {
+                 if (console.error("Failed to create personal world:", VV), KV(!1), GV.requested = !1, GV.closed || !cV.current) return (0, jV.m)("none"), void gV(VV);
+                 TV(VV.message), qV(!1)
+               }))
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L156` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L166-L171) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L156)

```diff
-     var uk = Gk(1291),
+   },
+   8036: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => dV
+     });
+     var kV = FV(1414),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L158-L232` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L173-L177) · [Before (L158-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L158-L232)

```diff
-       ak = Gk(1298),
-       wk = Gk(2934),
-       Ek = Gk(4204),
-       Yk = Gk(3240);
-     const Ok = [{
-       id: "Products",
-       icon: (0, ik.jsx)("img", {
-         src: Yk.c[0],
-         alt: "",
-         draggable: !1
-       }),
-       titleKey: "creatorMonetise:productsTitle",
-       bodyKey: "creatorMonetise:productsBody"
-     }, {
-       id: "Memberships",
-       icon: (0, ik.jsx)(Ek.e, {}),
- ... (59 more removed lines; see GitHub link above)
+       lV = FV(7126),
+       fV = FV(1565),
+       KV = FV(1649),
+       yV = FV(1444);
+     const IV = [...lV.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L242-L251` → after: `L185-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L185-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L185-L201) · [Before (L242-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L242-L251)

```diff
-       } = (0, xk.F)(), [Zk, Mk] = (0, Qk.useState)(!1), [ek, Uk] = (0, Qk.useState)(!1), [gk, lk] = (0, Qk.useState)(!1), qk = null !== mk.agreement, {
-         unmetCount: Ck,
-         canAccept: Rk
-       } = (0, Xk.o)(mk, Gk), Pk = function(kk) {
-         return 0 === kk ? null : 1 === kk ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
-       }(Ck), {
-         userContext: Lk
-       } = (0, jk.b)();
-       return (0, ik.jsxs)(ik.Fragment, {
-         children: [(0, ik.jsxs)(pk.c, {
+       } = (0, fV.D)(), iV = (VV.advancedMode ? IV.map((GV => [GV, VV.callbacks[GV]])) : lV.k.map((GV => [GV, VV.callbacks[GV]]))).map((VV => {
+         let [FV, kV] = VV;
+         return (0, yV.jsx)(XV, {
+           plugin: FV,
+           callbacks: kV,
+           disabled: GV
+         }, FV)
+       }));
+       return FV ? (0, yV.jsx)("div", {
+         className: "PluginsGrid",
+         children: iV
+       }) : (0, yV.jsxs)("div", {
+         className: "BloxdForm",
+         children: [(0, yV.jsx)("div", {
+           className: "SectionTitle",
+           children: kV("worldBuilder:pluginsSection")
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L253-L397` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L203-L204) · [Before (L253-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L253-L397)

```diff
-           surface: "panel",
-           as: "section",
-           className: "StudioMonetiseOnboarding",
-           children: [(0, ik.jsx)(dk.M, {}), (0, ik.jsxs)("header", {
-             className: "StudioMonetiseHero",
-             children: [(0, ik.jsx)("span", {
-               className: "StudioMonetiseHeroIcon",
-               children: (0, ik.jsx)(Hk.c, {
-                 name: "sparkle"
-               })
-             }), (0, ik.jsx)("h1", {
-               className: "StudioMonetiseHeroTitle",
-               children: Gk ? Jk("creatorMonetise:onboardingTitle") : (0, Xk.k)(Jk, mk)
-             })]
-           }), (0, ik.jsx)("ul", {
-             className: "StudioMonetisePerks",
- ... (129 more removed lines; see GitHub link above)
+           className: "PluginsGrid SectionBody",
+           children: iV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L454-L498` → after: `L211-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L211-L214) · [Before (L454-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L454-L498)

```diff
-         visible: Gk,
-         fading: Qk
-       } = mk;
-       const {
-         milestones: hk,
-         rolledOver: ck,
-         barPosition: xk
-       } = kk, Hk = hk.length - 1, Jk = Math.max(0, Hk - (Gk - 1)), dk = 0 === Jk ? 0 : hk[Jk - 1].payoutUsd, Zk = 0 === Jk ? 0 : hk[Jk - 1].barSuperGems, jk = Gk + Qk, Mk = [];
-       for (let Pk = Jk, Lk = dk; Mk.length < jk; Pk++) {
-         var nk, ek;
-         const kk = Pk < hk.length ? hk[Pk] : null;
-         Lk = null !== (nk = null === kk || void 0 === kk ? void 0 : kk.payoutUsd) && void 0 !== nk ? nk : sk(Lk);
-         const mk = Pk < Hk ? "reached" : Pk === Hk ? "next" : "ahead",
-           Qk = Math.max(0, Mk.length + 1 - Gk);
-         Mk.push({
-           usd: Lk,
- ... (29 more removed lines; see GitHub link above)
+         plugin: GV,
+         callbacks: {
+           isEnabled: FV,
+           Um: kV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L500-L511` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L216) · [Before (L500-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L500-L511)

```diff
-         unlockedUsd: 0 === Hk ? 0 : hk[Hk - 1].payoutUsd,
-         nextUsd: hk[Hk].payoutUsd
-       }
-     }
- 
-     function xm(kk) {
-       return kk < 1e4 ? kk.toLocaleString() : (0, Qm.d)(kk)
-     }
- 
-     function Hm(kk) {
-       let {
-         line: mk
+         disabled: lV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L515-L520` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L220-L225) · [Before (L515-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L515-L520)

```diff
-       } = (0, xk.F)(), Qk = function(kk) {
-         return null !== kk.priceSuperGems && kk.barSuperGems < kk.priceSuperGems ? kk.priceSuperGems : null
-       }(mk);
-       return (0, ik.jsxs)("span", {
-         className: Dk()("CreatorPayoutLineCount", {
-           CreatorPayoutLineCountLost: null !== Qk && mk.barSuperGems <= 0
+       } = (0, fV.D)(), dV = FV();
+       return (0, yV.jsxs)(KV.e, {
+         level: 2,
+         className: iV()("PluginCard", {
+           PluginCardEnabled: dV,
+           PluginCardDisabledForm: lV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L522-L632` → after: `L227-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L227-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L227-L245) · [Before (L522-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L522-L632)

```diff
-         children: [(0, ik.jsx)(Ek.g, {}), null !== Qk && (0, ik.jsx)("s", {
-           className: "CreatorPayoutLineStruck",
-           children: Qk.toLocaleString()
-         }), mk.barSuperGems.toLocaleString(), null !== mk.reason && (0, ik.jsx)("span", {
-           className: "CreatorPayoutLineReason",
-           children: Gk(`creatorPayout:reason_${mk.reason}`)
-         })]
-       })
-     }
- 
-     function Jm(kk, mk) {
-       var Gk;
-       switch (mk.kind) {
-         case "adjustment":
-           return kk("creatorPayout:lineAdjustment");
-         case "superGemSale":
- ... (95 more removed lines; see GitHub link above)
+         "data-pad-focusable": !0,
+         "aria-disabled": lV || void 0,
+         onClick: () => {
+           lV || kV(!dV)
+         },
+         children: [(0, yV.jsx)("div", {
+           className: "PluginCardIcon",
+           children: (0, yV.jsx)("img", {
+             src: `/textures/games/classic/customGames/${GV}.png`,
+             alt: GV
+           })
+         }), (0, yV.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, yV.jsx)("div", {
+             className: "PluginCardTitle",
+             children: IV(MV[GV])
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L638-L655` → after: `L254-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L254-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L254-L260) · [Before (L638-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L638-L655)

```diff
-       rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
-       gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
-       cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
-     };
- 
-     function Um(kk) {
-       let {
-         part: mk
-       } = kk;
-       return (0, ik.jsx)("span", {
-         className: Xm[mk]
-       })
-     }
-     var gm = Gk(1925);
-     const lm = 4,
-       pm = {
- ... (2 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L658-L695` → after: `L263-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L263-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L263-L283) · [Before (L658-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L658-L695)

```diff
-         visible: 3,
-         fading: 1
-       };
-     const Cm = (0, Qk.memo)((function(kk) {
-       let {
-         usd: mk,
-         barSuperGems: Gk,
-         state: hk,
-         leftPercent: ck,
-         distance: Jk
-       } = kk;
-       const {
-         t: dk
-       } = (0, xk.F)(), Zk = (0, Qk.useRef)(null), jk = "next" === hk;
-       return (0, gm.c)(Zk, jk), (0, ik.jsxs)("li", {
-         ref: Zk,
- ... (22 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
+       }
+   },
+   38876: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => dV,
+       f: () => XV
+     });
+     var kV = FV(1649),
+       iV = (FV(76), FV(1414)),
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L699` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L287-L290) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L699)

```diff
-         track: mk
+         value: GV,
+         onChange: FV,
+         showAll: iV,
+         disabled: dV = !1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L703-L730` → after: `L294-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L294-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L294-L308) · [Before (L703-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L703-L730)

```diff
-       } = (0, xk.F)(), {
-         milestones: Qk,
-         fill: hk,
-         filled: ck,
-         startUsd: Jk,
-         fadeFrom: dk,
-         nextUsd: Zk
-       } = mk, jk = Qk.length, Mk = {
-         transform: `translateX(${0===ck?"-100%":`max(${100*(ck-1)}%, -100% + ${lm}px)`})`
-       };
-       return (0, ik.jsx)("div", {
-         className: "CreatorPayoutTrack",
-         children: (0, ik.jsxs)("div", {
-           className: "CreatorPayoutTrackRoad",
-           children: [ck > 0 && (0, ik.jsx)("div", {
-             className: "CreatorPayoutTrackGlow",
- ... (12 more removed lines; see GitHub link above)
+       } = (0, yV.D)();
+       return (0, IV.jsxs)("div", {
+         className: lV()("BloxdForm GamemodeForm", {
+           BasicOptions: !iV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: XV("classic:defaultGamemode")
+         }), (0, IV.jsx)(kV.e, {
+           level: 2,
+           className: "SectionBody",
+           children: fV.A.map((VV => iV || (0, fV.x)(VV) ? (0, IV.jsx)("button", {
+             type: "button",
+             className: lV()("WorldGamemode", {
+               Selected: GV === VV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L732-L789` → after: `L310-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L310-L313) · [Before (L732-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L732-L789)

```diff
-             children: (0, ik.jsxs)("div", {
-               className: "CreatorPayoutTrackFill",
-               style: Mk,
-               children: [hk.rolledOver > 0 && (0, ik.jsx)("span", {
-                 className: "CreatorPayoutFillRolledOver",
-                 style: {
-                   width: 100 * hk.rolledOver + "%"
-                 }
-               }), hk.memberCores > 0 && (0, ik.jsx)("span", {
-                 className: "CreatorPayoutFillCores",
-                 style: {
-                   width: 100 * hk.memberCores + "%"
-                 }
-               }), hk.superGems > 0 && (0, ik.jsx)("span", {
-                 className: "CreatorPayoutFillGems",
-                 style: {
- ... (42 more removed lines; see GitHub link above)
+             disabled: dV,
+             onClick: () => {
+               FV(VV)
+             },
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L791-L948` → after: `L315-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L315-L318) · [Before (L791-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L791-L948)

```diff
-               left: 100 * dk + "%"
-             }
-           })]
-         })
-       })
-     }
- 
-     function Rm(kk) {
-       let {
-         progress: mk,
-         joined: Gk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, xk.F)(), hk = cm(mk, (0, Mk.i)(Zk.q) ? qm : pm), {
-         fill: ck,
- ... (142 more removed lines; see GitHub link above)
+               "--background-image": `url(${KV.y[VV]})`
+             },
+             children: KV.u[VV]
+           }, VV) : null))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L955-L961` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L325-L330) · [Before (L955-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L955-L961)

```diff
-         load: {
-           state: mk,
-           loadingMore: Gk,
-           loadMore: hk,
-           onProduct: ck,
-           onDeleted: Zk
-         }
+         mapTypes: GV,
+         value: FV,
+         onChange: iV,
+         showAll: dV,
+         disabled: XV = !1,
+         children: MV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L965-L1121` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L334) · [Before (L965-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L965-L1121)

```diff
-       } = (0, xk.F)(), Mk = (0, im.e)(), nk = "loaded" === mk.status ? mk.data : null, ek = (0, Qk.useMemo)((() => null === nk ? [] : function(kk) {
-         let {
-           items: mk,
-           games: Gk
-         } = kk;
-         return Gk.flatMap((kk => {
-           const Gk = mk.filter((mk => mk.product.schematicId === kk));
-           return 0 === Gk.length ? [] : [{
-             schematicId: kk,
-             items: Gk
-           }]
-         }))
-       }(nk)), [nk]);
-       return (0, ik.jsxs)(pk.c, {
-         level: 2,
-         surface: "panel",
- ... (141 more removed lines; see GitHub link above)
+       } = (0, yV.D)();
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1123-L1131` → after: `L336-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L336-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L336-L350) · [Before (L1123-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L1123-L1131)

```diff
-         className: "StudioPage StudioMonetise AnimFadeIn",
-         children: [Dk && (0, ik.jsxs)("div", {
-           className: "StudioPageHeader",
-           children: [(0, ik.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: Ik ? kk("creatorMonetise:tab") : (0, Xk.k)(kk, zk)
-           }), Ak && (0, ik.jsxs)(dk.f, {
-             onPointerEnter: Lk,
-             onPointerDown: Lk,
+         className: lV()("BloxdForm MapTypeForm", {
+           BasicOptions: !dV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: LV("customLobby:mapType")
+         }), (0, IV.jsx)(kV.e, {
+           level: 2,
+           className: "SectionBody",
+           children: GV.map((VV => dV || (0, fV.y)(VV) ? (0, IV.jsx)("button", {
+             type: "button",
+             className: lV()("MapType", {
+               Selected: FV === VV
+             }),
+             disabled: XV,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1133` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L352) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L1133)

```diff
-               Lk(), Pk.current = null, Rk(!0)
+               iV(VV)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1135-L1197` → after: `L354-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L354-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L354-L359) · [Before (L1135-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L1135-L1197)

```diff
-             children: [(0, ik.jsx)(Hk.c, {
-               name: "file-lines"
-             }), kk("creatorMonetise:agreementTitle")]
-           })]
-         }), Bk && Wk && yk, "monetiseOnboarding" === zk.tab && (0, ik.jsx)(tk, {
-           status: zk,
-           isOwn: Ik,
-           onAccepted: () => {
-             qk(!0)
-           }
-         }), "monetiseRevoked" === zk.tab && Ik && (0, ik.jsx)(ek.c, {
-           status: zk
-         }), Kk && Fk, (uk || "monetiseOnboarding" === zk.tab && Ik) && (0, ik.jsx)(Pm, {
-           isOwn: Ik,
-           joined: uk,
-           state: wk
- ... (47 more removed lines; see GitHub link above)
+             style: {
+               "--background-image": `url(${KV.i[VV]})`
+             },
+             children: KV.g[VV]
+           }, VV) : null))
+         }), MV]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1201-L1547` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/150.js#L363-L364) · [Before (L1201-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/150.js#L1201-L1547)

```diff
-   9928: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => hk,
-       f: () => xk
-     });
-     const Qk = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
- ... (331 more removed lines; see GitHub link above)
+   8027: () => {},
+   38864: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/151.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/151.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L4-L19)

```diff
-   8016: (kk, mk) => {
-     mk.d = function(kk, mk) {
-       if (kk && mk) {
-         var Gk = Array.isArray(mk) ? mk : mk.split(","),
-           Qk = kk.name || "",
-           hk = (kk.type || "").toLowerCase(),
-           ck = hk.replace(/\/.*$/, "");
-         return Gk.some((function(kk) {
-           var mk = kk.trim().toLowerCase();
-           return "." === mk.charAt(0) ? Qk.toLowerCase().endsWith(mk) : mk.endsWith("/*") ? ck === mk.replace(/\/.*$/, "") : hk === mk
-         }))
-       }
-       return !0
-     }
-   },
-   7991: (kk, mk, Gk) => {
+   38885: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L21` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L6) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L21)

```diff
-       d: () => em
+       e: () => yV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L23-L270` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L8-L12) · [Before (L23-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L23-L270)

```diff
-     var Qk = Gk(68),
-       hk = Gk(7997),
-       ck = Gk.n(hk);
- 
-     function xk(kk, mk, Gk, Qk) {
-       return new(Gk || (Gk = Promise))((function(hk, ck) {
-         function xk(kk) {
-           try {
-             Jk(Qk.next(kk))
-           } catch (mk) {
-             ck(mk)
-           }
-         }
- 
-         function Hk(kk) {
-           try {
- ... (232 more removed lines; see GitHub link above)
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(7080),
+       KV = FV(1444);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L273` → after: `L15-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L15-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L15-L29) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L273)

```diff
-       return "object" === typeof kk && null !== kk
+       let {
+         locked: GV,
+         children: FV
+       } = VV;
+       const kV = (0, lV.useRef)(null),
+         yV = (0, fV.g)(kV, "y");
+       return (0, KV.jsx)("div", {
+         ref: kV,
+         className: iV()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: yV.before,
+           CreateCustomLobbyBodyMoreBelow: yV.after
+         }),
+         "data-pad-ignore": GV || void 0,
+         children: FV
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L277-L279` → after: `L53-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L53-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L53-L75) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L277-L279)

```diff
-       return lk(kk.target.files).map((function(kk) {
-         return jk(kk)
-       }))
+       const GV = {
+         requested: !1,
+         closed: !1,
+         requestClose: () => {}
+       };
+       KV.NotificationProvider.showCustomPopup({
+         body: FV => (0, eV.jsx)(YV, {
+           flow: GV,
+           close: FV,
+           ...VV
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         ignoreBackgroundPress: !0,
+         onExitButton: () => {
+           GV.requestClose("x")
+         },
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L283-L313` → after: `L79-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L79-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L79-L106) · [Before (L283-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L283-L313)

```diff
-       return xk(this, void 0, void 0, (function() {
-         return Hk(this, (function(mk) {
-           switch (mk.label) {
-             case 0:
-               return [4, Promise.all(kk.map((function(kk) {
-                 return kk.getFile()
-               })))];
-             case 1:
-               return [2, mk.sent().map((function(kk) {
-                 return jk(kk)
-               }))]
-           }
-         }))
-       }))
-     }
- 
- ... (15 more removed lines; see GitHub link above)
+       let {
+         flow: GV,
+         close: FV,
+         onCreating: KV,
+         onCreated: gV,
+         onFailedClosed: YV,
+         join: wV
+       } = VV;
+       const {
+         t: oV
+       } = (0, fV.D)(), [OV, tV] = (0, iV.useState)(kV.u), [qV, AV] = (0, iV.useState)(!1), [TV, cV] = (0, iV.useState)(!1), [pV, aV] = (0, iV.useState)(""), BV = (0, iV.useRef)(performance.now()), mV = (0, LV.d)();
+       (0, iV.useEffect)((() => {
+         (0, RV.w)()
+       }), []);
+       const DV = () => (performance.now() - BV.current) / 1e3,
+         CV = VV => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L315-L391` → after: `L108-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L108-L116) · [Before (L315-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L315-L391)

```diff
-         }))
-       }))
-     }
- 
-     function gk(kk) {
-       return kk.filter((function(kk) {
-         return -1 === Mk.indexOf(kk.name)
-       }))
-     }
- 
-     function lk(kk) {
-       if (null === kk) return [];
-       for (var mk = [], Gk = 0; Gk < kk.length; Gk++) {
-         var Qk = kk[Gk];
-         mk.push(Qk)
-       }
- ... (61 more removed lines; see GitHub link above)
+         }),
+         UV = VV => {
+           (0, RV.h)(VV, DV()), GV.requested = !0, cV(!0), KV(!0), aV(""), (0, RV.s)(OV), lV.d.createPersonalWorld(OV).then((VV => {
+             KV(!1);
+             const kV = gV(VV);
+             !GV.closed && mV.current ? (FV(), wV(VV)) : kV || (0, RV.m)("tX")
+           }), (VV => {
+             if (console.error("Failed to create personal world:", VV), KV(!1), GV.requested = !1, GV.closed || !mV.current) return (0, RV.m)("none"), void YV(VV);
+             aV(VV.message), cV(!1)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L393-L409` → after: `L118-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L118-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L118-L198) · [Before (L393-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L393-L409)

```diff
-         }()
-       }))
-     }
- 
-     function Lk(kk) {
-       return xk(this, void 0, void 0, (function() {
-         return Hk(this, (function(mk) {
-           return [2, new Promise((function(mk, Gk) {
-             kk.file((function(Gk) {
-               var Qk = jk(Gk, kk.fullPath);
-               mk(Qk)
-             }), (function(kk) {
-               Gk(kk)
-             }))
-           }))]
-         }))
- ... (1 more removed lines; see GitHub link above)
+         };
+       (0, iV.useLayoutEffect)((() => {
+         GV.requestClose = VV => {
+           if (GV.requested || pV) return (0, RV.h)(VV, DV()), void FV();
+           UV(VV)
+         }
+       }));
+       const JV = (0, RV.e)(OV, oV);
+       return (0, eV.jsxs)("div", {
+         className: "CreateCustomLobby FirstWorldSetup",
+         children: [(0, eV.jsx)(MV.d, {
+           children: oV("homePage:myWorld")
+         }), (0, eV.jsxs)("div", {
+           className: "FirstWorldSetupLead",
+           children: [(0, eV.jsx)("div", {
+             className: "FirstWorldSetupSummary",
+ ... (65 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L411` → after: `L200-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L200-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L200-L211) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L411)

```diff
-     var ik = Gk(8016);
+   },
+   8036: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => dV
+     });
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(7126),
+       fV = FV(1565),
+       KV = FV(1649),
+       yV = FV(1444);
+     const IV = [...lV.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L414-L431` → after: `L214-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L214-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L214-L240) · [Before (L414-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L414-L431)

```diff
-       return function(kk) {
-         if (Array.isArray(kk)) return ak(kk)
-       }(kk) || function(kk) {
-         if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
-       }(kk) || Dk(kk) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function Tk(kk, mk) {
-       var Gk = Object.keys(kk);
-       if (Object.getOwnPropertySymbols) {
-         var Qk = Object.getOwnPropertySymbols(kk);
-         mk && (Qk = Qk.filter((function(mk) {
-           return Object.getOwnPropertyDescriptor(kk, mk).enumerable
-         }))), Gk.push.apply(Gk, Qk)
- ... (2 more removed lines; see GitHub link above)
+       const {
+         disabled: GV,
+         hideWrapper: FV
+       } = VV, {
+         t: kV
+       } = (0, fV.D)(), iV = (VV.advancedMode ? IV.map((GV => [GV, VV.callbacks[GV]])) : lV.k.map((GV => [GV, VV.callbacks[GV]]))).map((VV => {
+         let [FV, kV] = VV;
+         return (0, yV.jsx)(XV, {
+           plugin: FV,
+           callbacks: kV,
+           disabled: GV
+         }, FV)
+       }));
+       return FV ? (0, yV.jsx)("div", {
+         className: "PluginsGrid",
+         children: iV
+ ... (11 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L435-L492` → after: `L244-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L244-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L244-L285) · [Before (L435-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L435-L492)

```diff
-       for (var mk = 1; mk < arguments.length; mk++) {
-         var Gk = null != arguments[mk] ? arguments[mk] : {};
-         mk % 2 ? Tk(Object(Gk), !0).forEach((function(mk) {
-           Sk(kk, mk, Gk[mk])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Gk)) : Tk(Object(Gk)).forEach((function(mk) {
-           Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(Gk, mk))
-         }))
-       }
-       return kk
-     }
- 
-     function Sk(kk, mk, Gk) {
-       return mk in kk ? Object.defineProperty(kk, mk, {
-         value: Gk,
-         enumerable: !0,
-         configurable: !0,
- ... (42 more removed lines; see GitHub link above)
+       let {
+         plugin: GV,
+         callbacks: {
+           isEnabled: FV,
+           Um: kV
+         },
+         disabled: lV
+       } = VV;
+       const {
+         t: IV
+       } = (0, fV.D)(), dV = FV();
+       return (0, yV.jsxs)(KV.e, {
+         level: 2,
+         className: iV()("PluginCard", {
+           PluginCardEnabled: dV,
+           PluginCardDisabledForm: lV
+ ... (26 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L494-L516` → after: `L287-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L287-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L287-L294) · [Before (L494-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L494-L516)

```diff
-     var wk = "file-invalid-type",
-       Ek = "file-too-large",
-       Yk = "file-too-small",
-       Ok = "too-many-files",
-       Kk = function(kk) {
-         kk = Array.isArray(kk) && 1 === kk.length ? kk[0] : kk;
-         var mk = Array.isArray(kk) ? "one of ".concat(kk.join(", ")) : kk;
-         return {
-           code: wk,
-           message: "File type must be ".concat(mk)
-         }
-       },
-       bk = function(kk) {
-         return {
-           code: Ek,
-           message: "File is larger than ".concat(kk, " ").concat(1 === kk ? "byte" : "bytes")
- ... (7 more removed lines; see GitHub link above)
+     const MV = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L519-L563` → after: `L297-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L297-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L297-L303) · [Before (L519-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L519-L563)

```diff
-         code: Ok,
-         message: "Too many files"
-       };
- 
-     function Nk(kk, mk) {
-       var Gk = "application/x-moz-file" === kk.type || (0, ik.d)(kk, mk);
-       return [Gk, Gk ? null : Kk(mk)]
-     }
- 
-     function Wk(kk, mk, Gk) {
-       if (Vk(kk.size))
-         if (Vk(mk) && Vk(Gk)) {
-           if (kk.size > Gk) return [!1, bk(Gk)];
-           if (kk.size < mk) return [!1, tk(mk)]
-         } else {
-           if (Vk(mk) && kk.size < mk) return [!1, tk(mk)];
- ... (29 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L565-L577` → after: `L305-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L305-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L305-L317) · [Before (L565-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L565-L577)

```diff
-     }
- 
-     function fk(kk) {
-       return "audio/*" === kk || "video/*" === kk || "image/*" === kk || "text/*" === kk || /\w+\/[-+.\w]+/g.test(kk)
-     }
- 
-     function rk(kk) {
-       return /^.*\.[\w]+$/.test(kk)
-     }
-     var sk = ["children"],
-       km = ["open"],
-       mm = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       Gm = ["refKey", "onChange", "onClick"];
+   },
+   38876: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => dV,
+       f: () => XV
+     });
+     var kV = FV(1649),
+       iV = (FV(76), FV(1414)),
+       lV = FV.n(iV),
+       fV = FV(7126),
+       KV = FV(481),
+       yV = FV(1565),
+       IV = FV(1444);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L580-L637` → after: `L320-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L320-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L320-L354) · [Before (L580-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L580-L637)

```diff
-       return function(kk) {
-         if (Array.isArray(kk)) return xm(kk)
-       }(kk) || function(kk) {
-         if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
-       }(kk) || cm(kk) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function hm(kk, mk) {
-       return function(kk) {
-         if (Array.isArray(kk)) return kk
-       }(kk) || function(kk, mk) {
-         var Gk = null == kk ? null : "undefined" !== typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
-         if (null == Gk) return;
-         var Qk, hk, ck = [],
- ... (42 more removed lines; see GitHub link above)
+       let {
+         value: GV,
+         onChange: FV,
+         showAll: iV,
+         disabled: dV = !1
+       } = VV;
+       const {
+         t: XV
+       } = (0, yV.D)();
+       return (0, IV.jsxs)("div", {
+         className: lV()("BloxdForm GamemodeForm", {
+           BasicOptions: !iV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: XV("classic:defaultGamemode")
+ ... (19 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L641-L653` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L358-L359) · [Before (L641-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L641-L653)

```diff
-       for (var mk = 1; mk < arguments.length; mk++) {
-         var Gk = null != arguments[mk] ? arguments[mk] : {};
-         mk % 2 ? Hm(Object(Gk), !0).forEach((function(mk) {
-           dm(kk, mk, Gk[mk])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Gk)) : Hm(Object(Gk)).forEach((function(mk) {
-           Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(Gk, mk))
-         }))
-       }
-       return kk
-     }
- 
-     function dm(kk, mk, Gk) {
-       return mk in kk ? Object.defineProperty(kk, mk, {
+       let {
+         mapTypes: GV,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L655-L1075` → after: `L361-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L361-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L361-L393) · [Before (L655-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L655-L1075)

```diff
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : kk[mk] = Gk, kk
-     }
- 
-     function Zm(kk, mk) {
-       if (null == kk) return {};
-       var Gk, Qk, hk = function(kk, mk) {
-         if (null == kk) return {};
-         var Gk, Qk, hk = {},
-           ck = Object.keys(kk);
-         for (Qk = 0; Qk < ck.length; Qk++) Gk = ck[Qk], mk.indexOf(Gk) >= 0 || (hk[Gk] = kk[Gk]);
-         return hk
-       }(kk, mk);
-       if (Object.getOwnPropertySymbols) {
- ... (405 more removed lines; see GitHub link above)
+         onChange: iV,
+         showAll: dV,
+         disabled: XV = !1,
+         children: MV
+       } = VV;
+       const {
+         t: LV
+       } = (0, yV.D)();
+       return (0, IV.jsxs)("div", {
+         className: lV()("BloxdForm MapTypeForm", {
+           BasicOptions: !dV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: LV("customLobby:mapType")
+         }), (0, IV.jsx)(kV.e, {
+ ... (17 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1078-L1116` → after: `L396-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/151.js#L396-L398) · [Before (L1078-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/151.js#L1078-L1116)

```diff
- 
-     function Xm(kk, mk) {
-       switch (mk.type) {
-         case "focus":
-           return Jm(Jm({}, kk), {}, {
-             bD: !0
-           });
-         case "blur":
-           return Jm(Jm({}, kk), {}, {
-             bD: !1
-           });
-         case "openDialog":
-           return Jm(Jm({}, nm), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
- ... (23 more removed lines; see GitHub link above)
+   },
+   8027: () => {},
+   38864: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 1. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L5-L18198` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L4-L6) · [Before (L5-L18198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L5-L18198)

```diff
-   9266: function(kk, mk, Gk) {
-     var Qk;
-     ! function() {
-       var hk, ck = 1e9,
-         xk = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         Hk = !0,
-         Jk = "[DecimalError] ",
-         dk = Jk + "Invalid argument: ",
-         Zk = Jk + "Exponent out of range: ",
-         jk = Math.floor,
- ... (18178 more removed lines; see GitHub link above)
+   9721: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => UG
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L18200-L18399` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L8-L32) · [Before (L18200-L18399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L18200-L18399)

```diff
-     var Uc = Gk(9280),
-       gc = Gk(9165);
- 
-     function lc(kk) {
-       for (var mk = kk.length, Gk = new Array(mk); --mk >= 0;) Gk[mk] = mk;
-       return Gk
-     }
- 
-     function pc(kk, mk) {
-       return kk[mk]
-     }
- 
-     function qc(kk) {
-       const mk = [];
-       return mk.key = kk, mk
-     }
- ... (184 more removed lines; see GitHub link above)
+     FV(7981);
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(7972),
+       fV = FV(1565),
+       KV = FV(1897),
+       yV = FV(1988),
+       IV = FV(1979),
+       dV = FV(1463),
+       XV = FV(1472),
+       MV = FV(1186),
+       LV = FV(9727),
+       jV = FV(9733),
+       RV = FV(7969),
+       eV = FV(9741),
+       gV = (FV(9736), FV(9755)),
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L18402-L18448` → after: `L35-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L35-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L35-L55) · [Before (L18402-L18448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L18402-L18448)

```diff
-       var mk = Jx(kk, 2),
-         Gk = mk[0],
-         Qk = mk[1],
-         hk = Gk,
-         ck = Qk;
-       return Gk > Qk && (hk = Qk, ck = Gk), [hk, ck]
-     }
- 
-     function Mx(kk, mk, Gk) {
-       if (kk.lte(0)) return new(Vc())(0);
-       var Qk = xx.getDigitCount(kk.toNumber()),
-         hk = new(Vc())(10).pow(Qk),
-         ck = kk.div(hk),
-         xk = 1 !== Qk ? .05 : .1,
-         Hk = new(Vc())(Math.ceil(ck.div(xk).toNumber())).add(Gk).mul(xk).mul(hk);
-       return mk ? Hk : new(Vc())(Math.ceil(Hk))
- ... (31 more removed lines; see GitHub link above)
+       let {
+         canEdit: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)();
+       return (0, TV.jsxs)(wV.e, {
+         level: 2,
+         surface: "panel",
+         className: "StudioMonetiseSection StudioMonetiseNoGames",
+         children: [(0, TV.jsx)(KV.e, {
+           name: "gamepad"
+         }), (0, TV.jsx)("p", {
+           children: FV(GV ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
+         }), GV && (0, TV.jsxs)(YV.LinkPreserveSearch, {
+           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L18525-L18555` → after: `L60-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L60-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L60-L98) · [Before (L18525-L18555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L18525-L18555)

```diff
-       return function(kk) {
-         if (Array.isArray(kk)) return Rx(kk)
-       }(kk) || function(kk) {
-         if ("undefined" !== typeof Symbol && null != kk[Symbol.iterator] || null != kk["@@iterator"]) return Array.from(kk)
-       }(kk) || function(kk, mk) {
-         if (!kk) return;
-         if ("string" === typeof kk) return Rx(kk, mk);
-         var Gk = Object.prototype.toString.call(kk).slice(8, -1);
-         "Object" === Gk && kk.constructor && (Gk = kk.constructor.name);
-         if ("Map" === Gk || "Set" === Gk) return Array.from(kk);
-         if ("Arguments" === Gk || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gk)) return Rx(kk, mk)
-       }(kk) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
- ... (15 more removed lines; see GitHub link above)
+       let {
+         game: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)(), kV = GV.products.filter((VV => "membership" === VV.kind)).length, iV = GV.products.filter(gV.f).length, lV = GV.products.filter(qV.v).length;
+       return (0, TV.jsx)("li", {
+         children: (0, TV.jsxs)(YV.LinkPreserveSearch, {
+           className: "StudioMonetiseGame",
+           to: (0, AV.d)(GV.schematicId),
+           children: [(0, TV.jsxs)("span", {
+             className: "StudioMonetiseGameText",
+             children: [(0, TV.jsx)("span", {
+               className: "StudioMonetiseGameTitle",
+               children: GV.published ? GV.name : FV("creatorMonetise:gameDraft", {
+                 name: GV.name
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L18559-L18567` → after: `L102-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L102-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L102-L154) · [Before (L18559-L18567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L18559-L18567)

```diff
-       for (var mk = 1; mk < arguments.length; mk++) {
-         var Gk = null != arguments[mk] ? arguments[mk] : {};
-         mk % 2 ? Px(Object(Gk), !0).forEach((function(mk) {
-           ix(kk, mk, Gk[mk])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Gk)) : Px(Object(Gk)).forEach((function(mk) {
-           Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(Gk, mk))
-         }))
-       }
-       return kk
+       let {
+         owner: GV,
+         justAccepted: FV,
+         state: kV
+       } = VV;
+       const {
+         t: iV
+       } = (0, fV.D)(), lV = null === GV, IV = "loaded" === kV.status ? kV.data : null, dV = null === IV ? 0 : (0, tV.c)(IV);
+       return (0, TV.jsxs)(TV.Fragment, {
+         children: [FV && (0, TV.jsxs)("div", {
+           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
+           children: [(0, TV.jsx)(KV.e, {
+             name: "circle-check"
+           }), iV("creatorMonetise:accepted")]
+         }), "monetiseRevoked" === (null === GV || void 0 === GV ? void 0 : GV.tab) && (0, TV.jsxs)("div", {
+           className: "StudioMonetiseNotice",
+ ... (37 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L18570-L18588` → after: `L178-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L178-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L178-L192) · [Before (L18570-L18588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L18570-L18588)

```diff
-     function ix(kk, mk, Gk) {
-       return (mk = function(kk) {
-         var mk = function(kk, mk) {
-           if ("object" != Cx(kk) || !kk) return kk;
-           var Gk = kk[Symbol.toPrimitive];
-           if (void 0 !== Gk) {
-             var Qk = Gk.call(kk, mk || "default");
-             if ("object" != Cx(Qk)) return Qk;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === mk ? String : Number)(kk)
-         }(kk, "string");
-         return "symbol" == Cx(mk) ? mk : mk + ""
-       }(mk)) in kk ? Object.defineProperty(kk, mk, {
-         value: Gk,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function rV() {
+       const {
+         t: VV
+       } = (0, fV.D)(), {
+         userContext: GV
+       } = (0, XV.e)(), FV = GV.isLoggedIn();
+       return (0, TV.jsx)(IV.W, {
+         className: "StudioMonetiseFix",
+         onClick: () => {
+           FV ? CV.f.openAccountSettings() : (0, UV.d)({
+             titleKey: "creatorMonetise:logInTitle"
+           })
+         },
+         children: VV(FV ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L18591-L18592` → after: `L195-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L195-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L195-L231) · [Before (L18591-L18592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L18591-L18592)

```diff
-     function Ix(kk, mk, Gk) {
-       return ic()(kk) || ic()(mk) ? Gk : (0, lx.y)(mk) ? Dc()(kk, mk, Gk) : Tc()(mk) ? mk(kk) : Gk
+     function ZV(VV) {
+       let {
+         status: GV,
+         isOwn: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, fV.D)();
+       return (0, TV.jsx)("ul", {
+         className: "StudioMonetiseRequirementList",
+         children: RV.f.map((VV => {
+           const iV = GV.requirements[VV];
+           return (0, TV.jsxs)(wV.e, {
+             level: 2,
+             surface: "card",
+             as: "li",
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L18595-L18697` → after: `L234-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L234-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L234-L261) · [Before (L18595-L18697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L18595-L18697)

```diff
-     function Tx(kk, mk, Gk, Qk) {
-       var hk = wc()(kk, (function(kk) {
-         return Ix(kk, mk)
-       }));
-       if ("number" === Gk) {
-         var ck = hk.filter((function(kk) {
-           return (0, lx.z)(kk) || parseFloat(kk)
-         }));
-         return ck.length ? [Pc()(ck), oc()(ck)] : [1 / 0, -1 / 0]
-       }
-       return (Qk ? hk.filter((function(kk) {
-         return !ic()(kk)
-       })) : hk).map((function(kk) {
-         return (0, lx.y)(kk) || kk instanceof Date ? kk : ""
-       }))
-     }
- ... (87 more removed lines; see GitHub link above)
+     function WV(VV) {
+       let {
+         status: GV,
+         isOwn: FV,
+         onAccepted: iV
+       } = VV;
+       const {
+         t: yV
+       } = (0, fV.D)(), [dV, MV] = (0, kV.useState)(!1), [jV, eV] = (0, kV.useState)(!1), [gV, YV] = (0, kV.useState)(!1), oV = null !== GV.agreement, {
+         unmetCount: OV,
+         canAccept: tV
+       } = (0, RV.r)(GV, FV), qV = function(VV) {
+         return 0 === VV ? null : 1 === VV ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
+       }(OV), {
+         userContext: AV
+       } = (0, XV.e)();
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L18699-L18731` → after: `L263-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L263-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L263-L310) · [Before (L18699-L18731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L18699-L18731)

```diff
-             }
-           }
-         return ck
-       },
-       Dx = function(kk) {
-         var mk = kk.barGap,
-           Gk = kk.barCategoryGap,
-           Qk = kk.bandSize,
-           hk = kk.sizeList,
-           ck = void 0 === hk ? [] : hk,
-           xk = kk.maxBarSize,
-           Hk = ck.length;
-         if (Hk < 1) return null;
-         var Jk, dk = (0, lx.n)(mk, Qk, 0, !0),
-           Zk = [];
-         if (ck[0].barSize === +ck[0].barSize) {
- ... (17 more removed lines; see GitHub link above)
+             }), (0, TV.jsx)("h1", {
+               className: "StudioMonetiseHeroTitle",
+               children: FV ? yV("creatorMonetise:onboardingTitle") : (0, RV.l)(yV, GV)
+             })]
+           }), (0, TV.jsx)("ul", {
+             className: "StudioMonetisePerks",
+             children: uV.map((VV => {
+               let {
+                 id: GV,
+                 icon: FV,
+                 titleKey: kV,
+                 bodyKey: iV
+               } = VV;
+               return (0, TV.jsxs)(wV.e, {
+                 level: 2,
+                 surface: "card",
+ ... (32 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L18733-L19001` → after: `L312-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L312-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L312-L326) · [Before (L18733-L19001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L18733-L19001)

```diff
-               Qk = [].concat(ox(kk), [Gk]);
-             return ek = Qk[Qk.length - 1].position, mk.stackList && mk.stackList.length && mk.stackList.forEach((function(kk) {
-               Qk.push({
-                 item: kk,
-                 position: ek
-               })
-             })), Qk
-           }), Zk)
-         } else {
-           var Xk = (0, lx.n)(Gk, Qk, 0, !0);
-           Qk - 2 * Xk - (Hk - 1) * dk <= 0 && (dk = 0);
-           var Uk = (Qk - 2 * Xk - (Hk - 1) * dk) / Hk;
-           Uk > 1 && (Uk >>= 0);
-           var gk = xk === +xk ? Math.min(Uk, xk) : Uk;
-           Jk = ck.reduce((function(kk, mk, Gk) {
-             var Qk = [].concat(ox(kk), [{
- ... (253 more removed lines; see GitHub link above)
+               children: [(0, TV.jsx)(KV.e, {
+                 name: tV ? RV.o.icon : "lock"
+               }), yV(null !== qV && void 0 !== qV ? qV : RV.o.labelKey)]
+             }), gV && (0, TV.jsx)("div", {
+               className: "StudioMonetiseAcceptError",
+               children: yV("creatorMonetise:enableFailed")
+             })]
+           })]
+         }), dV && (0, TV.jsx)(LV.b, {
+           close: () => {
+             MV(!1)
+           },
+           mode: {
+             kind: "accept",
+             onAccepted: iV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19003-L19023` → after: `L328-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L328-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L328-L345) · [Before (L19003-L19023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19003-L19023)

```diff
-         },
-         positive: function(kk) {
-           var mk = kk.length;
-           if (!(mk <= 0))
-             for (var Gk = 0, Qk = kk[0].length; Gk < Qk; ++Gk)
-               for (var hk = 0, ck = 0; ck < mk; ++ck) {
-                 var xk = Yc()(kk[ck][Gk][1]) ? kk[ck][Gk][0] : kk[ck][Gk][1];
-                 xk >= 0 ? (kk[ck][Gk][0] = hk, kk[ck][Gk][1] = hk + xk, hk = kk[ck][Gk][1]) : (kk[ck][Gk][0] = 0, kk[ck][Gk][1] = 0)
-               }
-         }
-       },
-       Fx = function(kk, mk, Gk) {
-         var Qk = mk.map((function(kk) {
-             return kk.props.dataKey
-           })),
-           hk = yx[Gk],
- ... (5 more removed lines; see GitHub link above)
+         })]
+       })
+     }
+     var vV = FV(1870),
+       SV = FV(8051);
+     const PV = [{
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
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19025-L19111` → after: `L347-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L347-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L347-L351) · [Before (L19025-L19111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19025-L19111)

```diff
-             function hk(hk) {
-               var ck, xk, Hk = Array.from(kk.apply(this, arguments), qc),
-                 Jk = Hk.length,
-                 dk = -1;
-               for (const kk of hk)
-                 for (ck = 0, ++dk; ck < Jk; ++ck)(Hk[ck][dk] = [0, +Qk(kk, Hk[ck].key, dk, hk)]).data = kk;
-               for (ck = 0, xk = (0, Uc.e)(mk(Hk)); ck < Jk; ++ck) Hk[xk[ck]].index = ck;
-               return Gk(Hk, xk), Hk
-             }
-             return hk.keys = function(mk) {
-               return arguments.length ? (kk = "function" === typeof mk ? mk : (0, gc.e)(Array.from(mk)), hk) : kk
-             }, hk.value = function(kk) {
-               return arguments.length ? (Qk = "function" === typeof kk ? kk : (0, gc.e)(+kk), hk) : Qk
-             }, hk.order = function(kk) {
-               return arguments.length ? (mk = null == kk ? lc : "function" === typeof kk ? kk : (0, gc.e)(Array.from(kk)), hk) : mk
-             }, hk.offset = function(kk) {
- ... (71 more removed lines; see GitHub link above)
+     function HV() {
+       const {
+         t: VV
+       } = (0, fV.D)(), [GV, FV] = (0, kV.useState)(!1), iV = () => {
+         FV(!1)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19113-L19129` → after: `L353-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L353-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L353-L399) · [Before (L19113-L19129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19113-L19129)

```diff
- 
-     function sx(kk) {
-       var mk = kk.axis,
-         Gk = kk.ticks,
-         Qk = kk.bandSize,
-         hk = kk.entry,
-         ck = kk.index,
-         xk = kk.dataKey;
-       if ("category" === mk.type) {
-         if (!mk.allowDuplicatedCategory && mk.dataKey && !ic()(hk[mk.dataKey])) {
-           var Hk = (0, lx.g)(Gk, "value", hk[mk.dataKey]);
-           if (Hk) return Hk.coordinate + Qk / 2
-         }
-         return Gk[ck] ? Gk[ck].coordinate + Qk / 2 : null
-       }
-       var Jk = Ix(hk, ic()(xk) ? mk.dataKey : xk);
- ... (1 more removed lines; see GitHub link above)
+       return (0, TV.jsxs)(TV.Fragment, {
+         children: [(0, TV.jsx)("button", {
+           type: "button",
+           className: "CreatorPayoutHelpButton",
+           "aria-label": VV("creatorPayout:help"),
+           onClick: () => {
+             FV(!0)
+           },
+           children: (0, TV.jsx)(KV.e, {
+             name: "circle-question"
+           })
+         }), GV && (0, TV.jsx)(vV.i, {
+           close: iV,
+           exitButton: !0,
+           tone: "neutral",
+           title: "creatorPayout:helpTitle",
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19131-L19242` → after: `L401-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L401-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L401-L412) · [Before (L19131-L19242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19131-L19242)

```diff
-     var kH = function(kk) {
-         var mk = kk.axis,
-           Gk = kk.ticks,
-           Qk = kk.offset,
-           hk = kk.bandSize,
-           ck = kk.entry,
-           xk = kk.index;
-         if ("category" === mk.type) return Gk[xk] ? Gk[xk].coordinate + Qk : null;
-         var Hk = Ix(ck, mk.dataKey, mk.domain[xk]);
-         return ic()(Hk) ? null : mk.scale(Hk) - hk / 2 + Qk
-       },
-       mH = function(kk) {
-         var mk = kk.numericAxis,
-           Gk = mk.scale.domain();
-         if ("number" === mk.type) {
-           var Qk = Math.min(Gk[0], Gk[1]),
- ... (96 more removed lines; see GitHub link above)
+     var nV = FV(7231);
+     const xV = 110.01100110011001,
+       sV = xV / .23,
+       NV = 5.99;
+     const zV = [50, 100, 150, 250, 500, 750, 1e3],
+       bV = [{
+         fromUsd: 1e3,
+         stepUsd: 250
+       }, {
+         fromUsd: 1e4,
+         stepUsd: 1e3
+       }];
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19245-L19249` → after: `L415-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L415-L421) · [Before (L19245-L19249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19245-L19249)

```diff
-       return hk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
-         return typeof kk
-       } : function(kk) {
-         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
-       }, hk(kk)
+       const GV = zV.find((GV => GV > VV));
+       if (void 0 !== GV) return GV;
+       const {
+         fromUsd: FV,
+         stepUsd: kV
+       } = bV.reduce(((GV, FV) => FV.fromUsd <= VV ? FV : GV));
+       return FV + (Math.floor((VV - FV) / kV) + 1) * kV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19252-L19260` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L424-L425) · [Before (L19252-L19260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19252-L19260)

```diff
-     function ck(kk, mk) {
-       var Gk = Object.keys(kk);
-       if (Object.getOwnPropertySymbols) {
-         var Qk = Object.getOwnPropertySymbols(kk);
-         mk && (Qk = Qk.filter((function(mk) {
-           return Object.getOwnPropertyDescriptor(kk, mk).enumerable
-         }))), Gk.push.apply(Gk, Qk)
-       }
-       return Gk
+     function QV(VV) {
+       return Math.round(VV * sV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19264-L19270` → after: `L429-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L429-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L429-L437) · [Before (L19264-L19270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19264-L19270)

```diff
-       for (var mk = 1; mk < arguments.length; mk++) {
-         var Gk = null != arguments[mk] ? arguments[mk] : {};
-         mk % 2 ? ck(Object(Gk), !0).forEach((function(mk) {
-           Hk(kk, mk, Gk[mk])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Gk)) : ck(Object(Gk)).forEach((function(mk) {
-           Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(Gk, mk))
-         }))
+       const GV = [];
+       for (let FV = hV(0);; FV = hV(FV)) {
+         const kV = QV(FV),
+           iV = VV >= kV;
+         if (GV.push({
+             payoutUsd: FV,
+             barSuperGems: kV,
+             reached: iV
+           }), !iV) return GV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19295-L19426` → after: `L440-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L440-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L440-L450) · [Before (L19295-L19426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19295-L19426)

```diff
-     var Jk = {
-         widthCache: {},
-         cacheCount: 0
-       },
-       dk = {
-         position: "absolute",
-         top: "-20000px",
-         left: 0,
-         padding: 0,
-         margin: 0,
-         border: "none",
-         whiteSpace: "pre"
-       },
-       Zk = "recharts_measurement_span";
-     var jk = function(kk) {
-         var mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
- ... (116 more removed lines; see GitHub link above)
+     var GG = FV(2603),
+       FG = FV(9974);
+     const kG = {
+       superGems: 0,
+       memberCoreDays: 0,
+       barPosition: 0,
+       rolledOver: 0,
+       periodStart: null,
+       milestones: VG(0),
+       transactions: []
+     };
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19428-L19445` → after: `L452-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L452-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L452-L473) · [Before (L19428-L19445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19428-L19445)

```diff
-     function Lk(kk, mk, Gk) {
-       return kk && kk.length ? kk.find((function(kk) {
-         return kk && ("function" === typeof mk ? mk(kk) : Jk()(kk, mk)) === Gk
-       })) : null
-     }
-     var ik = function(kk) {
-         if (!kk || !kk.length) return null;
-         for (var mk = kk.length, Gk = 0, Qk = 0, hk = 0, ck = 0, xk = 1 / 0, Hk = -1 / 0, Jk = 0, dk = 0, Zk = 0; Zk < mk; Zk++) Gk += Jk = kk[Zk].cx || 0, Qk += dk = kk[Zk].cy || 0, hk += Jk * dk, ck += Jk * Jk, xk = Math.min(xk, Jk), Hk = Math.max(Hk, Jk);
-         var jk = mk * ck !== Gk * Gk ? (mk * hk - Gk * Qk) / (mk * ck - Gk * Gk) : 0;
-         return {
-           xmin: xk,
-           xmax: Hk,
-           a: jk,
-           b: (Qk - jk * Gk) / mk
-         }
-       },
- ... (2 more removed lines; see GitHub link above)
+     function iG(VV, GV) {
+       let {
+         visible: FV,
+         fading: kV
+       } = GV;
+       const {
+         milestones: iV,
+         rolledOver: lV,
+         barPosition: fV
+       } = VV, KV = iV.length - 1, yV = Math.max(0, KV - (FV - 1)), IV = 0 === yV ? 0 : iV[yV - 1].payoutUsd, dV = 0 === yV ? 0 : iV[yV - 1].barSuperGems, XV = FV + kV, MV = [];
+       for (let qV = yV, AV = IV; MV.length < XV; qV++) {
+         var LV, jV;
+         const VV = qV < iV.length ? iV[qV] : null;
+         AV = null !== (LV = null === VV || void 0 === VV ? void 0 : VV.payoutUsd) && void 0 !== LV ? LV : hV(AV);
+         const GV = qV < KV ? "reached" : qV === KV ? "next" : "ahead",
+           kV = Math.max(0, MV.length + 1 - FV);
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19447-L19464` → after: `L475-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L475-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L475-L501) · [Before (L19447-L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19447-L19464)

```diff
-   },
-   9057: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Qk
-     });
-     var Qk = {
-       isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
-       get: function(kk) {
-         return Qk[kk]
-       },
-       set: function(kk, mk) {
-         if ("string" === typeof kk) Qk[kk] = mk;
-         else {
-           var Gk = Object.keys(kk);
-           Gk && Gk.length && Gk.forEach((function(mk) {
-             Qk[mk] = kk[mk]
- ... (2 more removed lines; see GitHub link above)
+       const RV = VV => {
+           let GV = dV;
+           for (const [FV, kV] of MV.entries()) {
+             if (VV < kV.barSuperGems) return (0, GG.d)((FV + (VV - GV) / (kV.barSuperGems - GV)) / XV, 0, 1);
+             GV = kV.barSuperGems
+           }
+           return 1
+         },
+         eV = RV(fV),
+         gV = Math.min(eV, RV(lV)),
+         YV = Math.max(0, VV.superGems),
+         wV = (oV = VV.memberCoreDays, Math.round(oV * NV * xV / 7));
+       var oV;
+       const OV = YV + wV === 0 ? 0 : wV / (YV + wV),
+         tV = eV - gV;
+       return {
+ ... (11 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19467-L19483` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L504-L506) · [Before (L19467-L19483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19467-L19483)

```diff
-   },
-   9291: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Qk
-     });
-     var Qk = function(kk, mk) {
-       var Gk = kk.alwaysShow,
-         Qk = kk.ifOverflow;
-       return Gk && (Qk = "extendDomain"), Qk === mk
-     }
-   },
-   8475: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Qk
-     });
-     var Qk = function(kk, mk) {
- ... (1 more removed lines; see GitHub link above)
+ 
+     function lG(VV) {
+       return VV < 1e4 ? VV.toLocaleString() : (0, FG.b)(VV)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19485-L19492` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L508-L509) · [Before (L19485-L19492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19485-L19492)

```diff
-   },
-   9288: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Hk,
-       g: () => Mk,
-       j: () => dk
-     });
-     Gk(8469), Gk(68), Gk(8314);
+     var fG = FV(9981),
+       KG = FV(9986);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19495-L19499` → after: `L512-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L512-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L512-L531) · [Before (L19495-L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19495-L19499)

```diff
-       return Qk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
-         return typeof kk
-       } : function(kk) {
-         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
-       }, Qk(kk)
+       let {
+         line: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)(), kV = function(VV) {
+         return null !== VV.priceSuperGems && VV.barSuperGems < VV.priceSuperGems ? VV.priceSuperGems : null
+       }(GV);
+       return (0, TV.jsxs)("span", {
+         className: DV()("CreatorPayoutLineCount", {
+           CreatorPayoutLineCountLost: null !== kV && GV.barSuperGems <= 0
+         }),
+         children: [(0, TV.jsx)(JV.l, {}), null !== kV && (0, TV.jsx)("s", {
+           className: "CreatorPayoutLineStruck",
+           children: kV.toLocaleString()
+         }), GV.barSuperGems.toLocaleString(), null !== GV.reason && (0, TV.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19503-L19508` → after: `L535-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L535-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L535-L540) · [Before (L19503-L19508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19503-L19508)

```diff
-       var Gk = Object.keys(kk);
-       if (Object.getOwnPropertySymbols) {
-         var Qk = Object.getOwnPropertySymbols(kk);
-         mk && (Qk = Qk.filter((function(mk) {
-           return Object.getOwnPropertyDescriptor(kk, mk).enumerable
-         }))), Gk.push.apply(Gk, Qk)
+       var FV, kV;
+       switch (GV.kind) {
+         case "adjustment":
+           return null !== (FV = GV.note) && void 0 !== FV ? FV : VV("creatorPayout:lineAdjustment");
+         case "superGemSale":
+           return null !== (kV = GV.productName) && void 0 !== kV ? kV : GV.sku
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19514-L19522` → after: `L588-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L588-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L588-L593) · [Before (L19514-L19522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19514-L19522)

```diff
-       for (var mk = 1; mk < arguments.length; mk++) {
-         var Gk = null != arguments[mk] ? arguments[mk] : {};
-         mk % 2 ? hk(Object(Gk), !0).forEach((function(mk) {
-           xk(kk, mk, Gk[mk])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Gk)) : hk(Object(Gk)).forEach((function(mk) {
-           Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(Gk, mk))
-         }))
-       }
-       return kk
+       let {
+         children: GV
+       } = VV;
+       return (0, TV.jsx)(TV.Fragment, {
+         children: (0, nV.b)() && GV
+       })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19526-L19543` → after: `L597-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L597-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L597-L600) · [Before (L19526-L19543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19526-L19543)

```diff
-       return (mk = function(kk) {
-         var mk = function(kk, mk) {
-           if ("object" != Qk(kk) || !kk) return kk;
-           var Gk = kk[Symbol.toPrimitive];
-           if (void 0 !== Gk) {
-             var hk = Gk.call(kk, mk || "default");
-             if ("object" != Qk(hk)) return hk;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === mk ? String : Number)(kk)
-         }(kk, "string");
-         return "symbol" == Qk(mk) ? mk : mk + ""
-       }(mk)) in kk ? Object.defineProperty(kk, mk, {
-         value: Gk,
-         enumerable: !0,
-         configurable: !0,
- ... (2 more removed lines; see GitHub link above)
+       return (0, TV.jsx)(dG, {
+         line: VV,
+         isOwn: FV
+       }, GV)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19664-L19679` → after: `L603-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L603-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L603-L643) · [Before (L19664-L19679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19664-L19679)

```diff
-     function qk(kk, mk) {
-       if (null == kk) return {};
-       var Gk, Qk, hk = function(kk, mk) {
-         if (null == kk) return {};
-         var Gk = {};
-         for (var Qk in kk)
-           if (Object.prototype.hasOwnProperty.call(kk, Qk)) {
-             if (mk.indexOf(Qk) >= 0) continue;
-             Gk[Qk] = kk[Qk]
-           } return Gk
-       }(kk, mk);
-       if (Object.getOwnPropertySymbols) {
-         var ck = Object.getOwnPropertySymbols(kk);
-         for (Qk = 0; Qk < ck.length; Qk++) Gk = ck[Qk], mk.indexOf(Gk) >= 0 || Object.prototype.propertyIsEnumerable.call(kk, Gk) && (hk[Gk] = kk[Gk])
-       }
-       return hk
+     function RG(VV) {
+       let {
+         progress: GV,
+         isOwn: FV
+       } = VV;
+       const {
+         t: iV
+       } = (0, fV.D)(), [lV, yV] = (0, kV.useState)(!1), {
+         transactions: IV
+       } = GV, dV = IV.slice(0, lV ? MG : XG);
+       return (0, TV.jsxs)("div", {
+         className: "CreatorPayoutSales",
+         children: [(0, TV.jsx)("h3", {
+           className: "CreatorPayoutSubTitle",
+           children: iV(null === GV.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
+         }), 0 === IV.length && (0, TV.jsx)("p", {
+ ... (25 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19683-L19687` → after: `L652-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L652-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L652-L657) · [Before (L19683-L19687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19683-L19687)

```diff
-       return Ck = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
-         return typeof kk
-       } : function(kk) {
-         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
-       }, Ck(kk)
+       let {
+         part: GV
+       } = VV;
+       return (0, TV.jsx)("span", {
+         className: eG[GV]
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19689-L19706` → after: `L659-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L659-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L659-L663) · [Before (L19689-L19706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19689-L19706)

```diff
-     var Rk = {
-         click: "onClick",
-         mousedown: "onMouseDown",
-         mouseup: "onMouseUp",
-         mouseover: "onMouseOver",
-         mousemove: "onMouseMove",
-         mouseout: "onMouseOut",
-         mouseenter: "onMouseEnter",
-         mouseleave: "onMouseLeave",
-         touchcancel: "onTouchCancel",
-         touchend: "onTouchEnd",
-         touchmove: "onTouchMove",
-         touchstart: "onTouchStart",
-         contextmenu: "onContextMenu",
-         dblclick: "onDoubleClick"
-       },
- ... (2 more removed lines; see GitHub link above)
+     var YG = FV(1990);
+     const wG = 4,
+       oG = {
+         visible: 7,
+         fading: 2
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19708-L19715` → after: `L665-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L665-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L665-L667) · [Before (L19708-L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19708-L19715)

```diff
-       Lk = null,
-       ik = null,
-       Ik = function kk(mk) {
-         if (mk === Lk && Array.isArray(ik)) return ik;
-         var Gk = [];
-         return nk.Children.forEach(mk, (function(mk) {
-           xk()(mk) || ((0, ek.isFragment)(mk) ? Gk = Gk.concat(kk(mk.props.children)) : Gk.push(mk))
-         })), ik = Gk, Lk = mk, Gk
+       OG = {
+         visible: 3,
+         fading: 1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19718-L19725` → after: `L705-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L705-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L705-L803) · [Before (L19718-L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19718-L19725)

```diff
-     function Tk(kk, mk) {
-       var Gk = [],
-         Qk = [];
-       return Qk = Array.isArray(mk) ? mk.map((function(kk) {
-         return Pk(kk)
-       })) : [Pk(mk)], Ik(kk).forEach((function(kk) {
-         var mk = hk()(kk, "type.displayName") || hk()(kk, "type.name"); - 1 !== Qk.indexOf(mk) && Gk.push(kk)
-       })), Gk
+     function qG(VV) {
+       let {
+         track: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)(), {
+         milestones: kV,
+         fill: iV,
+         filled: lV,
+         startUsd: yV,
+         fadeFrom: IV,
+         nextUsd: dV
+       } = GV, XV = kV.length, MV = {
+         transform: `translateX(${0===lV?"-100%":`max(${100*(lV-1)}%, -100% + ${wG}px)`})`
+       };
+ ... (83 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19728-L19818` → after: `L806-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L806-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L806-L862) · [Before (L19728-L19818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19728-L19818)

```diff
-     function vk(kk, mk) {
-       var Gk = Tk(kk, mk);
-       return Gk && Gk[0]
-     }
-     var Sk = function(kk) {
-         if (!kk || !kk.props) return !1;
-         var mk = kk.props,
-           Gk = mk.width,
-           Qk = mk.height;
-         return !(!(0, Xk.z)(Gk) || Gk <= 0 || !(0, Xk.z)(Qk) || Qk <= 0)
-       },
-       uk = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       Dk = function(kk) {
-         return kk && kk.type && Jk()(kk.type) && uk.indexOf(kk.type) >= 0
-       },
-       ak = function(kk) {
- ... (75 more removed lines; see GitHub link above)
+     function AG(VV) {
+       let {
+         progress: GV,
+         joined: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, fV.D)(), iV = iG(GV, (0, MV.g)(dV.s) ? OG : oG), {
+         fill: lV,
+         unlockedUsd: yV
+       } = iV;
+       return (0, TV.jsxs)(TV.Fragment, {
+         children: [(0, TV.jsx)(qG, {
+           track: iV
+         }), FV && (0, TV.jsxs)("div", {
+           className: "CreatorPayoutFoot",
+ ... (41 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19833-L19837` → after: `L866-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L866-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L866-L906) · [Before (L19833-L19837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19833-L19837)

```diff
-       return xk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
-         return typeof kk
-       } : function(kk) {
-         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
-       }, xk(kk)
+       let {
+         isOwn: GV,
+         joined: FV,
+         state: kV
+       } = VV;
+       const {
+         t: iV
+       } = (0, fV.D)();
+       let lV = kG;
+       return FV && (lV = "loaded" === kV.status ? kV.data : null), (0, TV.jsxs)(wV.e, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetisePayout",
+         children: [(0, TV.jsxs)("div", {
+           className: "CreatorPayoutTitleRow",
+ ... (25 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19841-L19848` → after: `L914-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L914-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L914-L916) · [Before (L19841-L19848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19841-L19848)

```diff
-       var Gk = Object.keys(kk);
-       if (Object.getOwnPropertySymbols) {
-         var Qk = Object.getOwnPropertySymbols(kk);
-         mk && (Qk = Qk.filter((function(mk) {
-           return Object.getOwnPropertyDescriptor(kk, mk).enumerable
-         }))), Gk.push.apply(Gk, Qk)
-       }
-       return Gk
+       const FV = new Set(VV);
+       for (const kV of GV) FV.add(kV.product.schematicId);
+       return [...FV]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19852-L19860` → after: `L920-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L920-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L920-L959) · [Before (L19852-L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19852-L19860)

```diff
-       for (var mk = 1; mk < arguments.length; mk++) {
-         var Gk = null != arguments[mk] ? arguments[mk] : {};
-         mk % 2 ? Hk(Object(Gk), !0).forEach((function(mk) {
-           dk(kk, mk, Gk[mk])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Gk)) : Hk(Object(Gk)).forEach((function(mk) {
-           Object.defineProperty(kk, mk, Object.getOwnPropertyDescriptor(Gk, mk))
-         }))
-       }
-       return kk
+       let {
+         game: {
+           schematicId: GV,
+           items: FV
+         },
+         assets: kV,
+         onProduct: iV,
+         onDeleted: lV
+       } = VV;
+       const {
+         t: yV
+       } = (0, fV.D)(), [{
+         product: IV,
+         gameName: dV,
+         ownerName: XV
+       }] = FV;
+ ... (24 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19863-L19881` → after: `L962-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L962-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L962-L1021) · [Before (L19863-L19881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19863-L19881)

```diff
-     function dk(kk, mk, Gk) {
-       return (mk = function(kk) {
-         var mk = function(kk, mk) {
-           if ("object" != xk(kk) || !kk) return kk;
-           var Gk = kk[Symbol.toPrimitive];
-           if (void 0 !== Gk) {
-             var Qk = Gk.call(kk, mk || "default");
-             if ("object" != xk(Qk)) return Qk;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === mk ? String : Number)(kk)
-         }(kk, "string");
-         return "symbol" == xk(mk) ? mk : mk + ""
-       }(mk)) in kk ? Object.defineProperty(kk, mk, {
-         value: Gk,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function CG(VV) {
+       let {
+         load: {
+           state: GV,
+           loadingMore: FV,
+           loadMore: iV,
+           onProduct: lV,
+           onDeleted: dV
+         }
+       } = VV;
+       const {
+         t: XV
+       } = (0, fV.D)(), MV = (0, pG.c)(), LV = "loaded" === GV.status ? GV.data : null, jV = (0, kV.useMemo)((() => null === LV ? [] : function(VV) {
+         let {
+           items: GV,
+           games: FV
+ ... (44 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19883-L19896` → after: `L1023-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1023-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1023-L1065) · [Before (L19883-L19896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19883-L19896)

```diff
-     var Zk = function(kk) {
-       var mk = kk.children,
-         Gk = kk.formattedGraphicalItems,
-         xk = kk.legendWidth,
-         Hk = kk.legendContent,
-         dk = (0, ck.j)(mk, Qk.c);
-       if (!dk) return null;
-       var Zk, jk = Qk.c.defaultProps,
-         Mk = void 0 !== jk ? Jk(Jk({}, jk), dk.props) : {};
-       return Zk = dk.props && dk.props.payload ? dk.props && dk.props.payload : "children" === Hk ? (Gk || []).reduce((function(kk, mk) {
-         var Gk = mk.item,
-           Qk = mk.props,
-           hk = Qk.sectors || Qk.data || [];
-         return kk.concat(hk.map((function(kk) {
+ 
+     function UG() {
+       const {
+         t: VV
+       } = (0, fV.D)(), {
+         dbId: GV
+       } = (0, iV.r)(), {
+         userContext: FV
+       } = (0, XV.e)(), YV = (0, RV.v)(GV, {
+         refresh: !0
+       }), [wV, oV] = (0, kV.useState)(!1), [OV, tV] = (0, kV.useState)(!1), qV = (0, kV.useRef)(null), AV = () => {
+         qV.current ??= RV.d.prefetch(FV)
+       };
+       (0, kV.useEffect)((() => () => {
+         var VV;
+         null === (VV = qV.current) || void 0 === VV || VV.call(qV)
+ ... (27 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19898-L19901` → after: `L1067-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1067-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1067-L1169) · [Before (L19898-L19901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19898-L19901)

```diff
-             type: dk.props.iconType || Gk.props.legendType,
-             value: kk.name,
-             color: kk.fill,
-             payload: kk
+             state: lV,
+             loadingMore: KV,
+             loadMore: VV => {
+               yV(!0), (0, eV.j)(FV, VV).then((VV => {
+                 fV((GV => ({
+                   items: [...GV.items, ...VV.items],
+                   cursor: VV.cursor,
+                   games: mG(GV.games, VV.items)
+                 })))
+               })).catch((VV => {
+                 console.error("Failed to load more of the creator product review queue", VV), cG.NotificationProvider.showAlertPopup({
+                   title: "creatorMonetise:queueFailed"
+                 })
+               })).finally((() => {
+                 yV(!1)
+               }))
+ ... (87 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19903-L19921` → after: `L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1171) · [Before (L19903-L19921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19903-L19921)

```diff
-         })))
-       }), []) : (Gk || []).map((function(kk) {
-         var mk = kk.item,
-           Gk = mk.type.defaultProps,
-           Qk = void 0 !== Gk ? Jk(Jk({}, Gk), mk.props) : {},
-           ck = Qk.dataKey,
-           xk = Qk.name,
-           Hk = Qk.legendType;
-         return {
-           inactive: Qk.hide,
-           dataKey: ck,
-           type: Mk.iconType || Hk || "square",
-           color: (0, hk.M)(mk),
-           value: xk || ck,
-           payload: Qk
-         }
- ... (3 more removed lines; see GitHub link above)
+         })]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19925` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1175) · [Before (L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19925)

```diff
-   9062: (kk, mk, Gk) => {
+   8051: (VV, GV, FV) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19929` → after: `L1179-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1179-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1179-L1180) · [Before (L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19929)

```diff
-     var Qk = Gk(9069),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19931-L19932` → after: `L1182-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1182-L1183) · [Before (L19931-L19932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19931-L19932)

```diff
-       ck = Gk(8314),
-       xk = Gk.n(ck);
+       fV = FV(7080),
+       KV = FV(1444);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19934-L19935` → after: `L1185-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1185-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1185-L1207) · [Before (L19934-L19935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19934-L19935)

```diff
-     function Hk(kk, mk, Gk) {
-       return !0 === mk ? hk()(kk, Gk) : xk()(mk) ? hk()(kk, mk) : kk
+     function yV(VV) {
+       let {
+         children: GV,
+         className: FV,
+         padDefaultFocus: iV = !1,
+         onScrolledToEnd: yV
+       } = VV;
+       const IV = (0, kV.useRef)(null),
+         {
+           after: dV
+         } = (0, fV.g)(IV, "y");
+       return (0, kV.useEffect)((() => {
+         dV || null === yV || void 0 === yV || yV()
+       }), [dV, yV]), (0, KV.jsx)("div", {
+         ref: IV,
+         className: lV()("ScrollToEndText", FV, {
+ ... (7 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19938` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1210) · [Before (L19938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19938)

```diff
-   8508: (kk, mk, Gk) => {
+   9974: (VV, GV, FV) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19940-L19944` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1212-L1213) · [Before (L19940-L19944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19940-L19944)

```diff
-       e: () => Zk,
-       f: () => dk,
-       j: () => Hk,
-       m: () => jk,
-       o: () => Mk
+       b: () => iV,
+       f: () => fV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19946-L19955` → after: `L1215-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1215-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1215-L1424) · [Before (L19946-L19955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19946-L19955)

```diff
-     var Qk = Gk(68),
-       hk = Gk(8134),
-       ck = Gk.n(hk);
- 
-     function xk(kk) {
-       return xk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
-         return typeof kk
-       } : function(kk) {
-         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
-       }, xk(kk)
+     const kV = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (194 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19957-L19986` → after: `L1426-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1426-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1426-L1433) · [Before (L19957-L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19957-L19986)

```diff
-     var Hk = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       Jk = ["points", "pathLength"],
-       dk = {
-         svg: ["viewBox", "children"],
-         polygon: Jk,
-         polyline: Jk
-       },
-       Zk = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       jk = function(kk, mk) {
-         if (!kk || "function" === typeof kk || "boolean" === typeof kk) return null;
-         var Gk = kk;
-         if ((0, Qk.isValidElement)(kk) && (Gk = kk.props), !ck()(Gk)) return null;
-         var hk = {};
-         return Object.keys(Gk).forEach((function(kk) {
-           Zk.includes(kk) && (hk[kk] = mk || function(mk) {
-             return Gk[kk](Gk, mk)
- ... (14 more removed lines; see GitHub link above)
+     const lV = kV.map((VV => {
+       let {
+         threshold: GV,
+         suffix: FV
+       } = VV;
+       return {
+         threshold: Number(GV),
+         suffix: FV
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19988-L20003` → after: `L1435-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1435-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1435-L1440) · [Before (L19988-L20003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L19988-L20003)

```diff
-   },
-   8493: (kk, mk) => {
-     var Gk, Qk = Symbol.for("react.element"),
-       hk = Symbol.for("react.portal"),
-       ck = Symbol.for("react.fragment"),
-       xk = Symbol.for("react.strict_mode"),
-       Hk = Symbol.for("react.profiler"),
-       Jk = Symbol.for("react.provider"),
-       dk = Symbol.for("react.context"),
-       Zk = Symbol.for("react.server_context"),
-       jk = Symbol.for("react.forward_ref"),
-       Mk = Symbol.for("react.suspense"),
-       nk = Symbol.for("react.suspense_list"),
-       ek = Symbol.for("react.memo"),
-       Xk = Symbol.for("react.lazy"),
-       Uk = Symbol.for("react.offscreen");
+     })).filter((VV => {
+       let {
+         threshold: GV
+       } = VV;
+       return Number.isFinite(GV)
+     }));
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20006-L20031` → after: `L1443-L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1443-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1443-L1447) · [Before (L20006-L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20006-L20031)

```diff
-       if ("object" === typeof kk && null !== kk) {
-         var mk = kk.$$typeof;
-         switch (mk) {
-           case Qk:
-             switch (kk = kk.type) {
-               case ck:
-               case Hk:
-               case xk:
-               case Mk:
-               case nk:
-                 return kk;
-               default:
-                 switch (kk = kk && kk.$$typeof) {
-                   case Zk:
-                   case dk:
-                   case jk:
- ... (10 more removed lines; see GitHub link above)
+       const GV = Math.abs(VV),
+         FV = VV < 0 ? "-" : "";
+       for (const {
+           threshold: kV,
+           suffix: iV
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20033-L20059` → after: `L1449-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1449-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1449-L1455) · [Before (L20033-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20033-L20059)

```diff
-       }
-     }
-     Gk = Symbol.for("react.module.reference"), mk.isFragment = function(kk) {
-       return gk(kk) === ck
-     }
-   },
-   8488: (kk, mk, Gk) => {
-     kk.exports = Gk(8493)
-   },
-   8118: (kk, mk, Gk) => {
-     function Qk(kk) {
-       var mk, Gk, hk = "";
-       if ("string" == typeof kk || "number" == typeof kk) hk += kk;
-       else if ("object" == typeof kk)
-         if (Array.isArray(kk)) {
-           var ck = kk.length;
- ... (11 more removed lines; see GitHub link above)
+         of lV)
+         if (GV >= kV) {
+           const VV = GV / kV;
+           if (VV >= 1e3) return `${FV}${GV.toExponential(2).replace("e+","e")}`;
+           let lV;
+           return lV = VV >= 100 ? Math.floor(VV).toString() : VV >= 10 ? VV.toFixed(1).replace(/\.0$/, "") : VV.toFixed(2).replace(/\.?0+$/, ""), `${FV}${lV}${iV}`
+         } return `${FV}${GV}`
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20062` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1458) · [Before (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20062)

```diff
-   9204: (kk, mk, Gk) => {
+   9577: (VV, GV, FV) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20065` → after: `L1467-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1467-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1467-L1476) · [Before (L20065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20065)

```diff
-       f: () => Hk
+       d: () => KV,
+       f: () => fV,
+       h: () => RV,
+       k: () => MV,
+       o: () => dV,
+       p: () => lV,
+       r: () => iV,
+       u: () => oV,
+       y: () => tV,
+       z: () => eV
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20067-L20079` → after: `L1478-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1478-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1478-L1480) · [Before (L20067-L20079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20067-L20079)

```diff
-     var Qk = Gk(9213),
-       hk = Gk(9221);
- 
-     function ck() {
-       var kk, mk, Gk = (0, hk.e)().unknown(void 0),
-         xk = Gk.domain,
-         Hk = Gk.range,
-         Jk = 0,
-         dk = 1,
-         Zk = !1,
-         jk = 0,
-         Mk = 0,
-         nk = .5;
+     var kV = FV(7954);
+     const iV = 2e3,
+       lV = 2e4;
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20081-L20118` → after: `L1482-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1482-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1482-L1483) · [Before (L20081-L20118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20081-L20118)

```diff
-       function ek() {
-         var Gk = xk().length,
-           Qk = dk < Jk,
-           hk = Qk ? dk : Jk,
-           ck = Qk ? Jk : dk;
-         kk = (ck - hk) / Math.max(1, Gk - jk + 2 * Mk), Zk && (kk = Math.floor(kk)), hk += (ck - hk - kk * (Gk - jk)) * nk, mk = kk * (1 - jk), Zk && (hk = Math.round(hk), mk = Math.round(mk));
-         var ek = function(kk, mk, Gk) {
-           kk = +kk, mk = +mk, Gk = (hk = arguments.length) < 2 ? (mk = kk, kk = 0, 1) : hk < 3 ? 1 : +Gk;
-           for (var Qk = -1, hk = 0 | Math.max(0, Math.ceil((mk - kk) / Gk)), ck = new Array(hk); ++Qk < hk;) ck[Qk] = kk + Qk * Gk;
-           return ck
-         }(Gk).map((function(mk) {
-           return hk + kk * mk
-         }));
-         return Hk(Qk ? ek.reverse() : ek)
-       }
-       return delete Gk.unknown, Gk.domain = function(kk) {
- ... (22 more removed lines; see GitHub link above)
+     function fV(VV) {
+       return VV.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20122-L20125` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1487) · [Before (L20122-L20125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20122-L20125)

```diff
-       var mk = kk.copy;
-       return kk.padding = kk.paddingOuter, delete kk.paddingInner, delete kk.paddingOuter, kk.copy = function() {
-         return xk(mk())
-       }, kk
+       return VV.replace(/\$/g, "\\$")
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20134-L20143` → after: `L1492-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1492-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1492-L1494) · [Before (L20134-L20143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20134-L20143)

```diff
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(kk);
-           break;
-         default:
-           this.range(mk).domain(kk)
-       }
-       return this
+       yV.lastIndex = GV;
+       const FV = yV.exec(VV);
+       return FV.index + FV[0].length
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20146-L20192` → after: `L1497-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1497-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1497-L1498) · [Before (L20146-L20192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20146-L20192)

```diff
-     function hk(kk, mk) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof kk ? this.interpolator(kk) : this.range(kk);
-           break;
-         default:
-           this.domain(kk), "function" === typeof mk ? this.interpolator(mk) : this.range(mk)
-       }
-       return this
-     }
-     Gk.d(mk, {
-       d: () => hk,
-       g: () => Qk
-     })
- ... (31 more removed lines; see GitHub link above)
+     function dV(VV) {
+       return (0, kV.s)(VV, /\s+/g, (0, kV.q)(".!?")).flatMap((VV => VV.split("\n")))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20197-L20202` → after: `L1502-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1502-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1502-L1506) · [Before (L20197-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20197-L20202)

```diff
-       let {
-         _intern: Gk,
-         _key: Qk
-       } = kk;
-       const hk = Qk(mk);
-       return Gk.has(hk) ? Gk.get(hk) : mk
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GV;
+       const kV = [...VV.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((VV => VV.index)),
+         iV = kV.filter((VV => VV < GV)),
+         lV = kV.find((VV => VV >= FV));
+       return [0 === iV.length ? 0 : iV.at(-1) + 1, void 0 === lV ? VV.length : lV + 1]
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20206-L20211` → after: `L1510-L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1510-L1511) · [Before (L20206-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20206-L20211)

```diff
-       let {
-         _intern: Gk,
-         _key: Qk
-       } = kk;
-       const hk = Qk(mk);
-       return Gk.has(hk) ? Gk.get(hk) : (Gk.set(hk, mk), mk)
+       const FV = VV.charCodeAt(GV - 1);
+       return VV.slice(0, GV > 0 && GV < VV.length && FV >= 55296 && FV <= 56319 ? GV - 1 : GV)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20215-L20220` → after: `L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1515) · [Before (L20215-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20215-L20220)

```diff
-       let {
-         _intern: Gk,
-         _key: Qk
-       } = kk;
-       const hk = Qk(mk);
-       return Gk.has(hk) && (mk = Gk.get(hk), Gk.delete(hk)), mk
+       return `${GV}${VV.replace(/\\/g,"\\\\").split(GV).join(`\\${GV}`)}${GV}`
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20224` → after: `L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1519) · [Before (L20224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20224)

```diff
-       return null !== kk && "object" === typeof kk ? kk.valueOf() : kk
+       return VV.charAt(0).toUpperCase() + VV.slice(1)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20235-L20254` → after: `L1522-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1522-L1523) · [Before (L20235-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20235-L20254)

```diff
-       function ck(Qk) {
-         let ck = kk.get(Qk);
-         if (void 0 === ck) {
-           if (hk !== dk) return hk;
-           kk.set(Qk, ck = mk.push(Qk) - 1)
-         }
-         return Gk[ck % Gk.length]
-       }
-       return ck.domain = function(Gk) {
-         if (!arguments.length) return mk.slice();
-         mk = [], kk = new Qk;
-         for (const Qk of Gk) kk.has(Qk) || kk.set(Qk, mk.push(Qk) - 1);
-         return ck
-       }, ck.range = function(kk) {
-         return arguments.length ? (Gk = Array.from(kk), ck) : Gk.slice()
-       }, ck.unknown = function(kk) {
- ... (4 more removed lines; see GitHub link above)
+     function RV(VV) {
+       return Math.round(VV).toLocaleString("en-US")
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20264` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1527) · [Before (L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20264)

```diff
-       return "object" === typeof kk && "length" in kk ? kk : Array.from(kk)
+       return VV.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((VV => "" !== VV))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20266-L20271` → after: `L1529-L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1529-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1529-L1532) · [Before (L20266-L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20266-L20271)

```diff
-   },
-   9165: (kk, mk, Gk) => {
-     function Qk(kk) {
-       return function() {
-         return kk
-       }
+     const gV = 3;
+ 
+     function YV(VV, GV) {
+       return eV(VV).filter((VV => VV.length >= gV && !/\d/.test(VV))).map((VV => `${VV} ${GV}`))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20287-L20288` → after: `L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1536) · [Before (L20287-L20288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20287-L20288)

```diff
-       this._ += kk[0];
-       for (let mk = 1, Gk = kk.length; mk < Gk; ++mk) this._ += arguments[mk] + kk[mk]
+       return VV.split(/[\s:_]+/).filter((VV => "" !== VV)).map(fV).join("[`:_\\s]+")
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20290-L20358` → after: `L1538-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1538-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1538-L1540) · [Before (L20290-L20358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20290-L20358)

```diff
-     class Jk {
-       constructor(kk) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == kk ? Hk : function(kk) {
-           let mk = Math.floor(kk);
-           if (!(mk >= 0)) throw new Error(`invalid digits: ${kk}`);
-           if (mk > 15) return Hk;
-           const Gk = 10 ** mk;
-           return function(kk) {
-             this._ += kk[0];
-             for (let mk = 1, Qk = kk.length; mk < Qk; ++mk) this._ += Math.round(arguments[mk] * Gk) / Gk + kk[mk]
-           }
-         }(kk)
-       }
-       moveTo(kk, mk) {
-         this._append`M${this._x0=this._x1=+kk},${this._y0=this._y1=+mk}`
-       }
- ... (53 more removed lines; see GitHub link above)
+ 
+     function oV(VV) {
+       return eV(VV.split(".").pop())
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20362-L20372` → after: `L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1544) · [Before (L20362-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20362-L20372)

```diff
-       let mk = 3;
-       return kk.digits = function(Gk) {
-         if (!arguments.length) return mk;
-         if (null == Gk) mk = null;
-         else {
-           const kk = Math.floor(Gk);
-           if (!(kk >= 0)) throw new RangeError(`invalid digits: ${Gk}`);
-           mk = kk
-         }
-         return kk
-       }, () => new Jk(mk)
+       return VV.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L20383-L20388` → after: `L1547-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1547-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/152.js#L1547-L1553) · [Before (L20383-L20388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/152.js#L20383-L20388)

```diff
-     function ck(kk, mk) {
-       if (!kk) {
-         if (Qk) throw new Error(hk);
-         var Gk = "function" === typeof mk ? mk() : mk,
-           ck = Gk ? "".concat(hk, ": ").concat(Gk) : hk;
-         throw new Error(ck)
+     function tV(VV) {
+       let GV = null;
+       return () => {
+         const FV = GV ??= VV();
+         return FV.catch((() => {
+           GV === FV && (GV = null)
+         })), FV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [153, 709];
+ export const ids = [153];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L6` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L21) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L6)

```diff
-   10319: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       default: () => Zk
+   8093: (VV, GV) => {
+     GV.d = function(VV, GV) {
+       if (VV && GV) {
+         var FV = Array.isArray(GV) ? GV : GV.split(","),
+           kV = VV.name || "",
+           iV = (VV.type || "").toLowerCase(),
+           lV = iV.replace(/\/.*$/, "");
+         return FV.some((function(VV) {
+           var GV = VV.trim().toLowerCase();
+           return "." === GV.charAt(0) ? kV.toLowerCase().endsWith(GV) : GV.endsWith("/*") ? lV === GV.replace(/\/.*$/, "") : iV === GV
+         }))
+       }
+       return !0
+     }
+   },
+   8070: (VV, GV, FV) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L14` → after: `L23-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L23-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/153.js#L23-L555) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L14)

```diff
-     var Qk = Gk(1976),
-       hk = Gk(1913),
-       ck = Gk(1424),
-       xk = Gk(10326),
-       Hk = Gk(10299),
-       Jk = Gk(7863),
-       dk = Gk(1322);
+     var kV = FV(76),
+       iV = FV(8078),
+       lV = FV.n(iV);
+ 
+     function fV(VV, GV, FV, kV) {
+       return new(FV || (FV = Promise))((function(iV, lV) {
+         function fV(VV) {
+           try {
+             yV(kV.next(VV))
+           } catch (GV) {
+             lV(GV)
+           }
+         }
+ 
+         function KV(VV) {
+           try {
+ ... (517 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L17-L28` → after: `L558-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L558-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/153.js#L558-L950) · [Before (L17-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/153.js#L17-L28)

```diff
-       const {
-         t: kk
-       } = (0, ck.F)(), mk = (0, Qk.useNavigatePreserveSearch)();
-       return (0, Hk.d)(), (0, dk.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, dk.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, dk.jsx)(hk.b, {
-             onClick: () => {
-               mk(Jk.W)
-             },
-             children: kk("shaderPackListing:backToPacks")
+       for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
+       return function(VV) {
+         for (var FV = arguments.length, kV = new Array(FV > 1 ? FV - 1 : 0), iV = 1; iV < FV; iV++) kV[iV - 1] = arguments[iV];
+         return GV.some((function(GV) {
+           return !nV(VV) && GV && GV.apply(void 0, [VV].concat(kV)), nV(VV)
+         }))
+       }
+     }
+ 
+     function zV(VV) {
+       return "audio/*" === VV || "video/*" === VV || "image/*" === VV || "text/*" === VV || /\w+\/[-+.\w]+/g.test(VV)
+     }
+ 
+     function bV(VV) {
+       return /^.*\.[\w]+$/.test(VV)
+     }
+ ... (377 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L30-L38` → after: `L952-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L952-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/153.js#L952-L1042) · [Before (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/153.js#L30-L38)

```diff
-         }), (0, dk.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: kk("shaderPackListing:publishTitle")
-         }), (0, dk.jsx)(xk.ShaderPackPublishForm, {
-           existing: null,
-           onPublished: kk => {
-             mk((0, Jk.$)(kk.packId), {
-               replace: !0
-             })
+         }), [lV, wG, LG, AV]),
+         OG = (0, kV.useCallback)((function() {
+           if (iG.current) {
+             WV({
+               type: "openDialog"
+             }), UV();
+             var VV = {
+               multiple: yV,
+               types: CV
+             };
+             window.showOpenFilePicker(VV).then((function(VV) {
+               return lV(VV)
+             })).then((function(VV) {
+               wG(VV, null), WV({
+                 type: "closeDialog"
+               })
+ ... (75 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L40` → after: `L1044-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1044-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/153.js#L1044-L1075) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/153.js#L40)

```diff
-         })]
+         }), [EV, tG, qG, AG, TG, eG, gG, YG, oG, tV, qV, iV]),
+         DG = (0, kV.useCallback)((function(VV) {
+           VV.stopPropagation()
+         }), []),
+         CG = (0, kV.useMemo)((function() {
+           return function() {
+             var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               GV = VV.refKey,
+               FV = void 0 === GV ? "ref" : GV,
+               kV = VV.onChange,
+               iV = VV.onClick,
+               lV = IG(VV, GG);
+             return KG(KG({}, yG({
+               accept: DV,
+               multiple: yV,
+               type: "file",
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L43-L58` → after: `L1078-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1078-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/153.js#L1078-L1113) · [Before (L43-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/153.js#L43-L58)

```diff
-   },
-   10389: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => hk,
-       g: () => ck
-     });
-     var Qk = Gk(39);
-     const hk = "shaderPack";
-     async function ck() {
-       var kk;
-       let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (kk = await Qk.f.getItem(hk, mk)) && void 0 !== kk ? kk : null
-     }
-   },
-   8002: (kk, mk, Gk) => {
-     var Qk = Gk(8008);
+ 
+     function jG(VV, GV) {
+       switch (GV.type) {
+         case "focus":
+           return KG(KG({}, VV), {}, {
+             pC: !0
+           });
+         case "blur":
+           return KG(KG({}, VV), {}, {
+             pC: !1
+           });
+         case "openDialog":
+           return KG(KG({}, MG), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+ ... (20 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L5-L19493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L5-L19493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L5-L19493) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L4)

```diff
-   10424: (kk, mk, Gk) => {
+   9329: function(VV, GV, FV) {
+     var kV;
+     ! function() {
+       var iV, lV = 1e9,
+         fV = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         KV = !0,
+         yV = "[DecimalError] ",
+         IV = yV + "Invalid argument: ",
+         dV = yV + "Exponent out of range: ",
+         XV = Math.floor,
+ ... (19473 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L12-L15` → after: `L19501-L19554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19501-L19554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L19501-L19554) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L12-L15)

```diff
-     Object.defineProperty(mk, "__esModule", {
-       value: !0
-     }), mk.default = void 0;
-     var hk = jk(Gk(1291)),
+ 
+     function iV(VV, GV) {
+       var FV = Object.keys(VV);
+       if (Object.getOwnPropertySymbols) {
+         var kV = Object.getOwnPropertySymbols(VV);
+         GV && (kV = kV.filter((function(GV) {
+           return Object.getOwnPropertyDescriptor(VV, GV).enumerable
+         }))), FV.push.apply(FV, kV)
+       }
+       return FV
+     }
+ 
+     function lV(VV) {
+       for (var GV = 1; GV < arguments.length; GV++) {
+         var FV = null != arguments[GV] ? arguments[GV] : {};
+         GV % 2 ? iV(Object(FV), !0).forEach((function(GV) {
+ ... (38 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L17-L19` → after: `L19556-L19574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19556-L19574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L19556-L19574) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L17-L19)

```diff
-         if (!mk && kk && kk.__esModule) return kk;
-         if (null === kk || "object" !== Qk(kk) && "function" !== typeof kk) return {
-           default: kk
+         var FV = VV.x,
+           kV = VV.y,
+           iV = GV.cx,
+           lV = GV.cy,
+           fV = function(VV, GV) {
+             var FV = VV.x,
+               kV = VV.y,
+               iV = GV.x,
+               lV = GV.y;
+             return Math.sqrt(Math.pow(FV - iV, 2) + Math.pow(kV - lV, 2))
+           }({
+             x: FV,
+             y: kV
+           }, {
+             x: iV,
+             y: lV
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L21-L24` → after: `L19576-L19668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19576-L19668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L19576-L19668) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L21-L24)

```diff
-         var Gk = Zk(mk);
-         if (Gk && Gk.has(kk)) return Gk.get(kk);
-         var hk = {},
-           ck = Object.defineProperty && Object.getOwnPropertyDescriptor;
+         var KV = (FV - iV) / fV,
+           IV = Math.acos(KV);
+         return kV > lV && (IV = 2 * Math.PI - IV), {
+           radius: fV,
+           angle: yV(IV),
+           angleInRadian: IV
+         }
+       },
+       XV = function(VV, GV) {
+         var FV = GV.startAngle,
+           kV = GV.endAngle,
+           iV = Math.floor(FV / 360),
+           lV = Math.floor(kV / 360);
+         return VV + 360 * Math.min(iV, lV)
+       },
+       MV = function(VV, GV) {
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L26-L35` → after: `L19670-L19680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19670-L19680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L19670-L19680) · [Before (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L26-L35)

```diff
-           if ("default" !== xk && Object.prototype.hasOwnProperty.call(kk, xk)) {
-             var Hk = ck ? Object.getOwnPropertyDescriptor(kk, xk) : null;
-             Hk && (Hk.get || Hk.set) ? Object.defineProperty(hk, xk, Hk) : hk[xk] = kk[xk]
-           } hk.default = kk, Gk && Gk.set(kk, hk);
-         return hk
-       }(Gk(68)),
-       xk = jk(Gk(7997)),
-       Hk = jk(Gk(10426)),
-       Jk = Gk(10434),
-       dk = Gk(1322);
+           if (Object.prototype.hasOwnProperty.call(VV, kV)) {
+             if (GV.indexOf(kV) >= 0) continue;
+             FV[kV] = VV[kV]
+           } return FV
+       }(VV, GV);
+       if (Object.getOwnPropertySymbols) {
+         var lV = Object.getOwnPropertySymbols(VV);
+         for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
+       }
+       return iV
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L38-L43` → after: `L19683-L19725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19683-L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L19683-L19725) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L38-L43)

```diff
-       if ("function" !== typeof WeakMap) return null;
-       var mk = new WeakMap,
-         Gk = new WeakMap;
-       return (Zk = function(kk) {
-         return kk ? Gk : mk
-       })(kk)
+       return OV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
+         return typeof VV
+       } : function(VV) {
+         return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
+       }, OV(VV)
+     }
+     var tV = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+         touchcancel: "onTouchCancel",
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L46-L48` → after: `L19728-L19809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19728-L19809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L19728-L19809) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L46-L48)

```diff
-     function jk(kk) {
-       return kk && kk.__esModule ? kk : {
-         default: kk
+     function aV(VV, GV) {
+       var FV = pV(VV, GV);
+       return FV && FV[0]
+     }
+     var BV = function(VV) {
+         if (!VV || !VV.props) return !1;
+         var GV = VV.props,
+           FV = GV.width,
+           kV = GV.height;
+         return !(!(0, RV.s)(FV) || FV <= 0 || !(0, RV.s)(kV) || kV <= 0)
+       },
+       mV = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       DV = function(VV) {
+         return VV && VV.type && yV()(VV.type) && mV.indexOf(VV.type) >= 0
+       },
+       CV = function(VV) {
+ ... (66 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L53-L65` → after: `L19841-L19896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19841-L19896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L19841-L19896) · [Before (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L53-L65)

```diff
-       var Gk = "undefined" !== typeof Symbol && kk[Symbol.iterator] || kk["@@iterator"];
-       if (!Gk) {
-         if (Array.isArray(kk) || (Gk = function(kk, mk) {
-             if (!kk) return;
-             if ("string" === typeof kk) return nk(kk, mk);
-             var Gk = Object.prototype.toString.call(kk).slice(8, -1);
-             "Object" === Gk && kk.constructor && (Gk = kk.constructor.name);
-             if ("Map" === Gk || "Set" === Gk) return Array.from(kk);
-             if ("Arguments" === Gk || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gk)) return nk(kk, mk)
-           }(kk)) || mk && kk && "number" === typeof kk.length) {
-           Gk && (kk = Gk);
-           var Qk = 0,
-             hk = function() {};
+       var FV = Object.keys(VV);
+       if (Object.getOwnPropertySymbols) {
+         var kV = Object.getOwnPropertySymbols(VV);
+         GV && (kV = kV.filter((function(GV) {
+           return Object.getOwnPropertyDescriptor(VV, GV).enumerable
+         }))), FV.push.apply(FV, kV)
+       }
+       return FV
+     }
+ 
+     function yV(VV) {
+       for (var GV = 1; GV < arguments.length; GV++) {
+         var FV = null != arguments[GV] ? arguments[GV] : {};
+         GV % 2 ? KV(Object(FV), !0).forEach((function(GV) {
+           IV(VV, GV, FV[GV])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : KV(Object(FV)).forEach((function(GV) {
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L67-L79` → after: `L19898-L19901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19898-L19901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L19898-L19901) · [Before (L67-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L67-L79)

```diff
-             s: hk,
-             n: function() {
-               return Qk >= kk.length ? {
-                 done: !0
-               } : {
-                 done: !1,
-                 value: kk[Qk++]
-               }
-             },
-             e: function(kk) {
-               throw kk
-             },
-             f: hk
+             type: IV.props.iconType || FV.props.legendType,
+             value: VV.name,
+             color: VV.fill,
+             payload: VV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L82` → after: `L19919-L19986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19919-L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L19919-L19986) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L82)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       })), yV(yV(yV({}, MV), kV.e.getWithHeight(IV, fV)), {}, {
+         payload: dV,
+         item: IV
+       })
+     }
+   },
+   9104: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => KV
+     });
+     var kV = FV(9108),
+       iV = FV.n(kV),
+       lV = FV(8353),
+       fV = FV.n(lV);
+ 
+     function KV(VV, GV, FV) {
+ ... (52 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L84-L102` → after: `L19988-L20031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19988-L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L19988-L20031) · [Before (L84-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L84-L102)

```diff
-       var ck, xk = !0,
-         Hk = !1;
-       return {
-         s: function() {
-           Gk = Gk.call(kk)
-         },
-         n: function() {
-           var kk = Gk.next();
-           return xk = kk.done, kk
-         },
-         e: function(kk) {
-           Hk = !0, ck = kk
-         },
-         f: function() {
-           try {
-             xk || null == Gk.return || Gk.return()
- ... (3 more removed lines; see GitHub link above)
+   },
+   8542: (VV, GV) => {
+     var FV, kV = Symbol.for("react.element"),
+       iV = Symbol.for("react.portal"),
+       lV = Symbol.for("react.fragment"),
+       fV = Symbol.for("react.strict_mode"),
+       KV = Symbol.for("react.profiler"),
+       yV = Symbol.for("react.provider"),
+       IV = Symbol.for("react.context"),
+       dV = Symbol.for("react.server_context"),
+       XV = Symbol.for("react.forward_ref"),
+       MV = Symbol.for("react.suspense"),
+       LV = Symbol.for("react.suspense_list"),
+       jV = Symbol.for("react.memo"),
+       RV = Symbol.for("react.lazy"),
+       eV = Symbol.for("react.offscreen");
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L107-L110` → after: `L20121-L20125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20121-L20125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20121-L20125) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L107-L110)

```diff
-     function nk(kk, mk) {
-       (null == mk || mk > kk.length) && (mk = kk.length);
-       for (var Gk = 0, Qk = new Array(mk); Gk < mk; Gk++) Qk[Gk] = kk[Gk];
-       return Qk
+     function fV(VV) {
+       var GV = VV.copy;
+       return VV.padding = VV.paddingOuter, delete VV.paddingInner, delete VV.paddingOuter, VV.copy = function() {
+         return fV(GV())
+       }, VV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L114-L116` → after: `L20134-L20141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20134-L20141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20134-L20141) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L114-L116)

```diff
-       for (var Gk = 0; Gk < mk.length; Gk++) {
-         var Qk = mk[Gk];
-         Qk.enumerable = Qk.enumerable || !1, Qk.configurable = !0, "value" in Qk && (Qk.writable = !0), Object.defineProperty(kk, Qk.key, Qk)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(VV);
+           break;
+         default:
+           this.range(GV).domain(VV)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L121-L123` → after: `L20147-L20156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20147-L20156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20147-L20156) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L121-L123)

```diff
-       return Xk = Object.setPrototypeOf || function(kk, mk) {
-         return kk.__proto__ = mk, kk
-       }, Xk(kk, mk)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof VV ? this.interpolator(VV) : this.range(VV);
+           break;
+         default:
+           this.domain(VV), "function" === typeof GV ? this.interpolator(GV) : this.range(GV)
+       }
+       return this
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L125-L147` → after: `L20158-L20191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20158-L20191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20158-L20191) · [Before (L125-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L125-L147)

```diff
- 
-     function Uk(kk) {
-       var mk = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (kk) {
-           return !1
-         }
-       }();
-       return function() {
-         var Gk, hk = lk(kk);
-         if (mk) {
-           var ck = lk(this).constructor;
- ... (7 more removed lines; see GitHub link above)
+     FV.d(GV, {
+       e: () => iV,
+       f: () => kV
+     })
+   },
+   9279: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => dV,
+       f: () => IV
+     });
+     class kV extends Map {
+       constructor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KV;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L151-L153` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20196-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20196-L20202) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L151-L153)

```diff
-     function gk(kk) {
-       if (void 0 === kk) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return kk
+     function iV(VV, GV) {
+       let {
+         _intern: FV,
+         _key: kV
+       } = VV;
+       const iV = kV(GV);
+       return FV.has(iV) ? FV.get(iV) : GV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L156-L159` → after: `L20205-L20211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20205-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20205-L20211) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L156-L159)

```diff
-     function lk(kk) {
-       return lk = Object.setPrototypeOf ? Object.getPrototypeOf : function(kk) {
-         return kk.__proto__ || Object.getPrototypeOf(kk)
-       }, lk(kk)
+     function lV(VV, GV) {
+       let {
+         _intern: FV,
+         _key: kV
+       } = VV;
+       const iV = kV(GV);
+       return FV.has(iV) ? FV.get(iV) : (FV.set(iV, GV), GV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L162-L168` → after: `L20214-L20220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20214-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20214-L20220) · [Before (L162-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L162-L168)

```diff
-     function pk(kk, mk, Gk) {
-       return mk in kk ? Object.defineProperty(kk, mk, {
-         value: Gk,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : kk[mk] = Gk, kk
+     function fV(VV, GV) {
+       let {
+         _intern: FV,
+         _key: kV
+       } = VV;
+       const iV = kV(GV);
+       return FV.has(iV) && (GV = FV.get(iV), FV.delete(iV)), GV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L202-L465` → after: `L20223-L20224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20223-L20224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20223-L20224) · [Before (L202-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L202-L465)

```diff
-         function xk(kk, mk) {
-           var Gk;
-           return function(kk, mk) {
-             if (!(kk instanceof mk)) throw new TypeError("Cannot call a class as a function")
-           }(this, xk), pk(gk(Gk = ck.call(this, kk, mk)), "handleFormat", (function(kk) {
-             var mk = Gk.props.format;
-             return mk ? mk(kk) : kk
-           })), pk(gk(Gk), "handleUpdate", (function() {
-             if (Gk.slider) {
-               var kk = Gk.props.orientation,
-                 mk = (0, Jk.capitalize)(qk.orientation[kk].dimension),
-                 Qk = Gk.slider["offset".concat(mk)],
-                 hk = Gk.handle["offset".concat(mk)];
-               Gk.setState({
-                 limit: Qk - hk,
-                 grab: hk / 2
- ... (248 more removed lines; see GitHub link above)
+     function KV(VV) {
+       return null !== VV && "object" === typeof VV ? VV.valueOf() : VV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L467-L469` → after: `L20226-L20227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20226-L20227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20226-L20227) · [Before (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L467-L469)

```diff
-   },
-   8002: (kk, mk, Gk) => {
-     var Qk = Gk(8008);
+     var yV = FV(9272);
+     const IV = Symbol("implicit");
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L471` → after: `L20229-L20233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20229-L20233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20229-L20233) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L471)

```diff
-     function hk() {}
+     function dV() {
+       var VV = new kV,
+         GV = [],
+         FV = [],
+         iV = IV;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L473-L478` → after: `L20235-L20239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20235-L20239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20235-L20239) · [Before (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L473-L478)

```diff
-     function ck() {}
-     ck.resetWarningCache = hk, kk.exports = function() {
-       function kk(kk, mk, Gk, hk, ck, xk) {
-         if (xk !== Qk) {
-           var Hk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Hk.name = "Invariant Violation", Hk
+       function lV(kV) {
+         let lV = VV.get(kV);
+         if (void 0 === lV) {
+           if (iV !== IV) return iV;
+           VV.set(kV, lV = GV.push(kV) - 1)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L481-L482` → after: `L20243-L20246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20243-L20246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20243-L20246) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L481-L482)

```diff
- 
-       function mk() {
+       return lV.domain = function(FV) {
+         if (!arguments.length) return GV.slice();
+         GV = [], VV = new kV;
+         for (const kV of FV) VV.has(kV) || VV.set(kV, GV.push(kV) - 1);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L484-L509` → after: `L20248-L20254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20248-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20248-L20254) · [Before (L484-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L484-L509)

```diff
-       }
-       kk.isRequired = kk;
-       var Gk = {
-         array: kk,
-         bigint: kk,
-         bool: kk,
-         func: kk,
-         number: kk,
-         object: kk,
-         string: kk,
-         symbol: kk,
-         any: kk,
-         arrayOf: mk,
-         element: kk,
-         elementType: kk,
-         instanceOf: mk,
- ... (10 more removed lines; see GitHub link above)
+       }, lV.range = function(VV) {
+         return arguments.length ? (FV = Array.from(VV), lV) : FV.slice()
+       }, lV.unknown = function(VV) {
+         return arguments.length ? (iV = VV, lV) : iV
+       }, lV.copy = function() {
+         return dV(GV, FV).unknown(iV)
+       }, yV.f.apply(lV, arguments), lV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L512-L520` → after: `L20257-L20259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20257-L20259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20257-L20259) · [Before (L512-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L512-L520)

```diff
-   7997: (kk, mk, Gk) => {
-     kk.exports = Gk(8002)()
-   },
-   8008: kk => {
-     kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   10426: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       default: () => Lk
+   9347: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => kV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L522-L649` → after: `L20261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20261) · [Before (L522-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L522-L649)

```diff
-     var Qk = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function kk(kk, mk) {
-           var Gk = -1;
-           return kk.some((function(kk, Qk) {
-             return kk[0] === mk && (Gk = Qk, !0)
-           })), Gk
-         }
-         return function() {
-           function mk() {
-             this.__entries__ = []
-           }
-           return Object.defineProperty(mk.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
- ... (112 more removed lines; see GitHub link above)
+     Array.prototype.slice;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L652` → after: `L20264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20264) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L652)

```diff
-       return parseFloat(kk) || 0
+       return "object" === typeof VV && "length" in VV ? VV : Array.from(VV)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L654` → after: `L20266-L20267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20266-L20267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20266-L20267) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L654)

```diff
- 
+   },
+   9227: (VV, GV, FV) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L656-L659` → after: `L20269-L20271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20269-L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20269-L20271) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L656-L659)

```diff
-       for (var mk = [], Gk = 1; Gk < arguments.length; Gk++) mk[Gk - 1] = arguments[Gk];
-       return mk.reduce((function(mk, Gk) {
-         return mk + nk(kk["border-" + Gk + "-width"])
-       }), 0)
+       return function() {
+         return VV
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L663-L671` → after: `L20287-L20299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20287-L20299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20287-L20299) · [Before (L663-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L663-L671)

```diff
-       var mk = kk.clientWidth,
-         Gk = kk.clientHeight;
-       if (!mk && !Gk) return Mk;
-       var Qk = jk(kk).getComputedStyle(kk),
-         hk = function(kk) {
-           for (var mk = {}, Gk = 0, Qk = ["top", "right", "bottom", "left"]; Gk < Qk.length; Gk++) {
-             var hk = Qk[Gk],
-               ck = kk["padding-" + hk];
-             mk[hk] = nk(ck)
+       this._ += VV[0];
+       for (let GV = 1, FV = VV.length; GV < FV; ++GV) this._ += arguments[GV] + VV[GV]
+     }
+     class yV {
+       constructor(VV) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == VV ? KV : function(VV) {
+           let GV = Math.floor(VV);
+           if (!(GV >= 0)) throw new Error(`invalid digits: ${VV}`);
+           if (GV > 15) return KV;
+           const FV = 10 ** GV;
+           return function(VV) {
+             this._ += VV[0];
+             for (let GV = 1, kV = VV.length; GV < kV; ++GV) this._ += Math.round(arguments[GV] * FV) / FV + VV[GV]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L673-L692` → after: `L20301-L20359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20301-L20359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20301-L20359) · [Before (L673-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L673-L692)

```diff
-           return mk
-         }(Qk),
-         ck = hk.left + hk.right,
-         xk = hk.top + hk.bottom,
-         Hk = nk(Qk.width),
-         Jk = nk(Qk.height);
-       if ("border-box" === Qk.boxSizing && (Math.round(Hk + ck) !== mk && (Hk -= ek(Qk, "left", "right") + ck), Math.round(Jk + xk) !== Gk && (Jk -= ek(Qk, "top", "bottom") + xk)), ! function(kk) {
-           return kk === jk(kk).document.documentElement
-         }(kk)) {
-         var dk = Math.round(Hk + ck) - mk,
-           Zk = Math.round(Jk + xk) - Gk;
-         1 !== Math.abs(dk) && (Hk -= dk), 1 !== Math.abs(Zk) && (Jk -= Zk)
-       }
-       return lk(hk.left, hk.top, Hk, Jk)
-     }
-     var Uk = "undefined" !== typeof SVGGraphicsElement ? function(kk) {
- ... (4 more removed lines; see GitHub link above)
+         }(VV)
+       }
+       moveTo(VV, GV) {
+         this._append`M${this._x0=this._x1=+VV},${this._y0=this._y1=+GV}`
+       }
+       closePath() {
+         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
+       }
+       lineTo(VV, GV) {
+         this._append`L${this._x1=+VV},${this._y1=+GV}`
+       }
+       quadraticCurveTo(VV, GV, FV, kV) {
+         this._append`Q${+VV},${+GV},${this._x1=+FV},${this._y1=+kV}`
+       }
+       bezierCurveTo(VV, GV, FV, kV, iV, lV) {
+         this._append`C${+VV},${+GV},${+FV},${+kV},${this._x1=+iV},${this._y1=+lV}`
+ ... (43 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L695-L698` → after: `L20362-L20372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20362-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20362-L20372) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L695-L698)

```diff
-       return hk ? Uk(kk) ? function(kk) {
-         var mk = kk.getBBox();
-         return lk(0, 0, mk.width, mk.height)
-       }(kk) : Xk(kk) : Mk
+       let GV = 3;
+       return VV.digits = function(FV) {
+         if (!arguments.length) return GV;
+         if (null == FV) GV = null;
+         else {
+           const VV = Math.floor(FV);
+           if (!(VV >= 0)) throw new RangeError(`invalid digits: ${FV}`);
+           GV = VV
+         }
+         return VV
+       }, () => new yV(GV)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L701-L706` → after: `L20383-L20388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20383-L20388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/154.js#L20383-L20388) · [Before (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/154.js#L701-L706)

```diff
-     function lk(kk, mk, Gk, Qk) {
-       return {
-         x: kk,
-         y: mk,
-         width: Gk,
-         height: Qk
+     function lV(VV, GV) {
+       if (!VV) {
+         if (kV) throw new Error(iV);
+         var FV = "function" === typeof GV ? GV() : GV,
+           lV = FV ? "".concat(iV, ": ").concat(FV) : iV;
+         throw new Error(lV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/155.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/155.js#L3)

```diff
- export const ids = [155];
+ export const ids = [155, 708];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L5-L14` → after: `L4-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L42) · [Before (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/155.js#L5-L14)

```diff
-   41517: (kk, mk) => {
-     var Gk = "anchor",
-       Qk = [9875],
-       hk = "f13d",
-       ck = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     mk.e = {
-       prefix: "fas",
-       iconName: Gk,
-       icon: [576, 512, Qk, hk, ck]
-     }, mk.f = mk.e
+   10349: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => dV
+     });
+     var kV = FV(2043),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(10354),
+       KV = FV(10331),
+       yV = FV(7957),
+       IV = FV(1444);
+ 
+     function dV() {
+       const {
+         t: VV
+       } = (0, lV.D)(), GV = (0, kV.useNavigatePreserveSearch)();
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L16-L18` → after: `L44-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/155.js#L44-L47) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/155.js#L16-L18)

```diff
-   10744: (kk, mk) => {
-     Object.defineProperty(mk, "__esModule", {
-       value: !0
+   10419: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => iV,
+       i: () => lV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20-L28` → after: `L49-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L49-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/155.js#L49-L55) · [Before (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/155.js#L20-L28)

```diff
-     var Gk = "bolt",
-       Qk = [9889, "zap"],
-       hk = "f0e7",
-       ck = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     mk.definition = {
-       prefix: "fas",
-       iconName: Gk,
-       icon: [448, 512, Qk, hk, ck]
-     }, mk.faBolt = mk.definition, mk.prefix = "fas", mk.iconName = Gk, mk.width = 448, mk.height = 512, mk.ligatures = Qk, mk.unicode = hk, mk.svgPathData = ck, mk.aliases = Qk
+     var kV = FV(36);
+     const iV = "shaderPack";
+     async function lV() {
+       var VV;
+       let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L30-L294` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/155.js#L57-L58) · [Before (L30-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/155.js#L30-L294)

```diff
-   10837: (kk, mk) => {
-     var Gk = "circle",
-       Qk = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       hk = "f111",
-       ck = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     mk.e = {
-       prefix: "fas",
-       iconName: Gk,
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.i = mk.e
-   },
-   41519: (kk, mk) => {
-     var Gk = "cloud",
-       Qk = [9729],
-       hk = "f0c2",
-       ck = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
- ... (249 more removed lines; see GitHub link above)
+   8082: (VV, GV, FV) => {
+     var kV = FV(8090);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L337-L338` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/155.js#L101-L102) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/155.js#L337-L338)

```diff
-   7997: (kk, mk, Gk) => {
-     kk.exports = Gk(8002)()
+   8078: (VV, GV, FV) => {
+     VV.exports = FV(8082)()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L340` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/155.js#L104) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/155.js#L340)

```diff
-   8008: kk => {
+   8090: VV => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/156.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [156, 157];
+ export const ids = [156];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L7` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L4-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L446) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L7)

```diff
-   8023: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => xk,
-       g: () => ck
+   10448: (VV, GV, FV) => {
+     function kV(VV) {
+       return kV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
+         return typeof VV
+       } : function(VV) {
+         return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
+       }, kV(VV)
+     }
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     }), GV.default = void 0;
+     var iV = XV(FV(1414)),
+       lV = function(VV, GV) {
+         if (!GV && VV && VV.__esModule) return VV;
+         if (null === VV || "object" !== kV(VV) && "function" !== typeof VV) return {
+           default: VV
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L9-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/156.js#L448-L449) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/156.js#L9-L28)

```diff
-     var Qk = Gk(1439),
-       hk = Gk(1958);
-     async function ck(kk, mk) {
-       try {
-         return await hk.b.getGame(kk, mk, !0)
-       } catch (Gk) {
-         if ((0, hk.f)(Gk)) throw Gk;
-         return console.error("Failed to get game, asking again", Gk), await hk.b.getGame(kk, mk, !0)
-       }
-     }
-     async function xk(kk) {
-       const mk = await fetch(`${Qk.clientSideServerUrls.s3Url}/${kk}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (4 more removed lines; see GitHub link above)
+     var tV = OV;
+     GV.default = tV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L30-L36` → after: `L451-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L451-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/156.js#L451-L520) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/156.js#L30-L36)

```diff
-   13136: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Mk,
-       h: () => Jk,
-       i: () => dk,
-       k: () => jk,
-       o: () => nk
+   10446: (VV, GV, FV) => {
+     var kV;
+     GV.c = void 0;
+     var iV = ((kV = FV(10448)) && kV.__esModule ? kV : {
+       default: kV
+     }).default;
+     GV.c = iV
+   },
+   10456: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     }), GV.capitalize = function(VV) {
+       return VV.charAt(0).toUpperCase() + VV.substr(1)
+     }, GV.clamp = function(VV, GV, FV) {
+       return Math.min(Math.max(VV, GV), FV)
+     }
+ ... (54 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L38-L104` → after: `L522-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L522-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/156.js#L522-L794) · [Before (L38-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/156.js#L38-L104)

```diff
-     var Qk = Gk(730),
-       hk = Gk(1473),
-       ck = Gk(2345);
-     const xk = 5e3;
- 
-     function Hk(kk) {
-       return kk.code !== Qk.i.REQUEST_TO_MATCHMAKING || !0 === kk.debugResult.Nm ? null : void 0 !== kk.debugResult.error ? (0, ck.c)(kk.debugResult.error) ? "unreachable" : null : kk.message === Qk.j || kk.message === Qk.f ? "noServer" : null
-     }
- 
-     function Jk(kk, mk) {
-       return hk.d.errorWithCode(kk, Qk.i.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== mk && Number.isFinite(mk) ? {
-           retryAfterMs: mk
-         } : {}
-       })
- ... (51 more removed lines; see GitHub link above)
+     var kV = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function VV(VV, GV) {
+           var FV = -1;
+           return VV.some((function(VV, kV) {
+             return VV[0] === GV && (FV = kV, !0)
+           })), FV
+         }
+         return function() {
+           function GV() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(GV.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (257 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L106-L248` → after: `L796-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L796-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/156.js#L796-L799) · [Before (L106-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/156.js#L106-L248)

```diff
-         if (!Qk.result.isError()) return Gk.placed(), Qk;
-         const kk = Qk.result.asError(),
-           {
-             retryAfterMs: dk,
-             ...Zk
-           } = kk.debugResult,
-           jk = void 0 === dk ? Hk(kk) : null;
-         if (void 0 === dk && null === jk) return Qk;
-         const Mk = await Gk.waitToAskAgain(null !== dk && void 0 !== dk ? dk : xk, null === jk ? null : null !== (Jk = Qk.askedAt) && void 0 !== Jk ? Jk : Qk.at);
-         if ("left" === Mk) return null;
-         if ("over" === Mk) {
-           if (null !== jk && !ck) return Qk;
-           return {
-             result: hk.d.errorWithCode(kk.message, kk.code, {
-               ...Zk,
-               serverWaitEnded: !0
- ... (127 more removed lines; see GitHub link above)
+         return (GV = tV.get(this))[VV].apply(GV, arguments)
+       }
+     }));
+     const AV = "undefined" !== typeof lV.ResizeObserver ? lV.ResizeObserver : qV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L5-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/157.js#L5-L343) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/157.js#L4)

```diff
-   8023: (kk, mk, Gk) => {
+   41553: (VV, GV) => {
+     var FV = "anchor",
+       kV = [9875],
+       iV = "f13d",
+       lV = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.g = GV.e
+   },
+   10735: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     });
+     var FV = "bolt",
+ ... (323 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/157.js#L345) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/157.js#L6-L7)

```diff
-       e: () => xk,
-       g: () => ck
+       e: () => fV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L347-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/157.js#L347-L366) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/157.js#L9-L17)

```diff
-     var Qk = Gk(1439),
-       hk = Gk(1958);
-     async function ck(kk, mk) {
-       try {
-         return await hk.b.getGame(kk, mk, !0)
-       } catch (Gk) {
-         if ((0, hk.f)(Gk)) throw Gk;
-         return console.error("Failed to get game, asking again", Gk), await hk.b.getGame(kk, mk, !0)
-       }
+     var kV = FV(76);
+     const iV = kV.useLayoutEffect;
+     const lV = function(VV) {
+       var GV = (0, kV.useRef)(VV);
+       return iV((function() {
+         GV.current = VV
+       })), GV
+     };
+     var fV = function(VV) {
+       var GV = lV(VV);
+       (0, kV.useEffect)((function() {
+         var VV = function(VV) {
+           var FV;
+           if (null != GV.current && (FV = GV.current(VV)), VV.defaultPrevented && (VV.returnValue = ""), "string" === typeof FV) return VV.returnValue = FV, FV
+         };
+         return window.addEventListener("beforeunload", VV),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19-L41` → after: `L368-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L368-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/157.js#L368-L482) · [Before (L19-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/157.js#L19-L41)

```diff
-     async function xk(kk) {
-       const mk = await fetch(`${Qk.clientSideServerUrls.s3Url}/${kk}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === mk.status || 403 === mk.status) return null;
-       if (!mk.ok) throw new Error(`Failed to download the texture pack (${mk.status})`);
-       return await mk.json()
-     }
-   },
-   44377: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       gamePackSource: () => hk
-     });
-     var Qk = Gk(8023);
- ... (7 more removed lines; see GitHub link above)
+   },
+   42340: VV => {
+     var GV, FV = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       kV = /OS X/.test(FV),
+       iV = /Opera/.test(FV),
+       lV = !/like Gecko/.test(FV) && !iV,
+       fV = VV.exports = {
+         0: kV ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+ ... (99 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158, 163, 201];
+ export const ids = [158, 159];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L55` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/158.js#L4) · [Before (L4-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L55)

```diff
-   8064: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Zk,
-       d: () => dk
-     });
-     var Qk = Gk(68),
-       hk = Gk(1913),
-       ck = Gk(1424),
-       xk = Gk(110),
-       Hk = Gk(6081),
-       Jk = Gk(1322);
- 
-     function dk() {
-       return !(0, xk.isMobile)()
-     }
- 
- ... (36 more removed lines; see GitHub link above)
+   8101: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L60-L94` → after: `L9-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/158.js#L9-L92) · [Before (L60-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/158.js#L60-L94)

```diff
-     var Qk = Gk(1807),
-       hk = Gk(8048),
-       ck = Gk(1322);
-     const xk = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
- 
-     function Hk(kk) {
-       let {
-         diagnostics: mk,
-         more: Gk = 0,
- ... (19 more removed lines; see GitHub link above)
+     var kV = FV(1572),
+       iV = FV(2019);
+     async function lV(VV, GV) {
+       try {
+         return await iV.e.getGame(VV, GV, !0)
+       } catch (FV) {
+         if ((0, iV.f)(FV)) throw FV;
+         return console.error("Failed to get game, asking again", FV), await iV.e.getGame(VV, GV, !0)
+       }
+     }
+     async function fV(VV) {
+       const GV = await fetch(`${kV.clientSideServerUrls.s3Url}/${VV}`, {
+         headers: {
+           Accept: "application/json"
+         }
+       });
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L96-L220` → after: `L94-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L94-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/158.js#L94-L124) · [Before (L96-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/158.js#L96-L220)

```diff
-             })]
-           }, mk)
-         })), Gk > 0 && (0, ck.jsx)("li", {
-           children: Qk("shaderPack:moreErrors", {
-             count: String(Gk)
-           })
-         })]
-       })
-     }
- 
-     function Jk(kk) {
-       let {
-         className: mk,
-         label: Gk,
-         diagnostics: hk,
-         t: xk
- ... (109 more removed lines; see GitHub link above)
+             }))
+           }(FV, this.joinSignal) ? "again" : "left")
+       }
+       placed() {
+         this.shownWaiting && this.onWaiting(!1)
+       }
+     }
+     async function LV(VV, GV, FV) {
+       let kV = VV,
+         lV = !1;
+       for (;;) {
+         var yV;
+         if (!kV.result.isError()) return FV.placed(), kV;
+         const VV = kV.result.asError(),
+           {
+             retryAfterMs: IV,
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L226-L279` → after: `L131-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L131-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/158.js#L131-L141) · [Before (L226-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/158.js#L226-L279)

```diff
-   8048: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Hk,
-       e: () => xk,
-       i: () => ck
-     });
-     var Qk = Gk(8050);
-     const hk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];
- 
-     function ck(kk, mk) {
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Qk = {};
-       for (const hk in Gk) Qk[hk] = `\0${hk}\0`;
-       return kk(mk, Qk).replace(/\0(\w+)\0/g, ((kk, mk) => Gk[mk]))
-     }
- 
- ... (38 more removed lines; see GitHub link above)
+   44358: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       gamePackSource: () => iV
+     });
+     var kV = FV(8101);
+ 
+     function iV(VV) {
+       return {
+         packKey: async GV => (await (0, kV.c)(VV, GV)).customTexturePackKey,
+         fetchPack: kV.b
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L282-L333` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/158.js#L144) · [Before (L282-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/158.js#L282-L333)

```diff
-   10393: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Mk
-     });
-     var Qk = Gk(68),
-       hk = Gk(7872),
-       ck = Gk(1424),
-       xk = Gk(7863),
-       Hk = Gk(1322);
-     const Jk = "\ue000",
-       dk = "\ue001",
-       Zk = new RegExp(`([${Jk}${dk}])`);
- 
-     function jk(kk) {
-       let {
-         href: mk,
- ... (36 more removed lines; see GitHub link above)
+   55208: (VV, GV, FV) => {
```
