# Changed — Bundle Modifications Report (Part 100 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `100 / 100` (**37** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 099](part-099.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/main.js` (1363 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1327. `bundles/bloxd.io/main.js` (Changed code · before: `L32297-L32312` → after: `L149772-L149774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R149772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L149772-L149774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L149772-L149774) · [Before (L32297-L32312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32297-L32312)

```diff
-                 cD = function(DD) {
-                   return DD instanceof Error ? DD : new Error("string" === typeof DD ? DD : String(DD))
-                 }(DD),
-                 mD = `${cD.name}: ${cD.message}`;
-               if ((0, sD.l)(mD)) return;
-               const kD = `${mD}|${JSON.stringify(aD)}`,
-                 TD = OD(aD);
-               if (lD.has(kD) || !TD && lD.size - pD >= RD) return;
-               lD.add(kD), TD && pD++;
-               const nD = {
-                 ...aD,
-                 ...IE(cD, aD)
-               };
-               SE((DD => {
-                 DD.api.pushError(cD, {
-                   context: nD
+                 children: (0, fU.jsx)("div", {
+                   className: "CustomLobbyBackgroundEmojis",
+                   children: rU && zU(xU)
```

#### 1328. `bundles/bloxd.io/main.js` (Changed code · before: `L32314-L32345` → after: `L149776-L149953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R149776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L149776-L149953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L149776-L149953) · [Before (L32314-L32345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32314-L32345)

```diff
-               }), "Failed to log client error")
-             } catch (aD) {
-               console.warn("Failed to log client error", aD)
-             }
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => bD,
-             e: () => VD,
-             f: () => jD,
-             j: () => eD,
-             m: () => uD,
-             o: () => ID,
-             s: () => FD,
-             u: () => CD,
-             y: () => SD
- ... (16 more removed lines; see GitHub link above)
+               }), (0, fU.jsxs)("div", {
+                 className: "CustomLobbyBody",
+                 children: [(0, fU.jsxs)("div", {
+                   className: "CustomLobbyHeader",
+                   children: [(0, fU.jsx)("div", {
+                     className: "CustomLobbyTitle",
+                     children: RU ? YU("homePage:myWorld") : HU.name
+                   }), (0, fU.jsxs)("div", {
+                     className: "CustomLobbyChipList",
+                     children: [HU.locked && (0, fU.jsx)("div", {
+                       className: "CustomLobbyChip CustomLobbyChipLocked",
+                       children: (0, fU.jsx)(VU.d, {
+                         name: HU.whitelisted ? "user-check" : "lock"
+                       })
+                     }), (0, fU.jsxs)("div", {
+                       className: "CustomLobbyChip",
+ ... (162 more added lines; see GitHub link above)
```

#### 1329. `bundles/bloxd.io/main.js` (Changed code · before: `L32347-L32354` → after: `L149955-L150360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R149955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L149955-L150360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L149955-L150360) · [Before (L32347-L32354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32347-L32354)

```diff
-               claim: cD,
-               accountId: TD,
-               badOutcome: vD
-             } = aD, nD = (0, mD.b)(cD);
-             return null === nD || ED >= nD.expMs || null !== TD && "string" !== typeof TD || null !== vD && !kD.c.includes(vD) ? null : {
-               claim: nD,
-               accountId: TD,
-               badOutcome: vD
+               result: hU
+             } = await dU.e.reportContent(UU, pU, aU, sU, XU.WH);
+             KU.add(rU), fU(!0), (0, nU.b)({
+               translationKey: VU[hU]
+             }, (0, cU.e)(sU))
+           };
+           return (0, MU.jsx)(DU.g, {
+             tooltipInner: (0, MU.jsx)("div", {
+               children: CU(AU.d[pU].reportButtonTooltip)
+             }),
+             hoverOnly: !0,
+             children: (0, MU.jsx)("div", {
+               children: (0, MU.jsx)(vU.S, {
+                 className: bU,
+                 isLoading: WU,
+                 onClick: () => {
+ ... (390 more added lines; see GitHub link above)
```

#### 1330. `bundles/bloxd.io/main.js` (Changed code · before: `L32356-L32366` → after: `L150362-L150501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R150362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L150362-L150501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L150362-L150501) · [Before (L32356-L32366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32356-L32366)

```diff
-           }
-           const ID = sD((0, vD.t)((0, vD.n)(), nD), Date.now()),
-             uD = null !== (cD = null === ID || void 0 === ID ? void 0 : ID.claim) && void 0 !== cD ? cD : null,
-             yD = null === (null === ID || void 0 === ID ? void 0 : ID.badOutcome) ? ID.claim : null;
- 
-           function SD(DD) {
-             const ED = (0, vD.n)();
-             try {
-               null === DD ? null === ED || void 0 === ED || ED.removeItem(nD) : null === ED || void 0 === ED || ED.setItem(nD, JSON.stringify(DD))
-             } catch (aD) {
-               console.warn("Couldn't keep the diag claim", aD)
+           }, DU = () => {
+             "visible" === document.visibilityState && hU()
+           };
+           return hU(), pU && document.addEventListener("visibilitychange", DU), () => {
+             XU = !0, clearTimeout(EU), document.removeEventListener("visibilitychange", DU)
+           }
+         }), [UU, pU, aU, cU, hU]);
+         return {
+           state: XU,
+           retry: (0, EU.useCallback)((() => {
+             sU({
+               status: "loading"
+             }), DU((UU => UU + 1))
+           }), [])
+         }
+       }
+ ... (124 more added lines; see GitHub link above)
```

#### 1331. `bundles/bloxd.io/main.js` (Changed code · before: `L32368-L32378` → after: `L150503-L150676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R150503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L150503-L150676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L150503-L150676) · [Before (L32368-L32378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32368-L32378)

