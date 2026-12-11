# Changed — Bundle Modifications Report (Part 035 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `35 / 118` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 034](part-034.md) · [Part 036 →](part-036.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (830 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 503. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12618-L12660` → after: `L10676-L10685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10676-L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10676-L10685) · [Before (L12618-L12660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12618-L12660)

```diff
-       async runInitialReconcileAndSync() {
-         if (this.handle && !this.reconcileInFlight) {
-           this.reconcileInFlight = !0;
-           try {
-             if (!await (0, sn.e)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
-             await this.bridge.pullLobbyFiles();
-             const Wr = this.bridge.getLobbyFiles(),
-               or = await (0, sn.x)(this.handle);
-             for (const rr of Object.keys(Wr).filter(tn.b)) {
-               if (or[rr] === sn.k) return void this.bridge.setMessage(`Move ${rr} outside the linked folder before syncing its placeholder.`, "warning");
-               or[rr] = tn.o
-             }
-             if (yn(or, Wr)) {
-               for (const rr of Object.keys(Wr).filter(tn.b)) await (0, sn.L)(this.handle, rr, tn.o);
-               return this.lastSynced = {
-                 ...or
- ... (27 more removed lines; see GitHub link above)
+ 
+       function AE(xx) {
+         (0, Lc.f)({
+           name: xx.name,
+           cosmetics: xx.cosmetics
+         }), Sx(gp), gx((Ex => {
+           var Hx;
+           return {
+             name: xx.name,
+             seq: (null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.seq) && void 0 !== Hx ? Hx : 0) + 1
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12729-L12741` → after: `L10689-L10756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10689-L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10689-L10756) · [Before (L12729-L12741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12729-L12741)

```diff
-       beginWatch() {
-         this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, sn.I)(this.handle, (rr => {
-           this.onDiskFilesChanged(rr)
-         })), this.lobbyPollTimer = setInterval((() => {
-           this.pollRemoteLobbyFiles()
-         }), 2e3))
-       }
-       async pollRemoteLobbyFiles() {
-         if (this.running && !this.applying) try {
-           await this.bridge.pullLobbyFiles()
-         } catch (rr) {
-           console.error("[WorldCodeDirectorySync] Lobby poll failed", rr)
-         }
+       async function bE(xx) {
+         var Ex, Hx;
+         if (zx.current) return;
+         Xx(null), lx(null);
+         const Kx = "gift" === vE ? {
+           name: (0, mc.j)(px.recipient),
+           cosmetics: px.recipientCosmetics
+         } : null;
+         if (Kx && !Kx.name) return void sx();
+         const rx = "superRank" === xx ? (0, ix.s)(Date.now()).id : (0, yc.d)(xx),
+           vx = (0, kE.j)();
+         zx.current = !0;
+         const Bx = await (0, Jc.h)(rx, null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.name) && void 0 !== Ex ? Ex : null, Ux.f, vx);
+         if (zx.current = !1, !Bx) return;
+         wx(xx);
+         const ox = await HE.premiumCurrencyWalletStore.purchase(rx, null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.name) && void 0 !== Hx ? Hx : null, Bx, vx);
+ ... (52 more added lines; see GitHub link above)
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12743-L12773` → after: `L10758-L10778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10758-L10778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10758-L10778) · [Before (L12743-L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12743-L12773)

```diff
-       async onDiskFilesChanged(rr) {
-         if (!this.running || !this.handle || this.applying) return;
-         if (!this.bridge.canEditCode()) return;
-         const Wr = this.bridge.getLobbyFiles();
-         let or = jn(rr, this.lastSynced);
-         for (const Vr in Wr)
-           if ((0, tn.b)(Vr) && or[Vr] === sn.k) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
-         const mr = Object.keys(or).filter((rr => (0, tn.b)(rr) && !(rr in Wr)));
-         mr.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
-         for (const Vr of Object.keys(Wr).filter(tn.b))(Vr in or || mr.length > 0 || !(Vr in this.lastSynced)) && (or[Vr] = tn.o);
-         if (!yn(or, rr)) {
-           this.applying = !0;
-           try {
-             await this.persistEntryRepair(rr, or), or = jn(await (0, sn.x)(this.handle), this.lastSynced)
-           } finally {
-             this.applying = !1
- ... (15 more removed lines; see GitHub link above)
+       var wE;
+       "superRank" === jx.kind && null !== BE.superRank && (nE = (0, hx.jsx)("div", {
+         ref: Jx,
+         className: Bx()(QE, "StoreDetailView"),
+         children: (0, hx.jsx)(iT, {
+           state: BE.superRank.state,
+           daysLeft: BE.superRankDaysLeft,
+           wearer: RE,
+           mode: vE,
+           giftName: uE,
+           busy: aE,
+           highlight: "superRank" === Ix,
+           purchaseError: Fx,
+           onBack: () => {
+             Sx(gp)
+           },
+ ... (5 more added lines; see GitHub link above)
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12775-L12811` → after: `L10780-L10830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10780-L10830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10780-L10830) · [Before (L12775-L12811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12775-L12811)

```diff
-         }
-       }
-       async persistEntryRepair(rr, Wr) {
-         if (this.handle) {
-           for (const or of Object.keys(rr)) or in Wr || await (0, sn.y)(this.handle, or);
-           for (const [or, mr] of Object.entries(Wr)) rr[or] !== mr && await (0, sn.L)(this.handle, or, mr)
-         }
-       }
-       async applyRemoteTreeToDisk(rr) {
-         if (!this.handle) return;
-         const Wr = this.lastLobbySeen;
-         if (null === Wr) return void(this.lastLobbySeen = {
-           ...rr
-         });
-         const or = Object.keys(rr).filter((or => Wr[or] !== rr[or])),
-           mr = Object.keys(Wr).filter((Wr => !(Wr in rr)));
- ... (21 more removed lines; see GitHub link above)
+         })
+       }));
+       const DE = null === nE;
+       return DE && !ex && mx(!0), DE || ex ? (0, hx.jsxs)(hx.Fragment, {
+         children: [nE, (0, hx.jsxs)("div", {
+           ref: Mx,
+           className: QE,
+           style: DE ? void 0 : Vp,
+           onScroll: xx => {
+             DE && (Wx.current = xx.currentTarget.scrollTop)
+           },
+           children: [(0, hx.jsx)("div", {
+             className: "StoreTopRow",
+             children: (0, hx.jsx)(sc.d, {
+               selfName: Tx ? ox.getPlayerName() : "",
+               giftRecipient: px,
+ ... (35 more added lines; see GitHub link above)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12813-L12904` → after: `L10832-L10888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10832-L10888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10832-L10888) · [Before (L12813-L12904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12813-L12904)

```diff
-             } catch (xr) {
-               console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", xr), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-             }
-           } finally {
-             this.applying = !1, this.settleAfterApplying()
-           }
-         }
-       }
-       async renameLobbyEntryIfSwitched(rr, Wr) {
-         const or = function(rr, Wr) {
-           const or = (0, hn.c)(rr),
-             mr = (0, hn.c)(Wr);
-           return or && mr && or !== mr ? {
-             from: or,
-             to: mr
-           } : null
- ... (76 more removed lines; see GitHub link above)
+             } : null,
+             superRankTotalDays: (0, mc.u)(KE),
+             busy: aE,
+             highlightItem: Ix,
+             onOpen: function(xx) {
+               (0, zE.reportAnalyticsClick)({
+                 id: "store.item_open",
+                 value: xx
+               }), Sx((0, kE.g)(xx))
+             },
+             onAct: bE,
+             onNeedRecipient: sx,
+             dailyDropTile: jE && YE.tile,
+             rankWearer: RE,
+             portrait: SE,
+             dealBanner: "self" === vE && null !== xE && (0, hx.jsx)(wp, {
+ ... (41 more added lines; see GitHub link above)
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12906-L12926` → after: `L10890-L10898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10890-L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10890-L10898) · [Before (L12906-L12926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12906-L12926)

```diff
-       const [mr, Vr] = (0, xr.useState)(""), [Zr, dr] = (0, xr.useState)(!1), [Rr, gr] = (0, xr.useState)(0);
-       return (0, xr.useEffect)((() => {
-         let rr = !1;
-         return Vr(""), dr(!1), VS({
-           action: "preview",
-           path: Wr
-         }).then((Wr => {
-           rr || Vr(`data:image/webp;base64,${Wr.previewBase64}`)
-         })).catch((Wr => {
-           console.error("Could not load schematic preview", Wr), rr || dr(!0)
-         })), () => {
-           rr = !0
-         }
-       }), [Wr, or, Rr]), (0, Xr.jsxs)("div", {
-         className: "SchematicPreview",
-         children: [mr && (0, Xr.jsx)("img", {
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: vx
+       } = (0, fx.J)(), {
+         userContext: Bx
+       } = (0, dx.c)();
+       return (0, hx.jsxs)(Bh.e, {
+         className: "SocialMenuBox SocialMenuFriends",
+         children: [rx && (0, hx.jsxs)("div", {
+           className: "SocialMenuHiddenLocationWarning",
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12928-L12935` → after: `L10900-L10906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10900-L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10900-L10906) · [Before (L12928-L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12928-L12935)

```diff
-             className: "SmallTextLight",
-             role: "status",
-             children: "Preview unavailable."
-           }), (0, Xr.jsx)(Hx.e, {
-             onClick: () => {
-               gr(Rr + 1)
-             },
-             children: "Retry preview"
+             className: "SocialMenuHiddenLocationWarningIcon",
+             children: (0, hx.jsx)(ox.c, {
+               name: "info-circle"
+             })
+           }), (0, hx.jsx)("div", {
+             className: "SocialMenuHiddenLocationWarningText",
+             children: vx("socialBar:locationIsHidden")
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12945-L12947` → after: `L10952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10952) · [Before (L12945-L12947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12945-L12947)

```diff
-         initialPath: or,
-         onChanged: mr,
-         onClose: Vr
+         show: Ex
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12949-L13027` → after: `L10954-L10992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10954-L10992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10954-L10992) · [Before (L12949-L13027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12949-L13027)

```diff
-       const Zr = "" === or,
-         [dr, Rr] = (0, xr.useState)(null),
-         [gr, nr] = (0, xr.useState)(or),
-         [Sr, Er] = (0, xr.useState)(!1),
-         [Br, Nr] = (0, xr.useState)(!1),
-         [Ur, zr] = (0, xr.useState)(null),
-         [Dr, pr] = (0, xr.useState)(!1),
-         [Kr, Lr] = (0, xr.useState)(""),
-         lr = (0, xr.useRef)(null),
-         Qr = (0, xr.useRef)(!1),
-         Fr = (0, xr.useRef)(!0);
-       (0, xr.useEffect)((() => (Fr.current = !0, VS({
-         action: "state"
-       }).then((rr => {
-         Fr.current && Rr(rr)
-       })).catch((rr => {
- ... (63 more removed lines; see GitHub link above)
+       return Ex ? (0, hx.jsx)(Th, {}) : null
+     }
+ 
+     function Th() {
+       const {
+         t: xx
+       } = (0, fx.J)(), {
+         followsLeader: Ex,
+         partyInformation: Hx
+       } = (0, Jp.n)(), {
+         loading: rx,
+         friends: vx,
+         requests: cx,
+         invites: Px,
+         sameNetwork: Zx
+       } = (0, QE.j)(), {
+ ... (23 more added lines; see GitHub link above)
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13029-L13034` → after: `L10994-L11023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10994-L11023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10994-L11023) · [Before (L13029-L13034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13029-L13034)

```diff
-           }) : (0, Xr.jsx)("div", {
-             className: "SchematicPath SmallTextBold",
-             children: or
-           }), (Zr || Sr) && fr && (0, Xr.jsx)("div", {
-             className: "InputGenericPopupError SmallTextLight",
-             role: "alert",
+           }), vh.l && !rx && Zx.length > 0 && (0, hx.jsxs)(Bh.e, {
+             className: "SocialMenuBox SocialMenuSameNetwork",
+             children: [(0, hx.jsx)(ip.e, {
+               label: (0, hx.jsxs)(hx.Fragment, {
+                 children: [(0, hx.jsx)(ox.c, {
+                   name: "wifi"
+                 }), " ", xx("socialBar:sameNetwork")]
+               }),
+               meta: Zx.length
+             }), (0, hx.jsx)(Wp.e, {
+               players: Zx,
+               friends: vx,
+               followsLeader: Ex
+             })]
+           })]
+         }),
+ ... (14 more added lines; see GitHub link above)
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13036-L13071` → after: `L11025-L11028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11025-L11028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11025-L11028) · [Before (L13036-L13071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13036-L13071)

```diff
-           }), Zr ? (0, Xr.jsxs)(Xr.Fragment, {
-             children: [Cr >= tn.f && (0, Xr.jsxs)("div", {
-               className: "SmallTextLight",
-               children: ["Delete a schematic before adding another (", tn.f, " maximum)."]
-             }), Br ? (0, Xr.jsxs)(Xr.Fragment, {
-               children: [(0, Xr.jsx)("div", {
-                 className: "SmallTextBold",
-                 children: "Choose from profile"
-               }), (0, Xr.jsx)("div", {
-                 className: "SchematicProfilePicker",
-                 "aria-disabled": Or || !wr,
-                 children: (0, Xr.jsx)(ZS.c, {
-                   loading: null === Ur,
-                   schematics: null !== Ur && void 0 !== Ur ? Ur : [],
-                   disableAutoExport: !0,
-                   onSchematicPicked: rr => {
- ... (20 more removed lines; see GitHub link above)
+           }), (0, hx.jsxs)("div", {
+             className: "SocialMenuColumn",
+             children: [tx && Ax, (0, hx.jsxs)(Bh.e, {
+               className: "SocialMenuBox SocialMenuAddFriend",
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13073-L13095` → after: `L11030-L11035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11030-L11035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11030-L11035) · [Before (L13073-L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13073-L13095)

```diff
-                 className: "InputGenericPopupButton",
-                 disabled: Or || !wr,
-                 onClick: () => {
-                   (0, RS.g)(lr.current)
-                 },
-                 children: "Upload Schematic"
-               }), (0, Xr.jsx)(Hx.e, {
-                 className: "InputGenericPopupButton",
-                 disabled: Or || !wr,
-                 onClick: () => {
-                   !async function() {
-                     if (Nr(!0), Lr(""), !Ur) try {
-                       const rr = await (0, dd.postJsonWithMetricsCookiesAndJsonResponse)(`${mS.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
-                         retries: 0,
-                         minTimeout: 3e3
-                       });
- ... (7 more removed lines; see GitHub link above)
+                 label: xx("socialBar:addFriend")
+               }), (0, hx.jsx)(Kh.c, {
+                 analyticsValue: "social_menu"
+               }), (0, hx.jsx)(Hh.d, {
+                 surface: "social_menu",
+                 prefetchOnMount: !0
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13097-L13114` → after: `L11037-L11047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11037-L11047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11037-L11047) · [Before (L13097-L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13097-L13114)

```diff
-             }), (0, Xr.jsx)("input", {
-               ref: lr,
-               type: "file",
-               accept: ".bloxdschem",
-               hidden: !0,
-               onChange: rr => {
-                 var Wr;
-                 const or = null === (Wr = rr.target.files) || void 0 === Wr ? void 0 : Wr[0];
-                 if (rr.target.value = "", !or) return;
-                 if (or.size > tn.i) return void Lr("The schematic file is too large.");
-                 const mr = Ar;
-                 pr(!0);
-                 const xr = new FileReader;
-                 xr.onload = () => {
-                   kr({
-                     action: "upload",
- ... (2 more removed lines; see GitHub link above)
+             }), Px.length > 0 && (0, hx.jsxs)(Bh.e, {
+               className: "SocialMenuBox SocialMenuInvites",
+               children: [(0, hx.jsx)(ip.e, {
+                 label: xx("socialBar:invites"),
+                 meta: Px.length
+               }), Px.map((Ex => (0, hx.jsxs)("div", {
+                 className: "SocialMenuInvite",
+                 children: [(0, hx.jsx)("div", {
+                   className: "SocialMenuInviteIcon",
+                   children: (0, hx.jsx)(Cp.d, {
+                     invite: Ex
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13116-L13153` → after: `L11049-L11055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11049-L11055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11049-L11055) · [Before (L13116-L13153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13116-L13153)

```diff
-                 }, xr.onerror = () => {
-                   console.error("Could not read schematic file", xr.error), Fr.current && (pr(!1), Lr("Could not read the selected file."))
-                 }, xr.readAsDataURL(or)
-               }
-             })]
-           }) : ar ? (0, Xr.jsxs)(Xr.Fragment, {
-             children: [!Sr && (0, Xr.jsx)(dS, {
-               path: or,
-               revision: dr.revision
-             }), !Sr && (0, Xr.jsxs)("p", {
-               className: "SchematicDetails SmallTextLight",
-               children: [Math.ceil(ar.byteSize / 1024), " KB \xb7 ", ar.dimensions.join(" \xd7 "), " blocks"]
-             }), (0, Xr.jsx)("div", {
-               className: "InputGenericPopupButtons",
-               children: Sr ? (0, Xr.jsxs)(Xr.Fragment, {
-                 children: [(0, Xr.jsx)(Hx.e, {
- ... (22 more removed lines; see GitHub link above)
+                 }), (0, hx.jsx)("div", {
+                   className: "SocialMenuInviteText",
+                   children: (0, hx.jsx)(Cp.g, {
+                     invite: Ex
+                   })
+                 }), (0, hx.jsx)(Tx.m, {
+                   className: "SocialMenuInviteJoin SmallTextLight",
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13155` → after: `L11057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11057) · [Before (L13155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13155)

```diff
-                     Er(!0)
+                     (0, sp.f)(Ex)
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13157-L13164` → after: `L11059-L11074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11059-L11074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11059-L11074) · [Before (L13157-L13164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13157-L13164)

```diff
-                   children: "Rename"
-                 }), (0, Xr.jsx)(Hx.T, {
-                   className: "InputGenericPopupButton",
-                   disabled: Or,
-                   onClick: () => {
-                     kr({
-                       action: "remove",
-                       path: or
+                   analyticsClick: (0, sp.g)(Ex, !0, "social_menu"),
+                   children: "playRequest" === Ex.destination.kind ? xx("general:accept") : xx("general:join")
+                 }), (0, hx.jsx)(ep.g, {
+                   tooltipInner: (0, hx.jsx)(hx.Fragment, {
+                     children: xx("general:decline")
+                   }),
+                   delayShow: 0,
+                   children: (0, hx.jsx)(Tx.i, {
+                     className: "SocialMenuInviteDecline",
+                     padDefaultFocus: "invite" === (null === Sx || void 0 === Sx ? void 0 : Sx.kind) && Sx.inviteId === Ex.id,
+                     onClick: () => {
+                       QE.c.declineInvite(Ex.id)
+                     },
+                     analyticsClick: (0, sp.g)(Ex, !1, "social_menu"),
+                     children: (0, hx.jsx)(ox.c, {
+                       name: "xmark"
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13166-L13167` → after: `L11076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11076) · [Before (L13166-L13167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13166-L13167)

```diff
-                   },
-                   children: "Delete"
+                   })
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13169-L13173` → after: `L11078-L11165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11078-L11165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11078-L11165) · [Before (L13169-L13173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13169-L13173)

```diff
-               })
-             })]
-           }) : dr && (0, Xr.jsx)("div", {
-             className: "SmallTextLight",
-             children: "This schematic is no longer in the project."
+               }, Ex.id)))]
+             }), (0, hx.jsxs)(Bh.e, {
+               className: Bx()("SocialMenuBox SocialMenuRequests", {
+                 SocialMenuBoxEmpty: !rx && 0 === cx.length
+               }),
+               children: [(0, hx.jsx)(ip.e, {
+                 label: (0, hx.jsxs)(hx.Fragment, {
+                   children: [(0, hx.jsx)(ox.c, {
+                     name: Eh.i
+                   }), " ", xx("socialBar:requests")]
+                 }),
+                 meta: (0, hx.jsxs)(hx.Fragment, {
+                   children: [cx.length, cx.length === Cx.t && (0, hx.jsx)("span", {
+                     className: "SocialSectionTitleLimit",
+                     children: xx("socialBar:limitReached")
+                   })]
+ ... (72 more added lines; see GitHub link above)
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13175` → after: `L11167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11167) · [Before (L13175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13175)

```diff
-         })]
+         })
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13178-L13191` → after: `L11170-L11180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11170-L11180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11170-L11180) · [Before (L13178-L13191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13178-L13191)

```diff
- 
-     function XS(rr) {
-       if ("string" !== typeof rr) return null;
-       try {
-         const Wr = JSON.parse(rr);
-         return (0, hn.l)(null === Wr || void 0 === Wr ? void 0 : Wr.worldCodeEngine) && "boolean" === typeof Wr.engineLocked && function(rr) {
-           if (null === rr) return !0;
-           const Wr = null === rr || void 0 === rr ? void 0 : rr.location;
-           return "string" === typeof(null === rr || void 0 === rr ? void 0 : rr.reason) && (null === Wr || "string" === typeof(null === Wr || void 0 === Wr ? void 0 : Wr.path) && Number.isInteger(Wr.line))
-         }(Wr.fallback) ? Wr : (console.error("[CodeCollab] Malformed engine settings", rr), null)
-       } catch (Wr) {
-         return console.error("[CodeCollab] Failed to parse engine settings", Wr), null
-       }
-     }
+     var ph = Hx(4926),
+       hh = Hx(4253),
+       Ph = Hx(4731),
+       Zh = Hx(2959),
+       jh = Hx(4888),
+       Yh = Hx(1900);
+     let Sh = null,
+       dh = 0;
+     var Gh = Hx(37593),
+       uh = Hx(1382),
+       ah = Hx(4714);
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13195` → after: `L11184-L11185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11184-L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11184-L11185) · [Before (L13195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13195)

```diff
-         length: Wr
+         count: Ex,
+         claiming: Hx
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13198-L13216` → after: `L11188-L11200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11188-L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11188-L11200) · [Before (L13198-L13216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13198-L13216)

```diff
-         t: or,
-         selectedLanguage: mr
-       } = (0, Qr.v)(), xr = function(rr) {
-         return rr >= MR.f ? "full" : rr >= 3e4 ? "counter" : "none"
-       }(Wr), Vr = "full" === xr ? "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength", Zr = (0, Qr.l)(mr.code, Vr), dr = MR.f.toLocaleString(Zr);
-       return (0, Xr.jsxs)(Xr.Fragment, {
-         children: ["counter" === xr && (0, Xr.jsx)("div", {
-           className: "CodeEditorLengthNotice CodeEditorLengthCounter",
-           children: or(Vr, {
-             length: Wr.toLocaleString(Zr),
-             max: dr
-           })
-         }), (0, Xr.jsx)("div", {
-           className: "full" === xr ? "CodeEditorLengthNotice" : void 0,
-           role: "status",
-           children: "full" === xr && or(Vr, {
- ... (3 more removed lines; see GitHub link above)
+         t: Kx
+       } = (0, fx.J)();
+       return 0 === Ex ? null : (0, hx.jsx)(Tx.m, {
+         className: "SeasonPassClaimAllButton",
+         loading: Hx,
+         onClick: () => {
+           aB.c.claimAll().catch((xx => {
+             console.error("Failed to claim all season pass rewards", xx)
+           }))
+         },
+         children: Kx("seasonPass:claimAll", {
+           count: Ex
+         })
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13222-L13223` → after: `L11206-L11208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11206-L11208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11206-L11208) · [Before (L13222-L13223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13222-L13223)

```diff
-         fallback: Wr,
-         onGoToLine: or
+         view: Ex,
+         claiming: Hx,
+         tabs: Kx
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13227-L13243` → after: `L11212-L11262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11212-L11262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11212-L11262) · [Before (L13227-L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13227-L13243)

```diff
-       } = (0, Qr.v)(), {
-         location: xr
-       } = Wr;
-       return (0, Xr.jsxs)("div", {
-         className: "CodeEditorEngineNotice",
-         children: [mr("codeEditorEngine:notice", {
-           reason: Wr.reason
-         }), xr && (0, Xr.jsxs)(Xr.Fragment, {
-           children: [" ", (0, Xr.jsx)("button", {
-             type: "button",
-             className: "CodeEditorEngineNoticeLink",
-             onClick: () => {
-               or(xr.path, xr.line)
-             },
-             children: mr("codeEditorEngine:goToLine", {
-               line: String(xr.line)
- ... (1 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), {
+         userContext: vx
+       } = (0, dx.c)(), {
+         config: cx,
+         state: Tx,
+         tier: px,
+         xpIntoTier: Px,
+         xpForNextTier: Zx,
+         placeholder: jx
+       } = Ex, Yx = Date.now(), Sx = (0, jh.u)(Ex, Yx), Gx = px >= cx.tierCount, ux = !jx && Sx && !Gx && Zx > 0, ax = Zx > 0 && !Gx ? Math.min(100, Px / Zx * 100) : 100, Rx = (0, jh.j)(Ex, Yx);
+       return (0, hx.jsxs)("header", {
+         className: Bx()("SeasonPassHeader", {
+           SeasonPassHeaderWithTabs: null !== Kx
+         }),
+         children: [(0, hx.jsxs)("div", {
+           className: "SeasonPassHeaderTitleBlock",
+ ... (35 more added lines; see GitHub link above)
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13245-L13275` → after: `L11264-L11349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11264-L11349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11264-L11349) · [Before (L13245-L13275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13245-L13275)

```diff
-         })]
-       })
-     }
-     var ES = or(7131),
-       BS = or(6137),
-       NS = or(40688),
-       US = or(40696),
-       zS = or(40706),
-       DS = or(40708),
-       pS = or(40712);
-     const KS = ["chat", "worldView", "docs", "ai"],
-       LS = {
-         chat: "codeEditorChat:title",
-         worldView: "codeEditorWorld:title",
-         docs: "general:docs",
-         ai: "codeEditorWorld:aiPane"
- ... (15 more removed lines; see GitHub link above)
+         }), (0, hx.jsxs)("div", {
+           className: "SeasonPassHeaderProgress",
+           children: [(0, hx.jsxs)("div", {
+             className: "SeasonPassHeaderProgressRow",
+             children: [(0, hx.jsx)("span", {
+               className: "SeasonPassHeaderTierBadge",
+               title: rx("seasonPass:tier"),
+               "aria-label": jx ? void 0 : `${rx("seasonPass:tier")} ${px}`,
+               children: !jx && px
+             }), (0, hx.jsxs)("div", {
+               className: "SeasonPassHeaderBar",
+               role: "progressbar",
+               "aria-valuemin": 0,
+               "aria-valuemax": 100,
+               "aria-valuenow": jx ? void 0 : Math.round(ax),
+               "aria-busy": jx,
+ ... (70 more added lines; see GitHub link above)
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13278` → after: `L11352-L11379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11352-L11379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11352-L11379) · [Before (L13278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13278)

```diff
-       return "left" === rr || "right" === rr
+       let {
+         reward: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, fx.J)(), {
+         userContext: Kx
+       } = (0, dx.c)(), rx = (0, Sx.e)(), vx = Kx.getOwnedCosmeticPacks(), Bx = (0, uT.r)(Ex);
+       if ("cosmetic" !== Ex.kind || null === Ex.pack || !vx.includes(Ex.pack) || null === Bx) return null;
+       const cx = function(xx, Ex, Hx) {
+         if (0 === Object.keys(Hx.cosmetics).length) return null === Hx.emote ? null : (0, Vh.s)(xx).includes(Hx.emote) ? [] : [
+           ["emote", (0, Vh.j)(xx, Hx.emote)]
+         ];
+         const Kx = (0, Ih.d)(xx.dailyDrop, Ex);
+         return (0, Vh.n)(Hx.cosmetics, xx.getPlayerCosmetics(), Ex, ((xx, Ex) => (0, Ih.h)(Kx, xx, Ex)))
+       }(Kx, vx, Bx);
+ ... (12 more added lines; see GitHub link above)
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13281-L13282` → after: `L11383-L11403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11383-L11403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11383-L11403) · [Before (L13281-L13282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13281-L13282)

```diff
-     function CS(rr, Wr) {
-       return lS.find((or => rr[or].some((rr => rr.ids.includes(Wr)))))
+     function yh(xx, Ex, Hx, Kx, rx) {
+       const vx = (0, hx.jsxs)(hx.Fragment, {
+         children: [(0, hx.jsx)("div", {
+           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
+           children: (0, hx.jsx)(Ah.d, {
+             reward: Hx
+           })
+         }), (0, hx.jsxs)("div", {
+           className: "PremiumCurrencyPurchaseCardText",
+           children: [(0, hx.jsx)("b", {
+             children: xx("seasonPass:skipCardTitle", {
+               tier: Kx
+             })
+           }), (0, hx.jsx)("span", {
+             children: xx("seasonPass:skipCardDetail", {
+               reward: (0, uT.k)(Hx, xx, Ex)
+ ... (5 more added lines; see GitHub link above)
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13284-L13286` → after: `L11405-L11410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11405-L11410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11405-L11410) · [Before (L13284-L13286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13284-L13286)

```diff
- 
-     function AS(rr, Wr) {
-       return rr[CS(rr, Wr)].find((rr => rr.ids.includes(Wr)))
+     async function Uh(xx, Ex) {
+       const Hx = await aB.c.skipToTier(xx, Ex);
+       return HE.premiumCurrencyWalletStore.refresh(), null === Hx && (0, zE.reportAnalyticsClick)({
+         id: "season_pass.skip_done",
+         value: `${xx}:${Ex}`
+       }), Hx
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13290` → after: `L11415-L11417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11415-L11417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11415-L11417) · [Before (L13290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13290)

```diff
-       return Object.fromEntries(lS.map((or => [or, rr[or].map(Wr).filter((rr => rr.ids.length > 0))])))
+       (0, ZE.usePurchasesAllowed)(), (0, PE.h)();
+       const Hx = Ex && (0, HT.f)(Wx.g.id, Date.now());
+       return (0, Co.l)() && (!xx || Hx)
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13293-L13300` → after: `L11420-L11492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11420-L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11420-L11492) · [Before (L13293-L13300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13293-L13300)

```diff
-     function wS(rr, Wr) {
-       const or = rr.ids.indexOf(Wr);
-       if (-1 === or) return rr;
-       const mr = rr.ids.filter((rr => rr !== Wr));
-       return {
-         ids: mr,
-         active: rr.active === Wr ? mr[Math.min(or, mr.length - 1)] : rr.active
-       }
+     function Jh(xx) {
+       let {
+         waitingCount: Ex,
+         hasHyperRank: Hx,
+         accruing: Kx
+       } = xx;
+       const {
+         t: rx
+       } = (0, fx.J)(), vx = Mh(Hx, Kx), ox = Kx && (0, HT.f)(Wx.g.id, Date.now()), cx = (0, kh.e)(vx && ox);
+       if (!vx) return null;
+       const px = () => {
+           (0, ME.b)({
+             productId: yc.l.id,
+             start: "ask",
+             source: "seasonPassGift"
+           })
+ ... (57 more added lines; see GitHub link above)
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13303-L13312` → after: `L11495-L11504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11495-L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11495-L11504) · [Before (L13303-L13312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13303-L13312)

```diff
-     function OS(rr, Wr, or) {
-       if ("join" in or) return or.join === Wr ? rr : fS(rr, (rr => {
-         const mr = wS(rr, Wr);
-         return mr.ids.includes(or.join) ? {
-           ids: [...mr.ids, Wr],
-           active: Wr
-         } : mr
-       }));
-       const mr = fS(rr, (rr => wS(rr, Wr)));
-       return mr[or.dock].push(QS(Wr)), mr
+     function eh(xx) {
+       (0, HT.f)(Wx.g.id, Date.now()) ? (0, ME.b)({
+         productId: yc.l.id,
+         start: "me",
+         source: xx
+       }) : (0, kE.t)({
+         mode: "self",
+         source: xx,
+         openItem: "superRank"
+       })
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13315-L13319` → after: `L11507-L11603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11507-L11603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11507-L11603) · [Before (L13315-L13319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13315-L13319)

```diff
-     function kS(rr, Wr) {
-       return AS(rr, Wr).active === Wr ? rr : fS(rr, (rr => rr.ids.includes(Wr) ? {
-         ...rr,
-         active: Wr
-       } : rr))
+     function mh(xx) {
+       let {
+         reward: Ex,
+         rewardKey: Hx,
+         tileState: rx,
+         claiming: vx,
+         hasHyperRank: Bx,
+         skipPrice: cx,
+         confirmedSkipPrice: px,
+         boostChoice: Px,
+         onClaim: Zx,
+         closePreview: jx,
+         reopenPreview: Yx
+       } = xx;
+       const {
+         t: Sx,
+ ... (81 more added lines; see GitHub link above)
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13323-L13328` → after: `L11609-L11613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11609-L11613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11609-L11613) · [Before (L13323-L13328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13323-L13328)

```diff
-       return fS(rr, (rr => {
-         const or = rr.ids.filter((rr => Wr.includes(rr)));
-         return {
-           ids: or,
-           active: or.includes(rr.active) ? rr.active : or[0]
-         }
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       ih((0, hx.jsx)(Ch, {
+         reward: xx,
+         rewardKey: Ex,
+         confirmedSkipPrice: Hx
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13332-L13336` → after: `L11617-L11623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11617-L11623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11617-L11623) · [Before (L13332-L13336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13332-L13336)

```diff
-     function cS(rr, Wr) {
-       return lS.every((or => rr[or].length === Wr[or].length && rr[or].every(((rr, mr) => {
-         const xr = Wr[or][mr];
-         return rr.active === xr.active && rr.ids.length === xr.ids.length && rr.ids.every(((rr, Wr) => xr.ids[Wr] === rr))
-       }))))
+     function ih(xx) {
+       const Ex = EE.NotificationProvider.showCustomPopup({
+         body: xx
+       });
+       Oh = Ex, Ex.getResult().finally((() => {
+         Oh === Ex && (Oh = null)
+       }))
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13360-L13361` → after: `L11626-L11628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11626-L11628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11626-L11628) · [Before (L13360-L13361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13360-L13361)

```diff
-     function GS(rr) {
-       bS.set(kS(bS.get(), rr))
+     function zh() {
+       var xx;
+       null === (xx = Oh) || void 0 === xx || xx.tearDownNotification()
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13364-L13367` → after: `L11631-L11634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11631-L11634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11631-L11634) · [Before (L13364-L13367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13364-L13367)

```diff
-       chat: "comment-dots",
-       worldView: "globe",
-       docs: "file-lines",
-       ai: "sparkle"
+       claimed: "check",
+       claimable: "gift",
+       needsHyper: "lock",
+       locked: "lock"
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13372-L13377` → after: `L11640-L11642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11640-L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11640-L11642) · [Before (L13372-L13377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13372-L13377)

```diff
-         ids: Wr,
-         front: or,
-         closers: mr,
-         activate: xr,
-         onPress: Vr,
-         consumeClick: dr
+         reward: Hx,
+         rewardKey: rx,
+         confirmedSkipPrice: vx
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13380-L13431` → after: `L11645-L11718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11645-L11718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11645-L11718) · [Before (L13380-L13431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13380-L13431)

```diff
-         t: Rr
-       } = (0, Qr.v)();
-       return (0, Xr.jsx)("div", {
-         className: "PanelTabStrip",
-         role: "tablist",
-         "data-pad-tabs": "2",
-         children: Wr.map((rr => {
-           const Wr = Rr(LS[rr]),
-             gr = mr[rr],
-             nr = "worldView" === rr && rr !== or;
-           return (0, Xr.jsxs)("div", {
-             className: Zr()("PanelTab", {
-               Front: rr === or,
-               Closable: !!gr,
-               Paused: nr
-             }),
- ... (36 more removed lines; see GitHub link above)
+         t: cx,
+         selectedLanguage: Tx
+       } = (0, fx.J)(), {
+         userContext: px
+       } = (0, dx.c)(), Px = (0, aB.e)("listen"), Zx = "loaded" === Px.status ? Px.view : null, jx = (0, uT.x)(Hx), Yx = (0, Kx.useMemo)((() => null === jx ? (0, uT.r)(Hx) : null), [Hx, jx]), {
+         tier: Sx,
+         track: Gx
+       } = rx, ux = null !== Zx && Sx === Zx.config.tierCount, ax = null !== (Ex = null === Zx || void 0 === Zx ? void 0 : Zx.tileState(rx)) && void 0 !== Ex ? Ex : null, Rx = (0, wh.g)((0, uT.o)(Hx)), tx = (0, Lh.w)();
+       return (0, hx.jsxs)("div", {
+         className: Bx()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Gx}`, {
+           SeasonPassRewardPreviewFinal: ux
+         }),
+         children: [(0, hx.jsx)(Dh.e, {
+           children: (0, uT.k)(Hx, cx, Tx.code)
+         }), (0, hx.jsxs)("div", {
+           className: "SeasonPassRewardPreviewHeader",
+ ... (58 more added lines; see GitHub link above)
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13434-L13440` → after: `L11721-L11740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11721-L11740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11721-L11740) · [Before (L13434-L13440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13434-L13440)

```diff
-     const IS = [
-         ["worldView", "max(18rem, 40%)"],
-         ["docs", "40%"],
-         ["ai", "max(18rem, 36%)"],
-         ["chat", "max(16rem, 24%)"]
-       ],
-       vS = ["ai", "docs"];
+ 
+     function sh(xx, Ex, Hx, Kx, rx) {
+       let {
+         tier: vx,
+         track: Bx
+       } = Hx;
+       const ox = "hyper" === Bx && !Ex.state.hasHyperRank;
+       switch (Kx) {
+         case "claimed":
+           return xx("seasonPass:claimed");
+         case "claimable":
+           return xx(rx ? "superGemBonuses:previewClaimable" : "seasonPass:previewClaimable");
+         case "needsHyper":
+           return xx("seasonPass:previewNeedsHyper");
+         default:
+           return (0, jh.u)(Ex) ? xx(ox ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
+ ... (4 more added lines; see GitHub link above)
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13443` → after: `L11743-L11744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11743-L11744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11743-L11744) · [Before (L13443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13443)

```diff
-       return rr.some((rr => vS.includes(rr))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
+       return void 0 !== xx && !((Ex = xx).endsWith("_none") || Ex === nh.f);
+       var Ex
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13448-L13450` → after: `L11749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11749) · [Before (L13448-L13450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13448-L13450)

```diff
-         id: Wr,
-         host: or,
-         front: mr
+         outfit: Ex
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13452-L13463` → after: `L11751-L11776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11751-L11776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11751-L11776) · [Before (L13452-L13463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13452-L13463)

```diff
-       const Vr = (0, xr.useRef)(null);
-       return (0, xr.useLayoutEffect)((() => {
-         const rr = Vr.current;
-         return rr.appendChild(or), () => {
-           rr.removeChild(or)
-         }
-       }), [or]), (0, Xr.jsx)("div", {
-         ref: Vr,
-         className: Zr()("CodeEditorPanelSlot", {
-           Behind: !mr
-         }),
-         "data-panel-id": Wr
+       const {
+         userContext: Hx
+       } = (0, dx.c)(), rx = (0, Kx.useRef)(null), {
+         previewEmote: vx,
+         playEmote: Bx
+       } = (0, Xh.e)(), ox = Ex.emote;
+       return (0, hx.jsx)("div", {
+         className: "SeasonPassRewardPreviewCharacter",
+         children: (0, hx.jsx)(Kx.Suspense, {
+           fallback: (0, hx.jsx)(nx.d, {}),
+           children: (0, hx.jsx)(bT.d, {
+             ref: rx,
+             framing: "showcase",
+             forcedCosmetics: Ex.cosmetics,
+             turntableFromYaw: xP(Ex.cosmetics.cape) || xP(Ex.cosmetics.back) ? Qh.c.showcase.yaw : null,
+             JB: vx.id,
+ ... (10 more added lines; see GitHub link above)
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13469-L13480` → after: `L11782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11782) · [Before (L13469-L13480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13469-L13480)

```diff
-         dock: Wr,
-         groups: or,
-         groupKey: mr,
-         size: xr,
-         hostFor: Vr,
-         closers: dr,
-         worldExpanded: Rr,
-         movable: gr,
-         onPress: nr,
-         consumeClick: Sr,
-         activate: Er,
-         hint: Br
+         view: Ex
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13482-L13497` → after: `L11784-L11799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11784-L11799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11784-L11799) · [Before (L13482-L13497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13482-L13497)

```diff
-       const Nr = aS(Wr),
-         Ur = or.some((rr => "worldView" === rr.active)),
-         zr = Ur && Rr,
-         Dr = rr => or.some((Wr => Wr.ids.includes(rr)));
-       return (0, Xr.jsx)(pS.e, {
-         side: Wr,
-         defaultSize: xr,
-         covers: zr ? "always" : Dr("worldView") || Dr("ai") ? "narrow" : void 0,
-         className: Zr()({
-           HoldsWorld: Dr("worldView")
-         }),
-         children: (0, Xr.jsx)("div", {
-           className: Zr()("CodeEditorDock", Nr ? "Vertical" : "Horizontal", {
-             WorldInFront: Ur,
-             WorldExpanded: zr,
-             Movable: gr
+       const {
+         t: Hx,
+         selectedLanguage: rx
+       } = (0, fx.J)(), {
+         config: vx,
+         state: Bx
+       } = Ex, ox = vx.tierCount, cx = (0, jh.u)(Ex) ? (0, Ph.i)(vx, Bx.xp, ox) : null, [px, Px] = (0, Kx.useState)(null), Zx = (0, Kx.useRef)(!0);
+       if ((0, Kx.useEffect)((() => (Zx.current = !0, () => {
+           Zx.current = !1
+         })), []), null === cx && null === px) return null;
+       return (0, hx.jsx)("div", {
+         className: "SeasonPassTrackUnlockAll",
+         children: (0, hx.jsx)(ep.g, {
+           tooltipInner: (0, hx.jsx)("div", {
+             className: "CircleInfoTooltip",
+             children: Hx(Bx.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13499-L13536` → after: `L11801-L11830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11801-L11830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11801-L11830) · [Before (L13499-L13536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13499-L13536)

```diff
-           "data-dock": Wr,
-           children: or.map(((rr, Wr) => {
-             const xr = Wr === or.length - 1,
-               Rr = rr.active,
-               Ur = rr.ids.length > 1,
-               zr = "worldView" === Rr && !Ur && Nr ? void 0 : 100 / or.length + "%";
-             return (0, Xr.jsx)(pS.e, {
-               side: xr ? void 0 : Nr ? "top" : "left",
-               defaultSize: xr ? void 0 : zr,
-               onClose: Ur ? void 0 : dr[Rr],
-               className: Zr()("CodeEditorDockedPanel", {
-                 DockedWorld: "worldView" === Rr,
-                 Tabbed: Ur
-               }),
-               children: (0, Xr.jsxs)("div", {
-                 className: "CodeEditorPanelGroup",
- ... (22 more removed lines; see GitHub link above)
+           placement: "top",
+           children: (0, hx.jsx)(Tx.m, {
+             loading: null !== px,
+             onClick: () => {
+               null !== cx && null === px && (async xx => {
+                 const Ex = (0, Ph.h)(vx, {
+                   tier: ox,
+                   track: Bx.hasHyperRank ? "hyper" : "free"
+                 });
+                 if (!await yh(Hx, rx.code, Ex, ox, xx)) return;
+                 Px(xx);
+                 const Kx = await Uh(ox, xx);
+                 Zx.current && Px(null), null !== Kx && kH.l.showMessage({
+                   translationKey: Kx
+                 })
+               })(cx)
+ ... (14 more added lines; see GitHub link above)
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13540-L13723` → after: `L11834-L11835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11834-L11835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11834-L11835) · [Before (L13540-L13723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13540-L13723)

```diff
-     const HS = 40,
-       uS = {
-         left: [-1, 0],
-         right: [1, 0],
-         top: [0, -1],
-         bottom: [0, 1]
-       };
- 
-     function TS(rr) {
-       return [rr.left + rr.width / 2, rr.top + rr.height / 2]
-     }
- 
-     function YS(rr) {
-       const [Wr, or] = TS(rr);
-       return {
-         left: Wr - 70,
- ... (168 more removed lines; see GitHub link above)
+     var KP = Hx(37610),
+       rP = Hx(6577);
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13725-L13738` → after: `L11837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11837) · [Before (L13725-L13738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13725-L13738)

```diff
-       left: {
-         name: "arrow-left"
-       },
-       right: {
-         name: "arrow-left",
-         flip: "horizontal"
-       },
-       top: {
-         name: "arrow-up"
-       },
-       bottom: {
-         name: "arrow-up",
-         flip: "vertical"
-       }
+       display: "none"
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13742-L13860` → after: `L11841-L11844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11841-L11844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11841-L11844) · [Before (L13742-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13742-L13860)

```diff
-       let {
-         drag: Wr
-       } = rr;
-       const {
-         t: or
-       } = (0, Qr.v)(), {
-         main: mr,
-         guides: xr,
-         target: Vr
-       } = Wr, dr = rr => ({
-         left: rr.left - mr.left,
-         top: rr.top - mr.top,
-         width: rr.width,
-         height: rr.height
-       }), Rr = xr.some((rr => "compass" === rr.kind)), gr = Wr.x - mr.left > mr.width - 200;
-       return (0, Xr.jsxs)("div", {
- ... (103 more removed lines; see GitHub link above)
+       const [Ex, Hx] = (0, Kx.useState)({
+         show: xx,
+         key: 0,
+         hiddenKeys: []
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13862-L13952` → after: `L11846-L11869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11846-L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11846-L11869) · [Before (L13862-L13952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13862-L13952)

```diff
-       Zr.current = {
-         layout: rr,
-         shown: Wr,
-         onDrop: or
-       };
-       const dr = (0, xr.useRef)(null),
-         Rr = (0, xr.useRef)(!1);
-       xE(null !== mr, (0, xr.useCallback)((() => {
-         var rr;
-         null === (rr = dr.current) || void 0 === rr || rr.call(dr)
-       }), []));
-       const gr = (0, xr.useCallback)(((rr, Wr) => {
-         if (0 !== Wr.button || dr.current) return;
-         Wr.preventDefault();
-         const or = Wr.currentTarget,
-           mr = or.closest(".CodeEditorMainArea"),
- ... (75 more removed lines; see GitHub link above)
+       Ex.show !== xx && Hx(xx ? {
+         ...Ex,
+         show: xx
+       } : {
+         show: xx,
+         key: Ex.key + 1,
+         hiddenKeys: [...Ex.hiddenKeys, Ex.key]
+       });
+       const rx = Ex.hiddenKeys.length > 0;
+       return (0, Kx.useEffect)((() => {
+         if (rx) return (0, ic.e)((() => {
+           Hx((xx => ({
+             ...xx,
+             hiddenKeys: []
+           })))
+         }), {
+ ... (8 more added lines; see GitHub link above)
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13957-L13966` → after: `L11874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11874) · [Before (L13957-L13966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13957-L13966)

```diff
-       const {
-         layout: Wr
-       } = RE();
-       return function(rr, Wr) {
-         const or = hS(rr, Wr);
-         return lS.flatMap((rr => or[rr].map((rr => rr.active))))
-       }(Wr, rr)
-     }
- 
-     function XE(rr) {
+       var Ex, Hx;
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13968-L13970` → after: `L11876-L11880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11876-L11880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11876-L11880) · [Before (L13968-L13970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13968-L13970)

```diff
-         panels: Wr,
-         worldExpanded: or,
-         children: mr
+         view: rx,
+         claimingKeys: vx,
+         hyperWaitingCount: ox,
+         onClaim: cx,
+         hidden: Tx = !1
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L13974-L14019` → after: `L11884-L11896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11884-L11896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11884-L11896) · [Before (L13974-L14019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L13974-L14019)

```diff
-       } = (0, Qr.v)(), {
-         narrow: dr,
-         layout: Rr,
-         setLayout: gr
-       } = RE(), nr = !dr && !or, Sr = KS.filter((rr => !1 !== Wr[rr])), Er = rr => Wr[rr], [Br] = (0, xr.useState)((() => new Map)), Nr = (0, xr.useRef)(Rr), Ur = (0, xr.useRef)(null);
-       cS(Nr.current, Rr) || (Ur.current ??= function(rr) {
-         const Wr = [],
-           or = document.activeElement;
-         let mr = null;
-         for (const xr of rr) {
-           for (const rr of xr.querySelectorAll("*")) 0 === rr.scrollTop && 0 === rr.scrollLeft || Wr.push([rr, rr.scrollTop, rr.scrollLeft]);
-           or instanceof HTMLElement && xr.contains(or) && (mr = () => or)
-         }
-         return () => {
-           var rr, or;
-           for (const [mr, xr, Vr] of Wr) mr.scrollTop = xr, mr.scrollLeft = Vr;
- ... (30 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), Px = (0, Kx.useRef)(null), Zx = (0, Kx.useRef)(null);
+       (0, RT.b)(Zx);
+       const {
+         config: jx,
+         tier: Yx,
+         xpIntoTier: Sx,
+         xpForNextTier: Gx,
+         state: ux
+       } = rx, ax = (0, dx.c)().userContext.getOwnedCosmeticPacks(), Rx = (0, jh.u)(rx), tx = Mh(ux.hasHyperRank, Rx), Ax = (0, Kx.useRef)(!1);
+       (0, Kx.useLayoutEffect)((() => {
+         rx.placeholder || (Ax.current = !1)
+       }), [rx.placeholder]);
+       const bx = null !== (Ex = null === (Hx = rx.claimable[0]) || void 0 === Hx ? void 0 : Hx.tier) && void 0 !== Ex ? Ex : Math.min(Yx + 1, jx.tierCount),
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14021-L14024` → after: `L11898-L11902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11898-L11902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11898-L11902) · [Before (L14021-L14024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L14021-L14024)

```diff
-           drag: Lr,
-           press: lr,
-           consumeClick: Fr
-         } = dE(Rr, Sr, Kr),
+           drawn: Qx,
+           allDrawn: nx,
+           show: wx,
+           showAll: Dx
+         } = (0, rP.i)(jx.tierCount, fP, Tx),
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14053-L14078` → after: `L11906-L11911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11906-L11911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11906-L11911) · [Before (L14053-L14078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L14053-L14078)

```diff
-         fr.current = Sr;
-         const Wr = Sr.filter((Wr => rr && !rr.includes(Wr)));
-         if (dr || 0 === Wr.length) return;
-         const or = bS.get(),
-           mr = Wr.reduce(kS, or),
-           xr = 1 === Wr.length ? Ar(Wr[0], mr) : mr;
-         cS(xr, or) || gr(xr)
-       }), [wr, dr]);
-       const Or = Object.fromEntries(Sr.map((rr => [rr, Er(rr).close]))),
-         kr = hS(Rr, Sr),
-         hr = rr => AS(Rr, rr.ids[0]).ids[0],
-         cr = function(rr) {
-           const Wr = Wr => rr[Wr].flatMap((rr => rr.ids)),
-             or = rr => {
-               const or = Wr(rr);
-               return or.length > 0 ? IS.find((rr => {
- ... (10 more removed lines; see GitHub link above)
+         if (!Ax.current) {
+           const Ex = xx.querySelector(`[data-tier="${bx}"]`).getBoundingClientRect(),
+             Hx = xx.getBoundingClientRect();
+           xx.scrollLeft += Ex.left - Hx.left - .3 * xx.clientWidth, xx.scrollTop += Ex.top - Hx.top - .3 * xx.clientHeight, Fx.current = {
+             left: xx.scrollLeft,
+             top: xx.scrollTop
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14080-L14124` → after: `L11913-L11922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11913-L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11913-L11922) · [Before (L14080-L14124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L14080-L14124)

```diff
-         }(kr),
-         br = rr => kr[rr].length > 0 && (0, Xr.jsx)(qS, {
-           dock: rr,
-           groups: kr[rr],
-           groupKey: hr,
-           size: cr[rr],
-           hostFor: Cr,
-           closers: Or,
-           worldExpanded: or,
-           movable: nr,
-           onPress: lr,
-           consumeClick: Fr,
-           activate: GS,
-           hint: zr
-         });
-       return (0, Xr.jsxs)(Xr.Fragment, {
- ... (29 more removed lines; see GitHub link above)
+         }
+         nx || wx((0, rP.b)(xx, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
+       }), [bx, rx.placeholder]), (0, Kx.useLayoutEffect)((() => {
+         if (nx) return;
+         const xx = Px.current;
+         return (0, rP.e)(xx, (() => {
+           wx((0, rP.b)(xx, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
+         }))
+       }), [nx, wx]), (0, Kx.useEffect)((() => {
+         const xx = Px.current;
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14126-L14329` → after: `L11924-L11925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11924-L11925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11924-L11925) · [Before (L14126-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L14126-L14329)

```diff
-     function SE(rr) {
-       let {
-         label: Wr,
-         hint: or,
-         checked: mr,
-         onChange: xr
-       } = rr;
-       return (0, Xr.jsxs)("label", {
-         className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
-         children: [(0, Xr.jsx)(nE, {
-           label: Wr,
-           hint: or
-         }), (0, Xr.jsx)("span", {
-           className: "SwitchContainer",
-           children: (0, Xr.jsx)(BS.e, {
-             className: "SwitchCheckbox",
- ... (188 more removed lines; see GitHub link above)
+         function Ex(Ex) {
+           Ax.current = !0, Math.abs(Ex.deltaY) <= Math.abs(Ex.deltaX) || xx.scrollWidth <= xx.clientWidth || (Ex.preventDefault(), xx.scrollLeft += Ex.deltaY)
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14331-L14594` → after: `L11927-L11930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11927-L11930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11927-L11930) · [Before (L14331-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L14331-L14594)

```diff
-       }), []), (0, Xr.jsxs)(Hx.e, {
-         className: "CodeEditorButton WinterGameJamButton",
-         ariaLabel: or("winterGameJam:button"),
-         onClick: Zr,
-         children: [(0, Xr.jsx)(tr.e, {
-           name: "snowflake"
-         }), (0, Xr.jsx)("span", {
-           className: "WinterGameJamButtonLabel",
-           children: or("winterGameJam:button")
-         })]
-       })
-     }
-     const lE = (0, xr.forwardRef)((function(rr, Wr) {
-       let {
-         value: or,
-         onChange: mr,
- ... (248 more removed lines; see GitHub link above)
+         return xx.addEventListener("wheel", Ex, {
+           passive: !1
+         }), () => {
+           xx.removeEventListener("wheel", Ex)
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14600-L21014` → after: `L11933-L11944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11933-L11944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11933-L11944) · [Before (L14600-L21014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L14600-L21014)

```diff
-       xE(Wr, dr);
-       const Rr = mr => {
-           if (!Wr) return;
-           const xr = Br.gameBridge.lookup("blockAtViewPoint", kE(mr));
-           null !== xr && (or(!1), rr(xr.pos))
-         },
-         gr = Wr ? (0, Uo.f)(Rr, "pointerup") : null,
-         Xr = {
-           onPointerDown: rr => {
-             null === gr || void 0 === gr || gr.onPointerDown(rr)
-           },
-           onPointerMove: rr => {
-             Zr.current = kE(rr)
-           },
-           onPointerLeave: () => {
-             Zr.current = null
- ... (6399 more removed lines; see GitHub link above)
+       const Xx = Gx > 0 ? Sx / Gx : 1;
+       return (0, hx.jsxs)("div", {
+         className: Bx()("SeasonPassTrack", {
+           SeasonPassTrackHyperLocked: !ux.hasHyperRank
+         }),
+         style: Tx ? vP : void 0,
+         children: [(0, hx.jsxs)("div", {
+           className: "SeasonPassTrackLabels",
+           children: [(0, hx.jsxs)("div", {
+             className: Bx()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
+               SeasonPassTrackLabelWithUpsell: !ux.hasHyperRank || tx
+             }),
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21017-L21022` → after: `L11958-L11959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11958-L11959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11958-L11959) · [Before (L21017-L21022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21017-L21022)

```diff
-               className: "ReplayViewerActionButton",
-               onClick: Rr,
-               disabled: Wr,
-               children: (0, Xr.jsx)("span", {
-                 children: "Hide UI elements"
-               })
+               track: "free",
+               name: px("seasonPass:freeTrack")
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21029-L21051` → after: `L11962-L11966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11962-L11966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11962-L11966) · [Before (L21029-L21051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21029-L21051)

```diff
-         })
-       })),
-       fD = ["freeCamUp", "freeCamDown"];
- 
-     function wD(rr, Wr) {
-       Br.gameBridge.send("holdReplayFreecamVertical", {
-         action: rr,
-         held: Wr
-       })
-     }
-     const OD = (0, xr.memo)((function() {
-       (0, xr.useEffect)((() => () => {
-         ! function() {
-           Br.gameBridge.send("moveReplayFreecam", null);
-           for (const rr of fD) wD(rr, !1)
-         }()
- ... (7 more removed lines; see GitHub link above)
+         }), (0, hx.jsx)("div", {
+           className: "SeasonPassTrackScroller",
+           ref: Px,
+           onPointerDown: () => {
+             Ax.current = !0
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21053-L21054` → after: `L11968-L11974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11968-L11974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11968-L11974) · [Before (L21053-L21054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21053-L21054)

```diff
-           onTouchEnd: Wr => {
-             Wr.preventDefault(), Wr.stopPropagation(), wD(rr, !1)
+           onScroll: xx => {
+             const Ex = Fx.current,
+               {
+                 scrollLeft: Hx,
+                 scrollTop: Kx
+               } = xx.currentTarget;
+             nx || (null === Ex || void 0 === Ex ? void 0 : Ex.left) === Hx && Ex.top === Kx || Dx()
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21056-L21066` → after: `L11976-L12021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR11976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L11976-L12021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L11976-L12021) · [Before (L21056-L21066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21056-L21066)

```diff
-           onTouchCancel: Wr => {
-             Wr.preventDefault(), Wr.stopPropagation(), wD(rr, !1)
-           }
-         })), []);
-       return (0, Xr.jsxs)("div", {
-         className: "ReplayFreecamTouchControls",
-         children: [(0, Xr.jsx)("div", {
-           className: "ReplayFreecamJoystickWrap",
-           children: (0, Xr.jsx)(cm, {
-             onMove: rr,
-             mode: "pinned"
+           children: (0, hx.jsxs)("div", {
+             className: "SeasonPassTrackRow",
+             children: [jx.tiers.map((xx => {
+               const Ex = xx.tier,
+                 Hx = function(xx, Ex, Hx) {
+                   if (xx <= Ex) return "reached";
+                   return Hx && xx === Ex + 1 ? "earning" : "locked"
+                 }(Ex, Yx, Rx),
+                 Kx = "earning" === Hx,
+                 Bx = Ex === jx.tierCount;
+               return (0, hx.jsx)(cP, {
+                 tierRewards: xx,
+                 final: Bx,
+                 drawTiles: Bx || Ex >= Qx.from && Ex <= Qx.to,
+                 nodeState: Hx,
+                 progress: Kx ? Xx : 0,
+ ... (30 more added lines; see GitHub link above)
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21069-L21077` → after: `L12062-L12071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12062-L12071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12062-L12071) · [Before (L21069-L21077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21069-L21077)

```diff
-           className: "ReplayFreecamVerticalButtons",
-           children: [(0, Xr.jsx)("button", {
-             type: "button",
-             className: "ReplayFreecamVerticalButton",
-             "aria-label": "Freecam up",
-             ...Wr("freeCamUp"),
-             children: (0, Xr.jsx)(tr.e, {
-               name: "angle-up",
-               className: "ReplayFreecamVerticalIcon"
+           className: "SeasonPassTrackRoad",
+           children: [(0, hx.jsx)("span", {
+             className: Bx()("SeasonPassTrackRoadHalf SeasonPassTrackRoadLeft", {
+               SeasonPassTrackRoadFilled: "reached" === rx
+             }),
+             children: "earning" === rx && (0, hx.jsx)("span", {
+               className: "SeasonPassTrackRoadProgress",
+               style: {
+                 "--seasonPassRoadProgress": 100 * vx + "%"
+               }
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21079-L21086` → after: `L12073-L12075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12073-L12075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12073-L12075) · [Before (L21079-L21086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21079-L21086)

```diff
-           }), (0, Xr.jsx)("button", {
-             type: "button",
-             className: "ReplayFreecamVerticalButton",
-             "aria-label": "Freecam down",
-             ...Wr("freeCamDown"),
-             children: (0, Xr.jsx)(tr.e, {
-               name: "angle-down",
-               className: "ReplayFreecamVerticalIcon"
+           }), (0, hx.jsx)("span", {
+             className: Bx()("SeasonPassTrackRoadHalf SeasonPassTrackRoadRight", {
+               SeasonPassTrackRoadFilled: "reached" === rx
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21092-L21173` → after: `L12095-L12125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12095-L12125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12095-L12125) · [Before (L21092-L21173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21092-L21173)

```diff
-     var kD = or(37586),
-       hD = or(37548),
-       cD = or(37569),
-       bD = or(37577);
-     const GD = [],
-       tD = (0, xr.memo)((function() {
-         const rr = (0, lW.m)(),
-           {
-             gameState: Wr
-           } = (0, Kr.s)(["gameState"]),
-           or = "inGame" === Wr;
-         return (0, sr.c)("replayViewerRequested", (rr => {
-           (0, lW.k)("toggle" === rr ? !(0, lW.i)() : "open" === rr)
-         })), (0, xr.useEffect)((() => {
-           if (!or) return;
-           const rr = (0, qz.j)();
- ... (66 more removed lines; see GitHub link above)
+ 
+     function TP(xx, Ex) {
+       return xx ? null : "claimed" === Ex ? "bolt" : "padlock"
+     }
+ 
+     function pP(xx) {
+       let {
+         tier: Ex,
+         track: Hx,
+         reward: Kx,
+         tileState: rx,
+         claiming: vx,
+         ownedSuperGems: Bx,
+         hyperMark: ox,
+         final: cx,
+         onClaim: Tx
+ ... (15 more added lines; see GitHub link above)
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21175-L21183` → after: `L12127-L12134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12127-L12134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12127-L12134) · [Before (L21175-L21183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21175-L21183)

```diff
-           }), []),
-           xW = (0, xr.useCallback)((() => Br.gameBridge.lookup("replayCamera", null)), []),
-           VW = (0, xr.useCallback)((rr => {
-             lr(rr)
-           }), []),
-           ZW = (0, xr.useCallback)((rr => {
-             Br.gameBridge.send("setReplayPlaybackMark", {
-               inTick: rr.startTick,
-               outTick: rr.endTick
+           },
+           claiming: vx,
+           hyperMark: ox,
+           ownedSuperGems: Bx,
+           onPreview: () => {
+             Wh(Kx, {
+               tier: Ex,
+               track: Hx
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21185-L21673` → after: `L12136-L12252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12136-L12252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12136-L12252) · [Before (L21185-L21673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21185-L21673)

```diff
-           }), []),
-           dW = (0, xr.useCallback)((() => {
-             Br.gameBridge.send("setReplayPlaybackMark", null)
-           }), []),
-           RW = (0, xr.useCallback)((rr => {
-             const Wr = Br.gameBridge.latest("replay");
-             if (null === Wr || rr.endTick <= rr.startTick) return;
-             const or = rr.startTick,
-               mr = rr.endTick;
-             Wx.NotificationProvider.showPromptPopup({
-               title: "Crop recording to the selected range? This cannot be undone.",
-               confirmText: "Crop",
-               destructive: !0,
-               cancelText: "Cancel"
-             }).getResult().then((rr => {
-               var xr;
- ... (473 more removed lines; see GitHub link above)
+           },
+           children: cx && (0, hx.jsx)("span", {
+             className: "SeasonPassTrackFinalRibbon",
+             children: px("seasonPass:finalReward")
+           })
+         })
+       }) : (0, hx.jsx)("div", {
+         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Hx}`
+       })
+     }
+     var hP = Hx(6558),
+       PP = Hx(4617);
+ 
+     function ZP(xx, Ex) {
+       return null === xx ? {
+         name: Ex("seasonPass:giftingUltraCharacter"),
+ ... (101 more added lines; see GitHub link above)
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21675` → after: `L12254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12254) · [Before (L21675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21675)

```diff
-             })]
+             })
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21677-L21679` → after: `L12256-L12280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12256-L12280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12256-L12280) · [Before (L21677-L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21677-L21679)

```diff
-         })
-       }));
-     var ID = or(1587);
+         }), null === Ex && (0, hx.jsx)("p", {
+           className: "SeasonPassRewardPreviewDescription",
+           children: Tx("seasonPass:giftingUltraCharacterText")
+         }), null !== Ex && void 0 !== vx && (0, hx.jsxs)("p", {
+           className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
+           children: [(0, hx.jsx)(nT.b, {
+             tier: lc.c[Ex].tier
+           }), Tx("seasonPass:giftingTopPrizeText", {
+             places: vx
+           })]
+         }), null !== Zx && (0, hx.jsxs)("div", {
+           className: Bx()("SeasonPassRewardPreviewState SmallTextBold", {
+             "SeasonPassRewardPreviewState-claimed": 0 === rx
+           }),
+           children: [(0, hx.jsx)(ox.c, {
+             name: 0 === rx ? "check" : "lock"
+ ... (9 more added lines; see GitHub link above)
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21681-L21691` → after: `L12282-L12346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12282-L12346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12282-L12346) · [Before (L21681-L21691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21681-L21691)

```diff
-     function vD() {
-       const [, rr] = (0, xr.useState)(0);
-       return (0, Rr.e)("replayViewer|uiVisibilityChanged", (() => {
-           rr((rr => rr + 1))
-         })), (0, Rr.e)("replayViewer|replayLoaded", (() => {
-           rr((rr => rr + 1))
-         })),
-         function() {
-           if (!(0, ID.f)()) return {};
-           const rr = {
-               [FD.d]: "true"
+     function uP(xx) {
+       let {
+         config: Ex,
+         own: Hx,
+         accruing: Kx
+       } = xx;
+       const {
+         t: rx
+       } = (0, fx.J)(), vx = (0, ZE.usePurchasesAllowed)(), Bx = (0, kh.e)(Kx && vx);
+       return (0, hx.jsxs)(WE.b, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         as: "aside",
+         className: "SeasonGiftingCard SeasonGiftingExplainer",
+         children: [(0, hx.jsxs)("div", {
+ ... (49 more added lines; see GitHub link above)
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21693-L21700` → after: `L12348-L12356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12348-L12356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12348-L12356) · [Before (L21693-L21700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21693-L21700)

```diff
-             Wr = (0, aD.b)();
-           for (const {
-               group: or,
-               dataAttr: mr
-             }
-             of FD.f) mr && !Wr[or] && (rr[mr] = "true");
-           return rr
-         }()
+             accruing: Kx
+           })]
+         }), Kx && (0, hx.jsx)(YP, {
+           className: "SeasonGiftingExplainerCta"
+         }), Bx && (0, hx.jsx)(kh.d, {
+           className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
+           source: "seasonGiftingTierGift"
+         })]
+       })
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21707-L21712` → after: `L12360-L12390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12360-L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12360-L12390) · [Before (L21707-L21712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21707-L21712)

```diff
-       Br.gameBridge.send("pressCustomButton", {
-         id: rr,
-         down: !0
-       }), Br.gameBridge.send("pressCustomButton", {
-         id: rr,
-         down: !1
+       let {
+         prize: Ex,
+         accruing: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, fx.J)(), rx = ZP(Ex.pack, Kx);
+       return (0, hx.jsxs)("button", {
+         type: "button",
+         className: Bx()("SeasonGiftingExplainerPrize", {
+           SeasonGiftingExplainerPrizeUltra: null === Ex.pack
+         }),
+         onClick: () => {
+           dP(Ex, Hx)
+         },
+         children: [(0, hx.jsxs)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21715-L21764` → after: `L12393-L12395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12393-L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12393-L12395) · [Before (L21715-L21764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21715-L21764)

```diff
-     var uD = or(11253);
-     const TD = (0, xr.memo)((function() {
-       var rr, Wr, or;
-       const mr = (0, Lr.n)("customButtons");
-       (0, xr.useEffect)((() => mr ? (Br.gameBridge.send("bindCustomButtonKeys", mr.filter(JD.d).map((rr => {
-         let {
-           id: Wr,
-           keycode: or
-         } = rr;
-         return {
-           id: Wr,
-           keycode: or
-         }
-       }))), () => {
-         Br.gameBridge.send("bindCustomButtonKeys", [])
-       }) : () => {}), [mr]);
- ... (34 more removed lines; see GitHub link above)
+     var RP = Hx(6564),
+       tP = Hx(4729),
+       AP = Hx(4559);
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21768-L21769` → after: `L12399-L12401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12399-L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12399-L12401) · [Before (L21768-L21769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21768-L21769)

```diff
-         button: Wr,
-         padGlyph: or
+         leaderboard: Ex,
+         config: Hx,
+         accruing: Kx
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21771-L21810` → after: `L12403-L12489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12403-L12489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12403-L12489) · [Before (L21771-L21810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21771-L21810)

```diff
-       const mr = (0, xr.useRef)(null),
-         Vr = () => {
-           null !== mr.current && (mr.current = null, Br.gameBridge.send("pressCustomButton", {
-             id: Wr.id,
-             down: !1
-           }))
-         };
-       (0, xr.useEffect)((() => Vr), []);
-       const Zr = (0, Jm.c)(Vr, {
-           pressesOnPointerDown: !0
-         }),
-         dr = rr => {
-           mr.current === rr.pointerId && Vr()
-         };
-       return (0, Xr.jsxs)("div", {
-         className: "CustomIcon",
- ... (24 more removed lines; see GitHub link above)
+       const {
+         t: rx
+       } = (0, fx.J)(), vx = (0, hP.c)(Ex), cx = (0, PP.e)((0, RP.d)(Hx).pack), {
+         userContext: Tx
+       } = (0, dx.c)(), px = (0, RP.e)(Hx.tiers, Ex.own.superGems, Tx.playerHasRank("developer"), !0 === Ex.totalsForAll) ? Ex.own.superGems : null, Px = Hx.tiers.length;
+       return (0, hx.jsxs)(WE.b, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         as: "section",
+         className: "SeasonGiftingCard SeasonGiftingLeaderboard",
+         children: [(0, hx.jsx)("h2", {
+           className: "SeasonGiftingCardTitle",
+           children: rx("seasonPass:giftingLeaderboard")
+         }), 0 === Ex.entries.length && (0, hx.jsx)("p", {
+           className: "SeasonGiftingLeaderboardEmpty",
+ ... (71 more added lines; see GitHub link above)
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21815-L21822` → after: `L12494-L12495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12494-L12495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12494-L12495) · [Before (L21815-L21822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21815-L21822)

```diff
-         [Tr.q.previous]: "sessionBasedGame:spectatorPreviousPlayer",
-         [Tr.q.next]: "sessionBasedGame:spectatorNextPlayer",
-         [Tr.q.swapView]: "sessionBasedGame:spectatorSwapView",
-         [Tr.q.flyFree]: "sessionBasedGame:spectatorFreecam",
-         [Tr.q.watch]: "sessionBasedGame:spectatorWatchPlayers",
-         [Tr.q.playAgain]: "sessionBasedGame:spectatorPlayAgain"
-       },
-       yD = new Set([Tr.q.previous, Tr.q.next, Tr.q.swapView]);
+       seasonGifting1GiftBot: "robot"
+     };
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21824-L21828` → after: `L12497-L12571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12497-L12571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12497-L12571) · [Before (L21824-L21828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21824-L21828)

```diff
-     function iD(rr, Wr) {
-       return [...document.querySelectorAll(rr)].flatMap((rr => {
-         const or = rr.getBoundingClientRect();
-         return or.width > 0 && Wr(or) && "hidden" !== getComputedStyle(rr).visibility ? [or] : []
-       }))
+     function nP(xx) {
+       let {
+         topPlace: Ex,
+         config: Hx,
+         accruing: Kx
+       } = xx;
+       const {
+         t: rx
+       } = (0, fx.J)(), vx = (0, dx.c)().userContext.getOwnedCosmeticPacks();
+       if (null === Ex) return null;
+       const cx = [];
+       1 === Ex && cx.push({
+         key: "ultra",
+         name: rx("seasonPass:giftingUltraCharacter"),
+         previewUrl: null,
+         icon: "crown",
+ ... (59 more added lines; see GitHub link above)
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21832` → after: `L12575-L12591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12575-L12591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12575-L12591) · [Before (L21832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21832)

```diff
-       return null === rr.watching ? "flying" : rr.close ? "close" : "chase"
+       let {
+         superGems: Ex,
+         lastTier: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, fx.J)();
+       return null === Ex ? (0, hx.jsx)(ep.d, {
+         className: "SeasonGiftingRowGemsHidden",
+         icon: "circle-question",
+         hoverInfo: Kx("seasonPass:giftingTotalsHidden", {
+           tier: Hx
+         })
+       }) : (0, hx.jsx)(Dp.c, {
+         className: "SeasonGiftingRowGems SmallTextBold",
+         amount: Ex
+ ... (1 more added lines; see GitHub link above)
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21834-L21849` → after: `L12593-L12630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12593-L12630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12593-L12630) · [Before (L21834-L21849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21834-L21849)

```diff
-     const jD = (0, xr.memo)((function() {
-         const rr = (0, Lr.n)("_spectatorHud"),
-           {
-             t: Wr
-           } = (0, Qr.v)();
-         return rr ? (0, Xr.jsx)("div", {
-           className: "SpectatorBannerLayer",
-           "data-spectator-view": PD(rr),
-           children: (0, Xr.jsx)("div", {
-             className: "SpectatorRibbon",
-             children: (0, Xr.jsxs)("div", {
-               className: "SpectatorRibbonTitle FullyFancyText",
-               children: [(0, Xr.jsx)(tr.e, {
-                 name: "eye"
-               }), Wr("sessionBasedGame:spectatingTitle")]
-             })
+ 
+     function DP(xx) {
+       var Ex, Hx;
+       let {
+         config: rx,
+         own: vx,
+         accruing: cx
+       } = xx;
+       const {
+         t: Tx
+       } = (0, fx.J)(), px = null !== (Ex = null === vx || void 0 === vx ? void 0 : vx.superGems) && void 0 !== Ex ? Ex : 0, Px = null !== (Hx = null === vx || void 0 === vx ? void 0 : vx.unlocked) && void 0 !== Hx ? Hx : [], Zx = rx.tiers[rx.tiers.length - 1], jx = null !== vx && … [truncated]
+       return (0, hx.jsxs)(WE.b, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         as: "section",
+ ... (22 more added lines; see GitHub link above)
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21851-L21867` → after: `L12632-L12697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12632-L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12632-L12697) · [Before (L21851-L21867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21851-L21867)

```diff
-         }) : null
-       })),
-       rp = (0, xr.memo)((function() {
-         const rr = (0, Lr.n)("_spectatorHud"),
-           Wr = (0, Lr.n)("customButtons"),
-           {
-             t: or
-           } = (0, Qr.v)();
-         if (!rr) return null;
-         const mr = (null !== Wr && void 0 !== Wr ? Wr : []).filter((rr => void 0 !== sD[rr.id]));
-         return 0 === mr.length ? null : (0, Xr.jsx)(Wp, {
-           children: mr.map((rr => (0, Xr.jsx)(op, {
-             button: rr,
-             label: or(sD[rr.id])
-           }, rr.id)))
-         })
- ... (1 more removed lines; see GitHub link above)
+         }), (0, hx.jsx)("div", {
+           className: "SeasonGiftingRoadStops",
+           children: rx.tiers.map(((xx, Ex) => {
+             const Hx = jP(xx.pack),
+               fx = (0, hP.b)(rx.tiers, Ex, px);
+             return (0, hx.jsxs)(Kx.Fragment, {
+               children: [(0, hx.jsxs)("div", {
+                 className: "SeasonGiftingRoadSegment",
+                 children: [(0, hx.jsx)("div", {
+                   "aria-hidden": !0,
+                   className: "SeasonGiftingRoadFill",
+                   style: {
+                     width: 100 * fx + "%"
+                   }
+                 }), null !== vx && Ex === Yx && (0, hx.jsx)(WE.b, {
+                   level: 3,
+ ... (50 more added lines; see GitHub link above)
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21871` → after: `L12701-L12702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12701-L12702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12701-L12702) · [Before (L21871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21871)

```diff
-         children: Wr
+         message: Ex,
+         onRetry: Hx
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21873-L21908` → after: `L12704-L12716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12704-L12716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12704-L12716) · [Before (L21873-L21908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21873-L21908)

```diff
-       const or = (0, xr.useRef)(null),
-         {
-           isTouchScreen: mr
-         } = (0, Kr.s)(["isTouchScreen"]),
-         Vr = (0, xr.useRef)(null);
-       return (0, Rr.e)(nW.d, (() => {
-         var rr;
-         null === (rr = Vr.current) || void 0 === rr || rr.call(Vr)
-       })), (0, xr.useLayoutEffect)((() => {
-         const rr = or.current;
-         if (!mr || !rr) return;
-         const Wr = () => {
-           rr.style.removeProperty("translate");
-           const Wr = rr.getBoundingClientRect(),
-             or = iD(".JoystickBase, .TouchSprintHit", (rr => rr.left < Wr.right && rr.right > Wr.left && rr.bottom > Wr.top)).map((rr => rr.top)),
-             mr = (0, nW.o)(Wr.left, Wr.right, -1 / 0);
- ... (20 more removed lines; see GitHub link above)
+       const {
+         t: Kx
+       } = (0, fx.J)();
+       return (0, hx.jsxs)("div", {
+         className: "SeasonPassScreenNotice",
+         children: [(0, hx.jsx)("p", {
+           className: "SeasonPassScreenMessage",
+           children: Ex
+         }), (0, hx.jsx)(Tx.f, {
+           className: "SeasonPassScreenRetry",
+           onClick: Hx,
+           children: Kx("seasonPass:retry")
+         })]
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21914-L21915` → after: `L12723-L12725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12723-L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12723-L12725) · [Before (L21914-L21915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21914-L21915)

```diff
-         button: Wr,
-         label: or
+         seasonId: Ex,
+         config: Hx,
+         accruing: Kx
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21917-L21944` → after: `L12727-L12769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12727-L12769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12727-L12769) · [Before (L21917-L21944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21917-L21944)

```diff
-       const mr = Wr.id === Tr.q.playAgain,
-         xr = yD.has(Wr.id),
-         Vr = mr ? Hx.n : Hx.e,
-         dr = (0, JD.c)(Wr.keycode);
-       return (0, Xr.jsx)(Vr, {
-         className: Zr()("SpectatorButton", {
-           SpectatorIconButton: xr,
-           SpectatorPlayAgain: mr
-         }),
-         onClick: () => {
-           HD(Wr.id)
-         },
-         touchPressOn: "pointerup",
-         padIgnore: !0,
-         ariaLabel: xr ? or : void 0,
-         title: xr ? void 0 === dr ? or : `${or} (${dr})` : void 0,
- ... (12 more removed lines; see GitHub link above)
+       const {
+         t: rx
+       } = (0, fx.J)(), {
+         state: vx,
+         retry: Bx
+       } = (0, XP.d)(Ex, !0), ox = (0, dx.c)().userContext.getOwnedCosmeticPacks(), cx = "loaded" === vx.status ? {
+         superGems: vx.leaderboard.own.superGems,
+         unlocked: (0, hP.g)(Hx.tiers, vx.leaderboard.own.superGems, ox),
+         topPacksOwned: Hx.topPacks.map((xx => {
+           let {
+             pack: Ex
+           } = xx;
+           return ox.includes(Ex)
+         }))
+       } : null;
+       return (0, hx.jsxs)("div", {
+ ... (27 more added lines; see GitHub link above)
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21947` → after: `L12772-L12776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12772-L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12772-L12776) · [Before (L21947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21947)

```diff
-         })
+         }), (0, hx.jsx)(uP, {
+           config: Hx,
+           own: cx,
+           accruing: Kx
+         })]
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21954-L21955` → after: `L12781-L12792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12781-L12792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12781-L12792) · [Before (L21954-L21955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21954-L21955)

```diff
-       const Wr = Kr.d.get("clientEscMenuOptions");
-       return "mouse" === rr ? Wr.mouseSensitivity : (0, xp.s)(Wr)
+       let {
+         show: Ex
+       } = xx;
+       const {
+         keys: Hx,
+         shownKey: Kx
+       } = BP(Ex);
+       return (0, hx.jsx)(hx.Fragment, {
+         children: Hx.map((xx => (0, hx.jsx)(VP, {
+           show: xx === Kx
+         }, xx)))
+       })
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L21962-L22004` → after: `L12795-L12827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12795-L12827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12795-L12827) · [Before (L21962-L22004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L21962-L22004)

```diff
-     function dp() {
-       const rr = (0, xr.useRef)(null);
-       return (0, xr.useEffect)((() => {
-         const Wr = rr.current,
-           or = (0, No.n)(Wr);
-         let mr = null;
-         const xr = rr => {
-             if (null !== mr && mr.pointerId !== rr.pointerId) return;
-             const or = 0 === rr.button || 2 === rr.button && "mouse" === rr.pointerType;
-             if (mr = or ? {
-                 pointerId: rr.pointerId,
-                 button: rr.button,
-                 x: rr.clientX,
-                 y: rr.clientY,
-                 dragging: !1,
-                 lastX: rr.clientX,
- ... (27 more removed lines; see GitHub link above)
+     function VP(xx) {
+       let {
+         show: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, fx.J)(), rx = (0, aB.e)();
+       (0, Kx.useEffect)((() => Ex ? zh : void 0), [Ex]);
+       const [vx, Bx] = (0, Zh.h)((xx => {
+         (0, zE.reportAnalyticsClick)({
+           id: "season_pass.open",
+           value: xx
+         })
+       })), {
+         userContext: ox
+       } = (0, dx.c)(), cx = "loaded" === rx.status ? rx.view : "noSeason" === rx.status ? null : function(xx) {
+ ... (17 more added lines; see GitHub link above)
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22006-L22007` → after: `L12829-L12833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12829-L12833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12829-L12833) · [Before (L22006-L22007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22006-L22007)

```diff
-         return Wr.addEventListener("pointerdown", xr), Wr.addEventListener("pointermove", Zr), Wr.addEventListener("pointerup", dr), Wr.addEventListener("pointercancel", Rr), Wr.addEventListener("lostpointercapture", Rr), () => {
-           or(), Wr.removeEventListener("pointerdown", xr), Wr.removeEventListener("pointermove", Zr), Wr.removeEventListener("pointerup", dr), Wr.removeEventListener("pointercancel", Rr), Wr.removeEventListener("lostpointercapture", Rr), (0, mp.k)()
+           Sh = {
+             ...(0, jh.h)(rx, Ex, Hx),
+             claimable: [],
+             placeholder: !0
+           }
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22009-L22011` → after: `L12835-L12853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12835-L12853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12835-L12853) · [Before (L22009-L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22009-L22011)

```diff
-       }), []), (0, Xr.jsx)("div", {
-         ref: rr,
-         className: "SpectatorViewCatcher"
+         return Sh
+       }(ox.getPlayerRanks().includes("hyper"));
+       return (0, hx.jsxs)("div", {
+         className: "SeasonPassScreen",
+         style: Ex ? void 0 : vP,
+         children: [null === cx && "loading" === rx.status && (0, hx.jsx)(nx.d, {}), null === cx && "error" === rx.status && (0, hx.jsx)(IP, {}), "noSeason" === rx.status && (0, hx.jsx)("div", {
+           className: "SeasonPassScreenNotice",
+           children: (0, hx.jsx)("p", {
+             className: "SeasonPassScreenMessage",
+             children: (0, uT.e)(Hx)
+           })
+         }), null !== cx && (0, hx.jsx)(yP, {
+           show: Ex,
+           view: cx,
+           claimingKeys: "loaded" === rx.status ? rx.claimingKeys : lP,
+           loadFailed: "error" === rx.status,
+ ... (3 more added lines; see GitHub link above)
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22210-L22215` → after: `L12858-L12864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12858-L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12858-L12864) · [Before (L22210-L22215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22210-L22215)

```diff
-       return (0, xr.useEffect)((() => {
-         const rr = setTimeout((() => {
-           (0, Er.i)()
-         }), 0);
-         return () => {
-           clearTimeout(rr), Er.l.rD(!1)
+       const {
+         t: xx
+       } = (0, fx.J)();
+       return (0, hx.jsx)(FP, {
+         message: xx("seasonPass:errorLoad"),
+         onRetry: () => {
+           aB.c.retry()
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22217` → after: `L12866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12866) · [Before (L22217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22217)

```diff
-       }), []), null
+       })
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22219-L22244` → after: `L12868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12868) · [Before (L22219-L22244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22219-L22244)

```diff
-     const Bp = (0, xr.memo)((function() {
-         const rr = (0, Rr.i)("aimingOverlay", "none");
-         (0, Ar.e)();
-         const Wr = (0, Lr.p)("middleTextUpper"),
-           or = (0, Lr.p)("middleTextLower"),
-           mr = "sniper" === rr;
-         return (0, Xr.jsxs)("div", {
-           className: "MiddleTextBottom",
-           style: mr ? {
-             visibility: "hidden"
-           } : {},
-           children: [(0, Xr.jsx)(zp, {
-             text: Wr,
-             className: "MiddleText MiddleTextUpper SmallTextBold",
-             maxHeightFraction: Np,
-             shown: !mr
- ... (10 more removed lines; see GitHub link above)
+     const lP = new Set;
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22248-L22325` → after: `L12872-L12964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12872-L12964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12872-L12964) · [Before (L22248-L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22248-L22325)

```diff
-         text: Wr,
-         className: or,
-         maxHeightFraction: mr,
-         shown: Vr
-       } = rr;
-       const Zr = (0, xr.useRef)(null),
-         dr = (0, xr.useRef)(null);
-       return function(rr, Wr, or, mr) {
-         (0, xr.useLayoutEffect)((() => {
-           const mr = rr.current,
-             xr = Wr.current;
-           if (!mr || !xr) return;
-           let Vr = -1,
-             Zr = -1;
-           const dr = rr => (xr.style.setProperty("zoom", String(rr)), mr.getBoundingClientRect().height),
-             Rr = () => {
- ... (62 more removed lines; see GitHub link above)
+         show: Ex,
+         view: Hx,
+         claimingKeys: rx,
+         loadFailed: vx,
+         tab: ox,
+         onTabChange: fx
+       } = xx;
+       const cx = Hx.config.gifting,
+         Tx = null !== cx && "gifting" === ox,
+         px = Hx.config.tiers.filter((xx => "needsHyper" === Hx.tileState({
+           tier: xx.tier,
+           track: "hyper"
+         }))).length,
+         Px = rx.size > 0,
+         Zx = (0, Lh.w)(),
+         jx = (0, Kx.useRef)({
+ ... (77 more added lines; see GitHub link above)
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22327` → after: `L12966-L12967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12966-L12967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12966-L12967) · [Before (L22327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22327)

```diff
-           showChat: Wr
+           action: Ex,
+           padAction: Hx
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22335-L22336` → after: `L12971-L12979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12971-L12979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12971-L12979) · [Before (L22335-L22336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22335-L22336)

```diff
-         } = (0, Kr.s)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
-         (0, Ar.e)();
+         } = (0, Dx.j)(["isTouchScreen"]), rx = (0, wr.z)();
+         return Kx && !rx ? null : (0, hx.jsx)(ur.c, {
+           className: "EverythingMenuTabKey",
+           noaAction: Ex,
+           padHidesKey: !0,
+           padMenuShortcut: Hx
+         })
+       },
+       LP = (0, Kx.memo)((function() {
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22338-L22345` → after: `L12981-L13038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR12981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L12981-L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L12981-L13038) · [Before (L22338-L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22338-L22345)

```diff
-           userContext: Rr,
-           isUserContextUpdating: gr
-         } = (0, Dr.d)(), nr = (0, Lr.n)("hideCoordinates"), Er = (0, Lr.n)("customVariationTitle"), {
-           requestedGameNameWithVariation: Br,
-           gameNameWithVariation: Nr,
-           lobbyName: Ur,
-           shownLobbyName: zr
-         } = (0, sr.j)("connectedGame"), pr = (0, Sr.b)(Br, Ur, !1), [lr, Fr] = (0, xr.useState)(null), ar = (0, cn.m)(Nr || Br || ""), Cr = Er || ar || "";
+           t: xx
+         } = (0, fx.J)(), {
+           gameState: Ex,
+           openEverythingMenuName: Hx,
+           crosshairGameView: vx,
+           everythingMenuOverLoadingScreen: ox
+         } = (0, Dx.j)(["gameState", "openEverythingMenuName", "crosshairGameView", "everythingMenuOverLoadingScreen"]), {
+           userContext: cx
+         } = (0, dx.c)(), px = (0, aB.h)(), Px = (0, ZE.usePurchasesAllowed)(), Zx = (0, kE.T)(), {
+           view: jx
+         } = (0, yH.E)(), Yx = "dot" === Zx || null === Zx && "ready" === (null === jx || void 0 === jx ? void 0 : jx.kind), Sx = (xx, Ex) => (0, hx.jsx)(mP, {
+           action: xx,
+           padAction: Ex
+         }), [Gx, ux] = (0, Kx.useState)(null), [ax, tx] = (0, Kx.useState)(null), Ax = (0, Kx.useRef)(null), bx = (0, Kx.useRef)(null);
+         (0, Kx.useEffect)((() => {
+           var xx;
+ ... (42 more added lines; see GitHub link above)
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22347-L22359` → after: `L13040-L13086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13040-L13086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13040-L13086) · [Before (L22347-L22359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22347-L22359)

```diff
-           gr || xd.e.getFavouriteLobbies(Rr).then((rr => {
-             console.log("Got favourite lobbies", rr), Fr(rr)
-           }))
-         }), [gr, Rr]);
-         const fr = (0, xr.useRef)(null);
-         return (0, xr.useLayoutEffect)((() => {
-           const rr = fr.current,
-             Wr = document.documentElement,
-             or = new ResizeObserver((() => {
-               Wr.style.setProperty("--InGameHeaderRowsHeight", `${rr.offsetHeight}px`)
-             }));
-           return or.observe(rr), () => {
-             or.disconnect(), Wr.style.removeProperty("--InGameHeaderRowsHeight")
+           Hx === rH.l.CUSTOMISATION ? (0, zE.reportAnalyticsClick)({
+             id: "customise.open",
+             value: (0, UP.e)()
+           }) : null === Hx && Dx.d.get("everythingMenuOverLoadingScreen") && Dx.d.set({
+             everythingMenuOverLoadingScreen: !1
+           })
+         }), [Hx]);
+         const Xx = Hx !== rH.l.COSMETIC_SHOP && !vx,
+           qx = Hx === rH.l.SHOP;
+         async function Vx() {
+           await async function() {
+             if (!Gx) return;
+             await Gx(), ux(null)
+           }(), Dx.d.set({
+             openEverythingMenuName: null
+           })
+ ... (31 more added lines; see GitHub link above)
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22361-L22364` → after: `L13088-L13109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13088-L13109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13088-L13109) · [Before (L22361-L22364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22361-L22364)

```diff
-         }), []), Wd(fr), (0, Xr.jsxs)(Xr.Fragment, {
-           children: [(0, Xr.jsxs)("div", {
-             className: Zr()(oZ.q, {
-               Touchscreen: dr
+         }), [Jx]);
+         const mx = (0, Kx.useRef)(null),
+           Lx = kx && !(0, Fc.p)(Hx) && "inGame" === Ex;
+         (0, kP.e)(mx, Lx, ".EverythingMenuBackButton", "leave"), (0, kP.e)(mx, Lx, ".EverythingMenuBody", "menu");
+         const Ox = (0, hx.jsx)("div", {
+           className: Bx()("EverythingMenuCloseButtonClickZone", {
+             EverythingMenuCloseButtonInSlot: null !== ax
+           }),
+           onClick: yx,
+           children: (0, hx.jsx)(Tx.k, {
+             className: "EverythingMenuCloseButton"
+           })
+         });
+         return (0, hx.jsx)(nB.b, {
+           showing: Fx,
+           globallyUniqueKey: "EverythingMenu",
+ ... (6 more added lines; see GitHub link above)
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22366-L22377` → after: `L13111-L13121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13111-L13121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13111-L13121) · [Before (L22366-L22377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22366-L22377)

```diff
-             ref: fr,
-             children: [(0, Xr.jsxs)("div", {
-               className: "InGameHeader",
-               children: [(0, Xr.jsxs)("div", {
-                 className: "InGameHeaderLogo",
-                 onMouseDown: rr => {
-                   rr.stopPropagation(), rr.preventDefault()
-                 },
-                 onClick: () => {
-                   Kr.d.set({
-                     openEverythingMenuName: Tr.o.SETTINGS
-                   })
+             show: kx,
+             children: (0, hx.jsx)(wB.b, {
+               close: yx,
+               togglePointerLock: !1,
+               closeClassnameList: null !== ax ? pc : void 0,
+               closeOnPressBackground: Pc,
+               children: (0, hx.jsxs)("div", {
+                 className: "EverythingMenu",
+                 ref: mx,
+                 style: {
+                   "--everythingMenuBodyBackgroundOpacity": ex ? "1" : "0.85"
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22379-L22412` → after: `L13123-L13261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13123-L13261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13123-L13261) · [Before (L22379-L22412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22379-L22412)

```diff
-                 children: [(0, Xr.jsx)(Md.d, {
-                   showFace: !0,
-                   loading: !1
-                 }), "bloxd.io"]
-               }), (0, Xr.jsx)("div", {
-                 className: "InGameHeaderSpacer"
-               }), (0, Xr.jsxs)("div", {
-                 className: "InGameHeaderGameName",
-                 children: [null === pr && (0, Xr.jsx)(Md.d, {}), null !== pr && (0, Xr.jsxs)(Xr.Fragment, {
-                   children: [pr, Cr && ` ${Cr}`]
-                 })]
-               }), (0, Xr.jsx)("div", {
-                 className: "InGameHeaderSpacer"
-               }), (0, Xr.jsx)("div", {
-                 className: "InGameHeaderLobbyName",
-                 children: zr
- ... (18 more removed lines; see GitHub link above)
+                 children: [!(0, Fc.p)(Hx) && (0, hx.jsxs)("div", {
+                   className: "EverythingMenuTabList",
+                   children: [(0, hx.jsxs)("div", {
+                     className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
+                     children: [Ux && (0, hx.jsx)(Tx.c, {
+                       className: "EverythingMenuBackButton",
+                       padDestructive: !0,
+                       onClick: Ux.onClick,
+                       children: Ux.text
+                     }), (0, hx.jsx)(ph.h, {}), Fx && Px && (0, hx.jsx)("div", {
+                       ...Qx,
+                       className: "EverythingMenuWallet",
+                       title: xx("homePage:getPremiumCurrency"),
+                       onClick: () => {
+                         (0, kE.t)({
+                           mode: "self",
+ ... (123 more added lines; see GitHub link above)
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22414` → after: `L13263-L13269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13263-L13269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13263-L13269) · [Before (L22414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22414)

```diff
-                     isLoading: null === lr
+                     sizeInfo: {
+                       parentRef: Ax
+                     },
+                     showing: Fx && Xx,
+                     verticalAlign: "center",
+                     horizontalAlign: qx ? "end" : "center",
+                     noFillShowBloxdAdProbability: 1
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22416-L22462` → after: `L13271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13271) · [Before (L22416-L22462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22416-L22462)

```diff
-                 })
-               }), (0, Xr.jsx)(sB, {})]
-             }), (0, Xr.jsx)(XB, {
-               show: mr.showFPS,
-               asText: Vr
-             }), !nr && mr.showCoordinates && (0, Xr.jsx)(EB, {}), !nr && mr.showChunkCoordinates && (0, Xr.jsx)(BB, {}), (0, Xr.jsx)(TB, {})]
-           }), (0, Xr.jsx)("div", {
-             className: "TopLeftElements",
-             "data-holds-camera-keeper": "",
-             children: (0, Xr.jsx)("div", {
-               className: "InGameHeaderAndChat",
-               "data-holds-camera-keeper": "",
-               children: Wr && (0, Xr.jsx)(Wm, {})
-             })
-           })]
-         })
- ... (31 more removed lines; see GitHub link above)
+                 })]
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22464` → after: `L13273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13273) · [Before (L22464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22464)

```diff
-             })]
+             })
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22466` → after: `L13275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13275) · [Before (L22466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22466)

```diff
-         }) : null
+         })
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22469` → after: `L13278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13278) · [Before (L22469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22469)

```diff
-   40797: (rr, Wr, or) => {
+   37581: (xx, Ex, Hx) => {
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22471` → after: `L13280-L13281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13280-L13281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13280-L13281) · [Before (L22471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22471)

```diff
-       d: () => ar
+       d: () => jx,
+       g: () => Sx
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22473-L22478` → after: `L13283-L13285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13283-L13285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13283-L13285) · [Before (L22473-L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22473-L22478)

```diff
-     var mr = or(68),
-       xr = or(40804),
-       Vr = or(2286),
-       Zr = or(682),
-       dr = or(25),
-       Rr = or(1247),
+     Hx(37583);
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22480-L22540` → after: `L13287-L13295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13287-L13295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13287-L13295) · [Before (L22480-L22540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22480-L22540)

```diff
-       Xr = or(40319),
-       nr = or(4503),
-       Sr = or(5006),
-       Er = or(4520),
-       Br = or(4507),
-       Nr = or(5933),
-       Ur = or(40321),
-       zr = or(20),
-       Dr = or(2381),
-       pr = or(3880),
-       Kr = or(400),
-       Lr = or(7112),
-       lr = or(2376),
-       Qr = or(103),
-       Fr = or(1425);
-     const ar = (0, mr.memo)((function() {
- ... (45 more removed lines; see GitHub link above)
+       Bx = Hx(1391),
+       ox = Hx(1475),
+       fx = Hx(1772),
+       cx = Hx(4338),
+       Tx = Hx(1700),
+       px = Hx(3992),
+       hx = Hx(4634),
+       Px = Hx(2982),
+       Zx = Hx(1482);
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22542-L22599` → after: `L13297-L13311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13297-L13311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13297-L13311) · [Before (L22542-L22599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22542-L22599)

```diff
-             function zr(rr, or) {
-               if (gr[rr] && void 0 !== gr[rr][or]) {
-                 if ("name" === or) {
-                   const {
-                     name: mr,
-                     cosmetics: xr
-                   } = Wr.byId[rr];
-                   return (0, Fr.jsxs)("div", {
-                     className: "PlayerPfpAndName",
-                     children: [xr && (0, Fr.jsx)(pr.e, {
-                       cosmetics: xr
-                     }), " ", (0, Fr.jsx)(Vr.d, {
-                       text: gr[rr][or],
-                       friendBadgeFor: (0, Dr.f)(mr, dr) ? mr : void 0
-                     })]
-                   })
- ... (42 more removed lines; see GitHub link above)
+     function jx(xx) {
+       let {
+         endsAt: Ex,
+         className: Hx,
+         children: Kx
+       } = xx;
+       return (0, Zx.jsxs)(ox.b, {
+         level: 2,
+         as: "span",
+         className: vx()("NewPlayerDealClock", Hx),
+         children: [(0, Zx.jsx)(Tx.c, {
+           name: "hourglass"
+         }), (0, Zx.jsx)(cx.g, {
+           toTime: Ex
+         }), Kx]
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22601` → after: `L13313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13313) · [Before (L22601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22601)

```diff
-     }));
+     }
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22605-L22611` → after: `L13317-L13322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13317-L13322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13317-L13322) · [Before (L22605-L22611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22605-L22611)

```diff
-         playerId: Wr,
-         playerName: or,
-         isOtherPlayer: xr,
-         opensProfileCard: Vr,
-         lobbyLeaderboardInfo: Zr,
-         getPlayerValue: Rr,
-         playerColors: Dr
+         offered: Ex,
+         needsLogin: Hx,
+         busy: Kx,
+         highlight: rx,
+         lit: cx,
+         onBuy: Tx
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22613-L22665` → after: `L13324-L13359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13324-L13359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13324-L13359) · [Before (L22613-L22665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22613-L22665)

```diff
-       const pr = (0, mr.useRef)(null);
-       (0, mr.useEffect)((() => () => {
-         nr.c.closeIfOwner(pr)
-       }), []);
-       const Kr = {
-           icon: "flag",
-           text: "Report",
-           onClick: () => {
-             dr.l.Un("OpenReportMenu", {
-               playerEId: Wr,
-               playerName: or,
-               LZ: null,
-               serverChatMsgId: null
-             })
-           }
-         },
- ... (37 more removed lines; see GitHub link above)
+       const {
+         t: jx
+       } = (0, Bx.J)(), {
+         pack: Yx
+       } = Ex, Sx = (0, hx.f)(Ex.package), dx = jx("newPlayerDeal:split", {
+         usual: Yx.usualGems.toLocaleString(),
+         bonus: (Yx.gems - Yx.usualGems).toLocaleString()
+       });
+       return (0, Zx.jsxs)(ox.b, {
+         level: 2,
+         className: vx()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: rx
+         }),
+         children: [(0, Zx.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [cx && (0, Zx.jsxs)("span", {
+ ... (20 more added lines; see GitHub link above)
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22667-L22674` → after: `L13361-L13385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13361-L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13361-L13385) · [Before (L22667-L22674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22667-L22674)

```diff
-         }, rr))), xr && !Vr && (0, Fr.jsx)(Xr.d, {
-           className: "LobbyLeaderboardRowFloatingActions",
-           triggerElementRef: pr,
-           options: [{
-             icon: Kr.icon,
-             text: Kr.text,
-             onPointerDown: Kr.onClick
-           }, ...null === or || Qr.featureFlags.useSocialFeatures ? [] : (0, Nr.d)(null, or)]
+         }), (0, Zx.jsxs)("div", {
+           className: "NewPlayerDealPackText",
+           children: [(0, Zx.jsx)(px.c, {
+             className: "NewPlayerDealPackAmount",
+             amount: Yx.gems
+           }), cx && (0, Zx.jsx)(ox.b, {
+             level: 2,
+             as: "span",
+             className: "NewPlayerDealSplit",
+             children: dx
+           }), !cx && (0, Zx.jsx)("span", {
+             className: "NewPlayerDealSplit",
+             children: dx
+           })]
+         }), (0, Zx.jsx)(fx.m, {
+           className: "NewPlayerDealBuy",
+ ... (9 more added lines; see GitHub link above)
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22715-L22782` → after: `L13391-L13426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13391-L13426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13391-L13426) · [Before (L22715-L22782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22715-L22782)

```diff
-       return {
-         kind: "act",
-         icon: "gavel",
-         text: "lobbyManageEntry:ban",
-         destructive: !0,
-         confirm: "lobbyManageEntry:banConfirm",
-         analyticsClick: {
-           id: "lobby_manage.ban",
-           value: "profile_card"
-         },
-         run: Rr({
-           type: "ban",
-           name: rr
-         }, (() => function(rr) {
-           return {
-             kind: "act",
- ... (52 more removed lines; see GitHub link above)
+       let {
+         view: Ex,
+         needsLogin: Hx,
+         busy: rx,
+         highlight: fx,
+         lit: cx = !1,
+         limitBelow: Tx = !0,
+         onBuy: px
+       } = xx;
+       const {
+         t: hx
+       } = (0, Bx.J)();
+       return (0, Zx.jsxs)("div", {
+         className: vx()("NewPlayerDealPacks", Ex.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [Ex.packs.map(((xx, Ex) => (0, Zx.jsxs)(Kx.Fragment, {
+           children: [Ex > 0 && (0, Zx.jsx)("div", {
+ ... (20 more added lines; see GitHub link above)
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22784-L22790` → after: `L13428-L13429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13428-L13429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13428-L13429) · [Before (L22784-L22790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22784-L22790)

```diff
-         }
-       }), or
-     }
- 
-     function nr(rr) {
-       var Wr;
-       return Xr(null !== (Wr = mr.c.get("lobbyManage")) && void 0 !== Wr ? Wr : null, rr)
+         })]
+       })
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22793` → after: `L13432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13432) · [Before (L22793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22793)

```diff
-   40505: (rr, Wr, or) => {
+   37590: (xx, Ex, Hx) => {
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22795-L22798` → after: `L13434-L13435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13434-L13435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13434-L13435) · [Before (L22795-L22798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22795-L22798)

```diff
-       e: () => Kr,
-       h: () => Lr,
-       i: () => Qr,
-       l: () => pr
+       d: () => Rx,
+       g: () => Ax
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22800-L22826` → after: `L13437-L13455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13437-L13455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13437-L13455) · [Before (L22800-L22826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22800-L22826)

```diff
-     var mr = or(1247),
-       xr = or.n(mr),
-       Vr = or(1329),
-       Zr = or(2376),
-       dr = or(1644),
-       Rr = or(3880),
-       gr = or(2286),
-       Xr = or(40499),
-       nr = or(40511),
-       Sr = or(7040);
-     const Er = 3,
-       Br = zr((0, Sr.b)("#35436e"));
- 
-     function Nr(rr) {
-       const Wr = (0, Sr.b)(rr);
-       if (Ur(Wr)) return rr;
- ... (11 more removed lines; see GitHub link above)
+     Hx(37583);
+     var Kx = Hx(4414),
+       rx = Hx(1811),
+       vx = Hx(4404),
+       Bx = Hx(4459),
+       ox = Hx(4486),
+       fx = Hx(4428),
+       cx = Hx(1391),
+       Tx = Hx(1662),
+       px = Hx(1326),
+       hx = Hx(1772),
+       Px = Hx(1700),
+       Zx = Hx(3992),
+       jx = Hx(4353),
+       Yx = Hx(4311),
+       Sx = Hx(4316),
+ ... (3 more added lines; see GitHub link above)
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22828-L22833` → after: `L13457-L13461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13457-L13461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13457-L13461) · [Before (L22828-L22833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22828-L22833)

```diff
-     function zr(rr) {
-       const [Wr, or, mr] = rr.map((rr => {
-         const Wr = rr / 255;
-         return Wr <= .03928 ? Wr / 12.92 : ((Wr + .055) / 1.055) ** 2.4
-       }));
-       return .2126 * Wr + .7152 * or + .0722 * mr
+     function ax(xx, Ex) {
+       null !== xx && (0, Yx.q)(xx) || ((0, rx.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${Ex.pack.packageId}`
+       }), null !== xx && (0, Yx.x)(xx), Rx(Ex.pack.gems))
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22838-L22851` → after: `L13465-L13471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13465-L13471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13465-L13471) · [Before (L22838-L22851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22838-L22851)

```diff
-       var Wr;
-       let {
-         Cn: or,
-         group: mr
-       } = rr;
-       const xr = null === (Wr = or.teamLabels) || void 0 === Wr ? void 0 : Wr[mr.team];
-       return (0, Dr.jsxs)("span", {
-         className: "PostMatchTeamName SmallTextBold",
-         style: {
-           "--teamColour": null === mr.colour ? void 0 : Nr(mr.colour)
-         },
-         children: [void 0 !== xr && (0, Dr.jsx)(gr.d, {
-           text: xr
-         }), void 0 === xr && mr.team]
+       Tx.NotificationProvider.showCustomPopup({
+         body: Ex => (0, Gx.jsx)(tx, {
+           gems: xx,
+           close: Ex
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22857` → after: `L13477-L13478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13477-L13478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13477-L13478) · [Before (L22857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22857)

```diff
-         row: Wr
+         gems: Ex,
+         close: Hx
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22861-L22865` → after: `L13482-L13499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13482-L13499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13482-L13499) · [Before (L22861-L22865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22861-L22865)

```diff
-       } = (0, Vr.v)();
-       return Wr.isMvp || Wr.isSvp ? (0, Dr.jsx)("span", {
-         className: xr()("PostMatchTag", Wr.isMvp ? "Tag-mvp" : "Tag-svp"),
-         children: or(Wr.isMvp ? "postMatch:mvp" : "postMatch:svp")
-       }) : null
+       } = (0, cx.J)();
+       return (0, Gx.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, Gx.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, Gx.jsx)(Px.c, {
+             name: "circle-check"
+           }), (0, Gx.jsx)(Zx.c, {
+             amount: Ex
+           }), (0, Gx.jsx)("span", {
+             children: Kx("newPlayerDeal:added")
+           })]
+         }), (0, Gx.jsx)(hx.m, {
+           className: "NewPlayerDealAddedOk",
+           onClick: Hx,
+           children: Kx("general:ok")
+ ... (2 more added lines; see GitHub link above)
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22869-L22871` → after: `L13503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13503) · [Before (L22869-L22871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22869-L22871)

```diff
-       let {
-         row: Wr
-       } = rr;
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22873-L22878` → after: `L13505-L13552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13505-L13552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13505-L13552) · [Before (L22873-L22878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22873-L22878)

```diff
-         t: or
-       } = (0, Vr.v)();
-       return !0 !== Wr.left ? null : (0, Dr.jsx)("span", {
-         className: "PostMatchTag Tag-left",
-         children: or("postMatch:left")
-       })
+         userContext: Hx
+       } = (0, px.c)(), rx = (xx, Hx) => {
+         Ex(), (0, vx.b)(xx, Hx, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: ox,
+         notice: cx,
+         buy: Tx
+       } = (0, Bx.c)(rx), hx = (0, fx.usePageBillingEligible)(Hx), Px = (0, Sx.n)(), Zx = null === Px ? !hx : Px.guest && !Hx.isLoggedIn();
+       return {
+         purchaseUnderWay: ox,
+         notice: cx,
+         needsLogin: Zx,
+         buyPack: function(Ex, vx) {
+           (0, Yx.H)("new_player_deal.buy", (0, dx.b)(Ex.arm, xx, vx.pack.packageId)), null === Px ? Tx(function(xx) {
+ ... (32 more added lines; see GitHub link above)
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22880` → after: `L13554-L13567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13554-L13567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13554-L13567) · [Before (L22880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22880)

```diff
-     const lr = 6;
+   },
+   7273: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => hx
+     });
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(1700),
+       Bx = Hx(1781),
+       ox = Hx(4761),
+       fx = Hx(799),
+       cx = Hx(4718),
+       Tx = Hx(6012),
+       px = Hx(1482);
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22884` → after: `L13571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13571) · [Before (L22884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22884)

```diff
-         view: Wr
+         game: Ex
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22886-L22913` → after: `L13573-L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13573-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13573-L13594) · [Before (L22886-L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22886-L22913)

```diff
-       const or = Wr.groups.flatMap((rr => {
-         if (Wr.Cn.teams || rr.rows.length <= lr) return [{
-           key: rr.team,
-           group: rr
-         }];
-         const or = Math.ceil(rr.rows.length / 2);
-         return [{
-           key: `${rr.team}-1`,
-           group: {
-             ...rr,
-             rows: rr.rows.slice(0, or)
-           }
-         }, {
-           key: `${rr.team}-2`,
-           group: {
-             ...rr,
- ... (12 more removed lines; see GitHub link above)
+       const Hx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Kx = (0, cx.g)(Ex, Hx),
+         hx = (0, ox.g)(Kx),
+         Px = void 0 !== hx.blurhash;
+       return (0, px.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [hx.isLoading && !Px && (0, px.jsx)(Bx.d, {
+           loaderType: "Secondary"
+         }), !hx.failed && (null !== hx.src || Px) && (0, px.jsx)("div", {
+           className: rx()("SchematicImage", Tx.f, {
+             SchematicImageFadeIn: hx.fadeIn && !Px
+           }),
+           style: (0, Tx.d)(hx),
+           children: (0, px.jsx)(Tx.b, {
+             image: hx
+           })
+ ... (6 more added lines; see GitHub link above)
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22920-L22921` → after: `L13618-L13622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13618-L13622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13618-L13622) · [Before (L22920-L22921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22920-L22921)

```diff
-         view: or,
-         group: mr
+         folderName: Ex,
+         onTexturePackUpdated: rx,
+         disabled: Yx = !1,
+         maxFileSizeMb: Sx,
+         packOwner: dx
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22925-L22950` → after: `L13626-L13711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13626-L13711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13626-L13711) · [Before (L22925-L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22925-L22950)

```diff
-       } = (0, Vr.v)(), Sr = (0, Zr.j)("players"), {
-         columns: Er
-       } = or.Cn, Br = !or.Cn.teams;
-       return (0, Dr.jsxs)("table", {
-         className: xr()("PostMatchTable", {
-           Won: mr.won
-         }),
-         style: {
-           "--teamColour": null !== (Wr = mr.colour) && void 0 !== Wr ? Wr : void 0
-         },
-         children: [(0, Dr.jsx)("thead", {
-           children: (0, Dr.jsxs)("tr", {
-             children: [(0, Dr.jsxs)("th", {
-               className: "PostMatchTableName",
-               children: [Br && gr("postMatch:player"), !Br && (0, Dr.jsxs)("span", {
-                 className: "PostMatchTableTeam",
- ... (10 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), [ux, ax] = (0, Kx.useState)(!1), [Rx, tx] = (0, Kx.useState)(null), [Ax, bx] = (0, Kx.useState)(null), Qx = (0, Kx.useRef)(null);
+       async function nx(xx) {
+         ax(!0);
+         try {
+           const Ex = await (0, cx.o)(xx);
+           if ("customGame" === dx && (0, Tx.i)(Ex)) return void tx(Gx(Tx.e));
+           if (void 0 !== Sx) {
+             const xx = JSON.stringify(Ex).length / 1048576;
+             if (xx > Sx) return void tx(Gx("customTexturePack:packTooBig", {
+               size: xx.toFixed(1),
+               max: Sx
+             }))
+           }
+           tx(null), bx(null), rx(Ex), Qx.current = Ex,
+             function(xx, Ex) {
+               const Kx = xx.modelOverrides;
+ ... (70 more added lines; see GitHub link above)
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22952-L22991` → after: `L13713-L13733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13713-L13733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13713-L13733) · [Before (L22952-L22991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22952-L22991)

```diff
-             }, rr.key)))]
-           })
-         }), (0, Dr.jsx)("tbody", {
-           children: mr.rows.map((rr => {
-             const Wr = (0, Xr.o)(rr, Sr.byId);
-             return (0, Dr.jsxs)("tr", {
-               className: xr()({
-                 IsLocal: rr.isLocal,
-                 Won: rr.won,
-                 Left: !0 === rr.left
-               }),
-               children: [(0, Dr.jsx)("td", {
-                 className: "PostMatchTableName",
-                 children: (0, Dr.jsxs)("div", {
-                   className: "PostMatchTablePlayer",
-                   children: [Br && (0, Dr.jsx)("span", {
- ... (24 more removed lines; see GitHub link above)
+             }), (0, jx.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions Active",
+               children: Ex
+             })]
+           }), !ux && (Fx || !Ex) && (0, jx.jsxs)(jx.Fragment, {
+             children: [(0, jx.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, jx.jsx)(px.c, {
+                 name: "up-from-bracket"
+               })
+             }), (0, jx.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions",
+               children: Gx((0, Zx.i)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+             })]
+           }), !ux && (0, jx.jsx)(Zx.e, {
+             disabled: Yx,
+ ... (5 more added lines; see GitHub link above)
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22996` → after: `L13738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13738) · [Before (L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22996)

```diff
-   40511: (rr, Wr, or) => {
+   7402: (xx, Ex, Hx) => {
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L22998` → after: `L13740-L13741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13740-L13741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13740-L13741) · [Before (L22998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L22998)

```diff
-       e: () => Rr
+       e: () => Tx,
+       i: () => cx
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23000-L23003` → after: `L13743-L13748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13743-L13748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13743-L13748) · [Before (L23000-L23003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23000-L23003)

```diff
-     var mr = or(1644),
-       xr = or(2439),
-       Vr = or(2286),
-       Zr = or(1425);
+     var Kx = Hx(76),
+       rx = Hx(1772),
+       vx = Hx(1391),
+       Bx = Hx(113),
+       ox = Hx(5569),
+       fx = Hx(1482);
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23005-L23019` → after: `L13750-L13751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13750-L13751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13750-L13751) · [Before (L23005-L23019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23005-L23019)

```diff
-     function dr(rr) {
-       let {
-         column: Wr
-       } = rr;
-       const or = Wr.icon;
-       return void 0 === or ? null : "item" in or ? (0, Zr.jsx)("span", {
-         className: "PostMatchStatIcon PostMatchItemIcon",
-         children: (0, Zr.jsx)(xr.b, {
-           itemName: or.item,
-           amount: 0
-         })
-       }) : (0, Zr.jsx)(mr.e, {
-         className: "PostMatchStatIcon",
-         name: or.icon
-       })
+     function cx() {
+       return !(0, Bx.isMobile)()
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23024` → after: `L13756-L13758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13756-L13758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13756-L13758) · [Before (L23024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23024)

```diff
-         column: Wr
+         disabled: Ex,
+         openFolderPicker: Hx,
+         onFiles: Bx
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23026-L23034` → after: `L13760-L13784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13760-L13784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13760-L13784) · [Before (L23026-L23034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23026-L23034)

```diff
-       return (0, Zr.jsxs)("span", {
-         className: "PostMatchStatLabel",
-         children: [(0, Zr.jsx)(dr, {
-           column: Wr
-         }), (0, Zr.jsx)("span", {
-           className: "PostMatchStatName",
-           children: (0, Zr.jsx)(Vr.d, {
-             text: Wr.label
-           })
+       const {
+         t: Tx
+       } = (0, vx.J)(), px = (0, Kx.useRef)(null);
+       return (0, fx.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, fx.jsx)("input", {
+           ref: px,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(xx) {
+             const Ex = Array.from(xx.target.files);
+             xx.target.value = "", Bx(Ex)
+           }
+         }), cx() && (0, fx.jsx)(rx.f, {
+ ... (9 more added lines; see GitHub link above)
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23039` → after: `L13789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13789) · [Before (L23039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23039)

```diff
-   40499: (rr, Wr, or) => {
+   7387: (xx, Ex, Hx) => {
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23042-L23046` → after: `L13792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13792) · [Before (L23042-L23046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23042-L23046)

```diff
-       f: () => dr,
-       j: () => gr,
-       n: () => Xr,
-       o: () => Sr,
-       p: () => Zr
+       g: () => Yx
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23048-L23050` → after: `L13794-L13805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13794-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13794-L13805) · [Before (L23048-L23050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23048-L23050)

```diff
-     var mr = or(423),
-       xr = or(6422);
-     const Vr = 4;
+     var Kx = Hx(5616),
+       rx = Hx(2801),
+       vx = Hx(76),
+       Bx = Hx(1311),
+       ox = Hx.n(Bx),
+       fx = Hx(1475),
+       cx = Hx(1781),
+       Tx = Hx(5607),
+       px = Hx(1662),
+       hx = Hx(7393),
+       Px = Hx(7407),
+       Zx = Hx(1482);
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23052-L23053` → after: `L13807-L13856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13807-L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13807-L13856) · [Before (L23052-L23053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23052-L23053)

```diff
-     function Zr(rr) {
-       return Math.min(rr.winners.length, Vr)
+     function jx() {
+       var xx;
+       const [, Ex] = (0, vx.useReducer)((xx => xx + 1), 0);
+ 
+       function Hx(xx) {
+         Tx.d.setFromJson(xx, "player");
+         const Hx = Tx.d.saveTexturePack(),
+           Kx = Tx.d.toJson();
+         Hx.then((xx => {
+           xx && (0, Px.c)(Kx)
+         })), Ex()
+       }
+       async function Bx(xx) {
+         if (Tx.d.getId() !== xx.metaData.id) {
+           if (Tx.d.getId() === rx.l.CUSTOM && Tx.d.getFromFolderName()) {
+             const xx = px.NotificationProvider.showPromptPopup({
+ ... (34 more added lines; see GitHub link above)
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23056-L23060` → after: `L13859-L13868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13859-L13868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13859-L13868) · [Before (L23056-L23060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23056-L23060)

```diff
-     function dr(rr, Wr) {
-       var or;
-       const xr = new Set(rr.winnerIndices),
-         Vr = new Set(rr.svpIndices),
-         Zr = rr.players.map(((or, Zr) => {
+     function Yx(xx) {
+       let {
+         id: Ex,
+         isSelected: Hx,
+         setSelected: Bx,
+         disabled: Tx = !1
+       } = xx;
+       const [px, hx] = (0, vx.useState)(!0), [Px, jx] = (0, vx.useState)(""), [Yx, Sx] = (0, vx.useState)(""), [dx, Gx] = (0, vx.useState)(""), ux = (0, vx.useRef)({});
+       return (0, vx.useEffect)((() => {
+         (0, Kx.m)(Ex).then((xx => {
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23062-L23084` → after: `L13870-L13889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13870-L13889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13870-L13889) · [Before (L23062-L23084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23062-L23084)

```diff
-           return {
-             ...or,
-             index: Zr,
-             isLocal: null !== Wr && or.id === Wr,
-             won: xr.has(Zr),
-             isMvp: rr.mvpIndex === Zr,
-             isSvp: Vr.has(Zr),
-             colour: rr.teams && null !== or.team && null !== (dr = (0, mr.wb)(or.team)) && void 0 !== dr ? dr : null
-           }
-         })),
-         dr = null !== (or = Zr.find((rr => rr.isLocal))) && void 0 !== or ? or : null,
-         gr = rr.teams ? function(rr) {
-           const Wr = new Map;
-           for (const mr of rr) {
-             var or;
-             const rr = null !== (or = mr.team) && void 0 !== or ? or : "";
- ... (7 more removed lines; see GitHub link above)
+           xx && (ux.current = xx, hx(!1), jx(ux.current.metaData.name), Sx(ux.current.metaData.author), Gx(null !== (Ex = ux.current.metaData.previewImage) && void 0 !== Ex ? Ex : ""))
+         })).catch((xx => {
+           console.warn(`Failed to fetch texture pack ${Ex}`, xx)
+         }))
+       }), [Ex]), (0, Zx.jsxs)(fx.b, {
+         level: 3,
+         "data-pad-focusable": !0,
+         "aria-disabled": Tx || void 0,
+         className: ox()("TexturePack", {
+           Selected: Hx,
+           Custom: Ex === rx.l.CUSTOM,
+           Disabled: Tx
+         }),
+         onClick: () => {
+           px || Tx || Bx(ux.current)
+         },
+ ... (4 more added lines; see GitHub link above)
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23086-L23102` → after: `L13891-L13901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13891-L13901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13891-L13901) · [Before (L23086-L23102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23086-L23102)

```diff
-           return [...Wr.values()]
-         }(Zr) : [{
-           team: "",
-           colour: null,
-           won: !1,
-           rows: Zr
-         }];
-       return {
-         Cn: rr,
-         result: Rr(rr, dr),
-         rows: Zr,
-         local: dr,
-         groups: gr,
-         winners: Zr.filter((rr => rr.won && !0 !== rr.left)),
-         winningGroup: rr.teams ? gr.find((rr => rr.won)) : void 0,
-         advanced: Er(rr, Zr)
- ... (1 more removed lines; see GitHub link above)
+         }), px && (0, Zx.jsx)("div", {
+           className: "TexturePackName",
+           children: (0, Zx.jsx)(cx.d, {})
+         }), !px && Px && (0, Zx.jsx)("div", {
+           className: "TexturePackName",
+           children: Px
+         }), !px && Yx && (0, Zx.jsx)("div", {
+           className: "TexturePackAuthor",
+           children: Yx
+         })]
+       })
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23106-L23115` → after: `L13914-L13917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13914-L13917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13914-L13917) · [Before (L23106-L23115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23106-L23115)

```diff
-       switch (rr.outcome) {
-         case "coop":
-           return "coop";
-         case "draw":
-           return "draw";
-         case "noWinner":
-           return "over";
-         case "teamWin":
-           return null === Wr ? "over" : Wr.won ? "victory" : "defeat"
-       }
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Kx = {};
+       for (const rx in Hx) Kx[rx] = `\0${rx}\0`;
+       return xx(Ex, Kx).replace(/\0(\w+)\0/g, ((xx, Ex) => Hx[Ex]))
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23119` → after: `L13921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13921) · [Before (L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23119)

```diff
-       return rr.players.some((rr => null !== rr.place))
+       return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23123-L23124` → after: `L13925-L13928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13925-L13928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13925-L13928) · [Before (L23123-L23124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23123-L23124)

```diff
-       var Wr;
-       return null !== (Wr = rr.place) && void 0 !== Wr ? Wr : rr.index + 1
+       const Ex = new Map(xx.map((xx => [fx(xx).join("."), xx])));
+       if (0 === Ex.size) return [];
+       const Hx = Tx([...Ex.values()]);
+       return 0 === Hx[0].length ? [] : Hx
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23127-L23130` → after: `L13931-L13932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13931-L13932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13931-L13932) · [Before (L23127-L23130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23127-L23130)

```diff
-     function nr(rr, Wr) {
-       var or, mr;
-       const Vr = null === (or = Wr[rr.id]) || void 0 === or ? void 0 : or.cosmetics;
-       return Vr ? Object.entries((0, xr.j)(Vr)) : null !== (mr = rr.cosmetics) && void 0 !== mr ? mr : []
+     function fx(xx) {
+       return rx.map((Ex => Ex(xx)))
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23133-L23136` → after: `L13936-L13947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13936-L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13936-L13947) · [Before (L23133-L23136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23133-L23136)

```diff
-     function Sr(rr, Wr) {
-       var or;
-       const mr = null === (or = Wr[rr.id]) || void 0 === or ? void 0 : or.cosmetics;
-       return mr || (void 0 !== rr.cosmetics ? Object.fromEntries(rr.cosmetics) : void 0)
+     function Tx(xx) {
+       const Ex = rx.map((Ex => new Set(xx.map(Ex)))),
+         Hx = Ex.reduce(((xx, Ex) => xx * Ex.size), 1),
+         Kx = Ex.every(((xx, Ex) => 1 === xx.size || xx.size === cx[Ex]));
+       if (Hx === xx.length && Kx) return [rx.filter(((xx, Hx) => 1 === Ex[Hx].size)).map((Ex => Ex(xx[0])))];
+       let vx = null;
+       for (let Bx = 0; Bx < rx.length; Bx++) {
+         if (1 === Ex[Bx].size) continue;
+         const Hx = px(xx, rx[Bx]).flatMap(Tx);
+         (null === vx || Hx.length < vx.length) && (vx = Hx)
+       }
+       return vx
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23140-L23146` → after: `L13951-L13957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13951-L13957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13951-L13957) · [Before (L23140-L23146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23140-L23146)

```diff
-       return rr.advanced.map((rr => ({
-         ...rr,
-         columns: rr.columns.filter((rr => Wr.some((Wr => {
-           var or;
-           return 0 !== (null !== (or = Wr.stats[rr.key]) && void 0 !== or ? or : 0)
-         }))))
-       }))).filter((rr => rr.columns.length > 0))
+       const Hx = new Map;
+       for (const rx of xx) {
+         var Kx;
+         const xx = Ex(rx);
+         Hx.set(xx, [...null !== (Kx = Hx.get(xx)) && void 0 !== Kx ? Kx : [], rx])
+       }
+       return [...Hx.values()]
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23149` → after: `L13960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13960) · [Before (L23149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23149)

```diff
-   37077: (rr, Wr, or) => {
+   37489: (xx, Ex, Hx) => {
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23151-L23152` → after: `L13962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13962) · [Before (L23151-L23152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23151-L23152)

```diff
-       c: () => Xr,
-       g: () => Sr
+       c: () => hx
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23154-L23160` → after: `L13964-L13971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13964-L13971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13964-L13971) · [Before (L23154-L23160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23154-L23160)

```diff
-     var mr = or(68),
-       xr = or(1604),
-       Vr = or(1329),
-       Zr = or(1743),
-       dr = or(5832),
-       Rr = or(7127),
-       gr = or(1425);
+     var Kx = Hx(1475),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(1811),
+       ox = Hx(1803),
+       fx = Hx(2589),
+       cx = Hx(2395),
+       Tx = Hx(1482);
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23163-L23196` → after: `L13974-L13981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13974-L13981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13974-L13981) · [Before (L23163-L23196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23163-L23196)

```diff
-       let {
-         loading: Wr,
-         schematics: or,
-         onSchematicPicked: mr,
-         selectedSchematicIdList: xr = [],
-         disableAutoExport: Rr
-       } = rr;
-       const {
-         t: Xr
-       } = (0, Vr.v)();
-       return (0, gr.jsxs)("div", {
-         className: "SchematicList",
-         children: [Wr && (0, gr.jsx)(Zr.d, {}), !Wr && 0 === or.length && (0, gr.jsx)("div", {
-           className: "NoSchematicsText",
-           children: Xr("worldBuilder:noSavedSchematic")
-         }), !Wr && or.map((rr => (0, gr.jsx)(dr.e, {
- ... (18 more removed lines; see GitHub link above)
+       return Array.isArray(xx) ? xx.map((xx => "object" === typeof xx && "style" in xx && xx.style ? {
+         ...xx,
+         style: {
+           ...xx.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : xx)) : xx
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23201-L23236` → after: `L13987-L14015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR13987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L13987-L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L13987-L14015) · [Before (L23201-L23236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23201-L23236)

```diff
-         ownedSchematics: Wr,
-         currentWorldSchematicId: or,
-         onClose: xr
-       } = rr;
-       const {
-         t: Zr
-       } = (0, Vr.v)(), [dr, nr] = (0, mr.useState)(null);
-       return (0, gr.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === dr && (0, gr.jsxs)(gr.Fragment, {
-           children: [(0, gr.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: Zr("worldBuilder:schematicList")
-           }), (0, gr.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
-             children: Zr("worldBuilder:clickSchematicForOptions")
- ... (20 more removed lines; see GitHub link above)
+         title: rx,
+         buttonText: hx,
+         onClick: Px,
+         analyticsClick: Zx,
+         touchPressOn: jx,
+         compact: Yx = !1
+       } = xx;
+       return (0, Tx.jsxs)(Kx.b, {
+         level: 2,
+         className: vx()("ShopHyperOffer", {
+           Compact: Yx
+         }),
+         "data-pad-focusable": !0,
+         ...(0, Bx.getAnalyticsClickAttributes)(Zx),
+         ...jx ? (0, ox.f)(Px, jx) : {
+           onClick: Px
+ ... (13 more added lines; see GitHub link above)
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23243-L23245` → after: `L14065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14065) · [Before (L23243-L23245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23243-L23245)

```diff
-         ownedSchematics: Wr,
-         currentWorldSchematicId: or,
-         onClose: mr
+         platform: Ex
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23247-L23251` → after: `L14067-L14070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14067-L14070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14067-L14070) · [Before (L23247-L23251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23247-L23251)

```diff
-       xr.NotificationProvider.showCustomPopup({
-         body: rr => (0, gr.jsx)(nr, {
-           ownedSchematics: Wr,
-           currentWorldSchematicId: or,
-           onClose: rr
+       const Hx = "youtube" === Ex;
+       return (0, Px.jsxs)("span", {
+         className: rx()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: Hx
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23253-L23255` → after: `L14072-L14077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14072-L14077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14072-L14077) · [Before (L23253-L23255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23253-L23255)

```diff
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: mr,
-         unlockPointerKey: "schematicListPopup"
+         children: [Hx && (0, Px.jsx)(px.e, {
+           variant: "white"
+         }), !Hx && (0, Px.jsx)(ox.c, {
+           name: Zx[Ex].icon,
+           kit: "brands"
+         })]
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23283` → after: `L14081-L14088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14081-L14088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14081-L14088) · [Before (L23283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23283)

```diff
-     function Lr() {
+     function Yx(xx) {
+       let {
+         platform: Ex,
+         link: Hx,
+         editable: Kx,
+         userContext: rx,
+         onLinksUpdated: px
+       } = xx;
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23286` → after: `L14091-L14092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14091-L14092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14091-L14092) · [Before (L23286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23286)

```diff
-       } = (0, Sr.v)(), [Wr, or] = (0, Vr.useState)(!1), [Br, Lr] = (0, Vr.useState)(null), [Qr, Fr] = (0, Vr.useState)(1), [ar, Cr] = (0, Vr.useState)(!1), [Ar, fr] = (0, Vr.useState)(!1), wr = (0, Vr.useRef)(0), Or = (0, Vr.useRef)(!1), kr = (0, Vr.useRef)(!1), hr = (0, Vr.useRe … [truncated]
+       } = (0, Bx.J)(), Sx = Zx[Ex];
+       if (!Hx && !Kx) return null;
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23289-L23301` → after: `L14095-L14117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14095-L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14095-L14117) · [Before (L23289-L23301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23289-L23301)

```diff
-         const rr = null !== Br && void 0 !== Br ? Br : "Rested Speed";
-         gr.gameBridge.send("wakeUp", Ar ? rr : null), cr.current = null, or(!1), Lr(null), Fr(1), Cr(!1), fr(!1)
-       }
- 
-       function Gr() {
-         return !ar && (br(), !0)
-       }
-       return (0, xr.e)("PlayerPhysicsTypeUpdate", (rr => {
-         rr !== cr.current && (cr.current = rr, rr === Zr.q.SLEEPING ? (kr.current || (wr.current = gr.gameBridge.lookup("cameraZoom", null), kr.current = !0), Or.current = !0, gr.gameBridge.send("setCameraZoom", 3), or(!0), Fr(function() {
-           for (const rr of gr.gameBridge.lookup("blocksStandingOn", null)) {
-             if (Er.e.leafBeds.includes(rr)) return console.log(`Found leaf bed: ${rr}`), 1;
-             if (Er.e.woolBeds.includes(rr)) return console.log(`Found woold bed: ${rr}`), 2;
-             if (Er.e.strongBeds.includes(rr)) return console.log(`Found strong bed ${rr}`), 3
+         var xx;
+         if (!rx || !px) return;
+         Tx.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: Sx.name
+             }
+           },
+           prefixText: vx.D[Ex],
+           placeholderText: "playBloxd",
+           initialValue: null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.handle) && void 0 !== xx ? xx : "",
+           maxLength: 30,
+           submitText: "general:save",
+           secondaryButtonText: Hx ? "general:remove" : void 0
+         }).getResult().then((async xx => {
+ ... (7 more added lines; see GitHub link above)
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23303-L23319` → after: `L14119-L14129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14119-L14129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14119-L14129) · [Before (L23303-L23319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23303-L23319)

```diff
-           return 1
-         }())) : (kr.current = !1, or(!1), Lr(null), Fr(1)))
-       })), (0, Vr.useEffect)((() => () => {
-         (0, Rr.t)(Kr)
-       }), []), (0, Vr.useEffect)((() => {
-         Wr ? (0, Rr.u)(Kr) : ((0, Rr.t)(Kr), Or.current && (gr.gameBridge.send("setCameraZoom", wr.current), Or.current = !1))
-       }), [Wr]), (0, Dr.s)("overlay", hr, Gr, Wr), (0, pr.jsx)(mr.b, {
-         className: "SleepingOverlay",
-         "data-camera-keeper": "",
-         in: Wr,
-         timeout: 300,
-         nodeRef: hr,
-         unmountOnExit: !0,
-         children: (0, pr.jsx)("div", {
-           ref: hr,
-           onClick: rr => {
- ... (1 more removed lines; see GitHub link above)
+         }))
+       }
+       if (Hx) {
+         const xx = `@${Hx.handle}`;
+         return (0, Px.jsxs)(hx.b, {
+           as: "a",
+           level: 3,
+           interactive: !0,
+           className: "PlayerProfileSocialLink",
+           style: {
+             "--boxBackground": Sx.color
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23321-L23390` → after: `L14131-L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14131-L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14131-L14143) · [Before (L23321-L23390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23321-L23390)

```diff
-           children: (0, pr.jsxs)("div", {
-             className: "SleepingOverlayBody",
-             children: [(0, pr.jsx)("div", {
-               className: "SleepingOverlayPerkList",
-               children: dr.h.map((Wr => (0, pr.jsxs)(lr, {
-                 restedEffect: Wr,
-                 iX: Br,
-                 setChosenRestedEffect: Lr,
-                 children: [(0, pr.jsxs)("div", {
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, pr.jsx)(Xr.d, {
-                     text: [{
-                       icon: Wr
-                     }]
-                   }), dr.g[Wr].shortName]
-                 }), (0, pr.jsx)("div", {
- ... (54 more removed lines; see GitHub link above)
+           href: Hx.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, Px.jsxs)("div", {
+             className: "PlayerProfileSocialLinkMain",
+             children: [(0, Px.jsx)(jx, {
+               platform: Ex
+             }), (0, Px.jsx)("span", {
+               className: "PlayerProfileSocialLinkText",
+               children: (0, Px.jsx)("span", {
+                 className: "PlayerProfileSocialLinkName SmallTextBold",
+                 children: xx
+               })
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23392` → after: `L14145-L14164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14145-L14164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14145-L14164) · [Before (L23392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23392)

```diff
-           })
+           }), Kx && (0, Px.jsx)(hx.b, {
+             as: "button",
+             level: 3,
+             type: "button",
+             className: "PlayerProfileSocialLinkEditButton",
+             ...(0, fx.hb)({
+               stopPropagation: !0
+             }),
+             onClick: xx => {
+               xx.stopPropagation(), xx.preventDefault(), dx()
+             },
+             children: (0, Px.jsx)(ox.c, {
+               name: "pen-to-square"
+             })
+           }), !Kx && (0, Px.jsx)("span", {
+             className: "PlayerProfileSocialLinkArrow",
+ ... (4 more added lines; see GitHub link above)
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23396` → after: `L14201-L14202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14201-L14202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14201-L14202) · [Before (L23396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23396)

```diff
-     const lr = (0, Vr.memo)((function(rr) {
+ 
+     function Sx(xx) {
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23398-L23401` → after: `L14204-L14207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14204-L14207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14204-L14207) · [Before (L23398-L23401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23398-L23401)

```diff
-         children: Wr,
-         restedEffect: or,
-         iX: mr,
-         setChosenRestedEffect: xr
+         socialLinks: Ex,
+         editable: Hx = !1,
+         userContext: Kx,
+         onLinksUpdated: rx
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23403-L23412` → after: `L14209-L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14209-L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14209-L14223) · [Before (L23403-L23412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23403-L23412)

```diff
-       return or === mr ? (0, pr.jsx)(nr.n, {
-         onClick: rr => {
-           rr.stopPropagation()
-         },
-         children: Wr
-       }) : (0, pr.jsx)(nr.g, {
-         onClick: rr => {
-           xr(or), rr.stopPropagation()
-         },
-         children: Wr
+       if (!Hx && 0 === Ex.length) return null;
+       const Bx = new Map(Ex.map((xx => [xx.platform, xx]))),
+         ox = Hx ? vx.z : Ex.map((xx => xx.platform));
+       return (0, Px.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
+         children: (0, Px.jsx)("div", {
+           className: "PlayerProfileSocialLinksList",
+           children: ox.map((xx => (0, Px.jsx)(Yx, {
+             platform: xx,
+             link: Bx.get(xx),
+             editable: Hx,
+             userContext: Kx,
+             onLinksUpdated: rx
+           }, xx)))
+         })
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23414` → after: `L14225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14225) · [Before (L23414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23414)

```diff
-     }))
+     }
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23416` → after: `L14227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14227) · [Before (L23416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23416)

```diff
-   40471: (rr, Wr, or) => {
+   37526: (xx, Ex, Hx) => {
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23418-L23424` → after: `L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14229) · [Before (L23418-L23424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23418-L23424)

```diff
-       e: () => Nr,
-       h: () => Br,
-       l: () => pr,
-       n: () => zr,
-       p: () => Dr,
-       r: () => Ur,
-       u: () => Er
+       c: () => Bx
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23426-L23427` → after: `L14231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14231) · [Before (L23426-L23427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23426-L23427)

```diff
-     var mr = or(68),
-       xr = or(1247),
+     var Kx = Hx(1311),
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23429-L23492` → after: `L14233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14233) · [Before (L23429-L23492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23429-L23492)

```diff
-       Zr = or(40463),
-       dr = or(25),
-       Rr = or(3911),
-       gr = or(1760),
-       Xr = or(5728),
-       nr = or(40479),
-       Sr = or(1425);
- 
-     function Er(rr, Wr) {
-       const or = (0, mr.useRef)(null);
-       return (0, mr.useLayoutEffect)((() => (Zr.l.set(rr, or.current, Wr), () => {
-         Zr.l.set(rr, null)
-       })), [rr, Wr]), or
-     }
-     const Br = {
-         Crouch: "C",
- ... (48 more removed lines; see GitHub link above)
+       vx = Hx(1482);
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23495-L23502` → after: `L14236-L14249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14236-L14249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14236-L14249) · [Before (L23495-L23502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23495-L23502)

```diff
-       const Wr = Wr => or => {
-         (0, gr.l)(or.currentTarget, Wr), rr(Wr, or.nativeEvent)
-       };
-       return {
-         onPointerDown: Wr(!0),
-         onPointerUp: Wr(!1),
-         onPointerCancel: Wr(!1)
-       }
+       let {
+         owned: Ex,
+         total: Hx
+       } = xx;
+       return Hx <= 1 ? null : (0, vx.jsx)("span", {
+         className: "TierPips",
+         children: Array.from({
+           length: Hx
+         }, ((xx, Hx) => (0, vx.jsx)("span", {
+           className: rx()("TierPip", {
+             Filled: Hx < Ex
+           })
+         }, Hx)))
+       })
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23505-L23528` → after: `L14259-L14266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14259-L14266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14259-L14266) · [Before (L23505-L23528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23505-L23528)

```diff
-     function Dr(rr, Wr) {
-       const or = (0, mr.useRef)(!1);
-       Ur(rr, or);
-       const xr = (0, mr.useRef)(null),
-         Vr = (Wr, mr) => {
-           Wr && or.current && (0, Rr.z)(rr, !1, mr), or.current = Wr, (0, Rr.z)(rr, Wr, mr)
-         },
-         Zr = () => {
-           or.current && (xr.current && (0, gr.l)(xr.current, !1), Vr(!1, {
-             isTrusted: !0,
-             timeStamp: performance.now()
-           }))
-         };
-       (0, mr.useEffect)((() => {
-         Wr || Zr()
-       }), [Wr]);
- ... (8 more removed lines; see GitHub link above)
+     function vx() {
+       const [xx, Ex] = (0, Kx.useState)(!1);
+       return (0, Kx.useLayoutEffect)((() => {
+         let xx = !0;
+         return (0, rx.d)().then((() => {
+           xx && Ex(!0)
+         })), () => {
+           xx = !1
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23530-L23539` → after: `L14268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14268) · [Before (L23530-L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23530-L23539)

```diff
-       }
-     }
- 
-     function pr(rr, Wr) {
-       return rr.filter((rr => null !== rr)).slice(0, Wr.length).map(((rr, or) => {
-         const xr = Wr[or];
-         return (0, Sr.jsx)(mr.Fragment, {
-           children: rr.render(xr)
-         }, `${rr.id}:${xr}`)
-       }))
+       }), []), xx
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23542` → after: `L14271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14271) · [Before (L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23542)

```diff
-   7112: (rr, Wr, or) => {
+   37602: (xx, Ex, Hx) => {
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23544` → after: `L14273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14273) · [Before (L23544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23544)

```diff
-       e: () => dr
+       d: () => Bx
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23546-L23572` → after: `L14275-L14316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14275-L14316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14275-L14316) · [Before (L23546-L23572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23546-L23572)

```diff
-     var mr = or(68),
-       xr = or(1247),
-       Vr = or.n(xr),
-       Zr = or(1425);
- 
-     function dr(rr) {
-       let {
-         columns: Wr,
-         rows: or,
-         getRowKey: xr,
-         renderRow: dr,
-         className: Rr
-       } = rr;
-       return (0, Zr.jsxs)("table", {
-         className: Vr()("Table", Rr),
-         children: [(0, Zr.jsx)("thead", {
- ... (11 more removed lines; see GitHub link above)
+     var Kx = Hx(2437),
+       rx = Hx(1834);
+     const vx = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(xx, Ex) {
+         xx !== this.userContext && this.sendHeld(), this.userContext = xx;
+         for (const [Kx, rx] of Ex) this.pending.set(Kx, rx);
+         if (null !== this.timer) return;
+         const Hx = this.lastSentAt + 1100 - Date.now();
+         Hx <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), Hx), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+ ... (26 more added lines; see GitHub link above)
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23575` → after: `L14319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14319) · [Before (L23575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23575)

```diff
-   40720: (rr, Wr, or) => {
+   37417: (xx, Ex, Hx) => {
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23579-L23580` → after: `L14322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14322) · [Before (L23579-L23580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23579-L23580)

```diff
-       g: () => Qr,
-       j: () => Br
+       f: () => Zx
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23582` → after: `L14324-L14325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14324-L14325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14324-L14325) · [Before (L23582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23582)

```diff
-     var mr = or(1247),
+     Hx(37426);
+     var Kx = Hx(1311),
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23584-L23592` → after: `L14327-L14328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14327-L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14327-L14328) · [Before (L23584-L23592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23584-L23592)

```diff
-       Vr = or(68),
-       Zr = or(79),
-       dr = or(1625),
-       Rr = or(1733),
-       gr = or(1618),
-       Xr = or(1407),
-       nr = or(1329),
-       Sr = or(40722),
-       Er = or(1425);
+       vx = Hx(76),
+       Bx = Hx(37414);
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23594-L23598` → after: `L14330-L14331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14330-L14331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14330-L14331) · [Before (L23594-L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23594-L23598)

```diff
-     function Br(rr) {
-       const [Wr, or] = (0, Vr.useState)((() => (0, Sr.s)(rr)));
-       return (0, Vr.useEffect)((() => (or((0, Sr.s)(rr)), (0, Sr.I)((() => {
-         or((0, Sr.s)(rr))
-       })))), [rr]), Wr
+     function ox(xx, Ex) {
+       return Math.max(1, Math.round(xx * Ex))
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23602` → after: `L14335-L14409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14335-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14335-L14409) · [Before (L23602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23602)

```diff
-       "function" === typeof rr ? rr(Wr) : rr && (rr.current = Wr)
+       const Hx = Ex * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
+         Kx = function(xx, Ex) {
+           if (xx.lines) return ox(xx.lineThickness, Ex) % 2;
+           if (xx.dot) return ox(xx.dotSize, Ex) % 2;
+           return cx(xx, Ex) % 2
+         }(xx, Ex),
+         rx = Tx(xx.lineThickness * Hx, Kx),
+         vx = ox(xx.lineLength, Hx),
+         Bx = Math.round(xx.gap * Hx),
+         fx = xx.outline > 0 ? ox(xx.outline, Hx) : 0,
+         hx = [];
+       if (xx.lines && (hx.push({
+           x: rx + Bx,
+           y: 0,
+           w: vx,
+           h: rx,
+ ... (59 more added lines; see GitHub link above)
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23605-L23612` → after: `L14412-L14413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14412-L14413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14412-L14413) · [Before (L23605-L23612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23605-L23612)

```diff
-     function Ur(rr) {
-       let {
-         tutorial: Wr,
-         step: or,
-         enabled: mr = !0
-       } = rr;
-       const xr = Br(Wr);
-       return mr && xr === or
+     function cx(xx, Ex) {
+       return Math.round(xx.circleRadius * Ex * 2 + ox(xx.circleThickness, Ex))
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23616-L23618` → after: `L14417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14417) · [Before (L23616-L23618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23616-L23618)

```diff
-       const or = (0, Sr.u)(rr),
-         mr = or.indexOf(Wr);
-       return !or.slice(mr + 1).some((Wr => (0, Sr.y)(rr, Wr)))
+       return Math.max(2 - Ex, 2 * Math.round((xx - Ex) / 2) + Ex)
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23621-L23636` → after: `L14420-L14428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14420-L14428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14420-L14428) · [Before (L23621-L23636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23621-L23636)

```diff
-     function Dr(rr, Wr, or, mr) {
-       let {
-         tutorial: xr,
-         step: Vr,
-         waitForClick: Zr = !1,
-         onPrevious: dr
-       } = rr;
-       const Rr = Wr && (0, Sr.x)(xr, Vr),
-         gr = Wr && !zr(xr, Vr),
-         nr = Zr ? mr : or;
-       let Er = null;
-       Rr ? Er = () => {
-         null === dr || void 0 === dr || dr(), (0, Sr.w)(xr, Vr)
-       } : gr && (Er = () => {
-         (0, Sr.o)(xr)
-       }), (0, Xr.s)("popup", null !== nr && void 0 !== nr ? nr : or, Er, Wr && null !== nr, null, Rr ? void 0 : "controller:menusSkipTutorial")
+     function px(xx, Ex, Hx) {
+       const Kx = 2 * Hx >= Ex - 1;
+       return {
+         x: xx,
+         y: xx,
+         size: Ex,
+         border: Math.min(Hx, Math.floor(Ex / 2)),
+         filled: Kx
+       }
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23639-L23677` → after: `L14433-L14434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14433-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14433-L14434) · [Before (L23639-L23677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23639-L23677)

```diff
-     function pr(rr) {
-       let {
-         tutorial: Wr,
-         step: or,
-         text: mr,
-         waitForClick: xr = !1,
-         onPrevious: Vr
-       } = rr;
-       const {
-         t: Zr
-       } = (0, nr.v)(), dr = zr(Wr, or);
-       return (0, Er.jsxs)(Er.Fragment, {
-         children: [(0, Er.jsx)("div", {
-           className: "TutorialStepText",
-           children: mr
-         }), (0, Er.jsxs)("div", {
- ... (23 more removed lines; see GitHub link above)
+     function Zx(xx, Ex) {
+       return xx && Ex ? `scale(${Px})` : "scale(1)"
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23682-L23723` → after: `L14438-L14441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14438-L14441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14438-L14441) · [Before (L23682-L23723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23682-L23723)

```diff
-       let {
-         rect: Wr,
-         margin: or
-       } = rr;
-       const mr = Math.max(0, Wr.top - or),
-         xr = Wr.bottom + or,
-         Vr = Math.max(0, Wr.left - or),
-         Zr = Wr.right + or;
-       return (0, Er.jsxs)(Er.Fragment, {
-         children: [(0, Er.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: mr
- ... (26 more removed lines; see GitHub link above)
+       return "classic" === xx.settings.style ? (0, hx.jsx)(dx, {
+         ...xx
+       }) : (0, hx.jsx)(bx, {
+         ...xx
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23727-L23803` → after: `L14446-L14457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14446-L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14446-L14457) · [Before (L23727-L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23727-L23803)

```diff
-     function lr(rr) {
-       let {
-         target: Wr,
-         placement: or,
-         boxRef: mr,
-         className: Rr,
-         spotlight: Xr = !0,
-         spotlightMargin: nr = Kr,
-         children: Sr
-       } = rr;
-       const {
-         getArrowProps: Br,
-         getTooltipProps: Nr,
-         setTooltipRef: Ur,
-         setTriggerRef: zr,
-         update: Dr
- ... (61 more removed lines; see GitHub link above)
+     function Sx(xx, Ex) {
+       const Hx = {};
+       if (xx.color !== Bx.f.color && (Hx.color = (0, Bx.k)(xx.color)), xx.opacity !== Bx.f.opacity && (Hx.opacity = xx.opacity / 100), xx.outline !== Bx.f.outline || xx.outlineColor !== Bx.f.outlineColor) {
+         const Ex = xx.outline,
+           Kx = (0, Bx.k)(xx.outlineColor);
+         Hx.textShadow = Ex > 0 ? `-${Ex}px 0 ${Kx}, 0 ${Ex}px ${Kx}, ${Ex}px 0 ${Kx}, 0 -${Ex}px ${Kx}` : "none"
+       }
+       if (xx.size !== Bx.f.size) {
+         const Kx = xx.size / 100;
+         Hx.fontSize = Ex ? `calc(max(1.3rem, 18px) * ${Kx})` : `calc(1.3rem * ${Kx})`, Hx.marginTop = `-${Yx}em`, Hx.transformOrigin = `50% calc(50% + ${Yx}em)`
+       }
+       return Hx
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23805` → after: `L14459-L14460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14459-L14460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14459-L14460) · [Before (L23805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23805)

```diff
-     const Qr = (0, Vr.forwardRef)((function(rr, Wr) {
+ 
+     function dx(xx) {
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23807-L23809` → after: `L14462-L14467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14462-L14467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14462-L14467) · [Before (L23807-L23809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23807-L23809)

```diff
-         placement: or = "right",
-         children: mr,
-         ...xr
+         settings: Ex,
+         touch: Hx,
+         inPreview: Kx,
+         inEditor: vx,
+         pressed: Bx = !1,
+         pressRef: ox
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23811-L23828` → after: `L14469-L14480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14469-L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14469-L14480) · [Before (L23811-L23828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23811-L23828)

```diff
-       const Zr = Ur(xr),
-         dr = (0, Vr.useRef)(null),
-         Rr = (0, Vr.useRef)(null);
-       Dr(xr, Zr, dr, Rr);
-       const [gr, Xr] = (0, Vr.useState)(null), nr = mr.ref, Sr = (0, Vr.useCallback)((rr => {
-         Rr.current = rr, Xr(rr), Nr(Wr, rr), Nr(nr, rr)
-       }), [Wr, nr]);
-       return (0, Er.jsxs)(Er.Fragment, {
-         children: [(0, Vr.cloneElement)(mr, {
-           ref: Sr
-         }), Zr && (0, Er.jsx)(lr, {
-           target: gr,
-           placement: or,
-           boxRef: dr,
-           children: (0, Er.jsx)(pr, {
-             ...xr
- ... (2 more removed lines; see GitHub link above)
+       return (0, hx.jsx)("div", {
+         className: rx()("Crosshair", {
+           Touch: Hx,
+           CrosshairInPreview: Kx,
+           CrosshairInEditor: vx || Kx
+         }),
+         ref: ox,
+         style: {
+           transform: Zx(Bx, Ex.growOnClick),
+           ...Sx(Ex, Hx)
+         },
+         children: "+"
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23861-L23873` → after: `L14484-L14485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14484-L14485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14484-L14485) · [Before (L23861-L23873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23861-L23873)

```diff
-     function dr(rr) {
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       (0, mr.useEffect)((() => rr ? function() {
-         const rr = {
-           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
-         };
-         return xr.add(rr), Zr(), () => {
-           xr.delete(rr) && Zr()
-         }
-       }(Wr) : void 0), [rr, Wr]), (0, mr.useEffect)((() => {
-         rr && Zr()
-       }), [rr, or])
+     function Gx(xx, Ex) {
+       return xx / Ex + "px"
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23876-L23889` → after: `L14488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14488) · [Before (L23876-L23889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23876-L23889)

```diff
-     function Rr() {
-       const rr = [];
-       for (const {
-           element: or
-         }
-         of xr) {
-         var Wr;
-         if (null === or) return {
-           anywhere: !0,
-           boxes: []
-         };
-         const mr = null === (Wr = or.current) || void 0 === Wr ? void 0 : Wr.getBoundingClientRect();
-         mr && mr.width > 0 && rr.push(mr)
-       }
+     function ux(xx, Ex, Hx, Kx) {
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23891-L23892` → after: `L14490-L14493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14490-L14493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14490-L14493) · [Before (L23891-L23892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23891-L23892)

```diff
-         anywhere: !1,
-         boxes: rr
+         ...tx(xx, Ex, Hx),
+         width: Gx(xx.w, Hx),
+         height: Gx(xx.h, Hx),
+         background: Kx
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23896-L23898` → after: `L14497-L14505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14497-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14497-L14505) · [Before (L23896-L23898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23896-L23898)

```diff
-     function gr(rr) {
-       return Vr.add(rr), () => {
-         Vr.delete(rr)
+     function ax(xx, Ex, Hx) {
+       return {
+         left: Gx(xx.x, Ex),
+         top: Gx(xx.y, Ex),
+         width: Gx(xx.size, Ex),
+         height: Gx(xx.size, Ex),
+         borderWidth: Gx(xx.border, Ex),
+         borderColor: Hx,
+         background: xx.filled ? Hx : void 0
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23901-L23908` → after: `L14508-L14513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14508-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14508-L14513) · [Before (L23901-L23908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23901-L23908)

```diff
-   },
-   40541: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Zr
-     });
-     var mr = or(11242),
-       xr = or(2376),
-       Vr = or(1725);
+     const Rx = {
+       left: [-1, 0],
+       right: [1, 0],
+       up: [0, -1],
+       down: [0, 1]
+     };
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23910-L23913` → after: `L14515-L14520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14515-L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14515-L14520) · [Before (L23910-L23913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23910-L23913)

```diff
-     function Zr(rr) {
-       (0, xr.c)("shotDamageToShow", rr);
-       const Wr = (0, mr.h)(rr);
-       (0, Vr.e)("yourAttackHit", Wr), (0, Vr.e)("localGunHitmarker", rr), (0, Vr.e)("damagedByOtherPlayer", Wr)
+     function tx(xx, Ex, Hx) {
+       const [Kx, rx] = xx.arm ? Rx[xx.arm] : [0, 0], vx = Math.round(Ex * Hx);
+       return {
+         left: Gx(xx.x + Kx * vx, Hx),
+         top: Gx(xx.y + rx * vx, Hx)
+       }
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23924-L23931` → after: `L14524-L14528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14524-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14524-L14528) · [Before (L23924-L23931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23924-L23931)

```diff
-       const Wr = new Set(Array.from(rr.touches, (rr => rr.identifier)));
-       for (const or of xr) {
-         for (const rr of or.ids) Wr.has(rr) || or.ids.delete(rr);
-         if (0 === or.ids.size) {
-           xr.delete(or);
-           or.pressesOnPointerDown && "touchstart" === rr.type && Array.from(rr.changedTouches).some((rr => rr.target instanceof Node && or.element.contains(rr.target))) || or.release()
-         }
-       }
+       return xx.arm ? {
+         "data-arm": xx.arm,
+         "data-x": xx.x,
+         "data-y": xx.y
+       } : {}
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23941-L23943` → after: `L14533-L14577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14533-L14577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14533-L14577) · [Before (L23941-L23943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23941-L23943)

```diff
-         pressesOnPointerDown: Wr = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const or = (0, mr.useRef)(rr);
+         settings: Ex,
+         inPreview: Hx,
+         inEditor: Kx,
+         pressed: ox = !1,
+         spread: cx,
+         spreadRef: Tx
+       } = xx;
+       const px = (0, vx.useRef)(null),
+         {
+           box: Zx,
+           dpr: jx
+         } = function(xx) {
+           const [Ex, Hx] = (0, vx.useState)({
+             box: {
+               left: 0,
+               top: 0,
+ ... (29 more added lines; see GitHub link above)
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23945-L23956` → after: `L14579-L14604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14579-L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14579-L14604) · [Before (L23945-L23956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23945-L23956)

```diff
-       const Vr = (0, mr.useRef)({
-         ids: new Set,
-         element: null,
-         pressesOnPointerDown: Wr,
-         release: () => {
-           or.current()
-         }
-       });
-       (0, mr.useEffect)((() => {
-         const rr = Vr.current;
-         return () => {
-           xr.delete(rr), rr.ids.clear()
+       const Sx = fx(Ex, jx, ox && Ex.growOnClick ? Px : 1),
+         dx = function(xx, Ex, Hx) {
+           const Kx = Math.round((xx.left + xx.width / 2) * Hx - Ex / 2),
+             rx = Math.round((xx.top + xx.height / 2) * Hx - Ex / 2);
+           return {
+             x: Kx / Hx - xx.left,
+             y: rx / Hx - xx.top
+           }
+         }(Zx, Sx.cell, jx),
+         Gx = (0, Bx.k)(Ex.color),
+         Rx = (0, Bx.k)(Ex.outlineColor),
+         bx = (0, vx.useRef)(0);
+       (0, vx.useLayoutEffect)((() => {
+         if (Tx) return Tx.current = xx => {
+           var Ex;
+           bx.current = xx, null === (Ex = px.current) || void 0 === Ex || Ex.querySelectorAll("[data-arm]").forEach((Ex => {
+ ... (10 more added lines; see GitHub link above)
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23958-L23973` → after: `L14606-L14641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14606-L14641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14606-L14641) · [Before (L23958-L23973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23958-L23973)

```diff
-       }), []);
-       const Zr = rr => {
-         const Wr = Vr.current;
-         for (const or of Array.from(rr.changedTouches)) Wr.ids.delete(or.identifier);
-         0 === Wr.ids.size && xr.delete(Wr)
-       };
-       return {
-         onTouchStart: rr => {
-           const Wr = Vr.current;
-           Wr.element = rr.currentTarget;
-           for (const or of Array.from(rr.changedTouches)) or.target instanceof Node && rr.currentTarget.contains(or.target) && Wr.ids.add(or.identifier);
-           Wr.ids.size > 0 && xr.add(Wr)
-         },
-         onTouchEnd: Zr,
-         onTouchCancel: Zr
-       }
+       }), [Tx]);
+       const Qx = null !== cx && void 0 !== cx ? cx : bx.current;
+       return (0, hx.jsx)("div", {
+         ref: px,
+         className: rx()("CrosshairShapes", {
+           CrosshairInPreview: Hx,
+           CrosshairInEditor: Kx || Hx,
+           CrosshairSpreads: void 0 !== Tx
+         }),
+         children: (0, hx.jsx)("div", {
+           className: "CrosshairShapesOrigin",
+           style: {
+             left: dx.x,
+             top: dx.y,
+             opacity: Ex.opacity / 100
+           },
+ ... (20 more added lines; see GitHub link above)
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23976` → after: `L14644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14644) · [Before (L23976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23976)

```diff
-   40518: (rr, Wr, or) => {
+   37430: (xx, Ex, Hx) => {
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23978-L23980` → after: `L14646-L14648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14646-L14648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14646-L14648) · [Before (L23978-L23980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23978-L23980)

```diff
-       d: () => Zr,
-       g: () => xr,
-       i: () => Vr
+       b: () => Tx,
+       c: () => Yx,
+       f: () => jx
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23982-L23993` → after: `L14650-L14662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14650-L14662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14650-L14662) · [Before (L23982-L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23982-L23993)

```diff
-     var mr = or(68);
- 
-     function xr(rr) {
-       return dr(rr, Rr)
-     }
- 
-     function Vr(rr) {
-       return dr(rr, gr)
-     }
- 
-     function Zr(rr) {
-       return `${Math.floor(rr/60)}:${String(rr%60).padStart(2,"0")}`
+     var Kx = Hx(37414);
+     const rx = "XH1-",
+       vx = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
+       Bx = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
+       ox = ["color", "outlineColor"],
+       fx = 1 + 3 * ox.length + Bx.length + 1,
+       cx = Math.ceil(8 * fx / Math.log2(62)),
+       Tx = rx.length + cx;
+ 
+     function px(xx) {
+       let Ex = 90;
+       for (const Hx of xx) Ex = 31 * Ex + Hx & 255;
+       return Ex
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L23997-L24014` → after: `L14668-L14677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14668-L14677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14668-L14677) · [Before (L23997-L24014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L23997-L24014)

```diff
-       const [, or] = (0, mr.useState)(null);
-       return (0, mr.useEffect)((() => {
-         if (0 === rr) return;
-         const mr = window.setInterval((() => {
-           const mr = Wr(rr);
-           or((Wr => (null === Wr || void 0 === Wr ? void 0 : Wr.endsAt) === rr && Wr.value === mr ? Wr : {
-             endsAt: rr,
-             value: mr
-           }))
-         }), 250);
-         return () => {
-           window.clearInterval(mr)
-         }
-       }), [rr, Wr]), Wr(rr)
-     }
- 
- ... (2 more removed lines; see GitHub link above)
+       let Hx = 0n;
+       for (const rx of xx) {
+         const xx = hx.indexOf(rx);
+         if (xx < 0) return null;
+         Hx = Hx * Px + BigInt(xx)
+       }
+       if (Hx >> BigInt(8 * Ex) !== 0n) return null;
+       const Kx = [];
+       for (let rx = 0; rx < Ex; rx++) Kx.unshift(Number(0xffn & Hx)), Hx >>= 8n;
+       return Kx
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24018` → after: `L14681-L14703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14681-L14703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14681-L14703) · [Before (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24018)

```diff
-       return Math.max(0, Math.ceil(Rr(rr)))
+       let Ex = "shapes" === xx.style ? 1 : 0;
+       vx.forEach(((Hx, Kx) => {
+         xx[Hx] && (Ex |= 1 << Kx + 1)
+       }));
+       const Hx = [Ex];
+       for (const rx of ox) {
+         const Ex = (0, Kx.g)(rx, xx[rx]);
+         Hx.push(Ex >> 16 & 255, Ex >> 8 & 255, 255 & Ex)
+       }
+       for (const rx of Bx) {
+         const {
+           min: Ex,
+           step: vx
+         } = Kx.c[rx];
+         Hx.push(Math.round(((0, Kx.g)(rx, xx[rx]) - Ex) / vx))
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24035-L24037` → after: `L14707-L14709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14707-L14709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14707-L14709) · [Before (L24035-L24037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24035-L24037)

```diff
-       if (rr !== xr) {
-         xr = rr;
-         for (const rr of Vr) rr()
+       for (const Ex of xx.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${cx}})`, "gi"))) {
+         const xx = Sx(Zx(Ex[1], fx));
+         if (xx) return xx
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24042-L24045` → after: `L14715-L14732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14715-L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14715-L14732) · [Before (L24042-L24045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24042-L24045)

```diff
-       Vr.push(rr)
-     }
- 
-     function Rr() {
+       if (!xx || xx.length !== fx || px(xx.slice(0, -1)) !== xx[xx.length - 1]) return null;
+       const Ex = xx[0],
+         Hx = {
+           ...Kx.f,
+           style: 1 & Ex ? "shapes" : "classic"
+         };
+       vx.forEach(((xx, Kx) => {
+         Hx[xx] = 0 !== (Ex & 1 << Kx + 1)
+       }));
+       let rx = 1;
+       for (const Kx of ox) Hx[Kx] = xx[rx] << 16 | xx[rx + 1] << 8 | xx[rx + 2], rx += 3;
+       for (const vx of Bx) {
+         const {
+           min: Ex,
+           step: Bx
+         } = Kx.c[vx];
+ ... (2 more added lines; see GitHub link above)
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24063` → after: `L14736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14736) · [Before (L24063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24063)

```diff
-   40789: (rr, Wr, or) => {
+   37414: (xx, Ex, Hx) => {
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24068` → after: `L14740-L14741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14740-L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14740-L14741) · [Before (L24068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24068)

```diff
-       i: () => Xr,
+       g: () => vx,
+       k: () => cx,
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24070` → after: `L14743-L14745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14743-L14745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14743-L14745) · [Before (L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24070)

```diff
-       q: () => Rr
+       n: () => Tx,
+       o: () => ox,
+       s: () => Bx
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24075-L24086` → after: `L14748-L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14748-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14748-L14801) · [Before (L24075-L24086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24075-L24086)

```diff
-       frame: rr => {
-         const Wr = requestAnimationFrame((() => {
-           rr()
-         }));
-         return () => {
-           cancelAnimationFrame(Wr)
-         }
-       },
-       afterFrame: rr => {
-         const Wr = setTimeout(rr, 0);
-         return () => {
-           clearTimeout(Wr)
+         opacity: {
+           min: 5,
+           max: 100,
+           step: 1
+         },
+         outline: {
+           min: 0,
+           max: 4,
+           step: .1
+         },
+         size: {
+           min: 25,
+           max: 400,
+           step: 5
+         },
+         lineLength: {
+ ... (38 more added lines; see GitHub link above)
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24089-L24151` → after: `L14804-L14835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14804-L14835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14804-L14835) · [Before (L24089-L24151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24089-L24151)

```diff
-       hidden: () => "hidden" === document.visibilityState
-     };
-     class Zr {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xr.e,
-           Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr,
-           or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
-         this.idle = rr, this.page = Wr, this.onHiddenMount = or, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1
-       }
-       request(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.shown ? (rr(), () => {}) : (Wr ? this.waiting.unshift(rr) : this.waiting.push(rr), this.schedule(), () => {
-           const Wr = this.waiting.indexOf(rr);
-           Wr >= 0 && (this.waiting.splice(Wr, 1), this.settle())
-         })
-       }
- ... (47 more removed lines; see GitHub link above)
+       rx = Object.freeze({
+         style: "classic",
+         color: 16777215,
+         opacity: 100,
+         outline: 1.2,
+         outlineColor: 0,
+         growOnClick: !0,
+         size: 100,
+         lines: !0,
+         lineLength: 6,
+         lineThickness: 2,
+         gap: 3,
+         tStyle: !1,
+         dot: !1,
+         dotSize: 2,
+         circle: !1,
+ ... (16 more added lines; see GitHub link above)
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24155-L24157` → after: `L14838-L14842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14838-L14842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14838-L14842) · [Before (L24155-L24157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24155-L24157)

```diff
-     function Rr(rr) {
-       return dr = rr, () => {
-         dr === rr && (dr = null)
+     function Bx(xx, Ex, Hx) {
+       const Kx = "number" === typeof Hx ? vx(Ex, Hx) : Hx;
+       return {
+         ...xx,
+         [Ex]: Kx
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24161-L24163` → after: `L14846-L14848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14846-L14848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14846-L14848) · [Before (L24161-L24163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24161-L24163)

```diff
-     function gr() {
-       var rr;
-       null === (rr = dr) || void 0 === rr || rr.hurry()
+     function ox(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       return Object.keys(rx).every((Kx => Hx.includes(Kx) || xx[Kx] === Ex[Kx]))
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24167` → after: `L14852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14852) · [Before (L24167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24167)

```diff
-       null !== dr ? dr.finish(rr) : rr()
+       return ox(xx, rx)
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24172-L24205` → after: `L14856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14856) · [Before (L24172-L24205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24172-L24205)

```diff
-       let {
-         children: Wr,
-         first: or = !1
-       } = rr;
-       const xr = (0, mr.useContext)(nr),
-         [Vr, Zr] = (0, mr.useState)(null === xr);
-       return (0, mr.useEffect)((() => {
-         if (!Vr && null !== xr) return xr.request((() => {
-           Zr(!0)
-         }), or)
-       }), [or, Vr, xr]), Vr ? (0, mr.createElement)(mr.Fragment, null, Wr) : null
-     }
-   },
-   40490: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Rr
- ... (18 more removed lines; see GitHub link above)
+       return `#${xx.toString(16).padStart(6,"0")}`
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24229-L24279` → after: `L14859-L14861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14859-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14859-L14861) · [Before (L24229-L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24229-L24279)

```diff
-     function xr(rr, Wr, or) {
-       const xr = Math.abs(rr - Wr),
-         Vr = Date.now() - or;
-       for (const Zr of mr)
-         if (rr < Zr.maxDist) return xr >= Zr.hardUpdateDist || Vr > Zr.timeBetweenSoftChecks && xr >= Zr.softUpdateDist;
-       return !1
-     }
-   },
-   40774: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => nr,
-       g: () => Sr
-     });
-     var mr = or(699),
-       xr = or(37),
-       Vr = or(11536);
- ... (35 more removed lines; see GitHub link above)
+     function Tx(xx) {
+       const Ex = /^#?([0-9a-f]{6})$/i.exec(xx.trim());
+       return Ex ? parseInt(Ex[1], 16) : null
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24282` → after: `L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14864) · [Before (L24282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24282)

```diff
-   40765: (rr, Wr, or) => {
+   37437: (xx, Ex, Hx) => {
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24285` → after: `L14867-L14868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14867-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14867-L14868) · [Before (L24285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24285)

```diff
-       i: () => Vr,
+       f: () => px,
+       g: () => hx,
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24288` → after: `L14871-L14877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14871-L14877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14871-L14877) · [Before (L24288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24288)

```diff
-     const mr = [9];
+     var Kx = Hx(76),
+       rx = Hx(42),
+       vx = Hx(37430),
+       Bx = Hx(37414);
+     const ox = "crosshairCode";
+     let fx = null;
+     const cx = new Set;
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24290-L24291` → after: `L14879-L14885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14879-L14885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14879-L14885) · [Before (L24290-L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24290-L24291)

```diff
-     function xr(rr) {
-       return mr.includes(rr)
+     function Tx() {
+       if (null === fx) {
+         var xx;
+         const Ex = rx.j.getItem(ox);
+         fx = null !== (xx = "string" === typeof Ex ? (0, vx.c)(Ex) : null) && void 0 !== xx ? xx : Bx.f
+       }
+       return fx
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24295-L24309` → after: `L14889-L14890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14889-L14890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14889-L14890) · [Before (L24295-L24309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24295-L24309)

```diff
-       return null !== rr && rr >= 3 && rr < mr[0]
-     }
-   },
-   40759: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => Zr,
-       h: () => Vr,
-       i: () => xr
-     });
-     const mr = [.25, .5, 1, 2, 4, 8, 16];
- 
-     function xr(rr, Wr) {
-       const or = mr;
-       let xr = or.indexOf(rr);
-       return -1 === xr && (xr = or.findIndex((Wr => Wr >= rr)), -1 === xr && (xr = or.length - 1)), "up" === Wr ? or[Math.min(xr + 1, or.length - 1)] : or[Math.max(xr - 1, 0)]
+       fx = xx, (0, Bx.m)(xx) ? rx.j.removeItem(ox) : rx.j.setItem(ox, (0, vx.f)(xx));
+       for (const Ex of cx) Ex()
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24313` → after: `L14894-L14896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14894-L14896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14894-L14896) · [Before (L24313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24313)

```diff
-       return rr <= mr[0]
+       return cx.add(xx), () => {
+         cx.delete(xx)
+       }
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24316-L24317` → after: `L14899-L14906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14899-L14906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14899-L14906) · [Before (L24316-L24317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24316-L24317)

```diff
-     function Zr(rr) {
-       return rr >= mr[mr.length - 1]
+     function Px() {
+       const [xx, Ex] = (0, Kx.useState)(Tx);
+       return (0, Kx.useEffect)((() => {
+         const xx = () => {
+           Ex(Tx())
+         };
+         return xx(), hx(xx)
+       }), []), xx
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24320` → after: `L14909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14909) · [Before (L24320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24320)

```diff
-   40625: (rr, Wr, or) => {
+   37529: (xx, Ex, Hx) => {
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24322-L24323` → after: `L14911-L14913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14911-L14913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14911-L14913) · [Before (L24322-L24323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24322-L24323)

```diff
-       d: () => xr,
-       h: () => Vr
+       e: () => rx,
+       f: () => Bx,
+       i: () => vx
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24325` → after: `L14915-L14950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14915-L14950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14915-L14950) · [Before (L24325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24325)

```diff
-     const mr = new Map;
+     var Kx = Hx(76);
+     const rx = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+       }
+       getInFlight(xx) {
+         var Ex;
+         return null !== (Ex = this.inFlight.get(xx)) && void 0 !== Ex ? Ex : 0
+       }
+       setInFlight(xx, Ex) {
+         this.getInFlight(xx) !== Ex && (this.inFlight.set(xx, Ex), this.notify())
+       }
+       subscribe(xx) {
+         return this.listeners.add(xx), () => {
+           this.listeners.delete(xx)
+         }
+ ... (20 more added lines; see GitHub link above)
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24327-L24329` → after: `L14952-L14959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14952-L14959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14952-L14959) · [Before (L24327-L24329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24327-L24329)

```diff
-     function xr(rr) {
-       var Wr;
-       return null === rr ? null : null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
+     function vx(xx, Ex) {
+       const [Hx, vx] = (0, Kx.useState)((() => rx.getInFlight(xx)));
+       return (0, Kx.useLayoutEffect)((() => {
+         const Ex = () => {
+           vx(rx.getInFlight(xx))
+         };
+         return Ex(), rx.subscribe(Ex)
+       }), [xx]), Math.max(0, Ex - Hx)
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24333-L24335` → after: `L14963-L14966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14963-L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14963-L14966) · [Before (L24333-L24335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24333-L24335)

```diff
-       return mr.set(rr, Wr), () => {
-         mr.get(rr) === Wr && mr.delete(rr)
-       }
+       let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       (0, Kx.useLayoutEffect)((() => {
+         if (Hx) return rx.addLanding(xx, Ex.current)
+       }), [xx, Ex, Hx])
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24338` → after: `L14969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14969) · [Before (L24338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24338)

```diff
-   40308: (rr, Wr, or) => {
+   37451: (xx, Ex, Hx) => {
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24340` → after: `L14971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14971) · [Before (L24340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24340)

```diff
-       e: () => Xr,
+       d: () => vx,
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24342-L24346` → after: `L14973-L14975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14973-L14975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14973-L14975) · [Before (L24342-L24346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24342-L24346)

```diff
-       k: () => Sr,
-       n: () => dr,
-       p: () => Rr,
-       s: () => Er,
-       w: () => gr
+       i: () => fx,
+       l: () => cx,
+       p: () => ox
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24348-L24355` → after: `L14977-L14980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14977-L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14977-L14980) · [Before (L24348-L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24348-L24355)

```diff
-     var mr = or(25),
-       xr = or(1587);
-     const Vr = "clientGameKillfeedChanged";
-     let Zr = null;
- 
-     function dr() {
-       return (0, xr.f)() ? null : Zr
-     }
+     var Kx = Hx(113),
+       rx = Hx(2199);
+     const vx = ".bloxdreplay",
+       Bx = "application/octet-stream";
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24358-L24364` → after: `L14983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14983) · [Before (L24358-L24364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24358-L24364)

```diff
-       mr.l.Un(Vr)
-     }
- 
-     function gr(rr) {
-       return Zr = rr, Rr(), () => {
-         Zr === rr && (Zr = null, Rr())
-       }
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${vx}`
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24370` → after: `L14987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14987) · [Before (L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24370)

```diff
-       return (0, xr.f)() ? null : nr
+       return !(0, Kx.isMobileApp)()
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24374-L24376` → after: `L14991-L14994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14991-L14994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14991-L14994) · [Before (L24374-L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24374-L24376)

```diff
-       return nr = rr, mr.l.Un(Xr), () => {
-         nr === rr && (nr = null, mr.l.Un(Xr))
-       }
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ox();
+       return (0, rx.c)(new Blob([xx], {
+         type: Bx
+       }), Ex), Ex
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24379` → after: `L14997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14997) · [Before (L24379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24379)

```diff
-   40055: (rr, Wr, or) => {
+   37645: (xx, Ex, Hx) => {
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24381-L24382` → after: `L14999-L15000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14999-L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L14999-L15000) · [Before (L24381-L24382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24381-L24382)

```diff
-       d: () => xr,
-       h: () => Vr
+       b: () => Bx,
+       e: () => vx
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24384-L24408` → after: `L15002-L15011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15002-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15002-L15011) · [Before (L24384-L24408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24384-L24408)

```diff
-     var mr = or(68);
-     class xr {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(rr) {
-         if (rr !== this.value) {
-           this.value = rr;
-           for (const rr of this.listeners) rr()
-         }
-       }
-       claim(rr) {
-         return this.set(rr), () => {
-           this.value === rr && this.set(null)
-         }
-       }
- ... (9 more removed lines; see GitHub link above)
+     var Kx = Hx(11706);
+     let rx = {
+       open: async () => {
+         throw new Error(Kx.e.viewerLoadFailed.text)
+       },
+       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
+       encode: async () => null,
+       fileHandle: () => null,
+       markSaved: () => {}
+     };
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24411-L24414` → after: `L15014-L15018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15014-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15014-L15018) · [Before (L24411-L24414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24411-L24414)

```diff
-       const [Wr, or] = (0, mr.useState)((() => rr.get()));
-       return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
-         or(rr.get())
-       })))), [rr]), Wr
+       rx = xx
+     }
+ 
+     function Bx() {
+       return rx
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24417` → after: `L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15021) · [Before (L24417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24417)

```diff
-   39624: (rr, Wr, or) => {
+   11706: (xx, Ex, Hx) => {
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24422` → after: `L15026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15026) · [Before (L24422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24422)

```diff
-       k: () => wr
+       l: () => fx
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24424-L24459` → after: `L15028-L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15028-L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15028-L15138) · [Before (L24424-L24459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24424-L24459)

```diff
-     var mr = or(39632),
-       xr = or(9184),
-       Vr = or(9276),
-       Zr = or(39639),
-       dr = or(39642),
-       Rr = or(39649),
-       gr = or(9618),
-       Xr = or(9740),
-       nr = or(39654),
-       Sr = or(9939),
-       Er = or(9029),
-       Br = or(10191),
-       Nr = or(39662),
-       Ur = or(39664),
-       zr = or(10218),
-       Dr = or(39666),
- ... (20 more removed lines; see GitHub link above)
+     var Kx = Hx(30);
+     const rx = 1500,
+       vx = 1e3,
+       Bx = {
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
+         },
+ ... (95 more added lines; see GitHub link above)
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24461` → after: `L15140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15140) · [Before (L24461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24461)

```diff
-       lr = Object.fromEntries(Object.values(Lr).map((rr => [Qr(rr), rr])));
+       ox = new Set(Object.values(Bx).filter((xx => "Error" === xx.type)).map((xx => xx.text)));
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24464-L24479` → after: `L15143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15143) · [Before (L24464-L24479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24464-L24479)

```diff
-       return `team-${rr.iconName}`
-     }
-     const Fr = new Map;
-     for (const [Or, kr] of Object.entries(Lr)) {
-       const rr = Qr(kr),
-         Wr = Kr.E[Or];
-       Wr && Fr.set(Wr.toLowerCase(), {
-         icon: rr,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
-       })
+       return xx instanceof Error && ox.has(xx.message) ? xx.message : void 0
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24485-L24488` → after: `L15147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15147) · [Before (L24485-L24488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24485-L24488)

```diff
-       if (rr !== ar) {
-         ar = rr;
-         for (const rr of Cr) rr()
-       }
+       Kx.l.ap("hideBottomMessage", xx.text)
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24493` → after: `L15152-L15157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15152-L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15152-L15157) · [Before (L24493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24493)

```diff
-       return "string" === typeof rr && ar && null !== (Wr = Fr.get(rr.toLowerCase())) && void 0 !== Wr ? Wr : null
+       const Hx = null !== (Ex = xx.timeoutMs) && void 0 !== Ex ? Ex : "Error" === xx.type ? rx : vx;
+       Kx.l.ap("showBottomMessage", {
+         message: xx.text,
+         timeoutLength: Hx,
+         type: xx.type
+       })
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24496-L24499` → after: `L15167-L15172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15167-L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15167-L15172) · [Before (L24496-L24499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24496-L24499)

```diff
-     function wr(rr) {
-       return Cr.add(rr), () => {
-         Cr.delete(rr)
-       }
+     function rx(xx, Ex) {
+       return xx && !Ex
+     }
+ 
+     function vx() {
+       return rx(Kx.d.get("isTouchScreen"), Kx.d.get("clientEscMenuOptions").touchActionButtons)
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24502` → after: `L15175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15175) · [Before (L24502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24502)

```diff
-   40722: (rr, Wr, or) => {
+   37534: (xx, Ex, Hx) => {
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24504-L24510` → after: `L15177-L15182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15177-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15177-L15182) · [Before (L24504-L24510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24504-L24510)

```diff
-       C: () => br,
-       E: () => Gr,
-       F: () => tr,
-       H: () => cr,
-       I: () => er,
-       e: () => Rr,
-       g: () => fr,
+       A: () => Tx,
+       B: () => Sx,
+       c: () => vx,
+       f: () => rx,
+       h: () => ox,
+       i: () => px,
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24514-L24515` → after: `L15187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15187) · [Before (L24514-L24515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24514-L24515)

```diff
-       u: () => lr,
-       w: () => kr,
+       v: () => dx,
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24517` → after: `L15189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15189) · [Before (L24517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24517)

```diff
-       y: () => ar
+       z: () => fx
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24519-L24550` → after: `L15191-L15193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15191-L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15191-L15193) · [Before (L24519-L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24519-L24550)

```diff
-     var mr = or(37);
-     const xr = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       Vr = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       Zr = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       dr = Vr.filter((rr => "docsButton" !== rr)),
-       Rr = Zr.filter((rr => "aiHelperButton" !== rr)),
-       gr = "codeEditorTutorials",
-       Xr = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       nr = {
-         welcome: "welcomeComplete",
- ... (16 more removed lines; see GitHub link above)
+     var Kx = Hx(468);
+     const rx = "bedwarsHud:",
+       vx = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24552-L24562` → after: `L15195-L15198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15195-L15198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15195-L15198) · [Before (L24552-L24562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24552-L24562)

```diff
-     function Kr() {
-       if (!Sr) {
-         const rr = mr.g.getItem(gr);
-         Sr = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof rr && null !== rr ? rr : {}
-         }
+     function Bx(xx) {
+       if ("" !== xx) return {
+         "--team": (0, Kx.U)(xx),
+         "--teamText": (0, Kx.V)(xx)
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24568-L24572` → after: `L15203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15203) · [Before (L24568-L24572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24568-L24572)

```diff
-       const Wr = Kr();
-       Wr[rr] || (Sr = {
-         ...Wr,
-         [rr]: !0
-       }, mr.g.setItem(gr, Sr))
+       return `${(0,Kx.R)(xx)} Bed`
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24576` → after: `L15207-L15208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15207-L15208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15207-L15208) · [Before (L24576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24576)

```diff
-       return "docsOverview" === rr ? Vr : "aiHelperOverview" === rr ? Zr : Er ? xr[Er] : []
+       const Ex = /^_?(\w+) Bed$/.exec(xx);
+       return Ex ? (0, Kx.J)(Ex[1]) : null
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24579-L24580` → after: `L15211-L15212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15211-L15212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15211-L15212) · [Before (L24579-L24580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24579-L24580)

```diff
-     function Qr(rr) {
-       return ("worldCodeButton" !== rr || !Kr().worldCodeIntroShown) && !zr.has(rr)
+     function cx(xx, Ex) {
+       return xx(`${rx}team_${Ex}`)
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24583-L24585` → after: `L15215-L15222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15215-L15222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15215-L15222) · [Before (L24583-L24585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24583-L24585)

```diff
-     function Fr(rr) {
-       var Wr;
-       return (null === (Wr = Ur) || void 0 === Wr ? void 0 : Wr.name) === rr ? Ur.stepsDone : Br
+     function Tx(xx, Ex) {
+       return [...xx.filter((xx => {
+         let [Hx] = xx;
+         return Hx === Ex
+       })), ...xx.filter((xx => {
+         let [Hx] = xx;
+         return Hx !== Ex
+       }))]
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24589-L24594` → after: `L15226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15226) · [Before (L24589-L24594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24589-L24594)

```diff
-       if (! function(rr) {
-           return Ur ? Ur.name === rr : "welcome" === rr
-         }(rr) || !Qr(Wr) || Fr(rr).has(Wr)) return !1;
-       if (Ur) return !0;
-       const or = Xr[Wr];
-       return or ? !Kr()[or] || Nr.has(Wr) : !Kr()[nr[rr]]
+       return xx(`${rx}phase_${Ex}`)
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24598-L24599` → after: `L15230-L15248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15230-L15248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15230-L15248) · [Before (L24598-L24599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24598-L24599)

```diff
-       var Wr;
-       return null !== (Wr = lr(rr).find((Wr => ar(rr, Wr)))) && void 0 !== Wr ? Wr : null
+       switch (xx) {
+         case "moonstone2":
+         case "moonstone3":
+           return "Moonstone";
+         case "diamond2":
+         case "diamond3":
+           return "Diamond";
+         case "bedsGone":
+           return "Red Bed";
+         case "unfortifyBeds":
+           return null
+       }
+     }
+     const Px = new Set(["armour", "damage", "generator"]);
+ 
+     function Zx(xx, Ex, Hx) {
+ ... (3 more added lines; see GitHub link above)
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24603-L24604` → after: `L15252-L15259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15252-L15259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15252-L15259) · [Before (L24603-L24604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24603-L24604)

```diff
-       var Wr;
-       Lr(nr[rr]), (null === (Wr = Ur) || void 0 === Wr ? void 0 : Wr.name) === rr && (Ur = null)
+       return xx.chest ? null : vx.map((Ex => {
+         let Hx = 0;
+         for (const rx of xx.player) {
+           var Kx;
+           if ((null === rx || void 0 === rx ? void 0 : rx.name) === Ex) Hx += null !== (Kx = rx.amount) && void 0 !== Kx ? Kx : 1
+         }
+         return Hx
+       })).join(",")
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24608-L24612` → after: `L15263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15263) · [Before (L24608-L24612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24608-L24612)

```diff
-       const Wr = (Ur ? [Ur.name] : ["welcome", "docsOverview"]).find((Wr => Cr(Wr) === rr));
-       if (!Wr) return;
-       Fr(Wr).add(rr);
-       const or = Xr[rr];
-       or && (Lr(or), Ur || Nr.add(rr)), null === Cr(Wr) && Ar(Wr), pr()
+       return xx.split(",").map(Number)
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24616-L24620` → after: `L15267-L15274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15267-L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15267-L15274) · [Before (L24616-L24620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24616-L24620)

```diff
-       const or = lr(rr),
-         mr = Fr(rr);
-       for (let xr = or.indexOf(Wr) - 1; xr >= 0; xr--)
-         if (mr.has(or[xr]) && Qr(or[xr])) return or[xr];
-       return null
+       const Hx = null === Ex ? void 0 : Yx(Ex);
+       return Object.fromEntries(vx.map(((Ex, Kx) => {
+         var rx;
+         const vx = xx[Ex],
+           Bx = null !== (rx = null === vx || void 0 === vx ? void 0 : vx.amount) && void 0 !== rx ? rx : 0,
+           ox = null === vx || void 0 === vx ? void 0 : vx.inventoryAmount;
+         return [Ex, Hx && void 0 !== ox ? Math.max(0, Bx + Hx[Kx] - ox) : Bx]
+       })))
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24624` → after: `L15278-L15282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15278-L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15278-L15282) · [Before (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24624)

```diff
-       return null !== wr(rr, Wr)
+       const Hx = Yx(Ex);
+       return vx.every(((Ex, Kx) => {
+         var rx;
+         return (null === (rx = xx[Ex]) || void 0 === rx ? void 0 : rx.inventoryAmount) === Hx[Kx]
+       }))
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24626` → after: `L15284-L15285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15284-L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15284-L15285) · [Before (L24626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24626)

```diff
- 
+   },
+   37370: (xx, Ex, Hx) => {
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24628-L24629` → after: `L15287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15287) · [Before (L24628-L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24628-L24629)

```diff
-       const or = wr(rr, Wr);
-       or && (Fr(rr).delete(or), pr())
+       return xx && !Ex
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24633-L24636` → after: `L15313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15313) · [Before (L24633-L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24633-L24636)

```diff
-       Ar(rr), "welcome" === rr && lr("welcome").forEach((rr => {
-         const Wr = Xr[rr];
-         Wr && Lr(Wr)
-       })), pr()
+       return fx[xx]
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24640-L24643` → after: `L15317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15317) · [Before (L24640-L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24640-L24643)

```diff
-       Ur = {
-         name: rr,
-         stepsDone: new Set
-       }, pr()
+       return (0, ox.c)(xx) ? "outdated" : xx instanceof Kx.c ? 429 === xx.httpCode ? "busy" : "server" : "offline"
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24646-L24647` → after: `L15320-L15326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15320-L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15320-L15326) · [Before (L24646-L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24646-L24647)

```diff
-     function br() {
-       (Ur || 0 !== Br.size || 0 !== Nr.size) && (Ur = null, Br.clear(), Nr.clear(), pr())
+     function px(xx, Ex, Hx) {
+       return (0, Bx.postJsonWithMetricsCookiesAndJsonResponse)(`${vx.clientSideServerUrls.indexUrl}${Ex}`, Hx, {
+         retries: 3
+       }, xx.getMetricsCookies()).catch((xx => (console.error("Bad response from the server when trying to change name:", Ex, xx), {
+         outcome: "failed",
+         failure: Tx(xx)
+       })))
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24650-L24652` → after: `L15329-L15330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15329-L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15329-L15330) · [Before (L24650-L24652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24650-L24652)

```diff
-     function Gr(rr, Wr) {
-       const or = Wr ? rr : Er === rr ? null : Er;
-       or !== Er && (Er = or, pr())
+     function hx(xx) {
+       return "outcome" in xx && "failed" === xx.outcome
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24655-L24656` → after: `L15333-L15355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15333-L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15333-L15355) · [Before (L24655-L24656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24655-L24656)

```diff
-     function tr(rr, Wr) {
-       zr.has(rr) === Wr && (Wr ? zr.delete(rr) : zr.add(rr), pr())
+     function Px(xx) {
+       return console.error("Error when trying to get with new name from DB", xx), {
+         outcome: "refused",
+         message: xx
+       }
+     }
+     async function Zx(xx) {
+       const Ex = await px(xx, "/index/name/random", {});
+       return hx(Ex) ? Ex : "err" in Ex ? Px(Ex.err) : (xx.setPlayerName(Ex.name), {
+         outcome: "changed",
+         name: Ex.name
+       })
+     }
+     async function jx(xx, Ex) {
+       const Hx = await px(xx, "/index/name/update", {
+         name: Ex
+ ... (7 more added lines; see GitHub link above)
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24659-L24661` → after: `L15358-L15374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15358-L15374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15358-L15374) · [Before (L24659-L24661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24659-L24661)

```diff
-     function er(rr) {
-       return Dr.add(rr), () => {
-         Dr.delete(rr)
+     function Yx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const Kx = 1 === Ex ? 1 : 10 ** (Ex - 1),
+         vx = String(Kx + Math.floor(Hx() * (10 ** Ex - Kx)));
+       return `${xx.slice(0,rx.g-Ex)}${vx}`
+     }
+     const Sx = [1, 2, 3, 4];
+     async function dx(xx, Ex) {
+       const Hx = await jx(xx, Ex);
+       if ("taken" !== Hx.outcome) return Hx;
+       for (const Kx of Sx) {
+         const Hx = Yx(Ex, Kx),
+           rx = await jx(xx, Hx);
+         if ("taken" !== rx.outcome) return rx
+       }
+       return {
+ ... (1 more added lines; see GitHub link above)
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24665` → after: `L15378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15378) · [Before (L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24665)

```diff
-   39570: (rr, Wr, or) => {
+   37397: (xx, Ex, Hx) => {
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24667-L24669` → after: `L15380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15380) · [Before (L24667-L24669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24667-L24669)

```diff
-       b: () => Dr,
-       d: () => nr,
-       f: () => Nr,
+       e: () => ox,
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24671-L24675` → after: `L15382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15382) · [Before (L24671-L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24671-L24675)

```diff
-       k: () => Sr,
-       n: () => pr,
-       q: () => Ur,
-       t: () => zr,
-       x: () => Br
+       k: () => Bx
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24677-L24684` → after: `L15384-L15385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15384-L15385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15384-L15385) · [Before (L24677-L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24677-L24684)

```diff
-     const mr = 30,
-       xr = 4;
-     let Vr = 0,
-       Zr = [],
-       dr = !1,
-       Rr = !1,
-       gr = Number.NEGATIVE_INFINITY,
-       Xr = [];
+     var Kx = Hx(37376);
+     let rx = null;
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24686-L24690` → after: `L15387-L15389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15387-L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15387-L15389) · [Before (L24686-L24690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24686-L24690)

```diff
-     function nr() {
-       0 === Vr && (dr = !1, Rr = !1), Vr++;
-       let rr = !1;
-       return () => {
-         rr || (rr = !0, Vr--)
+     function vx(xx) {
+       rx = null === xx ? null : {
+         ...xx
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24694-L24702` → after: `L15393-L15396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15393-L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15393-L15396) · [Before (L24694-L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24694-L24702)

```diff
-     function Sr() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mr;
-       Vr + Zr.length === 0 && (dr = !1);
-       const Wr = {
-         fps: rr
-       };
-       return Zr.push(Wr), () => {
-         const rr = Zr.indexOf(Wr);
-         rr >= 0 && Zr.splice(rr, 1)
+     function Bx(xx) {
+       return null === rx ? xx : {
+         horizontal: Math.min(xx.horizontal, rx.horizontal),
+         vertical: Math.min(xx.vertical, rx.vertical)
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24707` → after: `L15401-L15402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15401-L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15401-L15402) · [Before (L24707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24707)

```diff
-       rr && (Rr = !0)
+       const [Ex, Hx] = (0, Kx.d)(xx);
+       return null === rx ? [Ex, Hx] : [Math.max(xx[0], Math.min(Ex, rx.horizontal)), Math.max(xx[1], Math.min(Hx, rx.vertical))]
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24711-L24715` → after: `L15416-L15417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15416-L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15416-L15417) · [Before (L24711-L24715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24711-L24715)

```diff
-       return Rr
-     }
- 
-     function Nr(rr) {
-       dr = rr
+       var xx;
+       return null === (xx = Kx.d.get("showDistantNametags")) || void 0 === xx || xx
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24719` → after: `L15421-L15431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15421-L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15421-L15431) · [Before (L24719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24719)

```diff
-       return Vr > 0
+       var xx;
+       return null !== (xx = function() {
+         const xx = new URLSearchParams(window.location.search).get(vx),
+           Ex = null === xx || "" === xx ? NaN : Number(xx);
+         return Number.isFinite(Ex) && Ex >= 0 ? Math.min(Ex, Bx) : null
+       }()) && void 0 !== xx ? xx : ox() ? 0 : rx
+     }
+   },
+   7411: (xx, Ex, Hx) => {
+     function Kx(xx, Ex) {
+       return Bx(xx, Ex)
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24722-L24723` → after: `L15434-L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15434-L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15434-L15435) · [Before (L24722-L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24722-L24723)

```diff
-     function zr(rr) {
-       return !(Vr + Zr.length > 0 && (dr || rr - gr < 1e3 / Math.min(Vr > 0 ? mr : 1 / 0, ...Zr.map((rr => rr.fps))) - xr)) && (gr = rr, !0)
+     function rx(xx, Ex) {
+       return Bx(vx(xx), vx(Ex))
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24727-L24728` → after: `L15439-L15448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15439-L15448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15439-L15448) · [Before (L24727-L24728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24727-L24728)

```diff
-       return Xr.push(rr), () => {
-         Xr = Xr.filter((Wr => Wr !== rr))
+       var Ex, Hx, Kx, rx, vx;
+       return {
+         textureOverrides: null !== (Ex = xx.textureOverrides) && void 0 !== Ex ? Ex : {},
+         modelOverrides: null !== (Hx = xx.modelOverrides) && void 0 !== Hx ? Hx : {},
+         skyBoxes: null !== (Kx = xx.skyBoxes) && void 0 !== Kx ? Kx : {},
+         customCss: null !== (rx = xx.customCss) && void 0 !== rx ? rx : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (vx = xx.animations) && void 0 !== vx ? vx : {}
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24732-L24740` → after: `L15452-L15458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15452-L15458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15452-L15458) · [Before (L24732-L24740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24732-L24740)

```diff
-     function pr() {
-       if (0 === Xr.length) return;
-       const rr = Xr;
-       Xr = [];
-       for (const or of rr) try {
-         or()
-       } catch (Wr) {
-         console.warn("[bloxd-previews] an after-draw callback threw", Wr)
-       }
+     function Bx(xx, Ex) {
+       if (xx === Ex) return !0;
+       if ("object" !== typeof xx || "object" !== typeof Ex || null === xx || null === Ex || Array.isArray(xx) !== Array.isArray(Ex)) return !1;
+       const Hx = xx,
+         Kx = Ex,
+         rx = Object.keys(Hx);
+       return rx.length === Object.keys(Kx).length && rx.every((xx => Object.prototype.hasOwnProperty.call(Kx, xx) && Bx(Hx[xx], Kx[xx])))
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24743-L24746` → after: `L15465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15465) · [Before (L24743-L24746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24743-L24746)

```diff
-   39957: (rr, Wr, or) => {
-     function mr(rr) {
-       return "fetch" === rr || "timeout" === rr || "integrity" === rr ? "download" : "browser"
-     }
+   7407: (xx, Ex, Hx) => {
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24748-L24755` → after: `L15467-L15468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15467-L15468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15467-L15468) · [Before (L24748-L24755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24748-L24755)

```diff
-       b: () => xr,
-       f: () => Rr,
-       g: () => Xr,
-       h: () => dr,
-       j: () => Zr,
-       m: () => gr,
-       n: () => mr,
-       o: () => Vr
+       c: () => Bx,
+       g: () => ox
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24757-L24785` → after: `L15470-L15472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15470-L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15470-L15472) · [Before (L24757-L24785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24757-L24785)

```diff
-     const xr = "https://discord.gg/playbloxd";
- 
-     function Vr(rr, Wr) {
-       return "download" === rr ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === rr || "noContext" === rr || "graphicsLost" === rr ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${rr}Title`,
-         help: `wasmUnsupported:${rr}Help${Wr?"App":""}`,
-         helpValues: {},
- ... (13 more removed lines; see GitHub link above)
+     var Kx = Hx(2801),
+       rx = Hx(7411);
+     let vx = null;
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24787-L24790` → after: `L15474-L15476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15474-L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15474-L15476) · [Before (L24787-L24790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24787-L24790)

```diff
-     function Zr(rr, Wr) {
-       return {
-         ...Vr(rr, Wr),
-         help: Wr ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${rr}StillHelp`
+     function Bx(xx) {
+       vx = {
+         pack: xx.metaData.id === Kx.b ? null : xx
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24795-L24803` → after: `L15481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15481) · [Before (L24795-L24803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24795-L24803)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${rr}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
+       return !(null === vx || !(0, rx.g)(vx.pack, xx)) && (vx = null, !0)
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24806-L24817` → after: `L15496-L15497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15496-L15497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15496-L15497) · [Before (L24806-L24817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24806-L24817)

```diff
-     function Rr(rr, Wr) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: Wr ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: rr.code
-         },
-         discordLink: Wr,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+     function fx() {
+       return !1
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24821-L24828` → after: `L15501-L15506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15501-L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15501-L15506) · [Before (L24821-L24828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24821-L24828)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
+       if (Bx.f) return;
+       const xx = (0, rx.pageOperatingSystem)();
+       if ("android" !== xx && "windows" !== xx) return;
+       if ("windows" === xx) {
+         if ((0, Bx.d)("webgl_default")) return;
+         return xx => "qualcomm" === (0, rx.normaliseGpuVendor)((0, vx.c)(xx).vendor)
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24832-L24842` → after: `L15512-L15528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15512-L15528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15512-L15528) · [Before (L24832-L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24832-L24842)

```diff
-     function Xr(rr, Wr, or) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: or ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: rr.reason
-         },
-         discordLink: null === rr.name,
-         confirm: Wr ? "general:reconnect" : rr.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+     function Tx(xx, Ex) {
+       if ("override" === xx) return () => !0;
+       const Hx = Ex();
+       return "setting" === xx && Hx === fx ? void 0 : Hx
+     }
+     async function px() {
+       try {
+         const xx = cx(),
+           Ex = navigator.gpu;
+         if (void 0 === xx || xx === fx || void 0 === Ex) return !1;
+         const Hx = await (0, vx.n)(Ex, {
+           seed: !1,
+           compatibility: xx
+         });
+         return "string" !== typeof Hx && Hx.compatibility && !(0, vx.f)(Hx.adapter)
+       } catch (xx) {
+ ... (1 more added lines; see GitHub link above)
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24846` → after: `L15532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15532) · [Before (L24846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24846)

```diff
-   39673: (rr, Wr, or) => {
+   37539: (xx, Ex, Hx) => {
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24848-L24861` → after: `L15534-L15535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15534-L15535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15534-L15535) · [Before (L24848-L24861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24848-L24861)

```diff
-       A: () => Nr,
-       E: () => Ur,
-       G: () => zr,
-       J: () => pr,
-       e: () => xr,
-       f: () => Er,
-       h: () => Zr,
-       j: () => Br,
-       m: () => Dr,
-       o: () => Sr,
-       q: () => Kr,
-       t: () => Vr,
-       u: () => Xr,
-       y: () => nr
+       c: () => rx,
+       d: () => Bx
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24865-L24868` → after: `L15538-L15662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15538-L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15538-L15662) · [Before (L24865-L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24865-L24868)

```diff
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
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
+       threshold: 10n ** 165n,
+ ... (109 more added lines; see GitHub link above)
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24870-L24873` → after: `L15664-L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15664-L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15664-L15665) · [Before (L24870-L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24870-L24873)

```diff
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
+       threshold: 10n ** 54n,
+       suffix: "SpD"
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24875-L24878` → after: `L15667-L15716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15667-L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15667-L15716) · [Before (L24875-L24878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24875-L24878)

```diff
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
+       threshold: 10n ** 51n,
+       suffix: "SD"
+     }, {
+       threshold: 10n ** 48n,
+       suffix: "QiD"
+     }, {
+       threshold: 10n ** 45n,
+       suffix: "QaD"
+     }, {
+       threshold: 10n ** 42n,
+       suffix: "TD"
+     }, {
+       threshold: 10n ** 39n,
+       suffix: "DD"
+     }, {
+       threshold: 10n ** 36n,
+ ... (34 more added lines; see GitHub link above)
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24882-L24899` → after: `L15720-L15739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15720-L15739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15720-L15739) · [Before (L24882-L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24882-L24899)

```diff
-       return (0, mr.q)(rr.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
-     }
- 
-     function Zr(rr, Wr) {
-       const {
-         numLines: or,
-         charsPerLine: mr
-       } = xr[Wr];
-       return Lr(rr, or, mr, !1)
-     }
-     const dr = 7 / 8,
-       Rr = .25,
-       gr = 8;
- 
-     function Xr(rr, Wr) {
-       return {
- ... (2 more removed lines; see GitHub link above)
+       let Ex, Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof xx) {
+         if (!Number.isFinite(xx)) return "0";
+         if (Math.abs(xx) < 100) {
+           const Ex = xx < 0 ? "-" : "",
+             Hx = Math.abs(xx);
+           return Hx >= 10 ? `${Ex}${Hx.toFixed(1).replace(/\.0$/,"")}` : `${Ex}${Hx.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         Ex = BigInt(Math.floor(xx))
+       } else Ex = xx;
+       const rx = Ex < 0n ? -Ex : Ex,
+         vx = Ex < 0n ? "-" : "",
+         Bx = rx.toString();
+       if (Bx.length <= Hx) return `${vx}${Bx}`;
+       const ox = 3 * Math.floor((Bx.length - 1) / 3);
+       if (ox < 3) return `${vx}${Bx}`;
+ ... (4 more added lines; see GitHub link above)
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24902-L24908` → after: `L15748-L15752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15748-L15752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15748-L15752) · [Before (L24902-L24908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24902-L24908)

```diff
- 
-     function nr(rr, Wr, or) {
-       const mr = Xr(rr, Wr),
-         {
-           numLines: Vr,
-           charsPerLine: Zr
-         } = xr[or];
+     const vx = Kx.map((xx => {
+       let {
+         threshold: Ex,
+         suffix: Hx
+       } = xx;
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24910-L24911` → after: `L15754-L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15754-L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15754-L15755) · [Before (L24910-L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24910-L24911)

```diff
-         numLines: Math.max(1, Math.floor(Vr / dr * mr.height)),
-         charsPerLine: Math.max(1, Math.floor(Zr * mr.width))
+         threshold: Number(Ex),
+         suffix: Hx
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24913-L24922` → after: `L15757-L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15757-L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15757-L15762) · [Before (L24913-L24922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24913-L24922)

```diff
-     }
- 
-     function Sr(rr, Wr, or, mr) {
-       const {
-         numLines: xr,
-         charsPerLine: Vr
-       } = nr(or, mr, Wr);
-       return Lr(rr, xr, Vr, !1)
-     }
-     const Er = 32e3;
+     })).filter((xx => {
+       let {
+         threshold: Ex
+       } = xx;
+       return Number.isFinite(Ex)
+     }));
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24925-L24968` → after: `L15765-L15769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15765-L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15765-L15769) · [Before (L24925-L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24925-L24968)

```diff
-       return rr.slice(0, Er)
-     }
-     const Nr = 512e3,
-       Ur = 64,
-       zr = Nr;
- 
-     function Dr(rr, Wr) {
-       const or = Math.max(0, zr - Wr),
-         mr = Math.min(Nr, or);
-       return rr.slice(0, mr)
-     }
-     const pr = {
-       book: {
-         numLines: 13,
-         charsPerLine: 19,
-         uiFontSize: 1.95
- ... (28 more removed lines; see GitHub link above)
+       const Ex = Math.abs(xx),
+         Hx = xx < 0 ? "-" : "";
+       for (const {
+           threshold: Kx,
+           suffix: rx
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24970` → after: `L15771-L15777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15771-L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15771-L15777) · [Before (L24970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24970)

```diff
-       return Vr.join("\n")
+         of vx)
+         if (Ex >= Kx) {
+           const xx = Ex / Kx;
+           if (xx >= 1e3) return `${Hx}${Ex.toExponential(2).replace("e+","e")}`;
+           let vx;
+           return vx = xx >= 100 ? Math.floor(xx).toString() : xx >= 10 ? xx.toFixed(1).replace(/\.0$/, "") : xx.toFixed(2).replace(/\.?0+$/, ""), `${Hx}${vx}${rx}`
+         } return `${Hx}${Ex}`
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24973-L24976` → after: `L15780-L15784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15780-L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15780-L15784) · [Before (L24973-L24976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24973-L24976)

```diff
-   40727: (rr, Wr, or) => {
-     function mr(rr, Wr) {
-       return null === rr || null === Wr ? rr === Wr : rr[0] === Wr[0] && rr[1] === Wr[1] && rr[2] === Wr[2]
-     }
+   37376: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => rx
+     });
+     var Kx = Hx(873);
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24979` → after: `L15787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15787) · [Before (L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24979)

```diff
-       return [rr[0] + .5, rr[1] + .5, rr[2] + .5]
+       return [Math.max(Kx.f.maxChunkHorizAddDistance, xx[0]), Math.max(Kx.f.maxChunkVertAddDistance, xx[1])]
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24986` → after: `L15790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15790) · [Before (L24986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24986)

```diff
-   40653: (rr, Wr, or) => {
+   37483: (xx, Ex, Hx) => {
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24988-L24989` → after: `L15792-L15795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15792-L15795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15792-L15795) · [Before (L24988-L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24988-L24989)

```diff
-       d: () => Rr,
-       e: () => dr
+       c: () => px,
+       f: () => Bx,
+       g: () => cx,
+       h: () => fx
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L24991-L24999` → after: `L15797-L15798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15797-L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15797-L15798) · [Before (L24991-L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L24991-L24999)

```diff
-     const mr = {
-         files: {
-           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
-           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
-         },
-         dependencies: [],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
-       },
+     var Kx = Hx(468);
+     const rx = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L25001-L25002` → after: `L15800-L15801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR15800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L15800-L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L15800-L15801) · [Before (L25001-L25002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L25001-L25002)

```diff
-         files: {
-           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
+         Damage: {
+           translationKey: "enchantments:damageDescription"
```