```diff
-           }
- 
-           function CD() {
-             return sD((0, vD.t)((0, vD.n)(), nD), Date.now())
-           }
- 
-           function FD(DD) {
-             const ED = CD();
-             null !== ED && null === ED.badOutcome && ED.claim.claimId === (null === uD || void 0 === uD ? void 0 : uD.claimId) && SD({
-               ...ED,
-               badOutcome: DD
+           }, KU = () => {
+             "visible" === document.visibilityState && (UU || AU) && nU()
+           };
+           nU(), document.addEventListener("visibilitychange", KU);
+           const bU = (0, sU.q)((() => {
+             AU = !0, KU()
+           }));
+           return () => {
+             hU = !0, clearTimeout(dU), document.removeEventListener("visibilitychange", KU), bU()
+           }
+         }), [UU, pU, aU, XU, cU]), dU.accountKey === XU ? dU.state : MU(aU, pU)
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => DU,
+         f: () => vU,
+ ... (158 more added lines; see GitHub link above)
```

#### 1332. `bundles/bloxd.io/main.js` (Changed code · before: `L32381-L32385` → after: `L150681-L150962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R150681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L150681-L150962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L150681-L150962) · [Before (L32381-L32385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32381-L32385)

```diff
- 
-           function jD() {
-             var DD;
-             let ED = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yD;
-             return null !== (DD = null === ED || void 0 === ED ? void 0 : ED.arm.renderer) && void 0 !== DD ? DD : null
+         }), [sU, null === AU]);
+         const nU = null !== AU && void 0 !== AU ? AU : (null === DU || void 0 === DU ? void 0 : DU.key) === sU ? DU.image : void 0;
+         return (0, CU.jsxs)("div", {
+           className: "PartyStripTag",
+           children: [dU && (0, CU.jsx)(hU.d, {
+             name: "crown"
+           }), nU && (0, CU.jsx)("img", {
+             className: "PartyStripTagImage",
+             src: nU.src,
+             alt: cU
+           }), null === nU && (0, CU.jsx)("span", {
+             className: "PartyStripTagText SmallTextBold",
+             children: cU
+           })]
+         })
+       }
+ ... (266 more added lines; see GitHub link above)
```

#### 1333. `bundles/bloxd.io/main.js` (Changed code · before: `L32387-L32388` → after: `L150964-L151239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R150964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L150964-L151239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L150964-L151239) · [Before (L32387-L32388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32387-L32388)

```diff
- 
-           function VD(DD) {
+         }), []), UU
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => VU
+       });
+       var EU = aU(31),
+         cU = aU(2791),
+         XU = aU(951),
+         dU = aU(1577),
+         HU = aU(455),
+         sU = aU(28),
+         hU = aU(1320),
+         DU = aU(1618);
+       const vU = {
+         volume: () => {},
+ ... (260 more added lines; see GitHub link above)
```

#### 1334. `bundles/bloxd.io/main.js` (Changed code · before: `L32390-L32396` → after: `L151241-L152049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R151241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L151241-L152049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L151241-L152049) · [Before (L32390-L32396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32390-L32396)

```diff
-             let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yD;
-             return null !== (ED = null === aD || void 0 === aD ? void 0 : aD.arm.clientOptions[DD]) && void 0 !== ED ? ED : null
-           }
- 
-           function eD() {
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uD;
-             return !0 === (null === DD || void 0 === DD ? void 0 : DD.arm.faro)
+             this.mustRestart() && (null === (UU = this.output) || void 0 === UU || UU.wake(), this.tryPlay())
+           }, this.restartAfterPaint = UU => {
+             this.mustRestart() ? (0, cU.b)(UU.timeStamp, this.restart) : this.wantsPlay && !this.started && hU.includes(UU.type) && VU(this.pooled)
+           }, this.followVisibility = () => {
+             if ("hidden" !== document.visibilityState) this.restart();
+             else if (!this.hiddenPaused) {
+               var UU;
+               this.hiddenPaused = !0, this.element.pause(), this.hold(!1), null === (UU = this.output) || void 0 === UU || UU.sleep()
+             }
+           }, this.url = UU, this.output = aU, this.pooled = rU();
+           const XU = this.pooled.element,
+             {
+               signal: dU
+             } = this.listening;
+           if (XU.addEventListener("canplay", (() => {
+               this.canPlay = !0
+ ... (793 more added lines; see GitHub link above)
```

#### 1335. `bundles/bloxd.io/main.js` (Changed code · before: `L32398-L32409` → after: `L152051-L152119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R152051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L152051-L152119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L152051-L152119) · [Before (L32398-L32409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32398-L32409)

```diff
- 
-           function bD(DD) {
-             return null === DD ? [] : [{
-               abTestName: TD.Lc.diagRule,
-               bucket: DD.ruleId.replace(/[.@]/g, "_")
-             }, {
-               abTestName: TD.Lc.diagArm,
-               bucket: DD.arm.armId
-             }, {
-               abTestName: TD.Lc.diagClaim,
-               bucket: DD.claimId
-             }]
+           this.creatorRecordingEnabled = aU.creatorRecordingEnabled, (0, NU.l)(aU.studioReplaysEnabled), (0, NU.j)(aU.studioReplaysEnabled ? "on" : "off"), !0 === aU.record ? this.startRecorder(aU) : !0 === aU.recordingNoticeNeeded ? (0, qU.e)() : (0, qU.i)(), this.checkCreatorSe … [truncated]
+         }
+         onRecordingAgreementChanged() {
+           var UU;
+           if (this.dryRun) return;
+           const pU = null !== this.recording || !0 === (null === (UU = this.startRequest) || void 0 === UU ? void 0 : UU.recordingNoticeAgreed);
+           (0, qU.f)() ? pU || this.firstStartWaiting || this.restartSession(): pU && this.stopRecordingHere("the player's agreement was withdrawn", {
+             forget: !0
+           })
+         }
+         async continueAfterLogin(UU, pU) {
+           const aU = ZU(pU);
+           this.startedFor = aU, this.startedAsGuest = !1;
+           const EU = await this.isRecorderLive() && await YU(UU.uploadToken, pU);
+           this.recording === UU && (EU ? (0, SU.c)(aU) : (this.stopRecordingHere("the account the player logged in to isn't recorded", {
+             forget: !1
+ ... (53 more added lines; see GitHub link above)
```

#### 1336. `bundles/bloxd.io/main.js` (Changed code · before: `L32411-L32421` → after: `L152121-L152128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R152121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L152121-L152128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L152121-L152128) · [Before (L32411-L32421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32411-L32421)

```diff
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => nD,
-             i: () => yD,
-             l: () => kD,
-             n: () => vD,
-             p: () => mD,
-             t: () => TD,
-             u: () => uD,
-             v: () => ID,
-             w: () => sD
+           dU.allowed && (null !== dU.newRecording && null === this.recording && this.startRecorder(dU.newRecording), this.withRecorder((UU => {
+             UU.addCreatorGrant(pU, dU.creatorGrant)
+           })))
+         }
+         startRecorder(UU) {
+           if (!this.dryRun && null === this.startRequest) return;
+           this.recording = UU, XU.e.set({
+             sessionReplayRecording: !0
```

#### 1337. `bundles/bloxd.io/main.js` (Changed code · before: `L32423-L32430` → after: `L152130-L152296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R152130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L152130-L152296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L152130-L152296) · [Before (L32423-L32430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32423-L32430)

```diff
-           var cD = aD(436);
- 
-           function mD(DD) {
-             var ED, aD;
-             let mD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vD();
-             const [kD, nD] = null !== (ED = null === (aD = TD(mD, DD)) || void 0 === aD ? void 0 : aD.split(":")) && void 0 !== ED ? ED : [];
-             return kD === String(cD.d) && void 0 !== nD ? nD : null
-           }
+           const pU = {
+             platformType: IU(),
+             currentGame: this.currentGame,
+             dryRun: this.dryRun
+           };
+           null !== UU.posthog && (0, vU.g)(), this.recorder = Promise.all([aU.e(338), aU.e(175), aU.e(74)]).then((() => aU(43724))).then((aU => {
+             let {
+               SessionReplayRecorder: EU
+             } = aU;
+             return this.recording !== UU ? null : new EU(UU, pU)
+           })).catch((UU => (console.error("Failed to start the session replay recorder.", UU), null)))
+         }
+         withRecorder(UU) {
+           var pU;
+           null === (pU = this.recorder) || void 0 === pU || pU.then((pU => {
+             null !== pU && UU(pU)
+ ... (151 more added lines; see GitHub link above)
```

#### 1338. `bundles/bloxd.io/main.js` (Changed code · before: `L32432-L32436` → after: `L152298-L152537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R152298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L152298-L152537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L152298-L152537) · [Before (L32432-L32436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32432-L32436)

```diff
-           function kD(DD, ED) {
-             let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vD();
-             try {
-               null === aD || void 0 === aD || aD.setItem(DD, `${String(cD.d)}:${ED}`)
-             } catch {}
+       function sU(UU) {
+         if (!0 === UU.getItem(cU.b)) {
+           UU.removeItem(cU.b);
+           try {
+             var pU;
+             null === (pU = navigator.serviceWorker) || void 0 === pU || pU.getRegistration(cU.f).then((UU => null === UU || void 0 === UU ? void 0 : UU.unregister())).catch((() => {}))
+           } catch {}
+         }
+       }
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => sU,
+         f: () => dU,
+         h: () => XU,
+         j: () => cU,
+         l: () => EU,
+ ... (224 more added lines; see GitHub link above)
```

#### 1339. `bundles/bloxd.io/main.js` (Changed code · before: `L32438-L32440` → after: `L152539-L152688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R152539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L152539-L152688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L152539-L152688) · [Before (L32438-L32440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32438-L32440)

```diff
- 
-           function TD(DD, ED) {
-             try {
+         }
+       }
+ 
+       function KU() {
+         var UU;
+         nU();
+         const pU = (0, sU.e)();
+         return null !== (UU = MU()) && void 0 !== UU ? UU : pU
+       }
+ 
+       function VU() {
+         var UU;
+         const {
+           t: pU
+         } = (0, dU.J)();
+         nU();
+ ... (134 more added lines; see GitHub link above)
```

#### 1340. `bundles/bloxd.io/main.js` (Changed code · before: `L32442-L32445` → after: `L152690-L152756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R152690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L152690-L152756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L152690-L152756) · [Before (L32442-L32445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32442-L32445)

```diff
-               return null !== (aD = null === DD || void 0 === DD ? void 0 : DD.getItem(ED)) && void 0 !== aD ? aD : null
-             } catch {
-               return null
-             }
+               UU === this.userContext && (this.fetching.delete(pU), dU === this.generations.get(pU) && ("loaded" !== aU.kind && "loaded" === (null === (EU = this.states.get(pU)) || void 0 === EU ? void 0 : EU.kind) || this.set(pU, aU)))
+             };
+           cU.e.makeSocialApiRequest("/social/creator-monetisation/status", UU, XU, {
+             retries: 2
+           }).then((UU => {
+             hU("ok" === UU.outcome ? {
+               kind: "loaded",
+               status: UU.status
+             } : {
+               kind: "error"
+             })
+           })).catch((UU => {
+             console.error("Failed to load creator monetisation status", UU), hU({
+               kind: "error"
+             })
+           }))
+ ... (51 more added lines; see GitHub link above)
```

#### 1341. `bundles/bloxd.io/main.js` (Changed code · before: `L32447-L32453` → after: `L152758-L152760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R152758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L152758-L152760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L152758-L152760) · [Before (L32447-L32453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32447-L32453)

```diff
- 
-           function vD() {
-             try {
-               return window.localStorage
-             } catch {
-               return null
-             }
+           load(UU) {
+             const pU = this.prefetched;
+             return this.prefetched = null, (null === pU || void 0 === pU ? void 0 : pU.userContext) === UU ? pU.response : this.fetch(UU)
```

#### 1342. `bundles/bloxd.io/main.js` (Changed code · before: `L32455-L32462` → after: `L152762-L152768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R152762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L152762-L152768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L152762-L152768) · [Before (L32455-L32462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32455-L32462)

```diff
-           const nD = 18e5;
- 
-           function sD() {
-             try {
-               return window.sessionStorage
-             } catch {
-               return null
-             }
+           fetch(UU) {
+             const pU = cU.e.makeSocialApiRequest("/social/creator-monetisation/agreement", UU, {}, {
+               retries: 2
+             });
+             return pU.catch((UU => {
+               console.error("Failed to load the creator agreement", UU)
+             })), pU
```

#### 1343. `bundles/bloxd.io/main.js` (Changed code · before: `L32464-L32468` → after: `L152770-L154294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R152770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L152770-L154294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L152770-L154294) · [Before (L32464-L32468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32464-L32468)

```diff
- 
-           function ID(DD, ED, aD, cD) {
-             var mD;
-             const kD = Number(null !== (mD = TD(DD, ED)) && void 0 !== mD ? mD : NaN);
-             return Number.isFinite(kD) && Math.abs(aD - kD) < cD
+         },
+         nU = ["accountLogin", "creatorRank"];
+ 
+       function MU(UU, pU) {
+         const {
+           userContext: aU
+         } = (0, dU.d)(), cU = null !== UU.agreement ? 0 : nU.filter((pU => !UU.requirements[pU])).length, XU = pU && 0 === cU;
+         return (0, EU.useEffect)((() => {
+           if (XU) return AU.prefetch(aU)
+         }), [XU, aU]), {
+           unmetCount: cU,
+           canAccept: XU
+         }
+       }
+       async function KU(UU, pU) {
+         var aU;
+ ... (1509 more added lines; see GitHub link above)
```

#### 1344. `bundles/bloxd.io/main.js` (Changed code · before: `L32470-L32476` → after: `L154296-L154866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R154296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L154296-L154866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L154296-L154866) · [Before (L32470-L32476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32470-L32476)

```diff
- 
-           function uD(DD, ED, aD) {
-             const cD = sD();
-             try {
-               null === cD || void 0 === cD || cD.setItem(DD, String(ED))
-             } catch {
-               return !1
+           return new Promise((function(UU) {
+             var pU = 4 - HU + 1;
+             setTimeout((function() {
+               var pU = nU();
+               EU[dU] = pU, cU[dU] = HU - 1, UU(aU.e(dU))
+             }), XU(pU))
+           }))
+         }))
+       }
+     }
+   })(), (() => {
+     var UU = (UU, pU, aU, EU) => {
+         var cU = document.createElement("link");
+         cU.rel = "stylesheet", cU.type = "text/css";
+         return cU.onerror = cU.onload = XU => {
+           if (cU.onerror = cU.onload = null, "load" === XU.type) aU();
+ ... (555 more added lines; see GitHub link above)
```

#### 1345. `bundles/bloxd.io/main.js` (Changed code · before: `L32478-L32486` → after: `L154868-L156178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R154868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L154868-L156178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L154868-L156178) · [Before (L32478-L32486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32478-L32486)

```diff
-             return ID(cD, DD, ED, aD)
-           }
- 
-           function yD(DD, ED, aD) {
-             return !ID(sD(), DD, ED, aD) && uD(DD, ED, aD)
-           }
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => uD
+           },
+           confirmText: "general:continue",
+           cancelText: "auth:keepPlayingAsGuest",
+           padStartsOn: "cancel",
+           disablePressBackgroundToClose: !0
+         });
+       return XU.getResult().then((pU => {
+         !0 === pU ? UU.confirm().catch((pU => {
+           console.error(`Failed to switch to the ${UU.userContextType} account:`, pU), (0, Tp.f)(UU.userContextType, pU)
+         })) : !1 === pU && UU.decline()
+       })), () => {
+         XU.tearDownNotification()
+       }
+     }), [UU, EU, pU])
+   }
+   var Wp = aU(5813),
+ ... (1295 more added lines; see GitHub link above)
```

#### 1346. `bundles/bloxd.io/main.js` (Changed code · before: `L32488-L32515` → after: `L156180-L157044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R156180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L156180-L157044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L156180-L157044) · [Before (L32488-L32515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32488-L32515)

```diff
-           var cD = aD(855),
-             mD = aD(1067);
-           const kD = ["js", "wasm"];
-           (0, mD.h)(cD.o);
-           var TD = aD(1675);
-           const vD = /^[a-z0-9][a-z0-9._@-]{0,63}$/,
-             nD = /^[a-z0-9_-]{1,16}$/;
- 
-           function sD(DD) {
-             const ED = Object.keys(TD.h);
-             DD.onlyKnown(ED);
-             const aD = {};
-             for (const cD of ED) {
-               const ED = DD.oneOf(cD, TD.h[cD].values);
-               null !== ED && (aD[cD] = ED)
-             }
- ... (12 more removed lines; see GitHub link above)
+           const UU = (0, KE.m)(bU.d.stack(), ZU.t.WORLD_CODE) || (0, zE.j)(bU.d.stack());
+           UU && (YU.current ??= (0, zE.c)());
+           return !(0, ME.c)() && !UU && (qU || null === bU.d.topDialog()) && (console.log("ForceRotateMobileScreen: Closing menus"), bU.d.close(), zU()), qU && (0, VE.A)(BE.c, {
+             overridesPause: !0
+           }), () => {
+             (0, CE.m)() && (VU.e.set({
+               isKeydownEnabled: !0
+             }), qU && (0, VE.w)(BE.c))
+           }
+         }
+       }
+     }), [FU, cU, qU, zU]), (0, BE.i)(qU, FU, cU, xU), (0, yU.jsxs)("div", {
+       className: "windowedLandscape" !== FU || TU ? "" : "ForceRotateWrapper",
+       children: [SU && (0, yU.jsx)(fE, {
+         entering: nU
+       }), function() {
+ ... (849 more added lines; see GitHub link above)
```

#### 1347. `bundles/bloxd.io/main.js` (Changed code · before: `L32658-L32707` → after: `L157047-L157808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R157047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L157047-L157808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L157047-L157808) · [Before (L32658-L32707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32658-L32707)

```diff
-           var cD = aD(1697);
-           const mD = 100,
-             kD = 100,
-             TD = 8,
-             vD = 1,
-             nD = [];
-           let sD = !1;
- 
-           function ID(DD, ED) {
-             const aD = DD.getAttribute(ED);
-             return aD ? `[${ED}=${aD}]` : ""
-           }
- 
-           function uD(DD) {
-             let ED = "",
-               aD = DD;
- ... (34 more removed lines; see GitHub link above)
+           NU.current = aU
+         }
+       });
+       return () => {
+         var pU;
+         UU(), null === (pU = NU.current) || void 0 === pU || pU.call(NU)
+       }
+     }), []);
+     const LU = (0, AU.useRef)(null),
+       GU = aU + pU.x * EU - MU / 2,
+       SU = (0, AU.useRef)(null);
+     (0, AU.useLayoutEffect)((() => {
+       const UU = LU.current,
+         pU = SU.current,
+         aU = GU + MU / 2;
+       if (SU.current = {
+ ... (746 more added lines; see GitHub link above)
```

#### 1348. `bundles/bloxd.io/main.js` (Changed code · before: `L32709-L32719` → after: `L157810-L157812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R157810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L157810-L157812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L157810-L157812) · [Before (L32709-L32719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32709-L32719)

```diff
- 
-           function FD() {
-             const DD = {
-               capture: !0,
-               passive: !0
-             };
-             window.addEventListener("pointerdown", SD, DD), window.addEventListener("pointerup", (DD => {
-               CD(DD, "pointerup")
-             }), DD), window.addEventListener("click", (DD => {
-               CD(DD, "click")
-             }), DD), sD = !0
+           const pU = document.documentElement;
+           return pU.addEventListener("keydown", UU), () => {
+             pU.removeEventListener("keydown", UU)
```

#### 1349. `bundles/bloxd.io/main.js` (Changed code · before: `L32721-L32730` → after: `L157814-L158587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R157814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L157814-L158587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L157814-L158587) · [Before (L32721-L32730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32721-L32730)

```diff
- 
-           function jD(DD) {
-             const ED = [];
-             for (const cD of nD)
-               for (const [aD, mD] of Object.entries(cD.atMs)) {
-                 const kD = Math.abs(mD - DD);
-                 kD <= vD && ED.push({
-                   tap: cD,
-                   event: aD,
-                   offMs: kD
+         }), []), (0, AU.useEffect)((() => {
+           var UU;
+           pU ? null === (UU = HU.current) || void 0 === UU || UU.focus() : (MU(""), bU(""), rU([]), fU(!1))
+         }), [pU]), (0, AU.useEffect)((() => {
+           VU.e.get("searchOpen") && VU.e.set({
+             searchOpen: !1
+           })
+         }), [dU.pathname]), !pU || qU) return null;
+       const xU = KU ? [...(0, vU.z)(KU, UU).map((UU => {
+         var pU;
+         return {
+           type: "bloxdGame",
+           gameNameWithVariation: UU,
+           ccu: null !== (pU = (0, bp.e)(UU, EU)) && void 0 !== pU ? pU : 0
+         }
+       })), ...CU.map((UU => {
+ ... (758 more added lines; see GitHub link above)
```

#### 1350. `bundles/bloxd.io/main.js` (Changed code · before: `L32732-L32746` → after: `L158589-L158969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R158589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L158589-L158969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L158589-L158969) · [Before (L32732-L32746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32732-L32746)

```diff
-               }
-             const aD = ED.reduce(((DD, ED) => void 0 === DD || ED.offMs <= DD.offMs ? ED : DD), void 0);
-             if (void 0 === aD) return {
-               tap_target: "unmatched"
-             };
-             return ED.some((DD => {
-               let {
-                 tap: ED
-               } = DD;
-               return ED.target !== aD.tap.target
-             })) ? {
-               tap_target: "ambiguous"
-             } : {
-               tap_target: aD.tap.target,
-               tap_target_event: aD.event
+               },
+               children: [(0, yU.jsx)(sp.h, {}), " ", hU(hp)]
+             }), Dp.includes("giftCosmetics") && (0, yU.jsxs)(pp.J, {
+               onClick: () => {
+                 sU(), (0, Up.v)({
+                   mode: "gift",
+                   source: "profileCard",
+                   giftRecipientName: xU.name
+                 })
+               },
+               children: [(0, yU.jsx)(PU.d, {
+                 name: "store"
+               }), " ", hU("profileCard:giftCosmetics")]
+             }), NU.map((UU => (0, yU.jsxs)(pp.V, {
+               className: "SmallTextLight",
+               analyticsClick: UU.analyticsClick,
+ ... (365 more added lines; see GitHub link above)
```

#### 1351. `bundles/bloxd.io/main.js` (Changed code · before: `L32748-L32758` → after: `L158971-L159034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R158971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L158971-L159034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L158971-L159034) · [Before (L32748-L32758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32748-L32758)

```diff
-           }
- 
-           function VD(DD) {
-             const {
-               tap_target: ED,
-               tap_target_event: aD
-             } = jD(DD);
-             return void 0 === aD ? null : ED
-           }
- 
-           function eD(DD, ED) {
+           })]
+         }), (0, yU.jsx)(WH, {}), !(0, sU.isMobileApp)() && (0, yU.jsx)(IH, {}), (0, yU.jsx)(jH, {
+           section: UU
+         }), (0, yU.jsx)(jH, {
+           section: pU
+         }), XU && (0, yU.jsx)(LH, {}), (0, yU.jsx)(jH, {
+           section: aU
+         }), (0, yU.jsx)(jH, {
+           section: cU
+         }), (0, yU.jsx)(eH, {
+           table: EU
+         }), (0, yU.jsx)(FH, {}), null]
+       })
+     }));
+ 
+   function FH() {
+ ... (48 more added lines; see GitHub link above)
```

#### 1352. `bundles/bloxd.io/main.js` (Changed code · before: `L32760-L32794` → after: `L159036-L159222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R159036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L159036-L159222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L159036-L159222) · [Before (L32760-L32794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32760-L32794)

```diff
-               inp: aD,
-               interaction_time: cD
-             } = DD;
-             return sD && "number" === typeof aD && "number" === typeof cD && "pointer" === ED.interaction_type ? jD(cD) : {}
-           }
-         }, , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD
-           });
-           const cD = "data-analytics-id"
-         }, , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => cD,
-             e: () => sD,
-             g: () => nD,
-             i: () => vD
- ... (19 more removed lines; see GitHub link above)
+               mouseSensitivity: UU,
+               touchscreenSensitivity: EU
+             } = VU.e.get("clientEscMenuOptions");
+             aU.e(126).then((() => aU(43107))).then((pU => {
+               let {
+                 saveLookCapture: aU
+               } = pU;
+               return aU({
+                 mouseSensitivity: UU,
+                 touchscreenSensitivity: EU
+               })
+             })).then((() => {
+               pU("idle")
+             }), (UU => {
+               console.error("The mouse look capture didn't save", UU), pU("failed")
+             }))
+ ... (171 more added lines; see GitHub link above)
```

#### 1353. `bundles/bloxd.io/main.js` (Changed code · before: `L32796-L32803` → after: `L159224-L159243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R159224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L159224-L159243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L159224-L159243) · [Before (L32796-L32803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32796-L32803)

```diff
-               stripArtShownAtMs: kD,
-               workStartedAtMs: TD
-             }
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           function cD() {
-             var DD, ED;
-             return null !== (DD = null === (ED = performance.getEntriesByType("navigation")[0]) || void 0 === ED ? void 0 : ED.activationStart) && void 0 !== DD ? DD : 0
+               key: UU,
+               cells: [{
+                 text: UU
+               }, ZH(!1), pU, pU, pU, pU, pU]
+             }
+           }
+           return {
+             key: UU,
+             cells: [{
+               text: UU
+             }, ZH(!0), ZH(aU.visible), {
+               text: aU.content,
+               tone: SH[aU.content]
+             }, {
+               text: null !== (pU = aU.dims) && void 0 !== pU ? pU : "-"
+             }, {
+ ... (4 more added lines; see GitHub link above)
```

#### 1354. `bundles/bloxd.io/main.js` (Changed code · before: `L32805-L32806` → after: `L159245-L159281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R159245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L159245-L159281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L159245-L159281) · [Before (L32805-L32806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32805-L32806)

```diff
-           aD.d(ED, {
-             c: () => cD
+         }))
+       }
+     }))
+   }
+ 
+   function jH(UU) {
+     let {
+       section: pU
+     } = UU;
+     return (0, yU.jsx)(rH, {
+       title: pU.title,
+       children: pU.entries.map((UU => (0, yU.jsxs)("div", {
+         className: "DebugOverlayEntry",
+         children: [(0, yU.jsx)("span", {
+           className: "DebugOverlayLabel",
+           children: UU.label
+ ... (21 more added lines; see GitHub link above)
```

#### 1355. `bundles/bloxd.io/main.js` (Changed code · before: `L32808-L32834` → after: `L159283-L160192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R159283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L159283-L160192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L159283-L160192) · [Before (L32808-L32834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32808-L32834)

```diff
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => nD,
-             e: () => VD,
-             i: () => bD,
-             l: () => jD
-           });
-           var cD = aD(1683),
-             mD = aD(1708);
-           const kD = [...cD.d, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "assets.bloxd.io", "3l … [truncated]
-             TD = ["crazygames.com", "msn.com", "poki", "coolmathgames.com", "y8.com"],
-             vD = ["google-analytics.com", "googletagmanager.com", "posthog", "bytebrew", "clarity.ms"],
-             nD = /^(?!(.+\.)?assets\.bloxd\.io$)(.+\.)?(bloxd\.io|bloxdhop\.io)$/,
-             sD = ["ad", "portal", "analytics", "other"];
- 
-           function ID(DD, ED) {
- ... (11 more removed lines; see GitHub link above)
+         }), (0, yU.jsx)("tbody", {
+           children: pU.rows.map((UU => (0, yU.jsx)("tr", {
+             children: UU.cells.map(((UU, aU) => (0, yU.jsx)("td", {
+               className: KU()(void 0 !== UU.tone && `DebugOverlayTone-${UU.tone}`),
+               children: UU.text
+             }, pU.columns[aU])))
+           }, UU.key)))
+         })]
+       })
+     })
+   }
+   aU(2994), aU(3943);
+   var QH = aU(1882),
+     tH = aU(7389);
+   let JH = !1;
+   var yH = aU(1983);
+ ... (894 more added lines; see GitHub link above)
```

#### 1356. `bundles/bloxd.io/main.js` (Changed code · before: `L32836-L32838` → after: `L160194-L160968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R160194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L160194-L160968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L160194-L160968) · [Before (L32836-L32838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32836-L32838)

```diff
- 
-           function uD(DD, ED, aD) {
-             return "finished" === DD ? DD : ED.responseEnd <= aD ? "finished" : "started"
+         },
+         keepPopup: UU => {
+           this.popup = UU
+         }
+       };
+       "toast" === this.step ? this.toastKey = sE.k.showNps(UU) : this.popup = (0, MD.e)(UU, this.step)
+     }
+     checkTimedOut() {
+       if (this.over || "toast" !== this.step || null === this.toastKey) return;
+       sE.k.getToasts().some((UU => UU.key === this.toastKey)) || (this.finish(), fD(this.ask, {
+         type: "closed",
+         step: "timed_out"
+       }))
+     }
+     takeDown() {
+       var UU;
+ ... (759 more added lines; see GitHub link above)
```

#### 1357. `bundles/bloxd.io/main.js` (Changed code · before: `L32840-L32860` → after: `L160970-L162517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R160970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L160970-L162517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L160970-L162517) · [Before (L32840-L32860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32840-L32860)

```diff
- 
-           function yD(DD, ED) {
-             var aD, cD;
-             if (!DD) return "unknown";
-             if (!ED) return "text";
-             const mD = null !== (aD = DD.split(">").pop()) && void 0 !== aD ? aD : "",
-               kD = mD.startsWith("#") ? "" : null !== (cD = mD.split(".")[0]) && void 0 !== cD ? cD : "";
-             return "img" === kD ? "img" : "image" === kD ? "svg_image" : "video" === kD ? "video" : "other_image"
-           }
-           const SD = 1e3,
-             CD = ".GameCardContainer, .MyWorldButton";
-           let FD = null;
- 
-           function jD() {
-             try {
-               performance.setResourceTimingBufferSize(SD)
- ... (5 more removed lines; see GitHub link above)
+         }
+       } else VU.e.set({
+         isUiHidden: !UU
+       })
+     })), (0, AU.useEffect)((() => {
+       (0, VE.A)("NotInGame"), (0, Fv.h)(), sU.featureFlags.useForceRotateForceFullscreenOverlay || VU.e.setClientEscMenuOptions({
+         disableFullscreen: !0
+       }), (0, Zc.I)(Da.g.getItem("crouchIsToggle")) && (0, sU.isMobile)() && VU.e.setClientEscMenuOptions({
+         crouchIsToggle: !0
+       });
+       const pU = rv(),
+         aU = () => {
+           DU(Uc.d.getCustomCssString()), nU(Uc.d.stylesGameThumbnails())
+         };
+       Uc.d.indexedDbValuesAreLoaded().then(aU);
+       const EU = Uc.d.onShownPackChange(aU),
+ ... (1532 more added lines; see GitHub link above)
```

#### 1358. `bundles/bloxd.io/main.js` (Changed code · before: `L32862-L32865` → after: `L162519-L162821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R162519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L162519-L162821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L162519-L162821) · [Before (L32862-L32865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32862-L32865)

```diff
-               };
-               document.addEventListener("pointerover", DD, {
-                 capture: !0,
-                 passive: !0
+               }, XU)
+             }))
+           }, cU)))
+         })
+       })]
+     })
+   }
+   var TK = aU(3334),
+     fK = aU(7812),
+     WK = aU(7609);
+ 
+   function qK(UU) {
+     let {
+       close: pU
+     } = UU;
+     const [aU, EU] = (0, AU.useState)(!1);
+ ... (287 more added lines; see GitHub link above)
```

#### 1359. `bundles/bloxd.io/main.js` (Changed code · before: `L32867-L32885` → after: `L162823-L163833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R162823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L162823-L163833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L162823-L163833) · [Before (L32867-L32885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32867-L32885)

```diff
-             } catch {}
-           }
- 
-           function VD(DD, ED) {
-             if ("back-forward-cache" === ED.navigation_type) return {};
-             try {
-               const aD = performance.getEntriesByType("resource"),
-                 cD = {
-                   selector: ED.element,
-                   hasResource: Boolean(ED.resource_url)
-                 };
-               return function(DD, ED, aD, cD, mD) {
-                 let kD = "none",
-                   TD = "none";
-                 const vD = new Set;
-                 for (const sD of DD) {
- ... (3 more removed lines; see GitHub link above)
+             }), (0, yU.jsx)(dd.e, {
+               className: "CategoryGameListTextInput",
+               placeholderText: "Search Game",
+               onValueChange: UU => {
+                 tU(UU)
+               },
+               onEnter: sp
+             }), (0, yU.jsx)(pp.c, {
+               onClick: sp,
+               children: dU("general:search")
+             })]
+           }), (0, yU.jsx)("div", {
+             className: "CategoryGameListSpace"
+           }), (0, yU.jsxs)(pp.j, {
+             className: "CategoryGameListStudioButton",
+             onClick: () => {
+ ... (995 more added lines; see GitHub link above)
```

#### 1360. `bundles/bloxd.io/main.js` (Changed code · before: `L32887-L32900` → after: `L163835-L164248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R163835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L163835-L164248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L163835-L164248) · [Before (L32887-L32900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32887-L32900)

```diff
-                 const nD = sD.filter((DD => vD.has(DD)));
-                 return {
-                   lcp_ad: kD,
-                   lcp_third_party: TD,
-                   lcp_third_party_kinds: 0 === nD.length ? "none" : nD.join("+"),
-                   lcp_element_kind: yD(cD.selector, cD.hasResource),
-                   lcp_element_role: (SD = cD.selector, SD ? SD.includes("ChooseGameTooltip") ? "tile_tooltip" : SD.includes("SeasonPassBackdrop") ? "strip_art" : /Update(LogPopup|Left|Right|Date|Title|Author|Description|Image)/.test(SD) ? "update_popup" : SD.includes("AvailableGa … [truncated]
-                   lcp_after_card_hover: null !== mD.firstCardHoverAtMs && mD.firstCardHoverAtMs <= ED ? "yes" : "no",
-                   landing_visit: mD.landingVisit
-                 };
-                 var SD
-               }(aD, DD + (0, mD.c)(), location.hostname, cD, {
-                 firstCardHoverAtMs: FD,
-                 landingVisit: eD
+               }, UU))), BU.map((UU => {
+                 const pU = (0, DH.f)(MU, {
+                   tier: UU,
+                   track: PU
+                 });
+                 return pU && (0, yU.jsx)("span", {
+                   className: KU()("SeasonPassStripReward", `SeasonPassStripReward-${HU.tileState({tier:UU,track:PU})}`, {
+                     SeasonPassStripRewardTarget: UU === IU,
+                     SeasonPassStripRewardHyper: "hyper" === PU,
+                     SeasonPassStripRewardReached: UU <= HU.tier
+                   }),
+                   style: {
+                     "--tier": UU,
+                     "--past-target": UU >= IU ? 1 : 0,
+                     "--ring-progress": UU <= HU.tier ? 1 : UU === IU ? zU : 0
+                   },
+ ... (398 more added lines; see GitHub link above)
```

#### 1361. `bundles/bloxd.io/main.js` (Changed code · before: `L32902-L32945` → after: `L164250-L166263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R164250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L164250-L166263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L164250-L166263) · [Before (L32902-L32945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32902-L32945)

```diff
-             } catch {
-               return {}
-             }
-           }
-           let eD = "unknown";
- 
-           function bD(DD) {
-             eD = DD
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => mD,
-             e: () => uD,
-             i: () => ID,
-             k: () => sD,
-             m: () => vD,
- ... (28 more removed lines; see GitHub link above)
+             })
+           }), LU && (0, yU.jsx)("div", {
+             className: "PartyStripTaking",
+             children: (0, yU.jsx)(AU.Suspense, {
+               fallback: null,
+               children: (0, yU.jsx)(qb, {
+                 people: CU,
+                 onStills: GU
+               })
+             })
+           })]
+         }), rU.length > 0 && (0, yU.jsx)("div", {
+           className: "PartyStripStage",
+           style: {
+             "--people": rU.length,
+             gridColumn: `${Tb+1} / span ${rU.length}`
+ ... (1998 more added lines; see GitHub link above)
```

#### 1362. `bundles/bloxd.io/main.js` (Changed code · before: `L32947` → after: `L166265-L166515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R166265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L166265-L166515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L166265-L166515) · [Before (L32947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32947)

```diff
-             return "data:" === ED.protocol ? "data:" : "blob:" === ED.protocol ? `blob:${ED.origin}` : `${ED.protocol}//${ED.host}${ED.pathname}`.slice(0, aD)
+           })
+         }), (0, yU.jsx)("div", {
+           className: "UpdateWaitingGameLabel",
+           children: pU("updateWaiting:playWhileYouWait")
+         }), (0, yU.jsx)(uf, {}), sU && (0, yU.jsxs)("div", {
+           className: "UpdateWaitingWhatsNew",
+           children: [sU.image && (0, yU.jsx)("img", {
+             className: "UpdateWaitingWhatsNewImage",
+             src: `/textures/updateImages/${sU.image}`,
+             alt: ""
+           }), (0, yU.jsxs)("div", {
+             children: [(0, yU.jsx)("div", {
+               className: "UpdateWaitingWhatsNewLabel",
+               children: pU("updateWaiting:whatsNew")
+             }), (0, yU.jsx)("div", {
+               className: "UpdateWaitingWhatsNewTitle",
+ ... (235 more added lines; see GitHub link above)
```

#### 1363. `bundles/bloxd.io/main.js` (Changed code · before: `L32949-L32955` → after: `L166517-L167170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R166517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L166517-L167170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L166517-L167170) · [Before (L32949-L32955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L32949-L32955)

```diff
- 
-           function sD(DD, ED) {
-             let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kD;
-             return "classic-script" === ED || "module-script" === ED ? nD(DD, aD) : DD.replace(/(\[src=)(.*)(\][^\]]*)$/, ((DD, ED, aD, cD) => `${ED}${function(DD){let ED;try{ED=new URL(DD)}catch{return""}return""===ED.host?"":`
-                   $ {
-                     ED.protocol
-                   } //${ED.host}`}(aD)}${cD}`)).slice(0,aD)}function ID(DD){return DD.slice(0,kD)}class uD{constructor(DD,ED){this.client=DD,this.send=ED,this.worst=null,this.worstPresses=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowWorstPresses=null,t … [truncated]
+           default: {
+             const {
+               milestone: pU,
+               value: aU
+             } = Sv[cU.step];
+             EU(pU, aU, `Pay Station reported ${cU.step}`), "closedLoading" === cU.step && (UU = null)
+           }
+         }
+       })), oE.n.subscribe("msnPurchaseStep", (UU => {
+         let {
+           step: pU,
+           sinceMs: aU
+         } = UU;
+         "opened" !== pU.kind ? yv("msn_purchase_ended", aU, tv(pU)) : yv("msn_purchase_opened", aU, void 0)
+       }))
+     }(),
+ ... (638 more added lines; see GitHub link above)
```
