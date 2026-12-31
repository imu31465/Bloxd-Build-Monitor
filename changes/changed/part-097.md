# Changed — Bundle Modifications Report (Part 097 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `97 / 100` (**258** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 096](part-096.md) · [Part 098 →](part-098.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/main.js` (1363 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 559. `bundles/bloxd.io/main.js` (Changed code · before: `L15941-L15950` → after: `L48679-L49026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R48679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L48679-L49026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L48679-L49026) · [Before (L15941-L15950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L15941-L15950)

```diff
-           }
- 
-           function VD(DD, ED, aD) {
-             null !== SD || "" === DD && "" === ED || (SD = {
-               vendor: DD,
-               architecture: ED
-             }, CD = aD)
-           }
- 
-           function eD() {
+           },
+           preload: async function() {
+             try {
+               await hU(!0)
+             } catch (UU) {
+               console.warn("Failed to preload a page's chunk", UU)
+             }
+           },
+           rendersInNavigation: function() {
+             return null !== sU && !aU
+           }
+         }
+       }
+       var HU = aU(2223),
+         sU = aU(2027);
+       const hU = "desktop" === (0, aU(2225).d)(),
+ ... (332 more added lines; see GitHub link above)
```

#### 560. `bundles/bloxd.io/main.js` (Changed code · before: `L15952-L15956` → after: `L49028-L49399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R49028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L49028-L49399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L49028-L49399) · [Before (L15952-L15956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L15952-L15956)

```diff
-             return mD && null !== (DD = cD) && void 0 !== DD && DD.renderer ? cD : yD
-           }
- 
-           function bD() {
-             return yD
+             null === (UU = this.room) || void 0 === UU || UU.leave(!0)
+           }, this.onVisibilityChange = () => {
+             if (null !== this.room && !document.hidden && Date.now() - this.lastHeardAt > CU) return console.warn("Social updates connection went silent while out of view, reconnecting"), this.detachRoom().leave(!1), void this.onConnectionLost(!0);
+             null !== this.room && document.hidden !== this.reportedHidden && (this.reportedHidden = document.hidden, this.room.send(vU.gb, this.reportedHidden))
+           }
+         }
+         isConnected() {
+           return null !== this.room
+         }
+         cameUpAfterOutage() {
+           return this.outageBeforeConnect
+         }
+         setPartyCode(UU) {
+           this.partyCode = UU, this.reportPartyCode(), this.reportViewingGame()
+         }
+         setViewingGame(UU) {
+ ... (356 more added lines; see GitHub link above)
```

#### 561. `bundles/bloxd.io/main.js` (Changed code · before: `L15958-L15960` → after: `L49401-L49404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R49401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L49401-L49404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L49401-L49404) · [Before (L15958-L15960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L15958-L15960)

```diff
- 
-           function WD() {
-             return SD
+         }
+         addStateListener(UU) {
+           return WU.addListener("socialStateUpdated", UU), () => {
+             WU.removeListener("socialStateUpdated", UU)
```

#### 562. `bundles/bloxd.io/main.js` (Changed code · before: `L15962-L15964` → after: `L49406-L49626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R49406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L49406-L49626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L49406-L49626) · [Before (L15962-L15964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L15962-L15964)

```diff
- 
-           function wD() {
-             return CD
+         }
+         localiseInvites(UU) {
+           const pU = Date.now(),
+             aU = [],
+             EU = new Set;
+           for (const {
+               sentAgoMs: cU,
+               expiresInMs: XU,
+               ...dU
+             }
+             of UU) {
+             if (EU.add(dU.id), this.answeredInviteIds.has(dU.id)) continue;
+             let UU = this.localInvites.get(dU.id);
+             UU || (UU = {
+               ...dU,
+               sentAt: pU - cU,
+ ... (205 more added lines; see GitHub link above)
```

#### 563. `bundles/bloxd.io/main.js` (Changed code · before: `L15966-L15969` → after: `L49628-L49730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R49628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L49628-L49730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L49628-L49730) · [Before (L15966-L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L15966-L15969)

```diff
- 
-           function MD(DD) {
-             var ED, aD;
-             FD ??= null !== (ED = null === (aD = DD.getSupportedExtensions()) || void 0 === aD ? void 0 : aD.includes("KHR_parallel_shader_compile")) && void 0 !== ED ? ED : null
+         }
+         hideDirectMessagesFrom(UU) {
+           this.hideWhere((pU => "directMessage" === pU.kind && XU(pU.conversation, UU)))
+         }
+         hideFriendRequests() {
+           this.hideWhere((UU => "friendRequests" === UU.kind || "notification" === UU.kind && "friendRequest" === UU.notification.payload.kind))
+         }
+         showInGamePrompt(UU) {
+           this.add({
+             key: "inGamePrompt" + this.nextMessageKey++,
+             kind: "inGamePrompt",
+             prompt: UU
+           })
+         }
+         showGamePublished(UU, pU) {
+           this.add({
+ ... (87 more added lines; see GitHub link above)
```

#### 564. `bundles/bloxd.io/main.js` (Changed code · before: `L15971-L15973` → after: `L49732-L49797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R49732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L49732-L49797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L49732-L49797) · [Before (L15971-L15973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L15971-L15973)

```diff
- 
-           function AD() {
-             return FD
+         }
+         getShownForMs(UU) {
+           const pU = this.firstShownAt.get(UU);
+           return void 0 === pU ? 0 : Date.now() - pU
+         }
+         noteActionShown(UU, pU) {
+           this.actionsShown.set(UU, {
+             actionId: pU,
+             shownAt: Date.now()
+           })
+         }
+         getActionShownForMs(UU, pU) {
+           const aU = this.actionsShown.get(UU);
+           return (null === aU || void 0 === aU ? void 0 : aU.actionId) === pU ? Date.now() - aU.shownAt : 0
+         }
+         hide(UU) {
+ ... (50 more added lines; see GitHub link above)
```

#### 565. `bundles/bloxd.io/main.js` (Changed code · before: `L15975-L15985` → after: `L49799-L50037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R49799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L49799-L50037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L49799-L50037) · [Before (L15975-L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L15975-L15985)

```diff
-           const PD = "high-performance";
- 
-           function ND(DD) {
-             const ED = document.createElement("canvas");
-             for (const aD of ["webgl2", "experimental-webgl2", "webgl", "experimental-webgl"]) {
-               const cD = ED.getContext(aD, DD);
-               if (cD) return {
-                 gl: cD,
-                 contextName: aD,
-                 webGl2: aD.endsWith("webgl2")
-               }
+         }
+         forgetTimer(UU) {
+           var pU;
+           clearTimeout(null === (pU = this.runningTimers.get(UU)) || void 0 === pU ? void 0 : pU.timeoutId), this.runningTimers.delete(UU), this.remainingMs.delete(UU), this.firstShownAt.delete(UU)
+         }
+         setToasts(UU) {
+           this.toasts = UU;
+           for (const pU of this.listeners) pU()
+         }
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => hU,
+         f: () => dU,
+         g: () => sU,
+         j: () => HU,
+ ... (223 more added lines; see GitHub link above)
```

#### 566. `bundles/bloxd.io/main.js` (Changed code · before: `L15987` → after: `L50039-L50352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R50039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L50039-L50352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L50039-L50352) · [Before (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L15987)

```diff
-             return null
+           }), pU);
+           EU.unref && EU.unref(), this.timerExpiration = UU, this.timer = EU
+         }
+         cancelTimer() {
+           this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
+         }
+         cancelTimers() {
+           return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
+         }
+         clear() {
+           const UU = this.dispose !== XU.prototype.dispose ? [...this] : [];
+           this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
+           for (const [pU, aU] of UU) this.dispose(aU, pU, "delete")
+         }
+         setTTL(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
+ ... (298 more added lines; see GitHub link above)
```

#### 567. `bundles/bloxd.io/main.js` (Changed code · before: `L15989-L16014` → after: `L50354-L50539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R50354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L50354-L50539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L50354-L50539) · [Before (L15989-L16014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L15989-L16014)

```diff
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             A: () => MD,
-             c: () => jD,
-             d: () => yD,
-             e: () => PD,
-             i: () => AD,
-             k: () => WD,
-             l: () => GD,
-             o: () => bD,
-             q: () => eD,
-             r: () => SD,
-             v: () => ND,
-             y: () => VD
-           });
-           var cD = aD(802),
- ... (10 more removed lines; see GitHub link above)
+         }
+         fields() {
+           if (null === this.described) return {
+             laterReads: "0"
+           };
+           const {
+             path: UU,
+             startedAt: pU,
+             sameHost: aU,
+             outcome: EU,
+             settledAt: cU
+           } = this.described;
+           return {
+             laterReads: String(this.started),
+             laterReadsAnswered: String(this.answered),
+             laterPath: UU,
+ ... (170 more added lines; see GitHub link above)
```

#### 568. `bundles/bloxd.io/main.js` (Changed code · before: `L16017-L16019` → after: `L50592-L50790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R50592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L50592-L50790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L50592-L50790) · [Before (L16017-L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16017-L16019)

```diff
- 
-           function SD() {
-             return uD
+         }
+         const sU = await bp(pU, jU, EU());
+         if (null !== sU.sharedRead) return aU("resumed", sU.sharedRead);
+         if (!sU.back || Mp() || !Kp()) throw dU;
+         return console.warn(`${UU} got no answer while the browser was offline, retrying now it's back:`, dU), aU("resumed")
+       }
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => HU,
+         f: () => XU,
+         g: () => dU
+       });
+       var EU = aU(455);
+       const cU = 2e4;
+ 
+       function XU(UU) {
+ ... (183 more added lines; see GitHub link above)
```

#### 569. `bundles/bloxd.io/main.js` (Changed code · before: `L16021-L16025` → after: `L50792-L51603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R50792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L50792-L51603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L50792-L51603) · [Before (L16021-L16025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16021-L16025)

```diff
-           let CD = !1;
-           const FD = [];
- 
-           function jD(DD) {
-             DD && !bD() && kD.h.setItem(TD, !0), VD()
+         },
+         hU = UU => {
+           if (!XU(UU)) return;
+           const pU = !UU.cancelBubble;
+           UU.stopPropagation(), pU && sU(UU)
+         },
+         DU = (UU, pU) => {
+           const aU = pU;
+           let EU = HU.get(UU);
+           return EU || (EU = new Set, HU.set(UU, EU)), EU.add(aU), document.addEventListener(UU, pU), () => {
+             EU.delete(aU), document.removeEventListener(UU, pU)
+           }
+         },
+         vU = UU => {
+           const pU = new PointerEvent("pointerdown", {
+             bubbles: !0
+ ... (796 more added lines; see GitHub link above)
```

#### 570. `bundles/bloxd.io/main.js` (Changed code · before: `L16027-L16032` → after: `L51605-L51658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R51605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L51605-L51658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L51605-L51658) · [Before (L16027-L16032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16027-L16032)

```diff
- 
-           function VD() {
-             if (!CD) {
-               CD = !0;
-               for (const ED of FD.splice(0)) try {
-                 ED()
+           let HU = !1;
+           const vU = () => {
+               HU = !0, void 0 !== dU && this.heldResources.get(dU) === aU && this.heldResources.delete(dU)
+             },
+             AU = {
+               progress: () => {
+                 HU || this.options.send(sU({
+                   kind: "progress",
+                   id: aU
+                 }))
+               },
+               ...void 0 === pU ? {} : {
+                 origin: pU
+               }
+             };
+           new Promise((UU => {
+ ... (38 more added lines; see GitHub link above)
```

#### 571. `bundles/bloxd.io/main.js` (Changed code · before: `L16034` → after: `L51660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R51660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L51660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L51660) · [Before (L16034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16034)

```diff
-                 console.error("Old Intel verdict listener failed", DD)
+                 console.error(`App bridge: a ${UU} listener threw:`, dU)
```

#### 572. `bundles/bloxd.io/main.js` (Changed code · before: `L16038-L16044` → after: `L51871-L52058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R51871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L51871-L52058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L51871-L52058) · [Before (L16038-L16044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16038-L16044)

```diff
- 
-           function eD(DD) {
-             CD ? DD() : FD.push(DD)
-           }
- 
-           function bD() {
-             return !0 === kD.h.getItem(TD)
+         },
+         NU = {
+           "ads.showBanner": "renderBanner",
+           "ads.hideBanner": "clearBanner",
+           "device.setOrientation": "setOrientation"
+         };
+ 
+       function LU(UU) {
+         return {
+           name: UU,
+           payload: EU.d.events[UU].payload
+         }
+       }
+       const GU = new Map([
+         ["notchSize", LU("device.safeArea")],
+         ["notificationPermission", LU("notifications.permission")],
+ ... (172 more added lines; see GitHub link above)
```

#### 573. `bundles/bloxd.io/main.js` (Changed code · before: `L16046-L16049` → after: `L52060-L52061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52060-L52061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52060-L52061) · [Before (L16046-L16049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16046-L16049)

```diff
- 
-           function WD() {
-             const DD = kD.h.getItem(vD);
-             return cD.j.includes(DD) ? DD : null
+           get appHello() {
+             return this.bridge.appHello
```

#### 574. `bundles/bloxd.io/main.js` (Changed code · before: `L16051-L16054` → after: `L52063-L52064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52063-L52064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52063-L52064) · [Before (L16051-L16054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16051-L16054)

```diff
- 
-           function wD() {
-             const DD = kD.h.getItem(sD);
-             return "number" === typeof DD && Number.isFinite(DD) ? DD : 0
+           get ready() {
+             return this.bridge.ready
```

#### 575. `bundles/bloxd.io/main.js` (Changed code · before: `L16056-L16060` → after: `L52066-L52067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52066-L52067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52066-L52067) · [Before (L16056-L16060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16056-L16060)

```diff
- 
-           function MD(DD, ED) {
-             kD.h.setItem(vD, DD), kD.h.setItem(nD, !ED);
-             const aD = "error" === DD || "timeout" === DD;
-             kD.h.setItem(sD, aD ? wD() + 1 : 0)
+           apply(UU, pU) {
+             this.switchedOff = (0, bU.o)(UU, pU)
```

#### 576. `bundles/bloxd.io/main.js` (Changed code · before: `L16062-L16064` → after: `L52069-L52070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52069-L52070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52069-L52070) · [Before (L16062-L16064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16062-L16064)

```diff
- 
-           function AD() {
-             return !0 === kD.h.getItem(nD)
+           isSwitchedOff(UU) {
+             return this.switchedOff.has(UU)
```

#### 577. `bundles/bloxd.io/main.js` (Changed code · before: `L16066-L16071` → after: `L52072-L52073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52072-L52073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52072-L52073) · [Before (L16066-L16071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16066-L16071)

```diff
- 
-           function PD() {
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mD.b.old_intel_webgpu_v1,
-               ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WD(),
-               aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wD();
-             return "old_intel_webgpu" !== DD ? "webgl2" : "pass" === ED ? "passed" : "misdraw" === ED || aD >= ID ? "failed" : "check"
+           supports(UU, pU) {
+             return !this.switchedOff.has(UU) && this.bridge.supports(UU, pU)
```

#### 578. `bundles/bloxd.io/main.js` (Changed code · before: `L16073-L16077` → after: `L52075-L52077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52075-L52077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52075-L52077) · [Before (L16073-L16077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16073-L16077)

```diff
- 
-           function ND() {
-             const DD = WD(),
-               ED = PD(void 0, DD);
-             return null === DD || "passed" !== ED && "failed" !== ED || yD(DD), ED
+           request(UU, pU) {
+             const aU = (0, nU.k)(UU);
+             return this.switchedOff.has(aU) && !rU(UU, pU) ? Promise.reject(new DU.e("unsupported", `${aU} is switched off in this app version`)) : this.bridge.request(UU, pU)
```

#### 579. `bundles/bloxd.io/main.js` (Changed code · before: `L16079-L16107` → after: `L52079-L52080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52079-L52080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52079-L52080) · [Before (L16079-L16107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16079-L16107)

```diff
- 
-           function GD(DD) {
-             return "webgl2" === DD ? "old_intel_driver" : "failed" === DD ? "old_intel_selftest" : null
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => vD,
-             d: () => yD,
-             e: () => nD,
-             g: () => uD
-           });
-           var cD = aD(788),
-             mD = aD(44),
-             kD = aD(795);
- 
-           function TD(DD) {
- ... (13 more removed lines; see GitHub link above)
+           emit(UU, pU) {
+             this.switchedOff.has((0, nU.k)(UU)) || this.bridge.emit(UU, pU)
```

#### 580. `bundles/bloxd.io/main.js` (Changed code · before: `L16109-L16120` → after: `L52082-L52083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52082-L52083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52082-L52083) · [Before (L16109-L16120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16109-L16120)

```diff
-           const vD = function() {
-             const DD = {};
-             for (const ED in kD.Ob) DD[ED] = TD(ED);
-             return DD
-           }();
- 
-           function nD(DD) {
-             const ED = kD.Ob[DD].bucketWeights;
-             return Object.entries(ED).some((DD => {
-               let [ED, aD] = DD;
-               return "control" !== ED && aD > 0
-             }))
+           on(UU, pU) {
+             return this.bridge.on(UU, pU)
```

#### 581. `bundles/bloxd.io/main.js` (Changed code · before: `L16122-L16125` → after: `L52085-L52086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52085-L52086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52085-L52086) · [Before (L16122-L16125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16122-L16125)

```diff
-           const sD = new Set;
- 
-           function ID(DD) {
-             return `ab_exposed_${DD}`
+           handle(UU, pU) {
+             this.bridge.handle(UU, pU)
```

#### 582. `bundles/bloxd.io/main.js` (Changed code · before: `L16127-L16129` → after: `L52088-L52091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52088-L52091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52088-L52091) · [Before (L16127-L16129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16127-L16129)

```diff
- 
-           function uD(DD) {
-             sD.has(DD) || (sD.add(DD), mD.h.setItem(ID(DD), !0))
+         }(JU),
+         kU = null !== yU && void 0 !== yU ? yU : new class {
+           constructor() {
+             this.appHello = null, this.ready = Promise.resolve()
```

#### 583. `bundles/bloxd.io/main.js` (Changed code · before: `L16131-L16133` → after: `L52093-L52094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52093-L52094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52093-L52094) · [Before (L16131-L16133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16131-L16133)

```diff
- 
-           function yD(DD) {
-             return sD.has(DD) || !0 === mD.h.getItem(ID(DD))
+           supports() {
+             return !1
```

#### 584. `bundles/bloxd.io/main.js` (Changed code · before: `L16135-L16142` → after: `L52096-L53217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R52096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L52096-L53217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L52096-L53217) · [Before (L16135-L16142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16135-L16142)

```diff
-         }, , , (DD, ED, aD) => {
-           function cD(DD, ED, aD) {
-             let cD = 0;
-             for (const kD in DD) cD += DD[kD];
-             let mD = 0;
-             for (const kD in DD)
-               if (mD += DD[kD], DD[kD] > 0 && ED <= mD / cD) return kD;
-             throw new Error(`Failed to determine A/B testing bucket: test key=${aD} user percentile=${ED} bucket weights=${JSON.stringify(DD)}`)
+           request() {
+             return Promise.reject(new DU.e("notInApp", "Not in the mobile app"))
+           }
+           emit() {}
+           on() {
+             return () => {}
+           }
+           handle() {}
+         };
+       window.onMessageFromRN = UU => {
+         let pU;
+         try {
+           pU = JSON.parse(UU)
+         } catch (cU) {
+           return void console.warn("App bridge: dropped a message that isn't JSON:", cU)
+         }
+ ... (1106 more added lines; see GitHub link above)
```

#### 585. `bundles/bloxd.io/main.js` (Changed code · before: `L16144-L16145` → after: `L53219-L54265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R53219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L53219-L54265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L53219-L54265) · [Before (L16144-L16145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16144-L16145)

```diff
-           aD.d(ED, {
-             b: () => cD
+           if ("hidden" === document.visibilityState) {
+             const UU = () => {
+               "visible" === document.visibilityState && (document.removeEventListener("visibilitychange", UU), this.reloadOutsideGame())
+             };
+             document.addEventListener("visibilitychange", UU), this.stopShownWait = () => {
+               document.removeEventListener("visibilitychange", UU)
+             }
+           } else this.waitForTurn()
+         }
+         reloadIfScheduled() {
+           this.isScheduled && this.reload()
+         }
+         get isReloading() {
+           return this.hasReloaded || this.wasRefused && (0, dU.t)()
+         }
+         reload() {
+ ... (1031 more added lines; see GitHub link above)
```

#### 586. `bundles/bloxd.io/main.js` (Changed code · before: `L16147-L16190` → after: `L54267-L55352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R54267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L54267-L55352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L54267-L55352) · [Before (L16147-L16190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16147-L16190)

```diff
-         }, , , , , , , (DD, ED, aD) => {
-           function cD(DD) {
-             return DD in zD
-           }
-           aD.d(ED, {
-             Ab: () => iD,
-             B: () => xD,
-             Db: () => uD,
-             F: () => CD,
-             Fb: () => vD,
-             G: () => KD,
-             I: () => yD,
-             Jb: () => mD,
-             M: () => MD,
-             Mb: () => sD,
-             N: () => PD,
- ... (28 more removed lines; see GitHub link above)
+         }), {
+           once: !0
+         })
+       }
+       let rp = 0,
+         Tp = null,
+         fp = hU.e;
+ 
+       function Wp(UU) {
+         if (!fp) return;
+         rp++;
+         const pU = () => {
+           rp--
+         };
+         if (UU.then(pU, pU), null === Tp) {
+           const UU = performance.now();
+ ... (1070 more added lines; see GitHub link above)
```

#### 587. `bundles/bloxd.io/main.js` (Changed code · before: `L16192-L16866` → after: `L55354-L56100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R55354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L55354-L56100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L55354-L56100) · [Before (L16192-L16866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16192-L16866)

```diff
-           const mD = "firefox_exempt",
-             kD = "unexposed",
-             TD = "not_new_device",
-             vD = new Set,
-             nD = "not_old_intel",
-             sD = "not_win_old_chromium",
-             ID = "not_loss_light",
-             uD = "not_vega",
-             yD = "not_iphone_lowmem",
-             SD = "not_ios_mid_frames",
-             CD = "not_ios_bloxd_web",
-             FD = "not_ipad_safari_bloxd",
-             jD = "not_party_home",
-             VD = "not_ios15_app",
-             eD = "not_ios_webkit15",
-             bD = "not_ios_model_workers",
- ... (659 more removed lines; see GitHub link above)
+           bU = !0 === await UU.getResult()
+         }
+         return {
+           accessToken: HU,
+           preferDiscordName: bU
+         }
+       }
+       async function fU(UU, pU) {
+         const aU = await hU.bloxdSdkManager.discordActivity();
+         await aU.authenticate(UU).catch((pU => {
+           if (!(0, sU.j)(pU) || !aU.isAuthenticatedWith(UU)) throw (0, vU.b)(pU), new rU.LoginFailError(XU.c.DISCORD, "auth:discordLoginFailedRetry", {
+             showPopup: !0
+           })
+         })), aU.setCachedAccessToken(UU), aU.setGuilds(pU);
+         const {
+           guildId: EU
+ ... (731 more added lines; see GitHub link above)
```

#### 588. `bundles/bloxd.io/main.js` (Changed code · before: `L16868-L16876` → after: `L56102-L56146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R56102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L56102-L56146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L56102-L56146) · [Before (L16868-L16876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16868-L16876)

```diff
-                 arms: {
-                   tomorrow_gift: {
-                     label: "Come-back gift",
-                     description: "A minute in, a card promises an Iron Pickaxe; a visit at least 12 hours later gives it."
-                   },
-                   control: {
-                     label: "No gift (current)",
-                     description: "Nothing promised."
-                   }
+                 children: AU ? (0, rU.h)((0, vU.d)(UU.entityName, bU)).map(((UU, pU) => (0, lU.jsxs)(EU.Fragment, {
+                   children: [pU > 0 && (0, lU.jsx)("wbr", {}), UU]
+                 }, pU))) : (0, vU.d)(UU.entityName, bU)
+               }), void 0 !== cU && UU.entityName === cU && VU]
+             }, hU);
+             if ("translationKey" in UU) return (0, lU.jsx)("div", {
+               className: `IndividualText ${aU}`,
+               children: qU(UU)
+             }, `${hU}|${UU.translationKey}`);
+             if ((0, HU.Yb)(UU)) return (0, lU.jsx)(zU, {
+               bar: UU
+             }, hU);
+             if ((0, HU.Wb)(UU)) return (0, lU.jsx)(IU, {
+               binding: UU
+             }, hU);
+             if ("icon" in UU || "item" in UU) {
+ ... (29 more added lines; see GitHub link above)
```

#### 589. `bundles/bloxd.io/main.js` (Changed code · before: `L16878-L17327` → after: `L56148-L58379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R56148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L56148-L58379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L56148-L58379) · [Before (L16878-L17327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L16878-L17327)

```diff
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["game_name_with_variation"],
-                 primaryMetric: "return_days_1_to_7"
-               },
-               ios_model_workers_v1: {
-                 name: "One model worker on the iPad app",
-                 summary: "Stopped 12-16: whether one 3D model worker, not two, cuts crashes on A-chip iPads in the iOS app; it read more, so two.",
-                 arms: {
-                   one: {
-                     label: "One model worker",
-                     description: "3D models build on one background worker, to save memory."
-                   },
-                   control: {
-                     label: "Two model workers (current)",
-                     description: "3D models build on two background workers, as before."
-                   }
- ... (434 more removed lines; see GitHub link above)
+                 onPointerDown: dU && (UU => {
+                   UU.preventDefault()
+                 }),
+                 onClick: dU && (() => {
+                   var UU;
+                   dU !== sU.f ? null === (UU = window.open(dU, "_blank")) || void 0 === UU || UU.focus() : (0, TU.b)("chatLink")
+                 }),
+                 children: MU
+               }, hU);
+               return KU ? (0, lU.jsxs)(EU.Fragment, {
+                 children: [CU, VU]
+               }, hU) : CU
+             }
+           }))
+         }) : null
+       }
+ ... (2216 more added lines; see GitHub link above)
```

#### 590. `bundles/bloxd.io/main.js` (Changed code · before: `L17329-L17332` → after: `L58381-L58384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58381-L58384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58381-L58384) · [Before (L17329-L17332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L17329-L17332)

```diff
-                 bucketWeights: {
-                   webgl_hold: 0,
-                   webgpu_packs_paused: 0,
-                   control: 1
+                 googlePlay: {
+                   store: "googlePlay",
+                   productId: `${UU.id}_sub`,
+                   basePlanId: aU
```

#### 591. `bundles/bloxd.io/main.js` (Changed code · before: `L17334-L17341` → after: `L58386-L58388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58386-L58388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58386-L58388) · [Before (L17334-L17341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L17334-L17341)

```diff
-                 recordCcuAnalytics: !0,
-                 extraLabelValues: [ND],
-                 primaryMetric: "visit_play_minutes"
-               },
-               inventory_character_v1: {
-                 bucketWeights: {
-                   control: 1,
-                   beside: 1
+                 xsolla: {
+                   store: "xsolla",
+                   planExternalId: XU
```

#### 592. `bundles/bloxd.io/main.js` (Changed code · before: `L17343-L17357` → after: `L58390-L58392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58390-L58392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58390-L58392) · [Before (L17343-L17357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L17343-L17357)

```diff
-                 recordCcuAnalytics: !0,
-                 ccuAnalyticsOtherLabels: ["site_used"],
-                 ccuFromExposure: !0,
-                 primaryMetric: "visit_play_minutes",
-                 name: "Your character in the inventory",
-                 summary: "Whether showing the player's own character, in their skin and armour, beside the inventory makes them play longer.",
-                 arms: {
-                   control: {
-                     label: "Current inventory",
-                     description: "The inventory as today, with no character."
-                   },
-                   beside: {
-                     label: "Beside the inventory",
-                     description: "Your character stands beside the panels on every screen, chests and workbenches too, where there's room."
-                   }
+                 testStore: {
+                   store: "testStore",
+                   productId: XU
```

#### 593. `bundles/bloxd.io/main.js` (Changed code · before: `L17360-L18116` → after: `L58395-L58397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58395-L58397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58395-L58397) · [Before (L17360-L18116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L17360-L18116)

```diff
-               pvr_app_picture_v1: {
-                 name: "Picture sharpness in the Android app on PowerVR",
-                 summary: "In the Android app on PowerVR graphics chips, whether a coarser picture, or one that stays the same, makes players play longer.",
-                 arms: {
-                   coarser: {
-                     label: "Coarser pixels",
-                     description: "The game draws one pixel size coarser than it would, all session."
-                   },
-                   steady: {
-                     label: "One steady sharpness",
-                     description: "The game picks a sharpness in the first minutes of play and keeps it for a week."
-                   },
-                   control: {
-                     label: "As before (current)",
-                     description: "The picture's sharpness steps down and back up as before."
-                   }
- ... (741 more removed lines; see GitHub link above)
+               subscriptionGroup: {
+                 id: `${UU.id}_sub`,
+                 level: 1
```

#### 594. `bundles/bloxd.io/main.js` (Changed code · before: `L18118-L18127` → after: `L58399-L58465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58399-L58465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58399-L58465) · [Before (L18118-L18127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18118-L18127)

```diff
-               y8: {
-                 enabled: !1,
-                 showPrivacyPolicy: !1,
-                 adConfig: {
-                   playPrerollOnJoin: !1,
-                   showRewardedAds: !1,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               displayName: `${CU(UU.id)} SuperGems every ${cU}`,
+               chargePeriod: EU,
+               usdListPrice: UU.usdListPrice
+             }
+           }))
+         })),
+         TU = new Map(nU.flatMap((UU => MU.map((pU => {
+           let {
+             period: aU
+           } = pU;
+           return [KU(UU.id, aU), {
+             packId: UU.id,
+             period: aU
+           }]
+         })))));
+ 
+ ... (51 more added lines; see GitHub link above)
```

#### 595. `bundles/bloxd.io/main.js` (Changed code · before: `L18129-L18138` → after: `L58467-L58470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58467-L58470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58467-L58470) · [Before (L18129-L18138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18129-L18138)

```diff
-               gamemonetize: {
-                 enabled: !1,
-                 showPrivacyPolicy: !1,
-                 adConfig: {
-                   playPrerollOnJoin: !0,
-                   showRewardedAds: !1,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               googlePlay: {
+                 store: "googlePlay",
+                 productId: `member_cores_${aU}`,
+                 basePlanId: EU.id
```

#### 596. `bundles/bloxd.io/main.js` (Changed code · before: `L18140-L18149` → after: `L58472-L58474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58472-L58474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58472-L58474) · [Before (L18140-L18149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18140-L18149)

```diff
-               gamedistribution: {
-                 enabled: !1,
-                 showPrivacyPolicy: !1,
-                 adConfig: {
-                   playPrerollOnJoin: !1,
-                   showRewardedAds: !1,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               xsolla: {
+                 store: "xsolla",
+                 planExternalId: pU
```

#### 597. `bundles/bloxd.io/main.js` (Changed code · before: `L18151-L18160` → after: `L58476-L58540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58476-L58540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58476-L58540) · [Before (L18151-L18160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18151-L18160)

```diff
-               yandex: {
-                 enabled: !1,
-                 showPrivacyPolicy: !1,
-                 adConfig: {
-                   playPrerollOnJoin: !1,
-                   showRewardedAds: !1,
-                   canUseBanners: !1,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               testStore: {
+                 store: "testStore",
+                 productId: pU
+               }
+             },
+             subscriptionGroup: {
+               id: RU,
+               level: aU,
+               upgradesInPlace: !0
+             },
+             displayName: `${zU(aU)} (${EU.id})`,
+             chargePeriod: EU.chargePeriod,
+             usdListPrice: EU.usdCentsPerCore * aU / 100
+           }
+         })),
+         uU = ["bloxd"],
+ ... (49 more added lines; see GitHub link above)
```

#### 598. `bundles/bloxd.io/main.js` (Changed code · before: `L18162-L18171` → after: `L58542-L58545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58542-L58545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58542-L58545) · [Before (L18162-L18171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18162-L18171)

```diff
-               discord: {
-                 enabled: !0,
-                 showPrivacyPolicy: !0,
-                 adConfig: {
-                   playPrerollOnJoin: !1,
-                   showRewardedAds: !1,
-                   canUseBanners: !1,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               googlePlay: {
+                 store: "googlePlay",
+                 productId: "super_rank",
+                 basePlanId: "monthly"
```

#### 599. `bundles/bloxd.io/main.js` (Changed code · before: `L18173-L18182` → after: `L58547-L58549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58547-L58549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58547-L58549) · [Before (L18173-L18182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18173-L18182)

```diff
-               coolmathgames: {
-                 enabled: !0,
-                 showPrivacyPolicy: !1,
-                 adConfig: {
-                   playPrerollOnJoin: !0,
-                   showRewardedAds: !1,
-                   canUseBanners: !1,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               xsolla: {
+                 store: "xsolla",
+                 planExternalId: "super_rank_monthly"
```

#### 600. `bundles/bloxd.io/main.js` (Changed code · before: `L18184-L18193` → after: `L58551-L58570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58551-L58570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58551-L58570) · [Before (L18184-L18193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18184-L18193)

```diff
-               mobileIos: {
-                 enabled: !0,
-                 showPrivacyPolicy: !1,
-                 adConfig: {
-                   playPrerollOnJoin: !0,
-                   showRewardedAds: !0,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               testStore: {
+                 store: "testStore",
+                 productId: "super_rank_monthly"
+               }
+             },
+             subscriptionGroup: {
+               id: "ranks",
+               level: 1
+             },
+             displayName: "Super Rank (monthly)",
+             chargePeriod: dU,
+             usdListPrice: 3.99
+           }, {
+             id: "hyper_rank_monthly",
+             type: "subscription",
+             entitlementIds: ["hyper_rank"],
+ ... (4 more added lines; see GitHub link above)
```

#### 601. `bundles/bloxd.io/main.js` (Changed code · before: `L18195-L18204` → after: `L58572-L58575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58572-L58575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58572-L58575) · [Before (L18195-L18204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18195-L18204)

```diff
-               mobileAndroid: {
-                 enabled: !0,
-                 showPrivacyPolicy: !0,
-                 adConfig: {
-                   playPrerollOnJoin: !0,
-                   showRewardedAds: !0,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               googlePlay: {
+                 store: "googlePlay",
+                 productId: "hyper_rank",
+                 basePlanId: "monthly"
```

#### 602. `bundles/bloxd.io/main.js` (Changed code · before: `L18206-L18215` → after: `L58577-L58579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58577-L58579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58577-L58579) · [Before (L18206-L18215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18206-L18215)

```diff
-               msnPlay: {
-                 enabled: !0,
-                 showPrivacyPolicy: !0,
-                 adConfig: {
-                   playPrerollOnJoin: !1,
-                   showRewardedAds: !0,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !1
-                 }
+               xsolla: {
+                 store: "xsolla",
+                 planExternalId: "hyper_rank_monthly"
```

#### 603. `bundles/bloxd.io/main.js` (Changed code · before: `L18217-L18225` → after: `L58581-L58584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58581-L58584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58581-L58584) · [Before (L18217-L18225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18217-L18225)

```diff
-               desktopMicrosoftStore: {
-                 enabled: !0,
-                 showPrivacyPolicy: !0,
-                 adConfig: {
-                   playPrerollOnJoin: !0,
-                   showRewardedAds: !0,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
+               discord: {
+                 store: "discord",
+                 skuIdByApp: {
+                   production: "1578364108422647899"
```

#### 604. `bundles/bloxd.io/main.js` (Changed code · before: `L18228-L18237` → after: `L58587-L58589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58587-L58589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58587-L58589) · [Before (L18228-L18237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18228-L18237)

```diff
-               gxGames: {
-                 enabled: !0,
-                 showPrivacyPolicy: !0,
-                 adConfig: {
-                   playPrerollOnJoin: !1,
-                   showRewardedAds: !1,
-                   canUseBanners: !1,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
+               testStore: {
+                 store: "testStore",
+                 productId: "hyper_rank_monthly"
```

#### 605. `bundles/bloxd.io/main.js` (Changed code · before: `L18240-L18246` → after: `L58592-L58606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58592-L58606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58592-L58606) · [Before (L18240-L18246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18240-L18246)

```diff
-             CD = {
-               ...SD,
-               minijuegos: {
-                 enabled: !0
-               },
-               playground123: {
-                 enabled: !0
+             subscriptionGroup: {
+               id: "ranks",
+               level: 2
+             },
+             displayName: "Hyper Rank (monthly)",
+             chargePeriod: dU,
+             usdListPrice: 11.99
+           }, {
+             id: sU,
+             type: "subscription",
+             entitlementIds: ["hyper_rank"],
+             storeProducts: {
+               appStore: {
+                 store: "appStore",
+                 productId: sU
```

#### 606. `bundles/bloxd.io/main.js` (Changed code · before: `L18248-L18249` → after: `L58608-L58611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58608-L58611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58608-L58611) · [Before (L18248-L18249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18248-L18249)

```diff
-               nowgg: {
-                 enabled: !0
+               googlePlay: {
+                 store: "googlePlay",
+                 productId: "hyper_rank",
+                 basePlanId: "weekly"
```

#### 607. `bundles/bloxd.io/main.js` (Changed code · before: `L18251-L18252` → after: `L58613-L58615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58613-L58615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58613-L58615) · [Before (L18251-L18252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18251-L18252)

```diff
-               crazyGamesNinetyNineNightsBundle: {
-                 enabled: !0
+               xsolla: {
+                 store: "xsolla",
+                 planExternalId: sU
```

#### 608. `bundles/bloxd.io/main.js` (Changed code · before: `L18254-L18255` → after: `L58617-L58619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58617-L58619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58617-L58619) · [Before (L18254-L18255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18254-L18255)

```diff
-               viverse: {
-                 enabled: !0
+               testStore: {
+                 store: "testStore",
+                 productId: sU
```

#### 609. `bundles/bloxd.io/main.js` (Changed code · before: `L18258-L18306` → after: `L58622-L58638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58622-L58638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58622-L58638) · [Before (L18258-L18306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18258-L18306)

```diff
-             FD = mD.ib.filter((DD => SD[DD].enabled)),
-             jD = mD.mb.filter((DD => CD[DD].enabled)),
-             VD = "siteUsed",
-             eD = "subsiteUsed",
-             bD = "siteUsed";
- 
-           function WD(DD) {
-             return mD.t.includes(DD) && SD[DD].enabled
-           }
-           const wD = function() {
-             let DD = "bloxd";
-             const ED = (0, vD.b)();
-             if (null !== ED) {
-               TD.currentUrl.removeSearchParam(VD);
-               const DD = "ios" === ED.platform ? "mobileIos" : "mobileAndroid";
-               return kD.j.setItem(bD, DD), DD
- ... (33 more removed lines; see GitHub link above)
+             subscriptionGroup: {
+               id: "ranks",
+               level: 2
+             },
+             displayName: "Hyper Rank (7 days)",
+             chargePeriod: HU,
+             usdListPrice: 7.99
+           }, ...BU],
+           offerings: [{
+             id: "premium_currency",
+             packages: nU.map((UU => {
+               let {
+                 id: pU
+               } = UU;
+               return {
+                 id: pU,
+ ... (1 more added lines; see GitHub link above)
```

#### 610. `bundles/bloxd.io/main.js` (Changed code · before: `L18308-L18432` → after: `L58640-L58665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58640-L58665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58640-L58665) · [Before (L18308-L18432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18308-L18432)

```diff
-               return DD
-             }(wD),
-             AD = function() {
-               const DD = ID();
-               return !(yD(DD) || -1 !== DD.indexOf("localhost:") || -1 !== DD.indexOf("https://bloxdhop") || -1 !== DD.indexOf("https://www.bloxdhop") || -1 !== DD.indexOf("bloxd.io") || -1 !== DD.indexOf("192.168") || !(0, nD.d)() && (0, cD.n)(function(DD) {
-                 try {
-                   return new URL(DD).hostname
-                 } catch {
-                   return ""
-                 }
-               }(DD)))
-             }();
- 
-           function PD() {
-             return "discord" === wD
-           }
- ... (109 more removed lines; see GitHub link above)
+             }))
+           }, {
+             id: "hyper_rank",
+             packages: [{
+               id: "$rc_monthly",
+               productId: "hyper_rank_monthly"
+             }]
+           }, {
+             id: "hyper_rank_weekly_test",
+             packages: [{
+               id: "$rc_weekly",
+               productId: sU
+             }, {
+               id: "$rc_monthly",
+               productId: "hyper_rank_monthly"
+             }]
+ ... (10 more added lines; see GitHub link above)
```

#### 611. `bundles/bloxd.io/main.js` (Changed code · before: `L18481-L18487` → after: `L58668-L58701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58668-L58701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58668-L58701) · [Before (L18481-L18487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18481-L18487)

```diff
-           }
- 
-           function sD(DD, ED) {
-             return "bigint" === typeof ED ? ED.toString() : ED
-           }
- 
-           function ID(DD) {
+           }))), {
+             id: RU,
+             packages: BU.map((UU => {
+               let {
+                 id: pU
+               } = UU;
+               return {
+                 id: pU,
+                 productId: pU
+               }
+             }))
+           }, {
+             id: "supergem_gift_cards",
+             packages: NU.map((UU => {
+               let {
+                 id: pU
+ ... (18 more added lines; see GitHub link above)
```

#### 612. `bundles/bloxd.io/main.js` (Changed code · before: `L18489-L18495` → after: `L58703-L58890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R58703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L58703-L58890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L58703-L58890) · [Before (L18489-L18495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18489-L18495)

```diff
-               get value() {
-                 {
-                   const ED = DD();
-                   return Object.defineProperty(this, "value", {
-                     value: ED
-                   }), ED
-                 }
+               id: pU,
+               offeringId: pU
+             }
+           })), {
+             id: FU,
+             offeringId: RU
+           }, {
+             id: "giftCardPage",
+             offeringId: "supergem_gift_cards"
+           }]
+         }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => cU,
+         g: () => XU,
+         i: () => HU,
+ ... (172 more added lines; see GitHub link above)
```

#### 613. `bundles/bloxd.io/main.js` (Changed code · before: `L18499-L18522` → after: `L59726-L59787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59726-L59787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59726-L59787) · [Before (L18499-L18522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18499-L18522)

```diff
- 
-           function uD(DD) {
-             return null === DD || void 0 === DD
-           }
- 
-           function yD(DD) {
-             const ED = DD.startsWith("^") ? 1 : 0,
-               aD = DD.endsWith("$") ? DD.length - 1 : DD.length;
-             return DD.slice(ED, aD)
-           }
-           const SD = Symbol("evaluating");
- 
-           function CD(DD, ED, aD) {
-             let cD;
-             Object.defineProperty(DD, ED, {
-               get() {
- ... (8 more removed lines; see GitHub link above)
+         }), [pU, hU, EU]), pU ? void 0 !== hU ? YU(UU, EU, hU) : HU ? [] : null : null
+       }
+ 
+       function xU(UU) {
+         var pU;
+         const {
+           showProgressUpdateMessage: aU,
+           linkOnly: EU = !1,
+           onPress: cU
+         } = UU, XU = ZU(UU);
+         return null !== (pU = null === XU || void 0 === XU ? void 0 : XU.map((UU => {
+           var pU;
+           return (0, lU.jsx)(qU.d, {
+             userContextType: UU,
+             showProgressUpdateMessage: aU,
+             operation: EU ? sU.SetUserContextOp.LINK : sU.SetUserContextOp.LOGIN,
+ ... (46 more added lines; see GitHub link above)
```

#### 614. `bundles/bloxd.io/main.js` (Changed code · before: `L18525-L18527` → after: `L59873-L59883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59873-L59883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59873-L59883) · [Before (L18525-L18527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18525-L18527)

```diff
- 
-           function FD(DD, ED, aD) {
-             Object.defineProperty(DD, ED, {
+           case "choice":
+             return {
+               value: pU
+             };
+           case "multi": {
+             const aU = "" === pU ? [] : pU.split("~"),
+               EU = new Set(UU.options.map((UU => UU.value))),
+               cU = aU.filter((UU => !EU.has(UU)));
+             let XU = [...new Set(aU.filter((UU => EU.has(UU))))],
+               dU = cU.length ? `dropped unknown ${cU.join(", ")}` : void 0;
+             return void 0 !== UU.max && XU.length > UU.max && (XU = XU.slice(0, UU.max), dU = `${dU?dU+"; ":""}kept the first ${UU.max}`), {
```

#### 615. `bundles/bloxd.io/main.js` (Changed code · before: `L18529-L18540` → after: `L59885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59885) · [Before (L18529-L18540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18529-L18540)

```diff
-               writable: !0,
-               enumerable: !0,
-               configurable: !0
-             })
-           }
- 
-           function jD() {
-             const DD = {};
-             for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
-             for (const mD of aD) {
-               const ED = Object.getOwnPropertyDescriptors(mD);
-               Object.assign(DD, ED)
+               warning: dU
```

#### 616. `bundles/bloxd.io/main.js` (Changed code · before: `L18544-L18554` → after: `L59888-L59898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59888-L59898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59888-L59898) · [Before (L18544-L18554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18544-L18554)

```diff
-           const VD = "captureStackTrace" in Error ? Error.captureStackTrace : function() {};
- 
-           function eD(DD) {
-             return "object" === typeof DD && null !== DD && !Array.isArray(DD)
-           }
-           ID((() => {
-             if ("undefined" !== typeof navigator && navigator?.userAgent?.includes("Cloudflare")) return !1;
-             try {
-               return new Function(""), !0
-             } catch (DD) {
-               return !1
+           case "slider": {
+             const aU = Number(pU);
+             if ("" === pU.trim() || !Number.isFinite(aU)) return {
+               warning: `"${pU}" is not a number`
+             };
+             const cU = (0, EU.d)(UU, aU);
+             return cU === aU ? {
+               value: cU
+             } : {
+               value: cU,
+               warning: `${pU} moved to ${cU} (${UU.min}-${UU.max}, step ${UU.step})`
```

#### 617. `bundles/bloxd.io/main.js` (Changed code · before: `L18577-L18586` → after: `L59901-L59904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59901-L59904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59901-L59904) · [Before (L18577-L18586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18577-L18586)

```diff
- 
-           function AD(DD) {
-             const ED = DD;
-             if (!ED) return {};
-             if ("string" === typeof ED) return {
-               error: () => ED
-             };
-             if (void 0 !== ED?.message) {
-               if (void 0 !== ED?.error) throw new Error("Cannot specify both `message` and `error` params");
-               ED.error = ED.message
+           case "colour": {
+             let UU = pU.replace(/^#/, "").toLowerCase();
+             return /^[0-9a-f]{3}$/.test(UU) && (UU = UU.replace(/./g, (UU => UU + UU))), {
+               value: "#" + UU
```

#### 618. `bundles/bloxd.io/main.js` (Changed code · before: `L18593` → after: `L59907-L59915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59907-L59915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59907-L59915) · [Before (L18593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18593)

```diff
-           Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER, Number.MAX_VALUE, Number.MAX_VALUE;
+           case "text":
+             return void 0 !== UU.maxLength && pU.length > UU.maxLength ? {
+               value: pU.slice(0, UU.maxLength),
+               warning: `cut to ${UU.maxLength} characters`
+             } : {
+               value: pU
+             }
+         }
+       }
```

#### 619. `bundles/bloxd.io/main.js` (Changed code · before: `L18595-L18600` → after: `L59917-L60107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R59917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L59917-L60107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L59917-L60107) · [Before (L18595-L18600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18595-L18600)

```diff
-           function PD(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-             if (!0 === DD.aborted) return !0;
-             for (let aD = ED; aD < DD.issues.length; aD++)
-               if (!0 !== DD.issues[aD]?.continue) return !0;
-             return !1
+       function HU(UU, pU, aU) {
+         let dU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+         const HU = {};
+         for (const [cU, XU] of Object.entries(aU)) HU[cU] = (0, EU.g)(XU);
+         const sU = `${cU}${UU.id}`,
+           hU = pU.get(sU);
+         if (null !== hU) {
+           var DU;
+           const pU = null === (DU = UU.presets) || void 0 === DU ? void 0 : DU.find((UU => UU.id === hU));
+           if (pU)
+             for (const [aU, cU] of Object.entries(pU.values)) aU in UU.options && (HU[aU] = (0, EU.g)(cU));
+           else dU(`po.${UU.id}=${hU}: no such preset`)
+         }
+         return pU.forEach(((pU, aU) => {
+           if (!aU.startsWith(sU + ".")) return;
+           const EU = aU.slice(sU.length + 1),
+ ... (175 more added lines; see GitHub link above)
```

#### 620. `bundles/bloxd.io/main.js` (Changed code · before: `L18602-L18604` → after: `L60109-L61184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R60109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L60109-L61184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L60109-L61184) · [Before (L18602-L18604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18602-L18604)

```diff
- 
-           function ND(DD, ED) {
-             return ED.map((ED => {
+         }), [UU, pU, aU]), pU && XU
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => dU,
+         f: () => HU
+       });
+       var EU = aU(1243),
+         cU = aU(2395);
+       const XU = new Map([
+         [EU.c.GOOGLE, "google"],
+         [EU.c.APPLE, "apple"]
+       ]);
+ 
+       function dU(UU) {
+         const pU = XU.get(UU);
+ ... (1060 more added lines; see GitHub link above)
```

#### 621. `bundles/bloxd.io/main.js` (Changed code · before: `L18606-L18607` → after: `L61186-L61437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R61186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L61186-L61437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L61186-L61437) · [Before (L18606-L18607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18606-L18607)

```diff
-               return (aD = ED).path ?? (aD.path = []), ED.path.unshift(DD), ED
-             }))
+               null === (pU = (0, VU.i)(UU.payload.notice)) || void 0 === pU || pU()
+           }
+         };
+         return (0, DU.createPortal)((0, FU.jsxs)(GU.e, {
+           level: 3,
+           size: "medium",
+           surface: "panel",
+           className: XU()("NotificationTray", {
+             NotificationTrayPositioned: null !== RU
+           }),
+           ref: cU,
+           style: {
+             left: `${null!==(pU=null===RU||void 0===RU?void 0:RU.left)&&void 0!==pU?pU:sU.left}px`,
+             top: `${null!==(aU=null===RU||void 0===RU?void 0:RU.top)&&void 0!==aU?aU:sU.bottom}px`
+           },
+           children: [(0, FU.jsxs)("div", {
+ ... (236 more added lines; see GitHub link above)
```

#### 622. `bundles/bloxd.io/main.js` (Changed code · before: `L18610-L18611` → after: `L61443-L62519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R61443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L61443-L62519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L61443-L62519) · [Before (L18610-L18611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18610-L18611)

```diff
-           function GD(DD) {
-             return "string" === typeof DD ? DD : DD?.message
+       function bU(UU) {
+         return new Promise((pU => {
+           const aU = aU => {
+               clearTimeout(cU), MU.removeSubscriber(EU), aU && HU.k.announceNotification(UU), pU()
+             },
+             EU = () => {
+               MU.getState().notifications.some((pU => pU.id === UU.id)) && aU(!0)
+             },
+             cU = setTimeout((() => {
+               aU(!1)
+             }), VU);
+           MU.addSubscriber(EU), MU.refresh()
+         }))
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+ ... (1061 more added lines; see GitHub link above)
```

#### 623. `bundles/bloxd.io/main.js` (Changed code · before: `L18613-L18615` → after: `L62521-L62695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R62521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L62521-L62695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L62521-L62695) · [Before (L18613-L18615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18613-L18615)

```diff
- 
-           function tD(DD, ED, aD) {
-             const cD = {
+         }), [pU, hU, aU, cU]), null === HU ? (0, TU.jsx)(fU, {
+           title: XU("accountRecovery:findTitle"),
+           children: (0, TU.jsx)(IU.c, {})
+         }) : (0, TU.jsx)(fU, {
+           title: XU("accountRecovery:findTitle"),
+           error: HU,
+           children: (0, TU.jsx)(dU.c, {
+             className: "AccountRecoveryPrimary",
+             padDefaultFocus: !0,
+             onClick: () => {
+               sU(null), DU(hU + 1)
+             },
+             children: XU("general:tryAgain")
+           })
+         })
+       }
+ ... (159 more added lines; see GitHub link above)
```

#### 624. `bundles/bloxd.io/main.js` (Changed code · before: `L18617` → after: `L62697-L62970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R62697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L62697-L62970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L62697-L62970) · [Before (L18617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18617)

```diff
-               path: DD.path ?? []
+               accounts: EU
+             },
+             byStoreAccount: pU
+           }) : pU ? lU() : ((0, RU.c)(), IU())
+         }), [aU, IU, lU]), YU = (0, EU.useCallback)((UU => {
+           "ok" in UU && null !== UU.ok ? BU(UU.ok, !0) : "ok" in UU ? lU("noAppleMatch") : "unavailable" === UU.error ? rU({
+             kind: "email",
+             error: "unavailable",
+             email: ""
+           }) : lU("appleCheckFailed")
+         }), [BU, lU]);
+         switch (CU.kind) {
+           case "storeAccount":
+             return (0, TU.jsx)(uU, {
+               onChecked: YU
+             });
+ ... (258 more added lines; see GitHub link above)
```

#### 625. `bundles/bloxd.io/main.js` (Changed code · before: `L18619-L18621` → after: `L62972-L62979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R62972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L62972-L62979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L62972-L62979) · [Before (L18619-L18621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18619-L18621)

```diff
-             if (!DD.message) {
-               const mD = GD(DD.inst?._zod.def?.error?.(DD)) ?? GD(ED?.error?.(DD)) ?? GD(aD.customError?.(DD)) ?? GD(aD.localeError?.(DD)) ?? "Invalid input";
-               cD.message = mD
+             try {
+               ({
+                 token: EU
+               } = await this.askAppCheckToken())
+             } catch (XU) {
+               return XU instanceof KU.e && "failed" === XU.code ? console.warn("The app couldn't get an App Check token for its store account:", XU) : console.error("Failed to get an App Check token for the store account:", XU), {
+                 error: "appleCheckFailed"
+               }
```

#### 626. `bundles/bloxd.io/main.js` (Changed code · before: `L18623` → after: `L62981-L62984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R62981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L62981-L62984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L62981-L62984) · [Before (L18623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18623)

```diff
-             return delete cD.inst, delete cD.continue, ED?.reportInput || delete cD.input, cD
+             const cU = await this.api.storeAccount(pU, aU, UU, EU);
+             return "ok" in cU && 0 === cU.ok.accounts.length ? {
+               ok: null
+             } : cU
```

#### 627. `bundles/bloxd.io/main.js` (Changed code · before: `L18626-L18627` → after: `L63335-L75511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R63335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L63335-L75511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L63335-L75511) · [Before (L18626-L18627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18626-L18627)

```diff
-           function KD(DD) {
-             return Array.isArray(DD) ? "array" : "string" === typeof DD ? "string" : "unknown"
+       function CU() {
+         const UU = (0, EU.useRef)(!1),
+           pU = (0, EU.useCallback)((pU => {
+             let {
+               currentLocation: aU,
+               nextLocation: EU,
+               historyAction: XU
+             } = pU;
+             return !(aU.pathname === EU.pathname && aU.search === EU.search || !HU.gameBridge.latest("connectedGame").replay) && (UU.current = XU === cU.f.Pop, !0)
+           }), []),
+           aU = (0, XU.o)(pU);
+         (0, EU.useEffect)((() => {
+           if ("blocked" !== aU.state) return;
+           const {
+             pathname: pU,
+             search: EU,
+ ... (12161 more added lines; see GitHub link above)
```

#### 628. `bundles/bloxd.io/main.js` (Changed code · before: `L18629-L18650` → after: `L75513-L76076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R75513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L75513-L76076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L75513-L76076) · [Before (L18629-L18650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18629-L18650)

```diff
-           const HD = (DD, ED) => {
-               DD.name = "$ZodError", Object.defineProperty(DD, "_zod", {
-                 value: DD._zod,
-                 enumerable: !1
-               }), Object.defineProperty(DD, "issues", {
-                 value: ED,
-                 enumerable: !1
-               }), DD.message = JSON.stringify(ED, sD, 2), Object.defineProperty(DD, "toString", {
-                 value: () => DD.message,
-                 enumerable: !1
-               })
-             },
-             QD = cD("$ZodError", HD),
-             rD = cD("$ZodError", HD, {
-               Parent: Error
-             });
- ... (6 more removed lines; see GitHub link above)
+         },
+         shoes: {
+           shoes_none: {
+             previewTex: "shoes_none_preview",
+             cosmeticPack: "default",
+             texture: "shoes_none"
+           },
+           ...vU("shoes_0", "default", 0, "shoes"),
+           ...vU("shoes_1", "default", 1, "shoes"),
+           ...vU("shoes_2", "default", 2, "shoes"),
+           ...vU("shoes_3", "y2k", 3, "shoes", [{
+             modelGlb: "y2k_set_1_attachable",
+             modelNode: "LegLeftMesh_foot",
+             destNode: "LegLeftMesh",
+             hideOnArmourPartsEquip: ["Boots"]
+           }, {
+ ... (548 more added lines; see GitHub link above)
```

#### 629. `bundles/bloxd.io/main.js` (Changed code · before: `L18652-L18810` → after: `L76078-L76345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76078-L76345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76078-L76345) · [Before (L18652-L18810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18652-L18810)

```diff
- 
-           function BD(DD) {
-             const ED = [],
-               aD = [...DD.issues].sort(((DD, ED) => (DD.path ?? []).length - (ED.path ?? []).length));
-             for (const cD of aD) ED.push(`\u2716 ${cD.message}`), cD.path?.length && ED.push(`  \u2192 at ${qD(cD.path)}`);
-             return ED.join("\n")
-           }
-           const JD = DD => (ED, aD, cD, kD) => {
-               const TD = cD ? Object.assign(cD, {
-                   async: !1
-                 }) : {
-                   async: !1
-                 },
-                 nD = ED._zod.run({
-                   value: aD,
-                   issues: []
- ... (143 more removed lines; see GitHub link above)
+         },
+         eyebrows: {
+           eyebrows_none: {
+             cosmeticPack: "development",
+             texture: "eyebrows_none"
+           },
+           eyebrows_0: {
+             cosmeticPack: "default",
+             texture: "eyebrows_0",
+             previewTex: "eyebrows_0_preview",
+             clientIdx: 300
+           },
+           ...vU("eyebrows_1", "default", 1, "head"),
+           ...vU("eyebrows_2", "default", 0, "head"),
+           ...vU("eyebrows_3", "default", 2, "head"),
+           eyebrows_4: {
+ ... (252 more added lines; see GitHub link above)
```

#### 630. `bundles/bloxd.io/main.js` (Changed code · before: `L18812-L18845` → after: `L76347-L76424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76347-L76424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76347-L76424) · [Before (L18812-L18845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18812-L18845)

```diff
-             }));
-           const ZD = {
-               major: 4,
-               minor: 3,
-               patch: 6
-             },
-             OD = cD("$ZodType", ((DD, ED) => {
-               var aD;
-               DD ?? (DD = {}), DD._zod.def = ED, DD._zod.bag = DD._zod.bag || {}, DD._zod.version = ZD;
-               const cD = [...DD._zod.def.checks ?? []];
-               DD._zod.traits.has("$ZodCheck") && cD.unshift(DD);
-               for (const mD of cD)
-                 for (const ED of mD._zod.onattach) ED(DD);
-               if (0 === cD.length)(aD = DD._zod).deferred ?? (aD.deferred = []), DD._zod.deferred?.push((() => {
-                 DD._zod.run = DD._zod.parse
-               }));
- ... (18 more removed lines; see GitHub link above)
+             }
+           }
+         }
+       };
+       for (const [fU, WU] of Object.entries(DU)) Object.assign(KU[fU], WU);
+       let VU = 0;
+       for (const fU of Object.keys(KU)) {
+         if (!(0, hU.f)(fU)) continue;
+         const UU = KU[fU];
+         for (const pU in UU) {
+           const aU = dU[pU];
+           aU && (UU[pU].atlasIdx = aU.atlasIdx, UU[pU].uOffset = aU.uOffset, UU[pU].vOffset = aU.vOffset), UU[pU].idx = VU++
+         }
+       }
+ 
+       function bU(UU) {
+ ... (62 more added lines; see GitHub link above)
```

#### 631. `bundles/bloxd.io/main.js` (Changed code · before: `L18847-L18854` → after: `L76426-L76448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76426-L76448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76426-L76448) · [Before (L18847-L18854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18847-L18854)

```diff
-                     return cD ? cD.then((() => DD)) : DD
-                   },
-                   aD = (aD, kD, TD) => {
-                     if (PD(aD)) return aD.aborted = !0, aD;
-                     const vD = ED(kD, cD, TD);
-                     if (vD instanceof Promise) {
-                       if (!1 === TD.async) throw new mD;
-                       return vD.then((ED => DD._zod.parse(ED, TD)))
+                   }
+                 },
+                 LeftArm: {
+                   rotation: {
+                     .25: {
+                       post: [0, 0, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .5: {
+                       post: [-7.5, 0, 15],
+                       lerp_mode: "catmullrom"
+                     },
+                     1.75: {
+                       post: [-13.0477, -.3624, 13.3571],
+                       lerp_mode: "catmullrom"
+                     },
+ ... (7 more added lines; see GitHub link above)
```

#### 632. `bundles/bloxd.io/main.js` (Changed code · before: `L18870-L18873` → after: `L76451-L76493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76451-L76493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76451-L76493) · [Before (L18870-L18873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18870-L18873)

```diff
-                   const vD = DD._zod.parse(kD, TD);
-                   if (vD instanceof Promise) {
-                     if (!1 === TD.async) throw new mD;
-                     return vD.then((DD => ED(DD, cD, TD)))
+                 },
+                 RightArm: {
+                   rotation: {
+                     "0.0": {
+                       post: [0, 0, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .5: {
+                       post: [180, 0, 45],
+                       lerp_mode: "catmullrom"
+                     },
+                     .75: {
+                       post: [180, 0, 17.5],
+                       lerp_mode: "catmullrom"
+                     },
+                     "1.0": {
+ ... (27 more added lines; see GitHub link above)
```

#### 633. `bundles/bloxd.io/main.js` (Changed code · before: `L18878-L18892` → after: `L76497-L76531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76497-L76531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76497-L76531) · [Before (L18878-L18892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18878-L18892)

```diff
-               CD(DD, "~standard", (() => ({
-                 validate: ED => {
-                   try {
-                     const aD = xD(DD, ED);
-                     return aD.success ? {
-                       value: aD.data
-                     } : {
-                       issues: aD.error?.issues
-                     }
-                   } catch (aD) {
-                     return zD(DD, ED).then((DD => DD.success ? {
-                       value: DD.data
-                     } : {
-                       issues: DD.error?.issues
-                     }))
+             }
+           },
+           clap: {
+             displayName: "Clap",
+             icon: "hands-clapping",
+             cosmeticPack: "default",
+             animation: {
+               loop: !1,
+               animation_length: 2.6667,
+               bones: {
+                 LeftArm: {
+                   rotation: {
+                     "0.0": [0, 0, 0],
+                     .25: [90, -22.5, 0],
+                     .375: [90, 22.5, 0],
+                     .4167: [90, 22.5, 0],
+ ... (19 more added lines; see GitHub link above)
```

#### 634. `bundles/bloxd.io/main.js` (Changed code · before: `L18895-L19056` → after: `L76534-L76559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76534-L76559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76534-L76559) · [Before (L18895-L19056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L18895-L19056)

```diff
-                 vendor: "zod",
-                 version: 1
-               })))
-             })),
-             dD = cD("$ZodString", ((DD, ED) => {
-               var aD;
-               OD.init(DD, ED), DD._zod.pattern = [...DD?._zod.bag?.patterns ?? []].pop() ?? (aD = DD._zod.bag, new RegExp(`^${aD?`[\\s\\S]{${aD?.minimum??0},${aD?.maximum??""}}`:"[\\s\\S]*"}$`)), DD._zod.parse = (aD, cD) => {
-                 if (ED.coerce) try {
-                   aD.value = String(aD.value)
-                 } catch (cD) {}
-                 return "string" === typeof aD.value || aD.issues.push({
-                   expected: "string",
-                   code: "invalid_type",
-                   input: aD.value,
-                   inst: DD
-                 }), aD
- ... (146 more removed lines; see GitHub link above)
+                 RightArm: {
+                   rotation: {
+                     .0417: [0, 0, 0],
+                     .25: [90, 22.5, 0],
+                     .375: [90, -22.5, 0],
+                     .4167: [90, -22.5, 0],
+                     .5833: [90, 22.5, 0],
+                     .6667: [90, 27.5, 0],
+                     .7917: [90, -22.5, 0],
+                     .8333: [90, -22.5, 0],
+                     "1.0": [90, 22.5, 0],
+                     1.0833: [90, 27.5, 0],
+                     1.2083: [90, -22.5, 0],
+                     1.25: [90, -22.5, 0],
+                     1.4167: [90, 22.5, 0],
+                     1.5: [90, 27.5, 0],
+ ... (10 more added lines; see GitHub link above)
```

#### 635. `bundles/bloxd.io/main.js` (Changed code · before: `L19087-L19123` → after: `L76563-L76595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76563-L76595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76563-L76595) · [Before (L19087-L19123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19087-L19123)

```diff
-           }));
- 
-           function IE(DD, ED, aD, cD) {
-             for (const kD of DD)
-               if (0 === kD.issues.length) return ED.value = kD.value, ED;
-             const mD = DD.filter((DD => !PD(DD)));
-             return 1 === mD.length ? (ED.value = mD[0].value, mD[0]) : (ED.issues.push({
-               code: "invalid_union",
-               input: ED.value,
-               inst: aD,
-               errors: DD.map((DD => DD.issues.map((DD => tD(DD, cD, vD())))))
-             }), ED)
-           }
-           const uE = cD("$ZodUnion", ((DD, ED) => {
-             OD.init(DD, ED), CD(DD._zod, "optin", (() => ED.options.some((DD => "optional" === DD._zod.optin)) ? "optional" : void 0)), CD(DD._zod, "optout", (() => ED.options.some((DD => "optional" === DD._zod.optout)) ? "optional" : void 0)), CD(DD._zod, "values", (() => {
-               if (ED.options.every((DD => DD._zod.values))) return new Set(ED.options.flatMap((DD => Array.from(DD._zod.values))))
- ... (21 more removed lines; see GitHub link above)
+           },
+           point: {
+             displayName: "Point",
+             icon: "hand-point-left",
+             cosmeticPack: "default",
+             animation: {
+               loop: !1,
+               animation_length: 1.75,
+               bones: {
+                 LeftArm: {
+                   rotation: {
+                     "0.0": [0, 0, 0],
+                     .125: [5, 0, 0],
+                     .5: [-12.3964, 1.6189, 7.3241],
+                     1.375: [-12.2128, 2.6851, 12.2126],
+                     1.75: [0, 0, 0]
+ ... (17 more added lines; see GitHub link above)
```

#### 636. `bundles/bloxd.io/main.js` (Changed code · before: `L19128-L19139` → after: `L76599-L76646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76599-L76646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76599-L76646) · [Before (L19128-L19139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19128-L19139)

```diff
-           }));
-           const yE = cD("$ZodDiscriminatedUnion", ((DD, ED) => {
-             ED.inclusive = !1, uE.init(DD, ED);
-             const aD = DD._zod.parse;
-             CD(DD._zod, "propValues", (() => {
-               const DD = {};
-               for (const aD of ED.options) {
-                 const cD = aD._zod.propValues;
-                 if (!cD || 0 === Object.keys(cD).length) throw new Error(`Invalid discriminated union option at index "${ED.options.indexOf(aD)}"`);
-                 for (const [ED, aD] of Object.entries(cD)) {
-                   DD[ED] || (DD[ED] = new Set);
-                   for (const cD of aD) DD[ED].add(cD)
+           },
+           shrug: {
+             displayName: "Shrug",
+             icon: "face-raised-eyebrow",
+             cosmeticPack: "default",
+             animation: {
+               loop: !1,
+               animation_length: 1.0417,
+               bones: {
+                 LeftArm: {
+                   rotation: {
+                     .125: [0, 0, 0],
+                     .2917: [0, 0, 22.5],
+                     .375: [0, 0, 25],
+                     .4583: [0, 0, 22.5],
+                     .7083: [0, 0, 22.5],
+ ... (32 more added lines; see GitHub link above)
```

#### 637. `bundles/bloxd.io/main.js` (Changed code · before: `L19142-L19152` → after: `L76649-L76718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76649-L76718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76649-L76718) · [Before (L19142-L19152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19142-L19152)

```diff
-               return DD
-             }));
-             const cD = ID((() => {
-               const DD = ED.options,
-                 aD = new Map;
-               for (const cD of DD) {
-                 const DD = cD._zod.propValues?.[ED.discriminator];
-                 if (!DD || 0 === DD.size) throw new Error(`Invalid discriminated union option at index "${ED.options.indexOf(cD)}"`);
-                 for (const ED of DD) {
-                   if (aD.has(ED)) throw new Error(`Duplicate discriminator value "${String(ED)}"`);
-                   aD.set(ED, cD)
+             }
+           },
+           cheer: {
+             displayName: "Cheer",
+             icon: "party-horn",
+             cosmeticPack: "default",
+             animation: {
+               loop: !1,
+               animation_length: 2.5417,
+               bones: {
+                 TorsoNode: {
+                   rotation: {
+                     "0.0": [0, 0, 0],
+                     .1667: [-7.5, 0, 0],
+                     .25: [-12.5, 0, 0],
+                     .5: [7.5, 0, 0],
+ ... (54 more added lines; see GitHub link above)
```

#### 638. `bundles/bloxd.io/main.js` (Changed code · before: `L19176-L19224` → after: `L76722-L76739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76722-L76739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76722-L76739) · [Before (L19176-L19224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19176-L19224)

```diff
-           }));
-           const SE = cD("$ZodRecord", ((DD, ED) => {
-             OD.init(DD, ED), DD._zod.parse = (aD, cD) => {
-               const mD = aD.value;
-               if (!bD(mD)) return aD.issues.push({
-                 expected: "record",
-                 code: "invalid_type",
-                 input: mD,
-                 inst: DD
-               }), aD;
-               const kD = [],
-                 TD = ED.keyType._zod.values;
-               if (TD) {
-                 aD.value = {};
-                 const vD = new Set;
-                 for (const DD of TD)
- ... (33 more removed lines; see GitHub link above)
+           },
+           sit: {
+             displayName: "Sit",
+             icon: "person-arrow-down-to-line",
+             cosmeticPack: "default",
+             holdUntilMove: !0,
+             animation: {
+               loop: "hold_on_last_frame",
+               animation_length: .5833,
+               bones: {
+                 TorsoNode: {
+                   position: {
+                     .0833: [0, 0, 0],
+                     .1667: [0, -1.336, 0],
+                     .3333: [0, -8, 0],
+                     .4167: [0, -10, 0],
+ ... (2 more added lines; see GitHub link above)
```

#### 639. `bundles/bloxd.io/main.js` (Changed code · before: `L19226-L19235` → after: `L76741-L76777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76741-L76777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76741-L76777) · [Before (L19226-L19235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19226-L19235)

```diff
-                   if (nD.issues.length) {
-                     "loose" === ED.mode ? aD.value[TD] = mD[TD] : aD.issues.push({
-                       code: "invalid_key",
-                       origin: "record",
-                       issues: nD.issues.map((DD => tD(DD, cD, vD()))),
-                       input: TD,
-                       path: [TD],
-                       inst: DD
-                     });
-                     continue
+                 },
+                 LeftArm: {
+                   rotation: {
+                     "0.0": [0, 0, 0],
+                     .25: [0, 0, 7.5],
+                     .5833: [-7.5, 0, 7.5]
+                   }
+                 },
+                 RightArm: {
+                   rotation: {
+                     "0.0": [0, 0, 0],
+                     .25: [0, 0, -5],
+                     .5833: [-7.5, 0, -5]
+                   }
+                 },
+                 LeftLeg: {
+ ... (21 more added lines; see GitHub link above)
```

#### 640. `bundles/bloxd.io/main.js` (Changed code · before: `L19248-L19281` → after: `L76782-L76963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76782-L76963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76782-L76963) · [Before (L19248-L19281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19248-L19281)

```diff
-           }));
-           const CE = cD("$ZodEnum", ((DD, ED) => {
-               OD.init(DD, ED);
-               const aD = nD(ED.entries),
-                 cD = new Set(aD);
-               DD._zod.values = cD, DD._zod.pattern = new RegExp(`^(${aD.filter((DD=>WD.has(typeof DD))).map((DD=>"string"===typeof DD?wD(DD):DD.toString())).join("|")})$`), DD._zod.parse = (ED, mD) => {
-                 const kD = ED.value;
-                 return cD.has(kD) || ED.issues.push({
-                   code: "invalid_value",
-                   values: aD,
-                   input: kD,
-                   inst: DD
-                 }), ED
-               }
-             })),
-             FE = cD("$ZodLiteral", ((DD, ED) => {
- ... (18 more removed lines; see GitHub link above)
+           },
+           beeFly: {
+             displayName: "Bee Fly",
+             icon: "bee",
+             cosmeticPack: "bee",
+             holdUntilMove: !0,
+             animation: {
+               loop: !0,
+               animation_length: .5417,
+               bones: {
+                 TorsoNode: {
+                   position: {
+                     "0.0": {
+                       post: [0, 2, 0],
+                       lerp_mode: "catmullrom"
+                     },
+ ... (166 more added lines; see GitHub link above)
```

#### 641. `bundles/bloxd.io/main.js` (Changed code · before: `L19286-L19301` → after: `L76966-L77047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R76966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L76966-L77047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L76966-L77047) · [Before (L19286-L19301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19286-L19301)

```diff
-             }));
- 
-           function VE(DD, ED) {
-             return DD.issues.length && void 0 === ED ? {
-               issues: [],
-               value: void 0
-             } : DD
-           }
-           const eE = cD("$ZodOptional", ((DD, ED) => {
-               OD.init(DD, ED), DD._zod.optin = "optional", DD._zod.optout = "optional", CD(DD._zod, "values", (() => ED.innerType._zod.values ? new Set([...ED.innerType._zod.values, void 0]) : void 0)), CD(DD._zod, "pattern", (() => {
-                 const DD = ED.innerType._zod.pattern;
-                 return DD ? new RegExp(`^(${yD(DD.source)})?$`) : void 0
-               })), DD._zod.parse = (DD, aD) => {
-                 if ("optional" === ED.innerType._zod.optin) {
-                   const cD = ED.innerType._zod.run(DD, aD);
-                   return cD instanceof Promise ? cD.then((ED => VE(ED, DD.value))) : VE(cD, DD.value)
+             }
+           },
+           bow: {
+             displayName: "Bow",
+             icon: "chess-knight",
+             cosmeticPack: "medieval",
+             holdUntilMove: !0,
+             animation: {
+               loop: "hold_on_last_frame",
+               animation_length: 1.1667,
+               bones: {
+                 TorsoNode: {
+                   rotation: {
+                     "0.0": {
+                       post: [0, 0, 0],
+                       lerp_mode: "catmullrom"
+ ... (66 more added lines; see GitHub link above)
```

#### 642. `bundles/bloxd.io/main.js` (Changed code · before: `L19305-L19331` → after: `L77050-L77082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77050-L77082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77050-L77082) · [Before (L19305-L19331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19305-L19331)

```diff
-             })),
-             bE = cD("$ZodNullable", ((DD, ED) => {
-               OD.init(DD, ED), CD(DD._zod, "optin", (() => ED.innerType._zod.optin)), CD(DD._zod, "optout", (() => ED.innerType._zod.optout)), CD(DD._zod, "pattern", (() => {
-                 const DD = ED.innerType._zod.pattern;
-                 return DD ? new RegExp(`^(${yD(DD.source)}|null)$`) : void 0
-               })), CD(DD._zod, "values", (() => ED.innerType._zod.values ? new Set([...ED.innerType._zod.values, null]) : void 0)), DD._zod.parse = (DD, aD) => null === DD.value ? DD : ED.innerType._zod.run(DD, aD)
-             })),
-             WE = cD("$ZodDefault", ((DD, ED) => {
-               OD.init(DD, ED), DD._zod.optin = "optional", CD(DD._zod, "values", (() => ED.innerType._zod.values)), DD._zod.parse = (DD, aD) => {
-                 if ("backward" === aD.direction) return ED.innerType._zod.run(DD, aD);
-                 if (void 0 === DD.value) return DD.value = ED.defaultValue, DD;
-                 const cD = ED.innerType._zod.run(DD, aD);
-                 return cD instanceof Promise ? cD.then((DD => wE(DD, ED))) : wE(cD, ED)
-               }
-             }));
- 
- ... (11 more removed lines; see GitHub link above)
+             }
+           },
+           jesterDance: {
+             displayName: "Jester Dance",
+             icon: "child-reaching",
+             cosmeticPack: "medieval",
+             holdUntilMove: !0,
+             animation: {
+               loop: !0,
+               animation_length: 1,
+               bones: {
+                 TorsoNode: {
+                   rotation: {
+                     "0.0": {
+                       post: [0, 0, -22.5],
+                       lerp_mode: "catmullrom"
+ ... (17 more added lines; see GitHub link above)
```

#### 643. `bundles/bloxd.io/main.js` (Changed code · before: `L19333-L19337` → after: `L77084-L77183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77084-L77183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77084-L77183) · [Before (L19333-L19337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19333-L19337)

```diff
-                   input: DD.value
-                 }), DD.issues = []), DD))) : (DD.value = cD.value, cD.issues.length && (DD.value = ED.catchValue({
-                   ...DD,
-                   error: {
-                     issues: cD.issues.map((DD => tD(DD, aD, vD())))
+                   position: {
+                     "0.0": {
+                       post: [0, 0, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .25: {
+                       post: [0, -1, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .375: {
+                       post: [0, 1, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .5: {
+                       post: [0, 0, 0],
+                       lerp_mode: "catmullrom"
+ ... (84 more added lines; see GitHub link above)
```

#### 644. `bundles/bloxd.io/main.js` (Changed code · before: `L19339-L19347` → after: `L77185-L77228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77185-L77228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77185-L77228) · [Before (L19339-L19347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19339-L19347)

```diff
-                   input: DD.value
-                 }), DD.issues = []), DD)
-               }
-             })),
-             AE = cD("$ZodPipe", ((DD, ED) => {
-               OD.init(DD, ED), CD(DD._zod, "values", (() => ED.in._zod.values)), CD(DD._zod, "optin", (() => ED.in._zod.optin)), CD(DD._zod, "optout", (() => ED.out._zod.optout)), CD(DD._zod, "propValues", (() => ED.in._zod.propValues)), DD._zod.parse = (DD, aD) => {
-                 if ("backward" === aD.direction) {
-                   const cD = ED.out._zod.run(DD, aD);
-                   return cD instanceof Promise ? cD.then((DD => PE(DD, ED.in, aD))) : PE(cD, ED.in, aD)
+                   position: {
+                     "0.0": {
+                       post: [0, 0, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .25: [0, 1, 0],
+                     .2917: [0, 0, 0]
+                   }
+                 },
+                 RightLeg: {
+                   rotation: {
+                     "0.0": {
+                       post: [0, 0, -67.5],
+                       lerp_mode: "catmullrom"
+                     },
+                     .25: {
+ ... (28 more added lines; see GitHub link above)
```

#### 645. `bundles/bloxd.io/main.js` (Changed code · before: `L19367-L19387` → after: `L77232-L77310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77232-L77310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77232-L77310) · [Before (L19367-L19387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19367-L19387)

```diff
-           }));
- 
-           function GE(DD, ED, aD, cD) {
-             if (!DD) {
-               const DD = {
-                 code: "custom",
-                 input: aD,
-                 inst: cD,
-                 path: [...cD._zod.def.path ?? []],
-                 continue: !cD._zod.def.abort
-               };
-               cD._zod.def.params && (DD.params = cD._zod.def.params), ED.issues.push(function() {
-                 for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
-                 const [cD, mD, kD] = ED;
-                 return "string" === typeof cD ? {
-                   message: cD,
- ... (5 more removed lines; see GitHub link above)
+           },
+           shiver: {
+             displayName: "Shiver",
+             icon: "icicles",
+             cosmeticPack: "seasonPass1ShiverEmote",
+             holdUntilMove: !0,
+             animation: {
+               loop: !0,
+               animation_length: .25,
+               bones: {
+                 TorsoNode: {
+                   position: {
+                     "0.0": [-.1, 0, 0],
+                     .0417: [.1, 0, 0],
+                     .0625: {
+                       pre: [.05, 0, 0],
+ ... (63 more added lines; see GitHub link above)
```

#### 646. `bundles/bloxd.io/main.js` (Changed code · before: `L19424-L19470` → after: `L77314-L77429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77314-L77429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77314-L77429) · [Before (L19424-L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19424-L19470)

```diff
-             has(DD) {
-               return this._map.has(DD)
-             }
-           }(tE = globalThis).__zod_globalRegistry ?? (tE.__zod_globalRegistry = new KE);
-           globalThis.__zod_globalRegistry;
- 
-           function HE(DD, ED) {
-             return new YD({
-               check: "max_length",
-               ...AD(ED),
-               maximum: DD
-             })
-           }
- 
-           function QE(DD, ED) {
-             return new UD({
- ... (31 more removed lines; see GitHub link above)
+           },
+           snowAngel: {
+             displayName: "Snow Angel",
+             icon: "star-christmas",
+             cosmeticPack: "seasonPass1SnowAngelEmote",
+             holdUntilMove: !0,
+             animation: {
+               loop: !0,
+               animation_length: 1,
+               bones: {
+                 TorsoNode: {
+                   rotation: [90, 0, 0],
+                   position: {
+                     "0.0": {
+                       post: [0, -10, 2],
+                       lerp_mode: "catmullrom"
+ ... (100 more added lines; see GitHub link above)
```

#### 647. `bundles/bloxd.io/main.js` (Changed code · before: `L19472-L19586` → after: `L77431-L77523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77431-L77523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77431-L77523) · [Before (L19472-L19586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19472-L19586)

```diff
-                   } : DD))]
-                 }, {
-                   parent: !0
-                 })
-               }, DD.with = DD.check, DD.clone = (ED, aD) => MD(DD, ED, aD), DD.brand = () => DD, DD.register = (ED, aD) => (ED.add(DD, aD), DD), DD.apply = ED => ED(DD)
-             })),
-             BE = cD("ZodMiniString", ((DD, ED) => {
-               dD.init(DD, ED), qE.init(DD, ED)
-             }));
- 
-           function JE(DD) {
-             return function(DD, ED) {
-               return new DD({
-                 type: "string",
-                 ...AD(ED)
-               })
- ... (99 more removed lines; see GitHub link above)
+                   }
+                 },
+                 LeftLeg: {
+                   rotation: {
+                     "0.0": {
+                       post: [90, -5, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .2083: {
+                       post: [90, -5, 0],
+                       lerp_mode: "catmullrom"
+                     },
+                     .5: {
+                       post: [90, -50, 0],
+                       lerp_mode: "catmullrom"
+                     },
+ ... (77 more added lines; see GitHub link above)
```

#### 648. `bundles/bloxd.io/main.js` (Changed code · before: `L19704` → after: `L77526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77526) · [Before (L19704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19704)

```diff
-             })
+             }
```

#### 649. `bundles/bloxd.io/main.js` (Changed code · before: `L19706-L19708` → after: `L77528-L77604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77528-L77604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77528-L77604) · [Before (L19706-L19708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19706-L19708)

```diff
-           const ja = cD("ZodMiniCatch", ((DD, ED) => {
-             ME.init(DD, ED), qE.init(DD, ED)
-           }));
+         },
+         cU = Object.keys(EU),
+         XU = 1.3,
+         dU = ["wave", "clap", "point", "shrug", "cheer", "sit"];
+ 
+       function HU(UU) {
+         return EU[UU]
+       }
+ 
+       function sU(UU) {
+         return UU in EU
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => XU,
+         h: () => cU,
+ ... (61 more added lines; see GitHub link above)
```

#### 650. `bundles/bloxd.io/main.js` (Changed code · before: `L19710-L19714` → after: `L77606-L77722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77606-L77722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77606-L77722) · [Before (L19710-L19714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19710-L19714)

```diff
-           function Va(DD, ED) {
-             return new ja({
-               type: "catch",
-               innerType: DD,
-               catchValue: "function" === typeof ED ? ED : () => ED
+       function HU(UU) {
+         const [pU, aU] = (0, EU.useState)((() => XU.isOwnedBy(UU)));
+         return (0, EU.useEffect)((() => {
+           const pU = () => {
+             aU(XU.isOwnedBy(UU))
+           };
+           return pU(), XU.subscribe(pU)
+         }), [UU]), pU
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => DU,
+         f: () => hU,
+         g: () => sU
+       });
+       var EU = aU(3817),
+ ... (101 more added lines; see GitHub link above)
```

#### 651. `bundles/bloxd.io/main.js` (Changed code · before: `L19716-L19725` → after: `L77724-L77804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77724-L77804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77724-L77804) · [Before (L19716-L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19716-L19725)

```diff
-           }
-           const ea = cD("ZodMiniPipe", ((DD, ED) => {
-             AE.init(DD, ED), qE.init(DD, ED)
-           }));
- 
-           function ba(DD, ED) {
-             return new ea({
-               type: "pipe",
-               in: DD,
-               out: ED
+           })
+         }))
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => nU,
+         h: () => AU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU),
+         XU = aU(76),
+         dU = aU(3828),
+         HU = aU(3834),
+         sU = aU(1455);
+ 
+       function hU(UU) {
+         return "player" === UU || "inventory" === UU
+ ... (65 more added lines; see GitHub link above)
```

#### 652. `bundles/bloxd.io/main.js` (Changed code · before: `L19727-L19803` → after: `L77806-L77950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77806-L77950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77806-L77950) · [Before (L19727-L19803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19727-L19803)

```diff
-           }
-           const Wa = cD("ZodMiniCustom", ((DD, ED) => {
-             NE.init(DD, ED), qE.init(DD, ED)
-           }));
- 
-           function wa(DD) {
-             return function(DD, ED, aD) {
-               return new DD({
-                 type: "custom",
-                 check: "custom",
-                 fn: ED,
-                 ...AD(aD)
-               })
-             }(Wa, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }
-         }, , , , (DD, ED, aD) => {
- ... (61 more removed lines; see GitHub link above)
+           })
+         })
+       }
+ 
+       function nU(UU) {
+         let {
+           framing: pU,
+           ip: aU,
+           turntableFromYaw: EU,
+           openingTurn: cU,
+           zoom: XU,
+           outfit: dU
+         } = UU;
+         return (0, sU.jsx)("div", {
+           className: "CharCustomisationPreview CharCustomisationPreviewLoading",
+           children: (0, sU.jsx)(AU, {
+ ... (129 more added lines; see GitHub link above)
```

#### 653. `bundles/bloxd.io/main.js` (Changed code · before: `L19805-L19815` → after: `L77952-L78249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R77952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L77952-L78249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L77952-L78249) · [Before (L19805-L19815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19805-L19815)

```diff
-         }, , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => kD,
-             f: () => mD
-           });
-           var cD = aD(816);
-           const mD = cD.M({
-               token: cD.lb(),
-               fromRecovery: cD.j(),
-               accountId: cD.Q(cD.lb())
-             }),
+             var aU, EU, cU;
+             return pU.slice(0, -1)
+           };
+         return [...aU(pU), ...aU([...pU].reverse())]
+       }
+ 
+       function CU(UU) {
+         const pU = VU(UU),
+           aU = hU / 16;
+         return vU.map((UU => {
+           let [EU, cU, XU] = UU;
+           const dU = [];
+           for (const HU of [EU[0] - XU, cU[0] + XU])
+             for (const UU of [EU[1] - XU, cU[1] + XU])
+               for (const sU of [EU[2] - XU, cU[2] + XU]) dU.push(pU([HU * aU, UU * aU - hU, sU * aU]));
+           return bU(dU)
+ ... (282 more added lines; see GitHub link above)
```

#### 654. `bundles/bloxd.io/main.js` (Changed code · before: `L19817-L19824` → after: `L78251-L78304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78251-L78304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78251-L78304) · [Before (L19817-L19824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19817-L19824)

```diff
-               store: {
-                 params: cD.M({
-                   token: cD.H(cD.lb()),
-                   fromRecovery: cD.j(),
-                   accountId: cD.Q(cD.lb())
-                 }),
-                 result: cD.M({}),
-                 timeoutMs: 1e4
+               fetchedAt: this.now(),
+               viewer: EU,
+               profile: dU,
+               loaded: null
+             };
+           return this.profiles.set(aU, hU), dU.then((UU => {
+             hU.loaded = UU, this.profiles.get(aU) === hU && (this.profiles.set(HU({
+               lowerCaseName: UU.player.name.toLowerCase()
+             }), hU), UU.urlId && this.profiles.set(HU({
+               urlId: UU.urlId
+             }), hU))
+           }), (() => {
+             this.drop(hU)
+           })), dU
+         }
+         peek(UU, pU) {
+ ... (38 more added lines; see GitHub link above)
```

#### 655. `bundles/bloxd.io/main.js` (Changed code · before: `L19827-L19834` → after: `L78326-L78419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78326-L78419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78326-L78419) · [Before (L19827-L19834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19827-L19834)

```diff
-         }, , , , , , (DD, ED, aD) => {
-           function cD() {
-             try {
-               return window.self !== window.top && window.top.location.origin !== window.location.origin
-             } catch {
-               return !0
-             }
-           }
+           }), [cU, pU, aU]), HU.key === cU && "loading" !== HU.state.status) return HU.state;
+         const vU = UU.isError ? null : DU.peek(pU, hU(UU));
+         return vU ? {
+           status: "loaded",
+           profile: vU
+         } : {
+           status: "loading"
+         }
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => XU,
+         e: () => sU
+       });
+       var EU = aU(2358),
+         cU = aU(3802);
+ ... (78 more added lines; see GitHub link above)
```

#### 656. `bundles/bloxd.io/main.js` (Changed code · before: `L19837-L19855` → after: `L78422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78422) · [Before (L19837-L19855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19837-L19855)

```diff
-             try {
-               return window.self !== window.top
-             } catch {
-               return !0
-             }
-           }
-           aD.d(ED, {
-             b: () => cD,
-             d: () => mD
-           })
-         }, , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => mD,
-             d: () => kD
-           });
-           let cD = null;
- ... (3 more removed lines; see GitHub link above)
+             clearTimeout(HU), HU = void 0, dU.delete(EU), EU.classList.remove(XU)
```

#### 657. `bundles/bloxd.io/main.js` (Changed code · before: `L19859` → after: `L78426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78426) · [Before (L19859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19859)

```diff
-             return cD
+             !hU || performance.now() - sU < cU || (void 0 === HU ? (dU.add(EU), EU.classList.add(XU)) : clearTimeout(HU), HU = setTimeout(nU, cU))
```

#### 658. `bundles/bloxd.io/main.js` (Changed code · before: `L19896` → after: `L78430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78430) · [Before (L19896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19896)

```diff
-             return nD.test(DD.trim())
+             0 === UU.movementX && 0 === UU.movementY || (hU = "mouse" === UU.pointerType, sU = performance.now(), void 0 !== HU && nU())
```

#### 659. `bundles/bloxd.io/main.js` (Changed code · before: `L19900` → after: `L78434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78434) · [Before (L19900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19900)

```diff
-             return kD.test(DD) || TD.test(DD) || vD.test(DD)
+             hU = "mouse" === UU.pointerType, DU = void 0 !== HU, vU = UU.clientX, AU = UU.clientY, DU && nU()
```

#### 660. `bundles/bloxd.io/main.js` (Changed code · before: `L19904-L19906` → after: `L78438-L78456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78438-L78456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78438-L78456) · [Before (L19904-L19906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19904-L19906)

```diff
-             if (null === DD) return "no_webgl";
-             const ED = `${DD.vendor} ${DD.renderer}`;
-             return mD.test(ED) ? "vm" : DD.majorPerformanceCaveat && (ID(ED) || sD(DD.renderer)) ? "browser_fallback" : kD.test(ED) ? "no_driver" : TD.test(ED) ? "mesa" : vD.test(ED) ? "other_software" : "none"
+             if (!DU) return;
+             if (DU = !1, UU.target !== EU || Math.abs(UU.clientX - vU) > 4 || Math.abs(UU.clientY - AU) > 4) return;
+             const pU = document.elementFromPoint(UU.clientX, UU.clientY);
+             pU && pU !== EU && EU.contains(pU) && (UU.stopPropagation(), pU.dispatchEvent(new MouseEvent("click", {
+               bubbles: !0,
+               cancelable: !0,
+               composed: !0,
+               detail: UU.detail,
+               clientX: UU.clientX,
+               clientY: UU.clientY,
+               screenX: UU.screenX,
+               screenY: UU.screenY,
+               button: UU.button,
+               buttons: UU.buttons,
+               ctrlKey: UU.ctrlKey,
+               shiftKey: UU.shiftKey,
+ ... (3 more added lines; see GitHub link above)
```

#### 661. `bundles/bloxd.io/main.js` (Changed code · before: `L19908-L19910` → after: `L78458-L78585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78458-L78585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78458-L78585) · [Before (L19908-L19910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19908-L19910)

```diff
- 
-           function yD(DD) {
-             return "vm" === DD || cD.j.includes(DD)
+           return EU.addEventListener("scroll", MU, {
+             passive: !0
+           }), EU.addEventListener("pointermove", KU, {
+             passive: !0
+           }), EU.addEventListener("pointerdown", VU, {
+             capture: !0,
+             passive: !0
+           }), EU.addEventListener("click", bU, {
+             capture: !0
+           }), () => {
+             EU.removeEventListener("scroll", MU), EU.removeEventListener("pointermove", KU), EU.removeEventListener("pointerdown", VU, {
+               capture: !0
+             }), EU.removeEventListener("click", bU, {
+               capture: !0
+             }), nU()
+           }
+ ... (112 more added lines; see GitHub link above)
```

#### 662. `bundles/bloxd.io/main.js` (Changed code · before: `L19912-L19917` → after: `L78587-L79070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R78587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L78587-L79070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L78587-L79070) · [Before (L19912-L19917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19912-L19917)

```diff
-           const SD = {
-             antiAliasing: !1,
-             pixelScale: 2
-           };
- 
-           function CD(DD, ED) {
+         }))
+       }
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => TU,
+         g: () => fU
+       });
+       var EU = aU(76),
+         cU = aU(3995),
+         XU = aU(1897),
+         dU = aU(2265),
+         HU = aU(3372),
+         sU = aU(2056),
+         hU = aU(1484),
+         DU = aU(28),
+         vU = aU(1901),
+ ... (468 more added lines; see GitHub link above)
```

#### 663. `bundles/bloxd.io/main.js` (Changed code · before: `L19919-L19922` → after: `L79072-L79208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79072-L79208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79072-L79208) · [Before (L19919-L19922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19919-L19922)

```diff
-             const mD = {};
-             (null !== (aD = DD.antiAliasing) && void 0 !== aD ? aD : ED.antiAliasing) && ED.antiAliasing && (mD.antiAliasing = DD.antiAliasing);
-             const kD = null !== (cD = DD.pixelScale) && void 0 !== cD ? cD : ED.pixelScale;
-             return kD < SD.pixelScale && kD === ED.pixelScale && (mD.pixelScale = DD.pixelScale), mD
+             0 === this.listeners.size && 0 === this.stopListening.length && (this.state = {
+               ...this.state,
+               channel: null !== (pU = null === (aU = DU.e.get("chatChannels")) || void 0 === aU ? void 0 : aU[0]) && void 0 !== pU ? pU : null
+             }, this.showReplayChat(), this.stopListening = [HU.gameBridge.subscribe("chatReceived", (UU => {
+               this.addMessage(UU)
+             })), HU.gameBridge.subscribe("chatRemoved", (UU => {
+               this.removeChat(UU)
+             })), nU.e.subscribe((() => {
+               this.showReplayChat()
+             })), DU.e.subscribe("chatChannels", (UU => {
+               var pU;
+               this.setState({
+                 ...this.state,
+                 channel: null !== (pU = null === UU || void 0 === UU ? void 0 : UU[0]) && void 0 !== pU ? pU : null
+               })
+             })), DU.e.subscribeReset((() => {
+ ... (121 more added lines; see GitHub link above)
```

#### 664. `bundles/bloxd.io/main.js` (Changed code · before: `L19925-L19949` → after: `L79227-L79235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79227-L79235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79227-L79235) · [Before (L19925-L19949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19925-L19949)

```diff
-           function FD(DD, ED, aD) {
-             const cD = {};
-             var mD, kD;
-             void 0 !== ED.antiAliasing && DD.antiAliasing === SD.antiAliasing && (cD.antiAliasing = null !== (mD = ED.antiAliasing) && void 0 !== mD ? mD : aD.antiAliasing);
-             void 0 !== ED.pixelScale && DD.pixelScale === SD.pixelScale && (cD.pixelScale = null !== (kD = ED.pixelScale) && void 0 !== kD ? kD : aD.pixelScale);
-             return cD
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             A: () => VD,
-             E: () => kD,
-             I: () => eD,
-             M: () => mD,
-             Q: () => vD,
-             S: () => FD,
-             V: () => jD,
- ... (9 more removed lines; see GitHub link above)
+       function CU(UU) {
+         var pU, aU;
+         if ("/report" === UU || UU.startsWith("/report ")) {
+           var EU;
+           const pU = null !== (EU = UU.replace("/report", "").trim().split(" ")[0]) && void 0 !== EU ? EU : "";
+           if ("" === pU) return void VU.addMessage({
+             content: [{
+               str: "You must type a player's name when reporting them.\nExample:\n/report Bob"
+             }]
```

#### 665. `bundles/bloxd.io/main.js` (Changed code · before: `L19951-L19975` → after: `L79237-L79247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79237-L79247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79237-L79247) · [Before (L19951-L19975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19951-L19975)

```diff
-           const cD = ["intel", "nvidia", "qualcomm", "amd", "arm", "apple", "samsung", "powervr", "other", "_unloaded"],
-             mD = ["rust_webgpu", "rust_webgl2", "rust_webgl1"],
-             kD = ["none", "air", "all"],
-             TD = ["1", "2", "webgpu"],
-             vD = [...TD, ...mD, "_unloaded"];
- 
-           function nD(DD) {
-             return mD.includes(DD)
-           }
-           const sD = ["cap", "high_refresh_main_saturated", "high_refresh_main_partial", "high_refresh_downstream", "high_refresh_unclear", "throttled", "main_saturated", "main_partial", "downstream", "unclear", "unknown", "_unloaded"],
-             ID = ["windows_intel_low", "windows_intel_mid", "windows_intel_arc_igpu", "windows_intel_discrete", "windows_intel_unknown", "windows_nvidia", "windows_amd", "mac_apple", "mac_other", "chromeos_intel", "chromeos_other", "android_qualcomm", "android_arm", "android_othe … [truncated]
-             uD = ["mali_midgard", "mali_bifrost", "mali_valhall", "mali_5th_gen", "adreno_3_5", "adreno_6", "adreno_7", "adreno_8", "powervr_rogue", "powervr_b_d", "intel_gen7_8", "intel_gen9", "intel_gen11", "intel_xe_lp", "intel_xe_lpg_plus", "intel_arc", "nvidia_pre_turing", " … [truncated]
-             yD = ["under_1", "1_to_2", "2_to_4", "4_plus", "_unloaded"],
-             SD = ["on", "off", "auto_off", "_unloaded"],
-             CD = ["850_or_less", "851_1250", "1251_1700", "1701_plus", "_unloaded"],
-             FD = ["none", "compatibility_mode", "not_requested", "webgl_holdback", "off_after_loss", "old_intel_driver", "old_intel_selftest", "intel_gen9", "gpu_class_webgl", "gpu_wasm_arm", "safari_26", "safari_27", "ios_27", "few_wasm_memories", "firefox_148", "win_old_chromiu … [truncated]
- ... (9 more removed lines; see GitHub link above)
+           const aU = HU.gameBridge.latest("players"),
+             cU = HU.gameBridge.latest("hiddenPlayerNames"),
+             XU = UU => {
+               var EU, XU;
+               const dU = null !== (EU = null === (XU = aU.byId[UU]) || void 0 === XU ? void 0 : XU.name) && void 0 !== EU ? EU : null;
+               return null !== dU && (dU === pU || (0, hU.c)(dU, cU) === pU)
+             };
+           if (null !== aU.localId && XU(aU.localId)) return void VU.addMessage({
+             content: [{
+               str: "You cannot report yourself."
+             }]
```

#### 666. `bundles/bloxd.io/main.js` (Changed code · before: `L19977-L19980` → after: `L79249-L79627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79249-L79627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79249-L79627) · [Before (L19977-L19980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19977-L19980)

```diff
-           const cD = ["mobile", "tablet", "desktop"],
-             mD = ["all", ...cD];
- 
-           function kD(DD) {
+           for (const UU of aU.ids)
+             if (XU(UU)) return dU.n.Ov("OpenReportMenu", {
+               playerEId: UU,
+               playerName: aU.byId[UU].name,
+               KH: null,
+               serverChatMsgId: null
+             }), void console.log("Opening report menu...");
+           VU.addMessage({
+             content: [{
+               str: "Player not found in lobby."
+             }]
+           })
+         } else HU.gameBridge.send("sendChatMessage", {
+           KH: UU,
+           channelName: null !== (pU = null === (aU = VU.getState().channel) || void 0 === aU ? void 0 : aU.channelName) && void 0 !== pU ? pU : null
+         }), rU(UU)
+ ... (363 more added lines; see GitHub link above)
```

#### 667. `bundles/bloxd.io/main.js` (Changed code · before: `L19982-L20094` → after: `L79629-L79891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79629-L79891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79629-L79891) · [Before (L19982-L20094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L19982-L20094)

```diff
-             return null !== (ED = function(DD) {
-               return cD.includes(DD) ? DD : null
-             }(DD)) && void 0 !== ED ? ED : "all"
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             A: () => yD,
-             B: () => eD,
-             D: () => nD,
-             E: () => uD,
-             G: () => TD,
-             H: () => jD,
-             K: () => VD,
-             O: () => sD,
-             b: () => wD,
-             f: () => SD,
- ... (97 more removed lines; see GitHub link above)
+             return aU !== pU.localId && (null === (EU = pU.byId[aU]) || void 0 === EU ? void 0 : EU.name) === UU
+           }));
+         return null !== aU && void 0 !== aU ? aU : null
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => dU,
+         h: () => EU
+       });
+       const EU = "findahelpline.com",
+         cU = {
+           translationKey: "aiHelperRefusal:helpline",
+           params: {
+             site: EU
+           }
+         },
+ ... (247 more added lines; see GitHub link above)
```

#### 668. `bundles/bloxd.io/main.js` (Changed code · before: `L20096-L20196` → after: `L79893-L79955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79893-L79955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79893-L79955) · [Before (L20096-L20196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L20096-L20196)

```diff
-               clientArm: "au",
-               clientChoice: "client_choice",
-               killsDecline: "kills_decline",
-               crazyGamesApp: "crazygames_app",
-               diagRule: "diag_rule",
-               diagArm: "diag_arm",
-               diagClaim: "diag_claim",
-               labSession: "lab_session",
-               gpuChip: "gpu_chip",
-               abBucketsDropped: "ab_buckets_dropped"
-             },
-             vD = ["success", "missing", "invalid", "disabled", "updateRequired", "updating", "other"],
-             nD = new RegExp(String.raw`^[\x20-\x7E]{1,${256}}$`),
-             sD = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
-             ID = ["mobileAndroid", "mobileIos"],
-             uD = 1e4,
- ... (85 more removed lines; see GitHub link above)
+               lowerCaseName: UU.toLowerCase()
+             },
+             aU = await (0, FU.t)(ZU.e.get(await GU(), pU), BU);
+           if (!aU) throw ZU.e.invalidate(pU), SU();
+           return {
+             name: aU.player.name
+           }
+         } catch (XU) {
+           var cU;
+           return console.error("Failed to find a player by name", XU), {
+             error: null !== (cU = (0, PU.c)(XU)) && void 0 !== cU ? cU : aU.error
+           }
+         }
+       }
+       async function GU() {
+         const UU = await (0, FU.t)(IU.userContextManager.getCurrentUserContext(), BU);
+ ... (47 more added lines; see GitHub link above)
```

#### 669. `bundles/bloxd.io/main.js` (Changed code · before: `L20198-L20201` → after: `L79957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79957) · [Before (L20198-L20201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L20198-L20201)

```diff
-               ms: aD,
-               frames: cD,
-               longFrames: mD,
-               stalls: kD
+               error: pU
```

#### 670. `bundles/bloxd.io/main.js` (Changed code · before: `L20203-L20339` → after: `L79959-L80087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R79959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L79959-L80087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L79959-L80087) · [Before (L20203-L20339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L20203-L20339)

```diff
-             const TD = DD => Math.min(Number(DD.toPrecision(2)), tE);
-             return `${DD}:fps_${Math.min(Math.round(1e3*cD/aD),tE)}:over100_${TD(mD)}:over300_${TD(kD)}`
-           }
-           const HE = ["fill_done", "fill_60s", "fill_left", "fill_hidden", "fill_stopped"],
-             QE = ["fill_stayed", "fill_moved"],
-             rE = ["dist_1", "dist_2", "dist_3_4", "dist_5_up", "dist_unknown"],
-             qE = ["mesh10_0_49", "mesh10_50_99", "mesh10_100_199", "mesh10_200_399", "mesh10_400_up", "mesh10_cut"],
-             BE = HE.flatMap((DD => QE.flatMap((ED => rE.flatMap((aD => qE.map((cD => `${DD}:${ED}:${aD}:${cD}`)))))))),
-             JE = ["webgl1", "shell", "restored", "no_parallel_links", "engine", "compat_mode", "switch", "untrusted_status", "link_stalled", "long_call", "twin_failed"],
-             RE = ["build_step", "link_read"],
-             XE = ["twins_on", ...JE.map((DD => `twins_off_${DD}`))],
-             oE = SE.flatMap((DD => CE.flatMap((ED => FE.flatMap((aD => jE.map((cD => `${DD}:${ED}:${aD}:${cD}`)))))))),
-             LE = ["loading", "in_game"],
-             xE = ["clip", "press", "gate", "recycle", "edited"].flatMap((DD => LE.map((ED => `${DD}_${ED}`)))),
-             iE = "[a-z][a-z0-9-]{0,39}",
-             zE = "[A-Za-z0-9_-]{1,16}",
- ... (121 more removed lines; see GitHub link above)
+             return null === pU
+           })).length >= nU._ - 1,
+           VU = async UU => {
+             const aU = MU(UU);
+             if (!pU || !DU.current || null === aU || void 0 === aU || !aU.isWanted || null === aU.name || null !== aU.error) return;
+             const EU = await pU(aU.name);
+             null === EU ? fU(UU) : AU(UU, {
+               error: EU
+             })
+           }, bU = UU => {
+             sU.current = sU.current.then((() => VU(UU)))
+           }, CU = UU => {
+             pU && (AU(UU, {
+               isWanted: !0
+             }), bU(UU))
+           }, rU = (UU, pU) => {
+ ... (113 more added lines; see GitHub link above)
```

#### 671. `bundles/bloxd.io/main.js` (Changed code · before: `L20341-L20730` → after: `L80089-L80092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R80089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L80089-L80092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L80089-L80092) · [Before (L20341-L20730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L20341-L20730)

```diff
-             TD = {
-               serverDisconnected: {
-                 code: 4e3,
-                 text: "The server is restarting or there are problems with your internet.",
-                 canReconnect: !0
-               },
-               inactivity: {
-                 code: 4001,
-                 text: "Kicked for inactivity.",
-                 canReconnect: !0
-               },
-               invalidOnjoinArgs: {
-                 code: 4002,
-                 text: "This is a bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
-                 canReconnect: !1
-               },
- ... (374 more removed lines; see GitHub link above)
+             aU = () => {
+               UU = window.setTimeout((() => {
+                 fU.current = !1, WU.current()
+               }), 100)
```

#### 672. `bundles/bloxd.io/main.js` (Changed code · before: `L20732-L20854` → after: `L80094-L80654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R80094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L80094-L80654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L80094-L80654) · [Before (L20732-L20854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L20732-L20854)

```diff
- 
-           function vD(DD) {
-             return DD < TD.serverDisconnected.code
-           }
-           const nD = atob("I0lW"),
-             sD = new Set;
-           for (const uD in TD) {
-             const DD = TD[uD].code;
-             if (sD.has(DD)) throw new Error(`Duplicate leave code: ${DD}`);
-             sD.add(DD)
-           }
-           const ID = 50
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.r(ED), aD.d(ED, {
-             canonicaliseZonesWhenIdle: () => eD,
-             countryTimezones: () => ID,
- ... (107 more removed lines; see GitHub link above)
+           return window.addEventListener("pointerdown", pU, !0), window.addEventListener("pointerup", aU, !0), window.addEventListener("pointercancel", aU, !0), () => {
+             clearTimeout(UU), window.removeEventListener("pointerdown", pU, !0), window.removeEventListener("pointerup", aU, !0), window.removeEventListener("pointercancel", aU, !0)
+           }
+         }), []);
+         const FU = UU => {
+             DU(UU), VU(!0)
+           },
+           PU = () => {
+             sU.current.value.includes(",") && FU(!0)
+           };
+         return (0, TU.jsxs)(TU.Fragment, {
+           children: [(0, TU.jsxs)("div", {
+             className: "DirectMessagePopupComposer",
+             children: [(0, TU.jsx)(CU.e, {
+               domRef: sU,
+               className: "DirectMessagePopupInput",
+ ... (545 more added lines; see GitHub link above)
```

#### 673. `bundles/bloxd.io/main.js` (Changed code · before: `L20857-L20863` → after: `L80718-L80720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R80718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L80718-L80720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L80718-L80720) · [Before (L20857-L20863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L20857-L20863)

```diff
-           const SD = ID,
-             CD = new Map;
- 
-           function FD(DD, ED) {
-             let aD = CD.get(ED);
-             return void 0 === aD && (aD = yD(ED), null === aD && console.error(`LocationDetection: "${ED}" (listed for ${DD}) is not a timezone this browser recognises`), CD.set(ED, aD)), aD
-           }
+         }
+       }
+       const bU = new VU;
```

#### 674. `bundles/bloxd.io/main.js` (Changed code · before: `L20865` → after: `L80722-L80751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R80722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L80722-L80751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L80722-L80751) · [Before (L20865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L20865)

```diff
-           function jD(DD, ED) {
+       function CU() {
+         const [UU, pU] = (0, EU.useState)(bU.getState().data);
+         return (0, EU.useEffect)((() => {
+           const UU = () => {
+             pU(bU.getState().data)
+           };
+           return UU(), bU.subscribe(UU)
+         }), []), UU
+       }
+ 
+       function rU(UU, pU) {
+         if (0 === UU.length || 0 === pU.length) return 0 === UU.length ? pU : UU;
+         if (pU[0].number > UU.at(-1).number + 1) return pU;
+         if (pU.at(-1).number < UU[0].number - 1) return UU;
+         return [...new Map([...UU, ...pU].map((UU => [UU.number, UU]))).values()].sort(((UU, pU) => UU.number - pU.number))
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 675. `bundles/bloxd.io/main.js` (Changed code · before: `L20867-L20875` → after: `L80753-L80782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R80753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L80753-L80782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L80753-L80782) · [Before (L20867-L20875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L20867-L20875)

```diff
-             return (null !== (aD = SD[DD]) && void 0 !== aD ? aD : []).some((aD => FD(DD, aD) === ED))
-           }
- 
-           function VD(DD, ED) {
-             return DD.some((DD => jD(DD, ED)))
-           }
- 
-           function eD(DD) {
-             const ED = [...new Set([...DD, ...Object.keys(SD)])].flatMap((DD => {
+             return {
+               conversation: pU,
+               messages: rU(null !== (EU = null === UU || void 0 === UU ? void 0 : UU.messages) && void 0 !== EU ? EU : [], aU.map(MU))
+             }
+           })), sU(null)
+         }), []), TU = (0, EU.useCallback)((async pU => {
+           try {
+             return VU(await hU.e.openConversation(await nU.userContextManager.getCurrentUserContext(), UU, pU)), !0
+           } catch (EU) {
+             var aU;
+             return console.error("Failed to load a conversation", EU), sU(null !== (aU = (0, vU.c)(EU)) && void 0 !== aU ? aU : "conversation:loadFailed"), !1
+           }
+         }), [UU, VU]);
+         (0, EU.useEffect)((() => (bU.setOpenConversation(UU), () => {
+           bU.setOpenConversation(null)
+         })), [UU]), (0, EU.useEffect)((() => {
+ ... (14 more added lines; see GitHub link above)
```

#### 676. `bundles/bloxd.io/main.js` (Changed code · before: `L20877-L20886` → after: `L80784-L81222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R80784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L80784-L81222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L80784-L81222) · [Before (L20877-L20886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L20877-L20886)

```diff
-               return (null !== (ED = SD[DD]) && void 0 !== ED ? ED : []).map((ED => ({
-                 code: DD,
-                 zone: ED
-               })))
-             }));
-             let aD = 0;
-             const cD = DD => {
-               const mD = Math.min(aD + 8, ED.length);
-               for (; aD < mD && DD.timeRemaining() > 0;) FD(ED[aD].code, ED[aD].zone), aD++;
-               aD < ED.length && (0, sD.f)(cD)
+               return console.error("Failed to send a message", EU), null !== (aU = (0, vU.c)(EU)) && void 0 !== aU ? aU : "conversation:sendFailed"
+             }
+           }), [UU, VU]),
+           lU = (0, EU.useCallback)((async UU => {
+             try {
+               const {
+                 conversation: pU
+               } = await UU(await nU.userContextManager.getCurrentUserContext());
+               return dU((UU => UU && {
+                 ...UU,
+                 conversation: pU
+               })), null
+             } catch (aU) {
+               var pU;
+               return console.error("Failed to change a conversation", aU), null !== (pU = (0, vU.c)(aU)) && void 0 !== pU ? pU : "conversation:changeFailed"
+             }
+ ... (423 more added lines; see GitHub link above)
```

#### 677. `bundles/bloxd.io/main.js` (Changed code · before: `L20888-L20896` → after: `L81224-L81225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R81224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L81224-L81225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L81224-L81225) · [Before (L20888-L20896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L20888-L20896)

```diff
-             (0, sD.f)(cD)
-           }
- 
-           function bD(DD) {
-             const ED = yD(mD().tz.guess());
-             if (null === ED || !VD(DD, ED)) return !1;
-             const aD = Object.keys(SD).find((DD => jD(DD, ED)));
-             return void 0 !== aD && DD.includes(aD)
-           }
+           if (nU(!0), !lU) return;
+           let TU = 0;
```

#### 678. `bundles/bloxd.io/main.js` (Changed code · before: `L20898-L20978` → after: `L81227-L81273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R81227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L81227-L81273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L81227-L81273) · [Before (L20898-L20978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L20898-L20978)

```diff
-             const DD = yD(mD().tz.guess());
-             return null !== DD && VD(uD, DD)
-           }
-         }, , , , , function(DD) {
-           DD.exports = function() {
-             var DD = 1e3,
-               ED = 6e4,
-               aD = 36e5,
-               cD = "millisecond",
-               mD = "second",
-               kD = "minute",
-               TD = "hour",
-               vD = "day",
-               nD = "week",
-               sD = "month",
-               ID = "quarter",
- ... (65 more removed lines; see GitHub link above)
+             0 === TU && (TU = requestAnimationFrame((() => {
+               TU = 0, nU()
+             })))
+           };
+           let FU;
+           const IU = aU => {
+               const EU = aU.target;
+               !EU.contains(UU) || null !== pU && pU !== EU && EU.contains(pU) || ("scroll" === aU.type && (iU.current = Date.now()), GU && "scroll" === aU.type ? (clearTimeout(FU), FU = setTimeout(RU, DU)) : RU())
+             },
+             xU = Date.now() - iU.current;
+           GU && xU < DU && (FU = setTimeout(RU, DU - xU)), document.addEventListener("scroll", IU, !0), document.addEventListener("transitionend", IU, !0), document.addEventListener("animationend", IU, !0), document.fonts.addEventListener("loadingdone", RU), window.addEventListen … [truncated]
+           const YU = new ResizeObserver(RU);
+           YU.observe(UU);
+           for (const cU of pU ? [...aU, pU] : aU) YU.observe(cU);
+           return () => {
+             SU.current = void 0, HU(), cancelAnimationFrame(TU), clearTimeout(FU), document.removeEventListener("scroll", IU, !0), document.removeEventListener("transitionend", IU, !0), document.removeEventListener("animationend", IU, !0), document.fonts.removeEventListener("load … [truncated]
+ ... (31 more added lines; see GitHub link above)
```

#### 679. `bundles/bloxd.io/main.js` (Changed code · before: `L20980-L21297` → after: `L81275-L81284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R81275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L81275-L81284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L81275-L81284) · [Before (L20980-L21297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L20980-L21297)

```diff
-                 if (!ED) return bD;
-                 if ("string" == typeof ED) {
-                   var kD = ED.toLowerCase();
-                   WD[kD] && (mD = kD), aD && (WD[kD] = aD, mD = kD);
-                   var TD = ED.split("-");
-                   if (!mD && TD.length > 1) return DD(TD[0])
-                 } else {
-                   var vD = ED.name;
-                   WD[vD] = ED, mD = vD
-                 }
-                 return !cD && mD && (bD = mD), mD || !cD && bD
-               },
-               PD = function(DD, ED) {
-                 if (MD(DD)) return DD.clone();
-                 var aD = "object" == typeof ED ? ED : {};
-                 return aD.date = DD, aD.args = arguments, new GD(aD)
- ... (302 more removed lines; see GitHub link above)
+                 const cU = aU >= IU.first && aU <= IU.last || aU === IU.pinned,
+                   XU = null !== (EU = pU.key) && void 0 !== EU ? EU : aU;
+                 UU[aU] = XU;
+                 const dU = GU && !cU ? zU.current.get(XU) : void 0;
+                 return (0, hU.jsx)("div", {
+                   className: "LazyLoadedItemWrapper",
+                   style: void 0 !== dU ? {
+                     minHeight: dU
+                   } : void 0,
+                   children: cU && pU
```

#### 680. `bundles/bloxd.io/main.js` (Changed code · before: `L21299-L21462` → after: `L81286-L81587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R81286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L81286-L81587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L81286-L81587) · [Before (L21299-L21462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21299-L21462)

```diff
-               };
-               var vD = TD.parse;
-               TD.parse = function(DD) {
-                 DD.utc && (this.$u = !0), this.$utils().u(DD.$offset) || (this.$offset = DD.$offset), vD.call(this, DD)
-               };
-               var nD = TD.init;
-               TD.init = function() {
-                 if (this.$u) {
-                   var DD = this.$d;
-                   this.$y = DD.getUTCFullYear(), this.$M = DD.getUTCMonth(), this.$D = DD.getUTCDate(), this.$W = DD.getUTCDay(), this.$H = DD.getUTCHours(), this.$m = DD.getUTCMinutes(), this.$s = DD.getUTCSeconds(), this.$ms = DD.getUTCMilliseconds()
-                 } else nD.call(this)
-               };
-               var sD = TD.utcOffset;
-               TD.utcOffset = function(cD, mD) {
-                 var kD = this.$utils().u;
-                 if (kD(cD)) return this.$u ? 0 : kD(this.$offset) ? sD.call(this) : this.$offset;
- ... (148 more removed lines; see GitHub link above)
+               }))
+             })
+           }
+         }), [pU, aU, IU, GU]);
+         return BU.current = eU, jU
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => nU,
+         h: () => AU
+       });
+       var EU = aU(76),
+         cU = aU(1423),
+         XU = aU.n(cU),
+         dU = aU(1609),
+         HU = aU(2018),
+ ... (286 more added lines; see GitHub link above)
```

#### 681. `bundles/bloxd.io/main.js` (Changed code · before: `L21465-L21469` → after: `L81644-L81855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R81644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L81644-L81855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L81644-L81855) · [Before (L21465-L21469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21465-L21469)

```diff
-           }()
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => kD,
-             f: () => TD
+           }))).then((pU => {
+             UU || sU(new Set(pU.flat()))
+           })), () => {
+             UU = !0
+           }
+         }), [DU, pU, aU]), HU
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => nU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU),
+         XU = aU(153),
+         dU = aU(2038),
+         HU = aU(1609),
+ ... (196 more added lines; see GitHub link above)
```

#### 682. `bundles/bloxd.io/main.js` (Changed code · before: `L21471-L21473` → after: `L81857-L82380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R81857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L81857-L82380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L81857-L82380) · [Before (L21471-L21473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21471-L21473)

```diff
-           const cD = {
-             timeRemaining: () => 1 / 0
-           };
+           sU = null
+         }), []);
+         const XU = (0, EU.useCallback)((UU => {
+           hU = {
+             tab: UU
+           }, cU(UU)
+         }), []);
+         return [aU, XU]
+       }
+ 
+       function bU() {
+         const [UU, pU] = (0, EU.useState)(DU);
+         return nU(pU), (0, EU.useLayoutEffect)((() => {
+           pU(DU)
+         }), []), UU
+       }
+ ... (508 more added lines; see GitHub link above)
```

#### 683. `bundles/bloxd.io/main.js` (Changed code · before: `L21475-L21484` → after: `L82382-L82384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R82382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L82382-L82384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L82382-L82384) · [Before (L21475-L21484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21475-L21484)

```diff
-           function mD() {
-             var DD;
-             const ED = globalThis,
-               aD = null !== (DD = ED.nativeRequestIdleCallback) && void 0 !== DD ? DD : ED.requestIdleCallback,
-               cD = ED.cancelIdleCallback;
-             return "function" === typeof aD && "function" === typeof cD ? {
-               request: aD,
-               cancel: cD
-             } : void 0
-           }
+       function CU(UU, pU) {
+         return bU(hU(UU, pU))
+       }
```

#### 684. `bundles/bloxd.io/main.js` (Changed code · before: `L21486-L21502` → after: `L82386-L82636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R82386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L82386-L82636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L82386-L82636) · [Before (L21486-L21502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21486-L21502)

```diff
-           function kD() {
-             return void 0 !== mD()
-           }
-           const TD = function(DD) {
-             let {
-               timeoutMs: ED
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const aD = mD();
-             if (void 0 !== aD) {
-               const {
-                 request: cD,
-                 cancel: mD
-               } = aD, kD = void 0 === ED ? cD.call(globalThis, DD) : cD.call(globalThis, DD, {
-                 timeout: ED
-               });
-               return () => {
- ... (1 more removed lines; see GitHub link above)
+       function rU(UU) {
+         const pU = new Set;
+         for (const cU of nU(UU)) {
+           var aU, EU;
+           const [UU, dU] = cU.split("|");
+           pU.add(`${UU}|${null!==(aU=null===(EU=(0,XU.g)(dU))||void 0===EU?void 0:EU[0])&&void 0!==aU?aU:dU}`)
+         }
+         return pU.size
+       }
+ 
+       function TU(UU, pU, aU) {
+         const EU = (0, XU.k)(UU, pU);
+         return !!EU && (!!sU(aU, EU.cosmeticPack) || bU(hU(UU, pU)).some((UU => sU(aU, UU))))
+       }
+ 
+       function fU(UU, pU) {
+ ... (235 more added lines; see GitHub link above)
```

#### 685. `bundles/bloxd.io/main.js` (Changed code · before: `L21504-L21510` → after: `L82638-L82893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R82638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L82638-L82893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L82638-L82893) · [Before (L21504-L21510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21504-L21510)

```diff
-             }
-             const kD = setTimeout((() => {
-               DD(cD)
-             }), 100);
-             return () => {
-               clearTimeout(kD)
-             }
+             })),
+             recipientHasSuperRank: HU === dU.t.id && "found" === nU.status && nU.hasSuperRank && !aU
+           }
+         }
+         const CU = bU > 0,
+           rU = (0, EU.Bc)(cU, sU) && cU.tier === HU;
+         return {
+           superRank: {
+             state: rU ? "subscribed" : CU ? "recharge" : "buy",
+             urgent: !rU && CU && bU <= hU
+           },
+           superRankDaysLeft: bU,
+           packs: vU.map((UU => {
+             var pU;
+             return {
+               pack: UU,
+ ... (240 more added lines; see GitHub link above)
```

#### 686. `bundles/bloxd.io/main.js` (Changed code · before: `L21512-L21526` → after: `L82895-L82939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R82895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L82895-L82939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L82895-L82939) · [Before (L21512-L21526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21512-L21526)

```diff
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => yD,
-             h: () => CD,
-             i: () => uD
-           });
-           var cD = aD(918),
-             mD = aD(925),
-             kD = aD(104),
-             TD = aD(934),
-             vD = aD(771);
-           let nD, sD = null;
- 
-           function ID() {
-             return nD ??= "undefined" !== typeof window && (0, TD.e)(), nD
+         }
+       }
+       class FU {
+         constructor(UU) {
+           this.handle = UU, this.kinds = (0, vU.t)().EnvelopeKind, this.type = 0, this.start = 0, this.errorCode = void 0, this.errorMessage = "", this.maxSendHeader = (0, vU.t)().jT.cW(), this.prefixLength = (0, vU.t)().jT.dW(), this.prefixPtr = void 0, this.envelopePtr = void 0 … [truncated]
+             this.live = !1
+           }))
+         }
+         usable() {
+           return this.live
+         }
+         readEnvelope(UU) {
+           0 === this.prefix.length && this.viewEnvelopeBuffers();
+           const pU = UU.length;
+           this.prefix.set(pU > this.prefixLength ? UU.subarray(0, this.prefixLength) : UU);
+           const aU = this.kinds;
+ ... (29 more added lines; see GitHub link above)
```

#### 687. `bundles/bloxd.io/main.js` (Changed code · before: `L21528-L21535` → after: `L82941-L82946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R82941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L82941-L82946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L82941-L82946) · [Before (L21528-L21535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21528-L21535)

```diff
- 
-           function uD() {
-             var DD, ED, aD, mD;
-             if (ID()) return !1;
-             if (null !== sD) return sD;
-             if ("intel" !== (0, kD.getGpuVendor)()) return !0;
-             const TD = null !== (DD = null !== (ED = null === (aD = (0, vD.h)()) || void 0 === aD ? void 0 : aD.renderer) && void 0 !== ED ? ED : null === (mD = (0, vD.t)()) || void 0 === mD ? void 0 : mD.renderer) && void 0 !== DD ? DD : "";
-             return FD((0, cD.m)(TD).family)
+           let cU;
+           this.input.view().set(pU);
+           try {
+             cU = this.handle.jW(UU, aU)
+           } catch (XU) {
+             return this.fail(XU, "building a frame"), null
```

#### 688. `bundles/bloxd.io/main.js` (Changed code · before: `L21537-L21539` → after: `L82948-L83052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R82948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L82948-L83052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L82948-L83052) · [Before (L21537-L21539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21537-L21539)

```diff
- 
-           function yD(DD) {
-             return !ID() && SD(DD)
+           return this.output.view().subarray(0, cU)
+         }
+         roomDataHeader(UU) {
+           if (!this.hasCipherPass) return null;
+           let pU;
+           try {
+             pU = this.handle.eW(UU)
+           } catch (aU) {
+             return this.fail(aU, "building a frame"), null
+           }
+           return this.output.view().subarray(0, pU)
+         }
+         viewEnvelopeBuffers() {
+           const UU = (0, vU.p)().buffer;
+           this.prefix = new fU(UU, this.prefixPtr, this.prefixLength), this.envelope = new WU(UU, this.envelopePtr, 2)
+         }
+ ... (89 more added lines; see GitHub link above)
```

#### 689. `bundles/bloxd.io/main.js` (Changed code · before: `L21542-L21547` → after: `L83100-L83163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83100-L83163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83100-L83163) · [Before (L21542-L21547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21542-L21547)

```diff
-           function SD(DD) {
-             if (null === DD || "" === DD.vendor) return null;
-             if ("intel" !== (0, kD.normaliseGpuVendor)(DD.vendor)) return !0;
-             const ED = (0, mD.g)(DD.vendor, DD.architecture);
-             return "other_intel" === ED ? null : FD(ED)
-           }
+               function aU(...UU) {
+                 return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+               }
+               aU(Xp[26]), np([
+                 [UU[Xp[5]]], UU[Xp[20]]
+               ] = cp, zU(UU[Xp[5]], UU[Xp[20]][aU(Xp[60]) + Xp[151]] ^ mU))
+             },
+             [XU(Xp[61])]: function(UU, pU, aU) {
+               aU || (aU = function(...UU) {
+                 UU[Xp[12]] = Xp[1]
+               }), pU || (pU = function(...pU) {
+                 return pU[Xp[12]] = Xp[2], typeof pp[pU[Xp[1]]] === Xp[17] ? pp[pU[Xp[1]]] = UU(ap[pU[Xp[1]]]) : pp[pU[Xp[1]]]
+               }), UU || (UU = function(...UU) {
+                 for (np(UU[Xp[12]] = Xp[2], UU[-Xp[64]] = '26@?:%<~e`{aB#c!^ufx|K$hR>Gr;w(]vP[F1nQMAZ"IEyodC3zs}),Sl&W5bt.H4p9gDJjk_V*0Li=Y+TX/7NqO8Um', UU[Xp[14]] = "" + (UU[Xp[1]] || ""), UU[Xp[63]] = UU[Xp[14]].length, UU[Xp[41]] = [], UU[Xp[57]] = Xp[1], UU[Xp[9]] = Xp[1], UU … [truncated]
+                   if (UU[Xp[6]] = UU[-Xp[64]].indexOf(UU[Xp[14]][UU[Xp[62]]]), UU[Xp[6]] !== -Xp[2])
+                     if (UU[Xp[36]] < Xp[1]) UU[Xp[36]] = UU[Xp[6]];
+ ... (48 more added lines; see GitHub link above)
```

#### 690. `bundles/bloxd.io/main.js` (Changed code · before: `L21549-L21550` → after: `L83165-L83176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83165-L83176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83165-L83176) · [Before (L21549-L21550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21549-L21550)

```diff
-           function CD(DD) {
-             sD = SD(DD)
+                 function dU(...UU) {
+                   return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = XU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                 }
+                 const HU = eU[cU % eU[dU(Xp[68])]],
+                   sU = eU[(cU + Xp[57]) % eU[dU(Xp[68])]];
+                 aU[cU] = aU[cU] ^ HU ^ EU[dU(Xp[94])] ^ cU + aU[dU(Xp[68])] * Xp[28] ^ sU ^ mU
+               }
+               return aU
+             }
+           }), pU === XU(Xp[0]) + XU(137)) {
+           function hU(...UU) {
+             UU[Xp[12]] = Xp[1]
```

#### 691. `bundles/bloxd.io/main.js` (Changed code · before: `L21553-L21567` → after: `L83201-L83203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83201-L83203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83201-L83203) · [Before (L21553-L21567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21553-L21567)

```diff
-           function FD(DD) {
-             return "intel_arc" === DD || "intel_xe_lpg_plus" === DD
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => eD,
-             h: () => nD,
-             l: () => CD,
-             m: () => uD,
-             n: () => ID,
-             r: () => FD,
-             s: () => VD
-           });
-           var cD = aD(104),
-             mD = aD(771);
+               function dU(UU) {
+                 return typeof pp[UU] === Xp[17] ? pp[UU] = cU(ap[UU]) : pp[UU]
+               }
```

#### 692. `bundles/bloxd.io/main.js` (Changed code · before: `L21569-L21582` → after: `L83205-L83208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83205-L83208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83205-L83208) · [Before (L21569-L21582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21569-L21582)

```diff
-           function kD(DD, ED, aD) {
-             switch (DD) {
-               case "windows":
-                 return "intel" === ED ? `windows_intel_${aD()}` : "nvidia" === ED || "amd" === ED ? `windows_${ED}` : "other";
-               case "macos":
-                 return "apple" === ED ? "mac_apple" : "mac_other";
-               case "chrome_os":
-                 return "intel" === ED ? "chromeos_intel" : "chromeos_other";
-               case "android":
-                 return "qualcomm" === ED || "arm" === ED ? `android_${ED}` : "android_other";
-               case "ios":
-                 return "ios";
-               default:
-                 return "other"
+               function HU(...UU) {
+                 UU[Xp[12]] = Xp[1]
+               }
+               dU(144) in Dp && HU(), Ap(aU, pU[-Xp[72]])
```

#### 693. `bundles/bloxd.io/main.js` (Changed code · before: `L21585-L21642` → after: `L83212-L83213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83212-L83213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83212-L83213) · [Before (L21585-L21642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21585-L21642)

```diff
-           const TD = [
-               [
-                 ["46d0", "46d1", "46d2", "46d3", "46d4"], "intel_xe_lp", "low"
-               ]
-             ],
-             vD = [
-               [
-                 ["01", "04", "0a", "0d", "0f", "16", "22"], "intel_gen7_8", "low"
-               ],
-               [
-                 ["19", "59", "5a", "31", "3e", "87", "9b"], "intel_gen9", "low"
-               ],
-               [
-                 ["45", "4e", "98"], "intel_gen11", "low"
-               ],
-               [
- ... (42 more removed lines; see GitHub link above)
+           HU = Ep[UU] || (Ep[UU] = DU())
+         } else {
```

#### 694. `bundles/bloxd.io/main.js` (Changed code · before: `L21644-L21655` → after: `L83215-L83226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83215-L83226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83215-L83226) · [Before (L21644-L21655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21644-L21655)

```diff
-             const ED = DD.toLowerCase(),
-               aD = ID(ED),
-               cD = void 0 === aD ? void 0 : yD(aD);
-             if (void 0 !== cD) return cD;
-             for (const [mD, kD, TD] of sD)
-               if (mD.test(ED)) return {
-                 family: kD,
-                 tier: TD
-               };
-             return {
-               family: "other_intel",
-               tier: "unknown"
+             var pU, aU, EU, cU, XU, dU, HU;
+             for (np(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = Xp[1], XU = Xp[1], dU = -Xp[2]), HU = Xp[1]; HU < aU; HU++) {
+               var sU = '6105<,u@/U$e&xN.F>a;bL]T`7S=+Ezo!t|I#On:RBQA"9crg{d^)KZvWHwC_yk~8pM*3j4GXfVDl[(PJY?2iqsm%h}'.indexOf(pU[HU]);
+               if (sU !== -Xp[2])
+                 if (dU < Xp[1]) dU = sU;
+                 else {
+                   np(dU += sU * Xp[29], cU |= dU << XU, XU += (dU & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                   do {
+                     np(EU.push(cU & Xp[11]), cU >>= Xp[3], XU -= Xp[3])
+                   } while (XU > Xp[7]);
+                   dU = -Xp[2]
+                 }
```

#### 695. `bundles/bloxd.io/main.js` (Changed code · before: `L21659-L21669` → after: `L83231-L83232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83231-L83232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83231-L83232) · [Before (L21659-L21669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21659-L21669)

```diff
-           function yD(DD) {
-             for (const [ED, aD, cD] of TD)
-               if (ED.includes(DD)) return {
-                 family: aD,
-                 tier: cD
-               };
-             for (const [ED, aD, cD] of vD)
-               if (ED.includes(DD.slice(0, 2))) return {
-                 family: aD,
-                 tier: cD
-               }
+           function AU(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = vU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
```

#### 696. `bundles/bloxd.io/main.js` (Changed code · before: `L21673-L21681` → after: `L83235-L83247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83235-L83247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83235-L83247) · [Before (L21673-L21681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21673-L21681)

```diff
-           function CD() {
-             var DD;
-             return SD ??= function() {
-               const DD = (0, cD.getOperatingSystem)();
-               if ("windows" !== DD) return jD(DD, (0, cD.getGpuVendor)());
-               const ED = (0, mD.t)();
-               return null === ED ? null : VD(ED)
-             }(), null !== (DD = SD) && void 0 !== DD ? DD : "other"
-           }
+           function nU(...UU) {
+             function pU(...UU) {
+               for (np(UU[Xp[12]] = Xp[2], UU[Xp[79]] = 'ZKi~@4SlsfdLQ+RW6u|TPqoYa,"cz?DAG`._C$#*r8vp)HtgO(}=:ehBNmIVXEnbj1JUykF&w^x;29/%!537{>[0<]M', UU[Xp[20]] = "" + (UU[Xp[1]] || ""), UU[Xp[27]] = UU[Xp[20]].length, UU[Xp[80]] = [], UU[Xp[16]] = Xp[1], UU[Xp[22]] = Xp[1], UU[X … [truncated]
+                 if (UU[-Xp[61]] = UU[Xp[79]].indexOf(UU[Xp[20]][UU[-Xp[60]]]), UU[-Xp[61]] !== -Xp[2])
+                   if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[-Xp[61]];
+                   else {
+                     np(UU[Xp[7]] += UU[-Xp[61]] * Xp[29], UU[Xp[16]] |= UU[Xp[7]] << UU[Xp[22]], UU[Xp[22]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                     do {
+                       np(UU[Xp[80]].push(UU[Xp[16]] & Xp[11]), UU[Xp[16]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                     } while (UU[Xp[22]] > Xp[7]);
+                     UU[Xp[7]] = -Xp[2]
+                   } return UU[Xp[7]] > -Xp[2] && UU[Xp[80]].push((UU[Xp[16]] | UU[Xp[7]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[80]])
+             }
```

#### 697. `bundles/bloxd.io/main.js` (Changed code · before: `L21683-L21689` → after: `L83249-L83250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83249-L83250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83249-L83250) · [Before (L21683-L21689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21683-L21689)

```diff
-           function FD(DD) {
-             if (null !== SD) return SD;
-             const ED = (0, cD.getOperatingSystem)(),
-               aD = (0, mD.n)();
-             if ("windows" === ED) {
-               const DD = null === aD ? (0, mD.q)() : aD;
-               return DD ? VD(DD) : null
+             function aU(...UU) {
+               return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
```

#### 698. `bundles/bloxd.io/main.js` (Changed code · before: `L21691-L21693` → after: `L83252-L83265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83252-L83265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83252-L83265) · [Before (L21691-L21693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21691-L21693)

```diff
-             const kD = DD || (null === aD || void 0 === aD ? void 0 : aD.vendor);
-             return kD ? jD(ED, (0, cD.normaliseGpuVendor)(kD)) : null
-           }
+             UU[Xp[12]] = Xp[1],
+               function(...UU) {
+                 function pU(...UU) {
+                   for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = 'yQaiPmrRbcEspkgT3+/2tvZ[^.=1,6|8!)&;H}]`K_oF:$#l7z>WS*A(nC5V"N?BYXDqIOwxhf@M4Gd9u<{%UJL0je~', UU[-Xp[8]] = "" + (UU[Xp[1]] || ""), UU[-Xp[81]] = UU[-Xp[8]].length, UU[Xp[10]] = [], UU[-Xp[84]] = Xp[1], UU[Xp[22]] = Xp[1], … [truncated]
+                     if (UU[-Xp[82]] = UU[Xp[5]].indexOf(UU[-Xp[8]][UU[Xp[43]]]), UU[-Xp[82]] !== -Xp[2])
+                       if (UU[-Xp[83]] < Xp[1]) UU[-Xp[83]] = UU[-Xp[82]];
+                       else {
+                         np(UU[-Xp[83]] += UU[-Xp[82]] * Xp[29], UU[-Xp[84]] |= UU[-Xp[83]] << UU[Xp[22]], UU[Xp[22]] += (UU[-Xp[83]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                         do {
+                           np(UU[Xp[10]].push(UU[-Xp[84]] & Xp[11]), UU[-Xp[84]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                         } while (UU[Xp[22]] > Xp[7]);
+                         UU[-Xp[83]] = -Xp[2]
+                       } return UU[-Xp[83]] > -Xp[2] && UU[Xp[10]].push((UU[-Xp[84]] | UU[-Xp[83]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[10]])
+                 }
```

#### 699. `bundles/bloxd.io/main.js` (Changed code · before: `L21695-L21697` → after: `L83267-L83271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83267-L83271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83267-L83271) · [Before (L21695-L21697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21695-L21697)

```diff
-           function jD(DD, ED) {
-             return kD(DD, ED, (() => "unknown"))
-           }
+                 function aU(UU) {
+                   var pU, aU, EU, cU, XU = [];
+                   for (np(pU = Xp[1], aU = UU.length, EU = void 0, cU = void 0); pU < aU;) np(EU = UU.charCodeAt(pU++), EU >= Xp[89] && EU <= Xp[125] && pU < aU ? (64512 & (cU = UU.charCodeAt(pU++))) == Xp[90] ? XU.push(((EU & Xp[85]) << Xp[88]) + (cU & Xp[85]) + Xp[86]) : (XU.pu … [truncated]
+                   return XU
+                 }
```

#### 700. `bundles/bloxd.io/main.js` (Changed code · before: `L21699-L21701` → after: `L83273-L83276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83273-L83276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83273-L83276) · [Before (L21699-L21701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21699-L21701)

```diff
-           function VD(DD) {
-             return kD("windows", (0, cD.normaliseGpuVendor)(DD.vendor), (() => uD(DD.renderer).tier))
-           }
+                 function EU(...pU) {
+                   for (np(pU[Xp[12]] = Xp[2], pU[Xp[5]] = pU[Xp[1]].length, pU[Xp[37]] = -Xp[2], pU[Xp[27]] = Xp[18], pU[Xp[87]] = ""); ++pU[Xp[37]] < pU[Xp[5]];) pU[Xp[27]] = pU[Xp[1]][pU[Xp[37]]], pU[Xp[27]] > Xp[127] && np(pU[Xp[27]] -= Xp[86], pU[Xp[87]] += UU[Xp[2]](pU[Xp[27 … [truncated]
+                   return pU[Xp[87]]
+                 }
```

#### 701. `bundles/bloxd.io/main.js` (Changed code · before: `L21703-L21826` → after: `L83278-L83291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83278-L83291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83278-L83291) · [Before (L21703-L21826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21703-L21826)

```diff
-           function eD(DD, ED) {
-             const aD = DD * ED / 1e6;
-             return aD < 1 ? "under_1" : aD < 2 ? "1_to_2" : aD < 4 ? "2_to_4" : "4_plus"
-           }
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             B: () => PD,
-             b: () => QD,
-             e: () => tD,
-             g: () => bD,
-             j: () => eD,
-             m: () => rD,
-             q: () => WD,
-             s: () => ND,
-             t: () => KD,
-             w: () => qD,
- ... (108 more removed lines; see GitHub link above)
+                 function cU(...UU) {
+                   if (UU[Xp[12]] = Xp[2], UU[Xp[1]] >= Xp[89] && UU[Xp[1]] <= Xp[126]) {
+                     function pU(...UU) {
+                       for (np(UU[Xp[12]] = Xp[2], UU[Xp[93]] = 'G6bjICkNB.V]vm7<U1uRHTsSF/nM>~r9;Qfh)4(,5`A^3LZW*+82a_&gzt}w@|xEiOXJ%lDY#[o?eqKyd:$c=0Pp!"{', UU[-Xp[91]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[-Xp[91]].length, UU[Xp[10]] = [], UU[Xp[16]] = Xp[1], UU[Xp[22]] = X … [truncated]
+                         if (UU[Xp[6]] = UU[Xp[93]].indexOf(UU[-Xp[91]][UU[Xp[3]]]), UU[Xp[6]] !== -Xp[2])
+                           if (UU[-Xp[92]] < Xp[1]) UU[-Xp[92]] = UU[Xp[6]];
+                           else {
+                             np(UU[-Xp[92]] += UU[Xp[6]] * Xp[29], UU[Xp[16]] |= UU[-Xp[92]] << UU[Xp[22]], UU[Xp[22]] += (UU[-Xp[92]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                             do {
+                               np(UU[Xp[10]].push(UU[Xp[16]] & Xp[11]), UU[Xp[16]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                             } while (UU[Xp[22]] > Xp[7]);
+                             UU[-Xp[92]] = -Xp[2]
+                           } return UU[-Xp[92]] > -Xp[2] && UU[Xp[10]].push((UU[Xp[16]] | UU[-Xp[92]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[10]])
+                     }
```

#### 702. `bundles/bloxd.io/main.js` (Changed code · before: `L21828-L21834` → after: `L83293-L83298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83293-L83298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83293-L83298) · [Before (L21828-L21834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21828-L21834)

```diff
-           function VD(DD, ED) {
-             var aD;
-             return null === (aD = DD.find((DD => {
-               let [aD] = DD;
-               return aD.test(ED)
-             }))) || void 0 === aD ? void 0 : aD[1]
-           }
+                     function aU(...UU) {
+                       return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                     }
+                     throw Error(aU(Xp[99]) + aU(149) + aU(150) + UU[Xp[1]].toString(Xp[114]).toUpperCase() + (aU(151) + aU(152) + aU(Xp[69]) + Xp[16]))
+                   }
+                 }
```

#### 703. `bundles/bloxd.io/main.js` (Changed code · before: `L21836-L21862` → after: `L83300-L83319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83300-L83319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83300-L83319) · [Before (L21836-L21862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21836-L21862)

```diff
-           function eD(DD, ED) {
-             var aD, cD;
-             if ((0, TD.e)(ED)) return "unknown";
-             if ((0, TD.i)(ED)) return "other";
-             const kD = ED.toLowerCase().trim();
-             var vD;
-             if (/\b(mali|immortalis)\b/.test(kD)) return null !== (vD = VD(sD, kD)) && void 0 !== vD ? vD : "other_arm";
-             const jD = /\badreno\D*(\d)\d\d/.exec(kD);
-             var eD;
-             if (jD) return null !== (eD = ID[jD[1]]) && void 0 !== eD ? eD : "other_qualcomm";
-             if (/powervr|\bimg\b/.test(kD)) return /rogue|\bg[emt]\d{4}/.test(kD) ? "powervr_rogue" : /[bd]-series|\b[bd]x[met]\b/.test(kD) ? "powervr_b_d" : "other_powervr";
-             if (/xclipse/.test(kD)) return "samsung_xclipse";
-             if (/\bapple\b/.test(kD)) return "apple";
-             const bD = null !== (aD = VD(CD, kD)) && void 0 !== aD ? aD : (0, mD.normaliseGpuVendor)(DD),
-               WD = nD.h.test(kD) ? void 0 : function(DD, ED) {
-                 switch (DD) {
- ... (11 more removed lines; see GitHub link above)
+                 function XU(...pU) {
+                   return pU[Xp[12]] = Xp[14], UU[Xp[2]](pU[Xp[1]] >> pU[Xp[2]] & Xp[21] | Xp[61])
+                 }
+ 
+                 function dU(...pU) {
+                   return pU[Xp[12]] = Xp[2], (4294967168 & pU[Xp[1]]) == Xp[1] ? UU[Xp[2]](pU[Xp[1]]) : (pU[-Xp[94]] = "", (4294965248 & pU[Xp[1]]) == Xp[1] ? pU[-Xp[94]] = UU[Xp[2]](pU[Xp[1]] >> Xp[22] & Xp[95] | Xp[101]) : (4294901760 & pU[Xp[1]]) == Xp[1] ? np(cU(pU[Xp[1]]), p … [truncated]
+                 }
+ 
+                 function HU(...pU) {
+                   function aU(...UU) {
+                     for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = '(Pad>0Hkpqr#=!EK<,hz.jleLWmgi_:AfY}y;`QDGCo[I@^Vb~7x53{?6MZUw/B2%XsSO]+"RNT&$1)tJ9nF|vuc48*', UU[Xp[99]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[Xp[99]].length, UU[Xp[41]] = [], UU[-Xp[52]] = Xp[1], UU[Xp[22]] = Xp[1] … [truncated]
+                       if (UU[Xp[39]] = UU[Xp[5]].indexOf(UU[Xp[99]][UU[Xp[93]]]), UU[Xp[39]] !== -Xp[2])
+                         if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[39]];
+                         else {
+                           np(UU[Xp[7]] += UU[Xp[39]] * Xp[29], UU[-Xp[52]] |= UU[Xp[7]] << UU[Xp[22]], UU[Xp[22]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                           do {
+ ... (4 more added lines; see GitHub link above)
```

#### 704. `bundles/bloxd.io/main.js` (Changed code · before: `L21864-L21867` → after: `L83321-L83325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83321-L83325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83321-L83325) · [Before (L21864-L21867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21864-L21867)

```diff
-                   case "amd":
-                     return VD(SD, ED);
-                   default:
-                     return
+                   if (pU[Xp[12]] = Xp[1], UU[Xp[20]] >= UU[Xp[27]]) throw Error(AU(Xp[56]));
+                   if (np(pU[Xp[20]] = UU[Xp[100]][UU[Xp[20]]] & Xp[11], UU[Xp[20]]++), (pU[Xp[20]] & Xp[101]) == Xp[61]) return pU[Xp[20]] & Xp[21];
+                   throw Error(function(...UU) {
+                     return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = aU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                   }(155))
```

#### 705. `bundles/bloxd.io/main.js` (Changed code · before: `L21873-L21878` → after: `L83328-L83353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83328-L83353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83328-L83353) · [Before (L21873-L21878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21873-L21878)

```diff
-           function bD(DD, ED) {
-             var aD, cD, kD;
-             const TD = (0, mD.normaliseGpuVendor)(DD),
-               vD = ED.toLowerCase().replace(/[^a-z0-9]/g, "");
-             return null !== (aD = null !== (cD = null === (kD = jD[TD]) || void 0 === kD ? void 0 : kD[vD]) && void 0 !== cD ? cD : FD[TD]) && void 0 !== aD ? aD : "other"
-           }
+                 function sU(...pU) {
+                   function aU(...UU) {
+                     for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = 'r?["4`]=!6+^%:_u039*|~QO{BP1.XAJfnGbHNcLRIoKeEmhFadiYUk7Zq/&2Tt>vVwDC,l(};)gz8$xy#5pSWsM<j@', UU[Xp[102]] = "" + (UU[Xp[1]] || ""), UU[Xp[27]] = UU[Xp[102]].length, UU[Xp[41]] = [], UU[Xp[16]] = Xp[1], UU[Xp[22]] = Xp[1 … [truncated]
+                       if (UU[Xp[6]] = UU[Xp[5]].indexOf(UU[Xp[102]][UU[Xp[43]]]), UU[Xp[6]] !== -Xp[2])
+                         if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[6]];
+                         else {
+                           np(UU[Xp[7]] += UU[Xp[6]] * Xp[29], UU[Xp[16]] |= UU[Xp[7]] << UU[Xp[22]], UU[Xp[22]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                           do {
+                             np(UU[Xp[41]].push(UU[Xp[16]] & Xp[11]), UU[Xp[16]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                           } while (UU[Xp[22]] > Xp[7]);
+                           UU[Xp[7]] = -Xp[2]
+                         } return UU[Xp[7]] > -Xp[2] && UU[Xp[41]].push((UU[Xp[16]] | UU[Xp[7]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[41]])
+                   }
+                   if (pU[Xp[12]] = Xp[1], np(pU[Xp[5]] = Xp[18], pU[Xp[2]] = Xp[18], pU[Xp[14]] = Xp[18], pU[Xp[10]] = Xp[18], pU[-Xp[106]] = Xp[18]), UU[Xp[20]] > UU[Xp[27]]) {
+                     function EU(...UU) {
+                       for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = '4w]&XD$vP6y!2L"cV+Ga:eont3%<7JWC=~jQE.sR|Smq(9T;Y)l}B{,x/hF?rifH0pgd`Z5Oku^I1z>K*AUb@#M_8N[', UU[-Xp[103]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[-Xp[103]].length, UU[Xp[10]] = [], UU[Xp[16]] = Xp[1], UU[Xp[0]] = X … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 706. `bundles/bloxd.io/main.js` (Changed code · before: `L21880-L21884` → after: `L83355-L83376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83355-L83376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83355-L83376) · [Before (L21880-L21884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21880-L21884)

```diff
-           function WD(DD, ED) {
-             const aD = jD[(0, mD.normaliseGpuVendor)(DD)];
-             return void 0 !== aD && Object.values(aD).includes(ED)
-           }
-           const wD = "wasmRendererGlFamily";
+                     function XU(...UU) {
+                       return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = EU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                     }
+                     throw Error(XU(156))
+                   }
+                   if (UU[Xp[20]] == UU[Xp[27]]) return Xp[42];
+                   if (np(pU[Xp[5]] = UU[Xp[100]][UU[Xp[20]]] & Xp[11], UU[Xp[20]]++), (pU[Xp[5]] & Xp[61]) == Xp[1]) return pU[Xp[5]];
+                   if ((pU[Xp[5]] & Xp[64]) == Xp[101]) {
+                     if (np(pU[Xp[2]] = HU(), pU[-Xp[106]] = (pU[Xp[5]] & Xp[95]) << Xp[22] | pU[Xp[2]]), pU[-Xp[106]] >= Xp[61]) return pU[-Xp[106]];
+                     {
+                       function dU(...UU) {
+                         for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = ',DGIdaXKeQ5Z;[Mi|^>lm{p"rqhf%x(JsPb~&HC<+?.B}#1$]c4F*8oR3!S6TW0v=`:AnygV9juO2NYk)_EUtwz7/@L', UU[Xp[20]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[Xp[20]].length, UU[Xp[10]] = [], UU[Xp[16]] = Xp[1], UU[Xp[107]] = X … [truncated]
+                           if (UU[Xp[39]] = UU[Xp[2]].indexOf(UU[Xp[20]][UU[Xp[3]]]), UU[Xp[39]] !== -Xp[2])
+                             if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[39]];
+                             else {
+                               np(UU[Xp[7]] += UU[Xp[39]] * Xp[29], UU[Xp[16]] |= UU[Xp[7]] << UU[Xp[107]], UU[Xp[107]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+ ... (6 more added lines; see GitHub link above)
```

#### 707. `bundles/bloxd.io/main.js` (Changed code · before: `L21886-L21888` → after: `L83378-L83403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83378-L83403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83378-L83403) · [Before (L21886-L21888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21886-L21888)

```diff
-           function MD(DD, ED) {
-             const aD = eD(DD, ED);
-             vD.h.getItem(wD) !== aD && vD.h.setItem(wD, aD)
+                       function sU(...UU) {
+                         return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = dU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                       }
+                       throw Error(sU(Xp[132]))
+                     }
+                   }
+                   if ((pU[Xp[5]] & Xp[108]) == Xp[64]) {
+                     if (np(pU[Xp[2]] = HU(), pU[Xp[14]] = HU(), pU[-Xp[106]] = (pU[Xp[5]] & Xp[81]) << Xp[24] | pU[Xp[2]] << Xp[22] | pU[Xp[14]]), pU[-Xp[106]] >= 2048) return cU(pU[-Xp[106]]), pU[-Xp[106]];
+                     throw Error(AU(158))
+                   }
+                   if ((pU[Xp[5]] & Xp[98]) == Xp[108] && (np(pU[Xp[2]] = HU(), pU[Xp[14]] = HU(), pU[Xp[10]] = HU(), pU[-Xp[106]] = (pU[Xp[5]] & Xp[7]) << Xp[96] | pU[Xp[2]] << Xp[24] | pU[Xp[14]] << Xp[22] | pU[Xp[10]]), pU[-Xp[106]] >= Xp[86] && pU[-Xp[106]] <= 1114111)) return … [truncated]
+                   throw Error(function(...UU) {
+                     return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = aU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                   }(159))
+                 }
+                 UU[Xp[12]] = Xp[2], UU[Xp[2]] = String.fromCharCode, np(UU[Xp[100]] = Xp[18], UU[Xp[27]] = Xp[18], UU[Xp[20]] = Xp[18]), np(UU[Xp[1]].version = function(...UU) {
+ ... (10 more added lines; see GitHub link above)
```

#### 708. `bundles/bloxd.io/main.js` (Changed code · before: `L21890-L21894` → after: `L83405-L83418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83405-L83418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83405-L83418) · [Before (L21890-L21894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21890-L21894)

```diff
- 
-           function AD() {
-             var DD;
-             const ED = vD.h.getItem(wD);
-             return null !== (DD = cD.p.find((DD => DD === ED && "_unloaded" !== DD))) && void 0 !== DD ? DD : null
+           AU(Xp[58]) in Dp && nU(), HU = sU[UU]()
+         }
+         if (aU === XU(Xp[113]) + XU(164)) {
+           function MU(...UU) {
+             for (np(UU[Xp[12]] = Xp[2], UU[-Xp[109]] = '9RZpmBWnTgqXcGbeY$A~{|s7P#;<uDyE1,Fvol)+Qh[(C3zV"JN`HxwLIS.kM2O^4=&0@?jKa5}fU8i/r*t6_d!%>:]', UU[-Xp[108]] = "" + (UU[Xp[1]] || ""), UU[Xp[27]] = UU[-Xp[108]].length, UU[-Xp[110]] = [], UU[Xp[57]] = Xp[1], UU[Xp[22]] = Xp[1] … [truncated]
+               if (UU[Xp[6]] = UU[-Xp[109]].indexOf(UU[-Xp[108]][UU[Xp[43]]]), UU[Xp[6]] !== -Xp[2])
+                 if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[6]];
+                 else {
+                   np(UU[Xp[7]] += UU[Xp[6]] * Xp[29], UU[Xp[57]] |= UU[Xp[7]] << UU[Xp[22]], UU[Xp[22]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                   do {
+                     np(UU[-Xp[110]].push(UU[Xp[57]] & Xp[11]), UU[Xp[57]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                   } while (UU[Xp[22]] > Xp[7]);
+                   UU[Xp[7]] = -Xp[2]
+                 } return UU[Xp[7]] > -Xp[2] && UU[-Xp[110]].push((UU[Xp[57]] | UU[Xp[7]] << UU[Xp[22]]) & Xp[11]), sp(UU[-Xp[110]])
```

#### 709. `bundles/bloxd.io/main.js` (Changed code · before: `L21897-L21899` → after: `L83421-L83422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83421-L83422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83421-L83422) · [Before (L21897-L21899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21897-L21899)

```diff
-           function PD(DD) {
-             const ED = AD();
-             return null !== ED && WD(DD, ED) ? ED : bD(DD, "")
+           function KU(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = MU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
```

#### 710. `bundles/bloxd.io/main.js` (Changed code · before: `L21902-L21904` → after: `L83425-L83426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83425-L83426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83425-L83426) · [Before (L21902-L21904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21902-L21904)

```diff
-           function ND() {
-             const DD = (0, kD.h)();
-             return null === DD ? AD() : eD(DD.vendor, DD.renderer)
+           function VU(...UU) {
+             UU[Xp[12]] = Xp[1]
```

#### 711. `bundles/bloxd.io/main.js` (Changed code · before: `L21906-L21909` → after: `L83428-L83429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83428-L83429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83428-L83429) · [Before (L21906-L21909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21906-L21909)

```diff
-           let GD = null;
- 
-           function tD() {
-             return GD ??= HD(), GD
+           return KU(165) + "r" in Dp && VU(), {
+             [KU(168) + KU(169)]: HU
```

#### 712. `bundles/bloxd.io/main.js` (Changed code · before: `L21911-L21914` → after: `L83431-L83442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83431-L83442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83431-L83442) · [Before (L21911-L21914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21911-L21914)

```diff
- 
-           function KD() {
-             var DD;
-             return null !== (DD = GD) && void 0 !== DD ? DD : HD()
+         } {
+           function bU(...UU) {
+             for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = '3ijSQWpB8aNA@V6XP2h9Lkt)_Ke7rfzOd~*U:ZqF}Hg%`<JM{]yo4In>Y/^RG!5TDExC=mlw&0;+b($vs#.c[1"?u|,', UU[Xp[20]] = "" + (UU[Xp[1]] || ""), UU[Xp[28]] = UU[Xp[20]].length, UU[Xp[45]] = [], UU[Xp[57]] = Xp[1], UU[Xp[9]] = Xp[1], UU[Xp[11 … [truncated]
+               if (UU[Xp[39]] = UU[Xp[5]].indexOf(UU[Xp[20]][UU[Xp[3]]]), UU[Xp[39]] !== -Xp[2])
+                 if (UU[Xp[112]] < Xp[1]) UU[Xp[112]] = UU[Xp[39]];
+                 else {
+                   np(UU[Xp[112]] += UU[Xp[39]] * Xp[29], UU[Xp[57]] |= UU[Xp[112]] << UU[Xp[9]], UU[Xp[9]] += (UU[Xp[112]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                   do {
+                     np(UU[Xp[45]].push(UU[Xp[57]] & Xp[11]), UU[Xp[57]] >>= Xp[3], UU[Xp[9]] -= Xp[3])
+                   } while (UU[Xp[9]] > Xp[7]);
+                   UU[Xp[112]] = -Xp[2]
+                 } return UU[Xp[112]] > -Xp[2] && UU[Xp[45]].push((UU[Xp[57]] | UU[Xp[112]] << UU[Xp[9]]) & Xp[11]), sp(UU[Xp[45]])
```

#### 713. `bundles/bloxd.io/main.js` (Changed code · before: `L21917-L21920` → after: `L83445-L83446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83445-L83446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83445-L83446) · [Before (L21917-L21920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21917-L21920)

```diff
-           function HD() {
-             var DD;
-             const ED = (0, kD.f)();
-             return null !== (DD = QD()) && void 0 !== DD ? DD : null === ED ? null : bD(ED.vendor, ED.architecture)
+           function CU(UU) {
+             return typeof pp[UU] === Xp[17] ? pp[UU] = bU(ap[UU]) : pp[UU]
```

#### 714. `bundles/bloxd.io/main.js` (Changed code · before: `L21923-L21933` → after: `L83449-L83453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83449-L83453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83449-L83453) · [Before (L21923-L21933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21923-L21933)

```diff
-           function QD() {
-             const DD = (0, kD.h)();
-             if (null !== DD) return eD(DD.vendor, DD.renderer);
-             const ED = (0, kD.f)();
-             if (null === ED) return null;
-             if ("" === ED.architecture || (0, kD.d)()) {
-               const DD = AD();
-               return null !== DD && WD(ED.vendor, DD) ? DD : null
-             }
-             return bD(ED.vendor, ED.architecture)
-           }
+           function rU(...UU) {
+             np(UU[Xp[12]] = Xp[1], UU[Xp[5]] = function(...UU) {
+               function pU(...UU) {
+                 return UU[Xp[12]] = Xp[14], dU(cU(sU(UU[Xp[1]]), sU(UU[Xp[2]])))
+               }
```

#### 715. `bundles/bloxd.io/main.js` (Changed code · before: `L21935-L21956` → after: `L83455-L83457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83455-L83457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83455-L83457) · [Before (L21935-L21956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21935-L21956)

```diff
-           function rD(DD, ED) {
-             if (DD) {
-               const ED = DD.trim(),
-                 aD = nD.h.test(ED),
-                 cD = function(DD) {
-                   var ED, aD, cD;
-                   const mD = /^angle \((.*)\)$/i.exec(DD);
-                   if (!mD) return DD;
-                   const kD = mD[1].split(", "),
-                     TD = null !== (ED = kD[1]) && void 0 !== ED ? ED : kD[0];
-                   return null !== (aD = null === (cD = /^vulkan [\d.]+ \((.*)\)$/i.exec(TD)) || void 0 === cD ? void 0 : cD[1]) && void 0 !== aD ? aD : TD.replace(/^angle metal renderer:\s*/i, "")
-                 }(ED.replace(nD.h, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
-                 mD = (0, nD.n)(cD),
-                 kD = `${void 0===mD?"":`:${mD}`}${aD?":similar":""}`;
-               return `${cD.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-kD.length)}${kD}`
-             }
- ... (6 more removed lines; see GitHub link above)
+               function aU(...UU) {
+                 return UU[Xp[12]] = Xp[28], HU(cU(sU(UU[Xp[1]]), sU(UU[Xp[2]])), UU[Xp[14]])
+               }
```

#### 716. `bundles/bloxd.io/main.js` (Changed code · before: `L21958-L21975` → after: `L83459-L83461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83459-L83461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83459-L83461) · [Before (L21958-L21975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21958-L21975)

```diff
-           function qD() {
-             var DD, ED;
-             return rD(null !== (DD = null === (ED = (0, kD.h)()) || void 0 === ED ? void 0 : ED.renderer) && void 0 !== DD ? DD : null, (0, kD.f)())
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => vD
-           });
-           var cD = aD(951),
-             mD = aD(104),
-             kD = aD(938);
-           const TD = new Set(Object.values(cD.e).flatMap((DD => DD.filter((DD => {
-             let [ED] = DD;
-             return cD.j.includes(ED)
-           })).flatMap((DD => {
-             let [, ED] = DD;
- ... (2 more removed lines; see GitHub link above)
+               function EU(UU) {
+                 return DU(TU(hU(UU), UU.length * Xp[3]))
+               }
```

#### 717. `bundles/bloxd.io/main.js` (Changed code · before: `L21977-L21996` → after: `L83463-L83470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83463-L83470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83463-L83470) · [Before (L21977-L21996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21977-L21996)

```diff
-           function vD() {
-             if ("ios" !== (0, mD.getOperatingSystem)()) return !1;
-             const {
-               screenWidth: DD,
-               screenHeight: ED,
-               devicePixelRatio: aD
-             } = (0, kD.f)();
-             return function(DD, ED, aD) {
-               return TD.has((0, cD.n)(DD, ED, aD))
-             }(DD, ED, aD)
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => ID,
-             e: () => sD,
-             f: () => TD
- ... (4 more removed lines; see GitHub link above)
+               function cU(UU, pU) {
+                 var aU, EU, cU = hU(UU);
+                 cU.length > Xp[114] && (cU = TU(cU, UU.length * Xp[3]));
+                 var XU = Array(Xp[114]),
+                   dU = Array(Xp[114]);
+                 for (aU = Xp[1]; aU < Xp[114]; aU++) np(XU[aU] = 909522486 ^ cU[aU], dU[aU] = 1549556828 ^ cU[aU]);
+                 return EU = TU(XU.concat(hU(pU)), Xp[116] + pU.length * Xp[3]), DU(TU(dU.concat(EU), hp(CU(176) + Xp[115], Xp[116], 256)))
+               }
```

#### 718. `bundles/bloxd.io/main.js` (Changed code · before: `L21998-L22005` → after: `L83472-L83473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83472-L83473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83472-L83473) · [Before (L21998-L22005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L21998-L22005)

```diff
-           function TD() {
-             return {
-               ...(0, kD.k)(),
-               hardwareConcurrency: navigator.hardwareConcurrency
-             }
-           }
-           const vD = new Set(["428x926@3", "393x852@3", "430x932@3", "402x874@3", "440x956@3", "420x912@3"]),
-             nD = 8;
+               function XU(pU) {
+                 var aU, EU, cU, XU;
```

#### 719. `bundles/bloxd.io/main.js` (Changed code · before: `L22007-L22009` → after: `L83475-L83486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83475-L83486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83475-L83486) · [Before (L22007-L22009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22007-L22009)

```diff
-           function sD(DD) {
-             return Math.min(DD.screenWidth, DD.screenHeight) >= cD.i ? DD.hardwareConcurrency >= nD ? "ipad_m" : "ipad" : vD.has((0, cD.n)(DD.screenWidth, DD.screenHeight, DD.devicePixelRatio)) ? "iphone_6gb" : "iphone"
-           }
+                 function HU(...UU) {
+                   for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = 'zdTVo*pi;9uc0vaRNqt`}GbD>lKJhCH~P7|M:w3Qf[YZ.B]k+Os)"m^&I5j%$x1?S_6X!n#4EgF,Ae@=yUL2/W{(8r<', UU[Xp[20]] = "" + (UU[Xp[1]] || ""), UU[-Xp[117]] = UU[Xp[20]].length, UU[Xp[110]] = [], UU[Xp[57]] = Xp[1], UU[-Xp[119]] = Xp[ … [truncated]
+                     if (UU[Xp[118]] = UU[Xp[5]].indexOf(UU[Xp[20]][UU[Xp[43]]]), UU[Xp[118]] !== -Xp[2])
+                       if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[118]];
+                       else {
+                         np(UU[Xp[7]] += UU[Xp[118]] * Xp[29], UU[Xp[57]] |= UU[Xp[7]] << UU[-Xp[119]], UU[-Xp[119]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                         do {
+                           np(UU[Xp[110]].push(UU[Xp[57]] & Xp[11]), UU[Xp[57]] >>= Xp[3], UU[-Xp[119]] -= Xp[3])
+                         } while (UU[-Xp[119]] > Xp[7]);
+                         UU[Xp[7]] = -Xp[2]
+                       } return UU[Xp[7]] > -Xp[2] && UU[Xp[110]].push((UU[Xp[57]] | UU[Xp[7]] << UU[-Xp[119]]) & Xp[11]), sp(UU[Xp[110]])
+                 }
```

#### 720. `bundles/bloxd.io/main.js` (Changed code · before: `L22011-L22026` → after: `L83488-L83498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83488-L83498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83488-L83498) · [Before (L22011-L22026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22011-L22026)

```diff
-           function ID() {
-             return "ios" !== (0, mD.getOperatingSystem)() ? "not_ios" : sD(TD())
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => KD,
-             e: () => HD,
-             i: () => QD,
-             k: () => kD,
-             o: () => rD,
-             q: () => GD,
-             s: () => tD,
-             t: () => FD
-           });
-           var cD = aD(104),
-             mD = aD(837);
+                 function sU(...UU) {
+                   return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = HU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                 }
+                 try {
+                   UU[-Xp[113]]
+                 } catch (dU) {
+                   UU[-Xp[113]] = Xp[1]
+                 }
+                 for (np(aU = UU[-Xp[113]] ? CU(Xp[110]) + CU(Xp[84]) + CU(179) : sU(180) + sU(181) + sU(182), EU = "", cU = void 0), XU = Xp[1]; XU < pU.length; XU++) np(cU = pU.charCodeAt(XU), EU += aU.charAt(cU >>> Xp[41] & Xp[81]) + aU.charAt(cU & Xp[81]));
+                 return EU
+               }
```

#### 721. `bundles/bloxd.io/main.js` (Changed code · before: `L22028-L22034` → after: `L83500-L83526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83500-L83526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83500-L83526) · [Before (L22028-L22034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22028-L22034)

```diff
-           function kD() {
-             return {
-               screenWidth: window.screen.width,
-               screenHeight: window.screen.height,
-               devicePixelRatio: window.devicePixelRatio
-             }
-           }
+               function dU(...pU) {
+                 function EU(...UU) {
+                   for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = 'F$<cWE^zyD[ZJ0,GhQO%+8KeMsp;]@U>HfSr}/v_qk1)7*Va#2!T635mx{Ng~4oCLbYnuRBP&t(AlIi"`?|Xwd.=:9j', UU[Xp[14]] = "" + (UU[Xp[1]] || ""), UU[-Xp[120]] = UU[Xp[14]].length, UU[-Xp[122]] = [], UU[Xp[16]] = Xp[1], UU[-Xp[121]] = Xp … [truncated]
+                     if (UU[Xp[6]] = UU[Xp[2]].indexOf(UU[Xp[14]][UU[Xp[3]]]), UU[Xp[6]] !== -Xp[2])
+                       if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[6]];
+                       else {
+                         np(UU[Xp[7]] += UU[Xp[6]] * Xp[29], UU[Xp[16]] |= UU[Xp[7]] << UU[-Xp[121]], UU[-Xp[121]] += (UU[Xp[7]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                         do {
+                           np(UU[-Xp[122]].push(UU[Xp[16]] & Xp[11]), UU[Xp[16]] >>= Xp[3], UU[-Xp[121]] -= Xp[3])
+                         } while (UU[-Xp[121]] > Xp[7]);
+                         UU[Xp[7]] = -Xp[2]
+                       } return UU[Xp[7]] > -Xp[2] && UU[-Xp[122]].push((UU[Xp[16]] | UU[Xp[7]] << UU[-Xp[121]]) & Xp[11]), sp(UU[-Xp[122]])
+                 }
+ 
+                 function cU(...UU) {
+                   return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = EU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+ ... (11 more added lines; see GitHub link above)
```

#### 722. `bundles/bloxd.io/main.js` (Changed code · before: `L22036-L22085` → after: `L83528-L83538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83528-L83538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83528-L83538) · [Before (L22036-L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22036-L22085)

```diff
-           function TD() {
-             return {
-               outerWidth: window.outerWidth,
-               innerWidth: window.innerWidth,
-               outerHeight: window.outerHeight,
-               innerHeight: window.innerHeight,
-               availWidth: window.screen.availWidth,
-               topLevel: !(0, mD.d)()
-             }
-           }
-           const vD = [1, 1.1, .9, 1.25, .8, .75, 1.5, 2 / 3, 1.75, 2, .5, 2.5, 3, 1 / 3, 4, .25, 5],
-             nD = [
-               [600, 800],
-               [600, 1024],
-               [720, 1280],
-               [768, 1024],
- ... (34 more removed lines; see GitHub link above)
+               function HU(...UU) {
+                 var pU, aU, EU, cU;
+                 for (np(UU[Xp[12]] = Xp[14], UU[Xp[57]] = UU[Xp[2]].length, UU[Xp[20]] = Array()), UU[Xp[27]] = Array(Math.ceil(UU[Xp[1]].length / Xp[14])), pU = Xp[1]; pU < UU[Xp[27]].length; pU++) UU[Xp[27]][pU] = UU[Xp[1]].charCodeAt(pU * Xp[14]) << Xp[3] | UU[Xp[1]].charCodeA … [truncated]
+                 for (; UU[Xp[27]].length > Xp[1];) {
+                   for (np(cU = Array(), EU = Xp[1]), pU = Xp[1]; pU < UU[Xp[27]].length; pU++) np(EU = (EU << Xp[114]) + UU[Xp[27]][pU], aU = Math.floor(EU / UU[Xp[57]]), EU -= aU * UU[Xp[57]]), (cU.length > Xp[1] || aU > Xp[1]) && (cU[cU.length] = aU);
+                   np(UU[Xp[20]][UU[Xp[20]].length] = EU, UU[Xp[27]] = cU)
+                 }
+                 for (UU[Xp[9]] = "", pU = UU[Xp[20]].length - Xp[2]; pU >= Xp[1]; pU--) UU[Xp[9]] += UU[Xp[2]].charAt(UU[Xp[20]][pU]);
+                 for (UU[Xp[22]] = Math.ceil(UU[Xp[1]].length * Xp[3] / (Math.log(UU[Xp[2]].length) / Math.log(Xp[14]))), pU = UU[Xp[9]].length; pU < UU[Xp[22]]; pU++) UU[Xp[9]] = UU[Xp[2]][Xp[1]] + UU[Xp[9]];
+                 return UU[Xp[9]]
+               }
```

#### 723. `bundles/bloxd.io/main.js` (Changed code · before: `L22087-L22089` → after: `L83540-L83544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83540-L83544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83540-L83544) · [Before (L22087-L22089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22087-L22089)

```diff
-           function ID(DD, ED) {
-             return Math.abs(DD - ED) <= ED * sD
-           }
+               function sU(...UU) {
+                 var pU, aU;
+                 for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = "", UU[Xp[14]] = -Xp[2]); ++UU[Xp[14]] < UU[Xp[1]].length;) np(pU = UU[Xp[1]].charCodeAt(UU[Xp[14]]), aU = UU[Xp[14]] + Xp[2] < UU[Xp[1]].length ? UU[Xp[1]].charCodeAt(UU[Xp[14]] + Xp[2]) : Xp[1]), Xp[89] <= pU && pU <= Xp[1 … [truncated]
+                 return UU[Xp[2]]
+               }
```

#### 724. `bundles/bloxd.io/main.js` (Changed code · before: `L22091-L22093` → after: `L83546-L83550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83546-L83550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83546-L83550) · [Before (L22091-L22093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22091-L22093)

```diff
-           function uD(DD, ED) {
-             return "windows" === DD ? ED > 1 - sD : "macos" !== DD || (ID(ED, 1) || ID(ED, 2))
-           }
+               function hU(...UU) {
+                 for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = Array(UU[Xp[1]].length >> Xp[14])), UU[Xp[14]] = Xp[1]; UU[Xp[14]] < UU[Xp[2]].length; UU[Xp[14]]++) UU[Xp[2]][UU[Xp[14]]] = Xp[1];
+                 for (UU[Xp[14]] = Xp[1]; UU[Xp[14]] < UU[Xp[1]].length * Xp[3]; UU[Xp[14]] += Xp[3]) UU[Xp[2]][UU[Xp[14]] >> Xp[57]] |= (UU[Xp[1]].charCodeAt(UU[Xp[14]] / Xp[3]) & Xp[11]) << Xp[75] - UU[Xp[14]] % Xp[130];
+                 return UU[Xp[2]]
+               }
```

#### 725. `bundles/bloxd.io/main.js` (Changed code · before: `L22095-L22097` → after: `L83552-L83555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83552-L83555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83552-L83555) · [Before (L22095-L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22095-L22097)

```diff
-           function yD(DD) {
-             return uD("windows", DD) && ID(4 * DD, Math.round(4 * DD))
-           }
+               function DU(...UU) {
+                 for (np(UU[Xp[12]] = Xp[2], UU[Xp[2]] = ""), UU[Xp[20]] = Xp[1]; UU[Xp[20]] < UU[Xp[1]].length * Xp[130]; UU[Xp[20]] += Xp[3]) UU[Xp[2]] += String.fromCharCode(UU[Xp[1]][UU[Xp[20]] >> Xp[57]] >>> Xp[75] - UU[Xp[20]] % Xp[130] & Xp[11]);
+                 return UU[Xp[2]]
+               }
```

#### 726. `bundles/bloxd.io/main.js` (Changed code · before: `L22099-L22110` → after: `L83557-L83559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83557-L83559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83557-L83559) · [Before (L22099-L22110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22099-L22110)

```diff
-           function SD(DD, ED) {
-             const aD = DD.devicePixelRatio;
-             return vD.filter((cD => "macos" === ED ? uD(ED, aD / cD) : function(DD, ED) {
-               const aD = Math.min(DD.screenWidth, DD.screenHeight) * DD.devicePixelRatio / ED,
-                 cD = Math.max(DD.screenWidth, DD.screenHeight) * DD.devicePixelRatio / ED;
-               return nD.some((DD => {
-                 let [ED, mD] = DD;
-                 return ID(aD, ED) && ID(cD, mD)
-               }))
-             }(DD, cD) && ("windows" !== ED || yD(aD / cD))))
-           }
-           const CD = 16;
+               function vU(...UU) {
+                 return UU[Xp[12]] = Xp[14], UU[Xp[1]] >>> UU[Xp[2]] | UU[Xp[1]] << Xp[130] - UU[Xp[2]]
+               }
```

#### 727. `bundles/bloxd.io/main.js` (Changed code · before: `L22112-L22115` → after: `L83561-L83563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83561-L83563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83561-L83563) · [Before (L22112-L22115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22112-L22115)

```diff
-           function FD() {
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, cD.getOperatingSystem)();
-             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, cD.isBlink)()) && ("windows" === DD || "macos" === DD || "chrome_os" === DD || "linux" === DD)
-           }
+               function AU(...UU) {
+                 return UU[Xp[12]] = Xp[14], UU[Xp[1]] >>> UU[Xp[2]]
+               }
```

#### 728. `bundles/bloxd.io/main.js` (Changed code · before: `L22117-L22128` → after: `L83565-L83567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83565-L83567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83565-L83567) · [Before (L22117-L22128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22117-L22128)

```diff
-           function jD(DD, ED, aD) {
-             const cD = "windows" === aD && DD.outerWidth < DD.availWidth ? CD : 0,
-               mD = Math.abs(DD.outerWidth - ED.screenWidth) <= 1 && Math.abs(DD.outerHeight - ED.screenHeight) <= 1,
-               kD = vD.filter((kD => {
-                 if (!uD(aD, ED.devicePixelRatio / kD)) return !1;
-                 const TD = mD && Math.abs(DD.innerWidth * kD - ED.screenWidth) <= kD + 1 && Math.abs(DD.innerHeight * kD - ED.screenHeight) <= kD + 1,
-                   vD = DD.outerWidth - DD.innerWidth * kD,
-                   nD = DD.outerHeight - DD.innerHeight * kD >= -kD - 1;
-                 return TD || DD.topLevel && vD >= -kD - 1 && vD <= cD + kD + 1 && nD
-               }));
-             return 1 === kD.length ? kD[0] : void 0
-           }
+               function nU(...UU) {
+                 return UU[Xp[12]] = Xp[28], UU[Xp[1]] & UU[Xp[2]] ^ ~UU[Xp[1]] & UU[Xp[14]]
+               }
```

#### 729. `bundles/bloxd.io/main.js` (Changed code · before: `L22130-L22141` → after: `L83569-L83571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83569-L83571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83569-L83571) · [Before (L22130-L22141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22130-L22141)

```diff
-           function VD(DD, ED, aD, cD) {
-             var mD, kD;
-             const TD = DD.devicePixelRatio;
-             if (!FD(aD, cD)) return 1;
-             const vD = jD(ED, DD, aD),
-               nD = SD(DD, aD).filter((DD => void 0 === vD || DD <= vD));
-             return void 0 === vD || 0 !== nD.length && !nD.includes(vD) ? null !== (mD = null !== (kD = nD.find((DD => 1 === DD || yD(TD / DD)))) && void 0 !== kD ? kD : nD[0]) && void 0 !== mD ? mD : 1 : vD
-           }
-           const eD = 300;
-           let bD;
-           const WD = new Set;
-           let wD, MD = !1;
+               function MU(...UU) {
+                 return UU[Xp[12]] = Xp[28], UU[Xp[1]] & UU[Xp[2]] ^ UU[Xp[1]] & UU[Xp[14]] ^ UU[Xp[2]] & UU[Xp[14]]
+               }
```

#### 730. `bundles/bloxd.io/main.js` (Changed code · before: `L22143-L22158` → after: `L83573-L83575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83573-L83575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83573-L83575) · [Before (L22143-L22158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22143-L22158)

```diff
-           function AD() {
-             var DD, ED, aD;
-             const mD = kD(),
-               vD = TD(),
-               nD = (0, cD.getOperatingSystem)(),
-               sD = (0, cD.isBlink)(),
-               ID = FD(nD, sD) ? jD(vD, mD, nD) : void 0;
-             let uD = bD;
-             void 0 !== ID && ID === VD(mD, vD, nD, sD) ? uD = {
-               scale: Math.round(mD.devicePixelRatio / ID * 1e4) / 1e4,
-               dpr: mD.devicePixelRatio
-             } : (null === (DD = bD) || void 0 === DD ? void 0 : DD.dpr) !== mD.devicePixelRatio && (uD = void 0);
-             const yD = (null === (ED = uD) || void 0 === ED ? void 0 : ED.scale) !== (null === (aD = bD) || void 0 === aD ? void 0 : aD.scale);
-             if (bD = uD, yD)
-               for (const cD of WD) cD()
-           }
+               function KU(...UU) {
+                 return UU[Xp[12]] = Xp[2], vU(UU[Xp[1]], Xp[14]) ^ vU(UU[Xp[1]], Xp[32]) ^ vU(UU[Xp[1]], 22)
+               }
```

#### 731. `bundles/bloxd.io/main.js` (Changed code · before: `L22160-L22162` → after: `L83577-L83579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83577-L83579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83577-L83579) · [Before (L22160-L22162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22160-L22162)

```diff
-           function PD() {
-             window.clearTimeout(wD), wD = window.setTimeout(AD, eD)
-           }
+               function VU(UU) {
+                 return vU(UU, Xp[22]) ^ vU(UU, 11) ^ vU(UU, 25)
+               }
```

#### 732. `bundles/bloxd.io/main.js` (Changed code · before: `L22164-L22170` → after: `L83581-L83583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83581-L83583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83581-L83583) · [Before (L22164-L22170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22164-L22170)

```diff
-           function ND() {
-             "function" === typeof window.matchMedia && window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener("change", (() => {
-               PD(), ND()
-             }), {
-               once: !0
-             })
-           }
+               function bU(...UU) {
+                 return UU[Xp[12]] = Xp[2], vU(UU[Xp[1]], Xp[7]) ^ vU(UU[Xp[1]], Xp[96]) ^ AU(UU[Xp[1]], Xp[28])
+               }
```

#### 733. `bundles/bloxd.io/main.js` (Changed code · before: `L22172-L22174` → after: `L83585-L83587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83585-L83587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83585-L83587) · [Before (L22172-L22174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22172-L22174)

```diff
-           function GD() {
-             MD || (MD = !0, AD(), window.addEventListener("resize", PD), ND())
-           }
+               function rU(...UU) {
+                 return UU[Xp[12]] = Xp[2], vU(UU[Xp[1]], Xp[112]) ^ vU(UU[Xp[1]], Xp[131]) ^ AU(UU[Xp[1]], Xp[88])
+               }
```

#### 734. `bundles/bloxd.io/main.js` (Changed code · before: `L22176-L22180` → after: `L83589-L83596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83589-L83596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83589-L83596) · [Before (L22176-L22180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22176-L22180)

```diff
-           function tD(DD) {
-             return GD(), WD.add(DD), () => {
-               WD.delete(DD)
-             }
-           }
+               function TU(...pU) {
+                 var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, CU;
+                 for (np(pU[Xp[12]] = Xp[14], pU[Xp[134]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), pU[-Xp[135]] = new Array(Xp[133])), np(pU[Xp[1]][pU[Xp[2]] >> Xp[57]] |= Xp[61] << Xp[75] - pU[Xp[2]] % Xp[130], … [truncated]
+                   for (np(aU = pU[Xp[134]][Xp[1]], EU = pU[Xp[134]][Xp[2]], cU = pU[Xp[134]][Xp[14]], XU = pU[Xp[134]][Xp[28]], dU = pU[Xp[134]][Xp[41]], HU = pU[Xp[134]][Xp[57]], sU = pU[Xp[134]][Xp[22]], hU = pU[Xp[134]][Xp[7]]), vU = Xp[1]; vU < Xp[133]; vU++) np(vU < Xp[114]  … [truncated]
+                   np(pU[Xp[134]][Xp[1]] = fU(aU, pU[Xp[134]][Xp[1]]), pU[Xp[134]][Xp[2]] = fU(EU, pU[Xp[134]][Xp[2]]), pU[Xp[134]][Xp[14]] = fU(cU, pU[Xp[134]][Xp[14]]), pU[Xp[134]][Xp[28]] = fU(XU, pU[Xp[134]][Xp[28]]), pU[Xp[134]][Xp[41]] = fU(dU, pU[Xp[134]][Xp[41]]), pU[Xp[13 … [truncated]
+                 }
+                 return pU[Xp[134]]
+               }
```

#### 735. `bundles/bloxd.io/main.js` (Changed code · before: `L22182-L22184` → after: `L83598-L83632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83598-L83632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83598-L83632) · [Before (L22182-L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22182-L22184)

```diff
-           function KD() {
-             var DD;
-             return null === (DD = bD) || void 0 === DD ? void 0 : DD.scale
+               function fU(...UU) {
+                 return np(UU[Xp[12]] = Xp[14], UU[Xp[14]] = (UU[Xp[1]] & Xp[127]) + (UU[Xp[2]] & Xp[127]), UU[Xp[28]] = (UU[Xp[1]] >> Xp[114]) + (UU[Xp[2]] >> Xp[114]) + (UU[Xp[14]] >> Xp[114])), UU[Xp[28]] << Xp[114] | UU[Xp[14]] & Xp[127]
+               }
+               return np(UU[Xp[12]] = Xp[1], UU[-Xp[113]] = Xp[1], UU[Xp[2]] = ""), UU[-Xp[132]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16 … [truncated]
+                 hex: function(...UU) {
+                   return UU[Xp[12]] = Xp[2], XU(EU(sU(UU[Xp[1]])))
+                 },
+                 b64: pU,
+                 any: aU,
+                 hex_hmac: function(...UU) {
+                   return UU[Xp[12]] = Xp[14], XU(cU(sU(UU[Xp[1]]), sU(UU[Xp[2]])))
+                 },
+                 b64_hmac: pU,
+                 any_hmac: aU
+               }
+             }(), console.log(UU[Xp[5]]))
+ ... (19 more added lines; see GitHub link above)
```

#### 736. `bundles/bloxd.io/main.js` (Changed code · before: `L22186-L22190` → after: `L83634-L83730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83634-L83730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83634-L83730) · [Before (L22186-L22190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22186-L22190)

```diff
- 
-           function HD() {
-             var DD;
-             const ED = kD();
-             return null !== (DD = KD()) && void 0 !== DD ? DD : ED.devicePixelRatio / VD(ED, TD(), (0, cD.getOperatingSystem)(), (0, cD.isBlink)())
+           return dU > -Xp[2] && EU.push((cU | dU << XU) & Xp[11]), sp(EU)
+         }
+         UU[Xp[12]] = Xp[1],
+           function(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+           }(189) in Dp && function(...UU) {
+             np(UU[Xp[12]] = Xp[1], UU[-Xp[2]] = function(...pU) {
+               return np(pU[Xp[12]] = Xp[14], pU[-Xp[136]] = [], pU[-Xp[137]] = pU[Xp[1]].length, pU[Xp[1]].sort(((UU, pU) => UU - pU)), UU[Xp[2]](pU[-Xp[136]], [], Xp[1], pU[-Xp[137]], pU[Xp[1]], pU[Xp[2]])), pU[-Xp[136]]
+             }, UU[Xp[2]] = function(...pU) {
+               if (np(pU[Xp[12]] = Xp[22], pU[Xp[5]] = Xp[138]), !(pU[Xp[57]] < Xp[1])) {
+                 if (pU[Xp[57]] === Xp[1]) return pU[Xp[1]].push(pU[Xp[2]]);
+                 for (pU[Xp[20]] = pU[Xp[14]]; pU[Xp[20]] < pU[Xp[28]] && !(pU[Xp[41]][pU[Xp[20]]] > pU[Xp[57]]); pU[Xp[20]]++) pU[Xp[20]] > pU[Xp[14]] && pU[Xp[41]][pU[Xp[20]]] === pU[Xp[41]][pU[Xp[20]] - Xp[2]] || np(pU[Xp[5]] = Array.from(pU[Xp[2]]), pU[Xp[5]].push(pU[Xp[41]][p … [truncated]
+               }
+             }, console.log(UU[-Xp[2]]))
+           }()
+       }
+ ... (81 more added lines; see GitHub link above)
```

#### 737. `bundles/bloxd.io/main.js` (Changed code · before: `L22193-L22196` → after: `L83733-L83754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83733-L83754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83733-L83754) · [Before (L22193-L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22193-L22196)

```diff
-           function QD() {
-             const DD = kD(),
-               ED = KD();
-             return void 0 !== ED ? DD.devicePixelRatio / ED : VD(DD, TD(), (0, cD.getOperatingSystem)(), (0, cD.isBlink)())
+           function cU(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = EU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+           }
+           return aU === await UU() ? cU(Xp[100]) + "l)" : ""
+         })(), Xp[145]
+       }), np(Ep = Object[Hp(Xp[92])](Xp[138]), cp = void 0), (() => {
+         [][Xp[12]] = Xp[1];
+         const UU = Xp[98];
+         np(wU = function(...pU) {
+           var aU;
+ 
+           function EU(...UU) {
+             for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = '%}#TPFbR8+HIlZYoG[Dg1L{:/;tc9Awj^|BJ0OQi*W`<dM~pS6]UvKuV?ah_2x"@X4E&N!7en$5(.rsyk=m,>q3zC)f', UU[Xp[139]] = "" + (UU[Xp[1]] || ""), UU[-Xp[141]] = UU[Xp[139]].length, UU[Xp[41]] = [], UU[Xp[16]] = Xp[1], UU[Xp[22]] = Xp[1], UU[ … [truncated]
+               if (UU[Xp[39]] = UU[Xp[5]].indexOf(UU[Xp[139]][UU[Xp[140]]]), UU[Xp[39]] !== -Xp[2])
+                 if (UU[Xp[7]] < Xp[1]) UU[Xp[7]] = UU[Xp[39]];
+                 else {
+ ... (6 more added lines; see GitHub link above)
```

#### 738. `bundles/bloxd.io/main.js` (Changed code · before: `L22199-L22223` → after: `L83757-L83802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83757-L83802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83757-L83802) · [Before (L22199-L22223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22199-L22223)

```diff
-           function rD() {
-             const DD = kD();
-             return Math.min(DD.screenWidth, DD.screenHeight) * HD()
-           }
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD,
-             i: () => kD,
-             j: () => mD,
-             n: () => TD
-           });
-           const cD = {
-               iphone: [
-                 ["iphone_2_3gb", ["375x667@2", "375x667@3", "414x736@3", "320x568@2"]],
-                 ["iphone_3_4gb", ["375x812@3", "375x812@2", "320x693@3", "414x896@2", "414x896@3"]],
-                 ["iphone_4gb_up", ["390x844@3", "428x926@3", "393x852@3", "430x932@3", "402x874@3", "440x956@3", "420x912@3"]]
- ... (9 more removed lines; see GitHub link above)
+           function cU(...UU) {
+             return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = EU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+           }
+           return Hp(190) + Xp[27] in Dp && function(...UU) {
+             np(UU[Xp[12]] = Xp[1], UU[Xp[106]] = function(...UU) {
+               for (np(UU[Xp[12]] = Xp[2], UU[Xp[5]] = UU[Xp[1]].length, UU[Xp[20]] = [], UU[Xp[28]] = Xp[1], UU[-Xp[142]] = Xp[1], UU[Xp[1]].sort(((UU, pU) => UU - pU))), UU[Xp[16]] = Xp[1]; UU[Xp[16]] < UU[Xp[5]]; UU[Xp[16]]++)
+                 if (!(UU[Xp[16]] > Xp[1] && UU[Xp[1]][UU[Xp[16]]] === UU[Xp[1]][UU[Xp[16]] - Xp[2]]))
+                   for (np(UU[Xp[28]] = UU[Xp[16]] + Xp[2], UU[-Xp[142]] = UU[Xp[5]] - Xp[2]); UU[Xp[28]] < UU[-Xp[142]];)
+                     if (UU[Xp[1]][UU[Xp[16]]] + UU[Xp[1]][UU[Xp[28]]] + UU[Xp[1]][UU[-Xp[142]]] < Xp[1]) UU[Xp[28]]++;
+                     else if (UU[Xp[1]][UU[Xp[16]]] + UU[Xp[1]][UU[Xp[28]]] + UU[Xp[1]][UU[-Xp[142]]] > Xp[1]) UU[-Xp[142]]--;
+               else {
+                 for (UU[Xp[20]].push([UU[Xp[1]][UU[Xp[16]]], UU[Xp[1]][UU[Xp[28]]], UU[Xp[1]][UU[-Xp[142]]]]); UU[Xp[28]] < UU[-Xp[142]] && UU[Xp[1]][UU[Xp[28]]] === UU[Xp[1]][UU[Xp[28]] + Xp[2]];) UU[Xp[28]]++;
+                 for (; UU[Xp[28]] < UU[-Xp[142]] && UU[Xp[1]][UU[-Xp[142]]] === UU[Xp[1]][UU[-Xp[142]] - Xp[2]];) UU[-Xp[142]]--;
+                 np(UU[Xp[28]]++, UU[-Xp[142]]--)
+               }
+               return UU[Xp[20]]
+ ... (30 more added lines; see GitHub link above)
```

#### 739. `bundles/bloxd.io/main.js` (Changed code · before: `L22225-L22232` → after: `L83804-L83806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83804-L83806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83804-L83806) · [Before (L22225-L22232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22225-L22232)

```diff
-           function TD(DD, ED, aD) {
-             return `${Math.min(DD,ED)}x${Math.max(DD,ED)}@${aD}`
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => mD
-           });
-           var cD = aD(963);
+                 function aU(...UU) {
+                   return UU[Xp[12]] = Xp[2], typeof pp[UU[Xp[1]]] === Xp[17] ? pp[UU[Xp[1]]] = pU(ap[UU[Xp[1]]]) : pp[UU[Xp[1]]]
+                 }
```

#### 740. `bundles/bloxd.io/main.js` (Changed code · before: `L22234-L22240` → after: `L83808-L83813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83808-L83813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83808-L83813) · [Before (L22234-L22240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22234-L22240)

```diff
-           function mD() {
-             return 148 === (0, cD.d)(navigator.userAgent)
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           function cD(DD) {
-             return DD.includes("Firefox/")
-           }
+                 function EU(...UU) {
+                   UU[Xp[12]] = Xp[2];
+                   const pU = {};
+                   for (let aU of UU[Xp[1]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + Xp[2] || Xp[2];
+                   return pU
+                 }
```

#### 741. `bundles/bloxd.io/main.js` (Changed code · before: `L22242-L22267` → after: `L83815-L83822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83815-L83822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83815-L83822) · [Before (L22242-L22267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22242-L22267)

```diff
-           function mD(DD) {
-             const ED = /(?:^|[\s(;])Firefox\/(\d{1,4})(?!\d)/.exec(DD);
-             return null === ED ? null : Number(ED[1])
-           }
-           aD.d(ED, {
-             d: () => mD,
-             f: () => cD
-           })
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => VD,
-             f: () => CD,
-             i: () => FD,
-             j: () => eD
-           });
-           var cD = aD(802),
- ... (10 more removed lines; see GitHub link above)
+                 function cU(...UU) {
+                   UU[Xp[12]] = Xp[14];
+                   const pU = buildCharMap(UU[Xp[1]]),
+                     aU = buildCharMap(UU[Xp[2]]);
+                   for (let EU in pU)
+                     if (pU[EU] !== aU[EU]) return Xp[42];
+                   return Object.keys(pU).length !== Object.keys(aU).length ? Xp[42] : Xp[145]
+                 }
```

#### 742. `bundles/bloxd.io/main.js` (Changed code · before: `L22269-L22289` → after: `L83824-L83826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83824-L83826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83824-L83826) · [Before (L22269-L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22269-L22289)

```diff
-           function CD() {
-             ID ??= function() {
-               if ("chrome_os" !== (0, mD.getOperatingSystem)() || "undefined" === typeof Worker || "undefined" === typeof WebAssembly) return Promise.resolve();
-               let DD, ED = null;
-               try {
-                 ED = URL.createObjectURL(new Blob([sD], {
-                   type: "text/javascript"
-                 })), DD = new Worker(ED)
-               } catch {
-                 return null !== ED && URL.revokeObjectURL(ED), Promise.resolve()
-               }
-               const aD = ED;
-               return new Promise((ED => {
-                 uD = cD => {
-                   uD = null, DD.terminate(), URL.revokeObjectURL(aD), yD = cD, cD > 0 && (SD = jD(), kD.h.setItem(nD, [cD, ...SD].slice(0, 2))), ED()
-                 }, DD.onmessage = DD => {
- ... (5 more removed lines; see GitHub link above)
+                 function XU(...UU) {
+                   UU[Xp[12]] = Xp[2];
+                   return dU(UU[Xp[1]]) !== 1 / 0
```

#### 743. `bundles/bloxd.io/main.js` (Changed code · before: `L22295-L22297` → after: `L83829-L83856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83829-L83856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83829-L83856) · [Before (L22295-L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22295-L22297)

```diff
-           function FD() {
-             return yD
-           }
+                 function dU(...UU) {
+                   if (UU[Xp[12]] = Xp[2], !UU[Xp[1]]) return -Xp[2];
+                   const pU = dU(UU[Xp[1]].left),
+                     aU = dU(UU[Xp[1]].right),
+                     EU = Math.abs(pU - aU);
+                   if (pU === 1 / 0 || aU === 1 / 0 || EU > Xp[2]) return 1 / 0;
+                   return Math.max(pU, aU) + Xp[2]
+                 }
+                 UU[Xp[12]] = Xp[1], window[aU(193) + aU(194) + aU(195) + "_"] = {
+                   buildCharacterMap: EU,
+                   isAnagrams: cU,
+                   isBalanced: XU,
+                   getHeightBalanced: dU
+                 }
+               }(), UU
+             }
+ ... (12 more added lines; see GitHub link above)
```

#### 744. `bundles/bloxd.io/main.js` (Changed code · before: `L22299-L22301` → after: `L83858-L83868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83858-L83868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83858-L83868) · [Before (L22299-L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22299-L22301)

```diff
-           function jD() {
-             const DD = kD.h.getItem(nD);
-             return Array.isArray(DD) ? DD.filter((DD => "number" === typeof DD && DD > 0)).slice(0, 2) : []
+           function EU(...UU) {
+             for (np(UU[Xp[12]] = Xp[2], UU[Xp[148]] = 's7JW<wgA:K(DPa|=5j6U]cfQ0?2ndZv9iEOotz1p*r_y^kLx/R{B`.%Y3Gm,uVHT+4e#8hbFI[CMS~NX}&)!>@"ql$;', UU[Xp[14]] = "" + (UU[Xp[1]] || ""), UU[Xp[27]] = UU[Xp[14]].length, UU[Xp[10]] = [], UU[-Xp[150]] = Xp[1], UU[Xp[22]] = Xp[1], UU[ … [truncated]
+               if (UU[Xp[39]] = UU[Xp[148]].indexOf(UU[Xp[14]][UU[-Xp[147]]]), UU[Xp[39]] !== -Xp[2])
+                 if (UU[-Xp[149]] < Xp[1]) UU[-Xp[149]] = UU[Xp[39]];
+                 else {
+                   np(UU[-Xp[149]] += UU[Xp[39]] * Xp[29], UU[-Xp[150]] |= UU[-Xp[149]] << UU[Xp[22]], UU[Xp[22]] += (UU[-Xp[149]] & Xp[30]) > Xp[31] ? Xp[32] : Xp[33]);
+                   do {
+                     np(UU[Xp[10]].push(UU[-Xp[150]] & Xp[11]), UU[-Xp[150]] >>= Xp[3], UU[Xp[22]] -= Xp[3])
+                   } while (UU[Xp[22]] > Xp[7]);
+                   UU[-Xp[149]] = -Xp[2]
+                 } return UU[-Xp[149]] > -Xp[2] && UU[Xp[10]].push((UU[-Xp[150]] | UU[-Xp[149]] << UU[Xp[22]]) & Xp[11]), sp(UU[Xp[10]])
```

#### 745. `bundles/bloxd.io/main.js` (Changed code · before: `L22304-L22307` → after: `L83899-L83918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83899-L83918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83899-L83918) · [Before (L22304-L22307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22304-L22307)

```diff
-           function VD() {
-             const DD = yD > 0 ? [yD, ...SD.slice(0, 1)] : jD(),
-               ED = Math.max(0, ...DD);
-             return ED > 0 && ED <= vD
+         function fa() {
+           const UU = ["mtKXnJmZnu1crMPvra", "nfP0wMzVDa", "mtfhDNL6tLG", "ndLQyLnsAMG", "mZK1mJi2mZzzCMXLEw8", "mtbeCvbIsMO", "mJiZnJa1mNLKDuHrsq", "ntKWnJG1meftr3LbDq", "nZC4ntyWs2DUuxfJ", "ndq5nZrqCKfICem", "odu3nteXowzbEuHUwq", "oeznr1LPzW"];
+           return (fa = function() {
+             return UU
+           })()
+         }(function(UU) {
+           const pU = 289,
+             aU = 295,
+             EU = 293,
+             cU = 297,
+             XU = 296,
+             dU = 288,
+             HU = 290,
+             sU = Ta,
+             hU = UU();
+           for (;;) try {
+ ... (4 more added lines; see GitHub link above)
```

#### 746. `bundles/bloxd.io/main.js` (Changed code · before: `L22309` → after: `L83920-L83923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83920-L83923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83920-L83923) · [Before (L22309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22309)

```diff
-           async function eD() {
+         })(fa), (() => {
+           let UU = navigator.productSub,
+             pU = !1;
+           setInterval((() => {
```

#### 747. `bundles/bloxd.io/main.js` (Changed code · before: `L22311-L22322` → after: `L83925-L84139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R83925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L83925-L84139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L83925-L84139) · [Before (L22311-L22322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22311-L22322)

```diff
-             let ED;
-             ID ??= Promise.resolve(), await Promise.race([ID, new Promise((DD => {
-               ED = setTimeout(DD, TD)
-             }))]), clearTimeout(ED), null === (DD = uD) || void 0 === DD || DD(0)
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => mD,
-             d: () => kD
-           });
-           var cD = aD(44);
-           const mD = "antiAliasing";
+             (null === (aU = window) || void 0 === aU ? void 0 : aU[(0, hU.caesarCipher)(":apju8e6m>h", -5)]) !== uU.o && !pU && (Mp(XU.Ib, {
+               wd: 0,
+               Od: !0,
+               UH: 7
+             }), pU = !0), navigator.productSub !== UU && !pU && (Mp(XU.Ib, {
+               wd: 0,
+               Od: !0,
+               UH: 12
+             }), pU = !0)
+           }), 13532)
+         })()
+       }
+       let Mp, Kp, Vp, bp = 0;
+       const Cp = new class {
+         constructor(UU) {
+           this.deps = UU, this.enabled = !1, this.sent = [], this.sentStart = 0, this.agedOutThrough = -1, this.held = [], this.holdingUntilMs = 0, this.awaitingReceivedCount = !1, this.historyLost = !1, this.abandonedBefore = -1, this.replay = null, this.replayEnded = !1, this.d … [truncated]
+ ... (199 more added lines; see GitHub link above)
```

#### 748. `bundles/bloxd.io/main.js` (Changed code · before: `L22324-L22355` → after: `L84141-L84158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84141-L84158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84141-L84158) · [Before (L22324-L22355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22324-L22355)

```diff
-           function kD() {
-             return null === cD.h.getItem(mD) || null === cD.h.getItem("pixelScale")
-           }
-         }, , , (DD, ED, aD) => {
-           aD.d(ED, {
-             C: () => RD,
-             E: () => qD,
-             I: () => AD,
-             J: () => tD,
-             K: () => JD,
-             N: () => rD,
-             e: () => GD,
-             i: () => yD,
-             k: () => FD,
-             l: () => XD,
-             p: () => PD,
- ... (16 more removed lines; see GitHub link above)
+               function aU(...UU) {
+                 return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+               }
+               return aU(xp[59]) + "U" in Lp && (module.exports = async (UU = () => {
+                 throw new Error(aU(xp[33]))
+               }) => {
+                 function pU(...UU) {
+                   for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = 'u7_"*v%.y|><$ERlHc=}:NhnfKoWT@3wz`^)b5CxX1JM,d!]mQa&6sIpkPYegFtZBrD{2+(U4i~j0AG?/SL8;O[q9V#', UU[-xp[47]] = "" + (UU[xp[2]] || ""), UU[xp[48]] = UU[-xp[47]].length, UU[-xp[51]] = [], UU[xp[7]] = xp[2], UU[xp[50]] = xp[2], … [truncated]
+                     if (UU[-xp[49]] = UU[xp[0]].indexOf(UU[-xp[47]][UU[xp[10]]]), UU[-xp[49]] !== -xp[0])
+                       if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[-xp[49]];
+                       else {
+                         ip(UU[xp[32]] += UU[-xp[49]] * xp[33], UU[xp[7]] |= UU[xp[32]] << UU[xp[50]], UU[xp[50]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                         do {
+                           ip(UU[-xp[51]].push(UU[xp[7]] & xp[11]), UU[xp[7]] >>= xp[10], UU[xp[50]] -= xp[10])
+                         } while (UU[xp[50]] > xp[6]);
+                         UU[xp[32]] = -xp[0]
+ ... (2 more added lines; see GitHub link above)
```

#### 749. `bundles/bloxd.io/main.js` (Changed code · before: `L22357-L22359` → after: `L84160-L84180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84160-L84180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84160-L84180) · [Before (L22357-L22359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22357-L22359)

```diff
-           function FD() {
-             return `${(0,vD.getBrowserName)()} ${String((0,vD.getBrowserVersion)()).split(".")[0]}`
-           }
+                 function EU(UU) {
+                   return typeof rp[UU] === xp[17] ? rp[UU] = pU(Tp[UU]) : rp[UU]
+                 }
+                 const cU = new Set(process.argv.slice(xp[14]));
+                 if (!cU.has(EU(92))) {
+                   if (cU.size !== xp[0]) return xp[52];
+                   if (!cU.has(xp[104])) return xp[52]
+                 }
+                 return await (async (pU, aU) => {
+                   function EU(...UU) {
+                     for (ip(UU[xp[12]] = xp[0], UU[xp[54]] = 'rDgx}F,b]A^u$Ztyvj*9iYJ"d!M1z)/K{8`7;wf#&3W@5mE4P_:[?pB~U+>N<2I(s|%n6.=0CoHQaSkhXOVlTGLRcqe', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[53]] = UU[xp[14]].length, UU[xp[40]] = [], UU[xp[56]] = xp[2], UU[xp[57]] = xp[2] … [truncated]
+                       if (UU[xp[55]] = UU[xp[54]].indexOf(UU[xp[14]][UU[xp[10]]]), UU[xp[55]] !== -xp[0])
+                         if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[55]];
+                         else {
+                           ip(UU[xp[6]] += UU[xp[55]] * xp[33], UU[xp[56]] |= UU[xp[6]] << UU[xp[57]], UU[xp[57]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                           do {
+ ... (5 more added lines; see GitHub link above)
```

#### 750. `bundles/bloxd.io/main.js` (Changed code · before: `L22361-L22369` → after: `L84182-L84189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84182-L84189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84182-L84189) · [Before (L22361-L22369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22361-L22369)

```diff
-           function jD() {
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD.h.getItem(mD.Gc);
-             if (null === DD) return null;
-             if ("object" === typeof DD && DD.browser === FD()) {
-               let ED = DD;
-               if (void 0 === ED.at && (ED = {
-                   ...ED,
-                   at: Date.now()
-                 }, sD.h.setItem(mD.Gc, ED)), Date.now() - ED.at < kD.f) return ED
+                   function cU(...UU) {
+                     return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = EU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+                   }
+                   return aU === await UU() ? cU(xp[105]) + xp[107] : ""
+                 })(), xp[64]
+               }), ip([
+                 [UU[xp[4]], UU[-xp[58]]], UU[xp[14]]
+               ] = Zp, UU[-xp[58]] = (xp[2], DU.Y)(UU[-xp[58]])), (xp[2], XU.C)(UU[xp[4]]) ? (xp[2], XU[xp[76]])(UU[xp[4]], UU[-xp[58]]) : UU[-xp[58]]
```

#### 751. `bundles/bloxd.io/main.js` (Changed code · before: `L22371-L22388` → after: `L84191-L84202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84191-L84202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84191-L84202) · [Before (L22371-L22388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22371-L22388)

```diff
-             return sD.h.removeItem(mD.Gc), eD(["hidden", "visible"]), null
-           }
- 
-           function VD(DD, ED) {
-             var aD, cD;
-             const mD = null !== (aD = sD.h.getItem(SD)) && void 0 !== aD ? aD : {};
-             sD.h.setItem(SD, {
-               ...mD,
-               [DD]: (null !== (cD = mD[DD]) && void 0 !== cD ? cD : 0) + ED
-             })
-           }
- 
-           function eD(DD) {
-             var ED;
-             const aD = null !== (ED = sD.h.getItem(SD)) && void 0 !== ED ? ED : {},
-               cD = {};
- ... (2 more removed lines; see GitHub link above)
+           }), pU === dU(96) + dU(xp[21])) {
+           function vU(...UU) {
+             for (ip(UU[xp[12]] = xp[0], UU[xp[30]] = 'q(fyCmDl|LFzO<}T,rNAu?ke!JK5hdP*g>ipo8H[&vtS=RQ%~]b2;ZY#cU:x1@^.$sX+GnjW`9M{VEI76/B3_4w")a0', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[-xp[60]] = UU[xp[28]].length, UU[xp[40]] = [], UU[xp[61]] = xp[2], UU[xp[50]] = xp[2], UU[xp … [truncated]
+               if (UU[xp[26]] = UU[xp[30]].indexOf(UU[xp[28]][UU[xp[59]]]), UU[xp[26]] !== -xp[0])
+                 if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[xp[26]];
+                 else {
+                   ip(UU[xp[32]] += UU[xp[26]] * xp[33], UU[xp[61]] |= UU[xp[32]] << UU[xp[50]], UU[xp[50]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                   do {
+                     ip(UU[xp[40]].push(UU[xp[61]] & xp[11]), UU[xp[61]] >>= xp[10], UU[xp[50]] -= xp[10])
+                   } while (UU[xp[50]] > xp[6]);
+                   UU[xp[32]] = -xp[0]
+                 } return UU[xp[32]] > -xp[0] && UU[xp[40]].push((UU[xp[61]] | UU[xp[32]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[40]])
```

#### 752. `bundles/bloxd.io/main.js` (Changed code · before: `L22391-L22393` → after: `L84205-L84206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84205-L84206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84205-L84206) · [Before (L22391-L22393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22391-L22393)

```diff
-           function bD(DD) {
-             var ED;
-             return null !== (ED = DD.holdStep) && void 0 !== ED ? ED : 1
+           function AU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = vU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 753. `bundles/bloxd.io/main.js` (Changed code · before: `L22396-L22397` → after: `L84209-L84253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84209-L84253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84209-L84253) · [Before (L22396-L22397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22396-L22397)

```diff
-           function WD(DD, ED) {
-             return "ios" === (0, vD.getOperatingSystem)() ? ED - DD.at < kD.f : ED - DD.at < kD.i[bD(DD) - 1]
+           function nU(...UU) {
+             function pU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[63]] = 'ePhxiJAK7&1@w*=a|zprj]W)6FIYovD$NQB^4+,t.u(:5s#U%dfCL9b!"[2ZH>;k~yc/8V?}E`q{G0_3lm<gSnRTOMX', UU[xp[57]] = "" + (UU[xp[2]] || ""), UU[xp[4]] = UU[xp[57]].length, UU[xp[40]] = [], UU[xp[7]] = xp[2], UU[xp[50]] = xp[2], UU[xp[ … [truncated]
+                 if (UU[xp[44]] = UU[xp[63]].indexOf(UU[xp[57]][UU[xp[62]]]), UU[xp[44]] !== -xp[0])
+                   if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[44]];
+                   else {
+                     ip(UU[xp[6]] += UU[xp[44]] * xp[33], UU[xp[7]] |= UU[xp[6]] << UU[xp[50]], UU[xp[50]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[xp[40]].push(UU[xp[7]] & xp[11]), UU[xp[7]] >>= xp[10], UU[xp[50]] -= xp[10])
+                     } while (UU[xp[50]] > xp[6]);
+                     UU[xp[6]] = -xp[0]
+                   } return UU[xp[6]] > -xp[0] && UU[xp[40]].push((UU[xp[7]] | UU[xp[6]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[40]])
+             }
+             UU[xp[12]] = xp[2];
+             const aU = require("path"),
+               {
+ ... (29 more added lines; see GitHub link above)
```

#### 754. `bundles/bloxd.io/main.js` (Changed code · before: `L22403-L22408` → after: `L84256-L84257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84256-L84257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84256-L84257) · [Before (L22403-L22408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22403-L22408)

```diff
-           function PD() {
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-               ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-             const aD = (0, nD.d)(),
-               cD = null !== aD && (ED - aD < CD || null !== DD && aD > DD);
-             return document.hidden || cD ? "hidden" : "visible"
+           function KU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = MU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 755. `bundles/bloxd.io/main.js` (Changed code · before: `L22411-L22428` → after: `L84260-L84273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84260-L84273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84260-L84273) · [Before (L22411-L22428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22411-L22428)

```diff
-           function ND(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-               aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const cD = sD.h.setItem(mD.Gc, function(DD, ED, aD) {
-               var cD, mD;
-               let vD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-                 nD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-               const sD = null !== DD && aD - DD.at < TD.g ? (null !== (cD = DD.losses) && void 0 !== cD ? cD : 1) + 1 : 1,
-                 ID = null === DD ? 0 : bD(DD),
-                 uD = null !== DD && WD(DD, aD),
-                 yD = vD ? kD.i.length : uD ? ID : Math.min(ID + 1, kD.i.length);
-               return {
-                 browser: FD(),
-                 at: aD,
-                 firstPage: null === DD ? ED : null !== (mD = DD.firstPage) && void 0 !== mD ? mD : "visible",
-                 losses: sD,
- ... (2 more removed lines; see GitHub link above)
+           function VU(...UU) {
+             function pU(UU) {
+               var pU, aU, EU, cU, XU, dU, HU;
+               for (ip(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = xp[2], XU = xp[2], dU = -xp[0]), HU = xp[2]; HU < aU; HU++) {
+                 var sU = '#4%<!KE>/}1V(.=Fu|$S*~Ukm285ZBiXeAD&3Gv0jT6czW+t:]{QLIo)f"C^,Pqgr9;bhY_aNlw[s@Jxd7H?RMnpyO`'.indexOf(pU[HU]);
+                 if (sU !== -xp[0])
+                   if (dU < xp[2]) dU = sU;
+                   else {
+                     ip(dU += sU * xp[33], cU |= dU << XU, XU += (dU & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(EU.push(cU & xp[11]), cU >>= xp[10], XU -= xp[10])
+                     } while (XU > xp[6]);
+                     dU = -xp[0]
+                   }
```

#### 756. `bundles/bloxd.io/main.js` (Changed code · before: `L22430-L22446` → after: `L84275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84275) · [Before (L22430-L22446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22430-L22446)

```diff
-             }(jD(), DD, Date.now(), ED, aD));
-             return VD(DD, 1), cD
-           }
-           const GD = 12e4;
-           const tD = new class {
-             constructor(DD) {
-               let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
-               this.countRestored = DD, this.now = ED, this.pending = 0, this.counted = 0, this.firstLossAtMs = null, this.reloading = !1, this.inPageListener = () => {}
-             }
-             lost() {
-               this.pending++, this.firstLossAtMs ??= this.now(), this.inPageListener()
-             }
-             onInPageChange(DD) {
-               this.inPageListener = DD
-             }
-             inPage() {
- ... (1 more removed lines; see GitHub link above)
+               return dU > -xp[0] && EU.push((cU | dU << XU) & xp[11]), Yp(EU)
```

#### 757. `bundles/bloxd.io/main.js` (Changed code · before: `L22448-L22455` → after: `L84277-L84279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84277-L84279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84277-L84279) · [Before (L22448-L22455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22448-L22455)

```diff
-             drew() {
-               this.count(this.pending)
-             }
-             reloaded(DD, ED) {
-               return this.reloading = !0, this.count(null === DD ? this.pending : Math.max(0, DD - (ED ? 1 : 0) - this.counted)), this.inPageListener(), ED && null !== DD && DD >= 2 && null !== this.firstLossAtMs && this.now() - this.firstLossAtMs <= GD
-             }
-             count(DD) {
-               DD > 0 && (this.countRestored(DD), this.counted += DD), this.pending = 0
+ 
+             function aU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 758. `bundles/bloxd.io/main.js` (Changed code · before: `L22461-L22462` → after: `L84282-L84309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84282-L84309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84282-L84309) · [Before (L22461-L22462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22461-L22462)

```diff
-           function KD(DD) {
-             return `${DD.vendor}/${DD.architecture}`
+             function EU(...UU) {
+               if (UU[xp[12]] = xp[0], !UU[xp[2]]) return -xp[0];
+               const pU = EU(UU[xp[2]].left),
+                 aU = EU(UU[xp[2]].right),
+                 cU = Math.abs(pU - aU);
+               if (pU === 1 / 0 || aU === 1 / 0 || cU > xp[0]) return 1 / 0;
+               return Math.max(pU, aU) + xp[0]
+             }
+             UU[xp[12]] = xp[2], window[KU(104) + aU(105) + aU(106) + xp[103]] = {
+               buildCharacterMap: function(...UU) {
+                 UU[xp[12]] = xp[0];
+                 const pU = {};
+                 for (let aU of UU[xp[2]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + xp[0] || xp[0];
+                 return pU
+               },
+               isAnagrams: function(...UU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 759. `bundles/bloxd.io/main.js` (Changed code · before: `L22465-L22468` → after: `L84312-L84342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84312-L84342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84312-L84342) · [Before (L22465-L22468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22465-L22468)

```diff
-           function HD() {
-             const DD = sD.h.getItem(uD.J);
-             return null !== DD && DD.browser === FD() && Array.isArray(DD.adapters) ? DD.adapters : []
-           }
+           function bU(...pU) {
+             var aU;
+             if (pU[xp[12]] = xp[2], KU(xp[137]) + "4" in Lp && function(...UU) {
+                 var pU;
+                 ip(UU[xp[12]] = xp[2], pU = function(...UU) {
+                   ip(UU[xp[12]] = xp[0], this.capacity = UU[xp[2]], this.length = xp[2], this.map = {}, this.head = xp[42], this.tail = xp[42])
+                 }, pU.prototype.get = function(...UU) {
+                   var pU;
+                   return ip(UU[xp[12]] = xp[0], pU = this.map[UU[xp[2]]]), pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -xp[0]
+                 }, pU.prototype.put = function(...UU) {
+                   ip(UU[xp[12]] = xp[14], this.map[UU[xp[2]]] ? (this.remove(this.map[UU[xp[2]]]), this.insert(UU[xp[2]], UU[xp[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[xp[2]], UU[xp[0]])) : (this.insert(UU[xp[2]], UU[xp[0]]), this.length++) … [truncated]
+                 }, pU.prototype.remove = function(...UU) {
+                   ip(UU[xp[12]] = xp[0], UU[xp[30]] = UU[xp[2]].prev, UU[xp[14]] = UU[xp[2]].next), UU[xp[14]] && (UU[xp[14]].prev = UU[xp[30]]), UU[xp[30]] && (UU[xp[30]].next = UU[xp[14]]), this.head === UU[xp[2]] && (this.head = UU[xp[14]]), this.tail === UU[xp[2]] && (this.ta … [truncated]
+                 }, pU.prototype.insert = function(...UU) {
+                   ip(UU[xp[12]] = xp[14], UU[xp[14]] = new List(UU[xp[2]], UU[xp[0]]), this.tail ? (this.tail.next = UU[xp[14]], UU[xp[14]].prev = this.tail, this.tail = UU[xp[14]]) : (this.tail = UU[xp[14]], this.head = UU[xp[14]]), this.map[UU[xp[2]]] = UU[xp[14]])
+                 }, console.log(pU))
+ ... (15 more added lines; see GitHub link above)
```

#### 760. `bundles/bloxd.io/main.js` (Changed code · before: `L22470-L22480` → after: `L84344-L84346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84344-L84346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84344-L84346) · [Before (L22470-L22480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22470-L22480)

```diff
-           function QD(DD, ED, aD, cD) {
-             const mD = tD.reloaded(ED, aD) && "visible" === PD((0, nD.h)());
-             return !(null === DD || !mD && !cD) && (function(DD) {
-               const ED = HD(),
-                 aD = KD(DD);
-               ED.includes(aD) || sD.h.setItem(uD.J, {
-                 browser: FD(),
-                 adapters: [...ED, aD]
-               })
-             }(DD), !0)
-           }
+               function XU(...UU) {
+                 return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = cU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+               }
```

#### 761. `bundles/bloxd.io/main.js` (Changed code · before: `L22483` → after: `L84358-L84371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84358-L84371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84358-L84371) · [Before (L22483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22483)

```diff
-             return HD().includes(KD(DD))
+             var pU, aU, EU, cU, XU, dU, HU;
+             for (ip(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = xp[2], XU = xp[2], dU = -xp[0]), HU = xp[2]; HU < aU; HU++) {
+               var sU = 'L/}c"u5hd*NK@y37JR,1|PIe9)gQ4=qV&_fvY;(]~i.!Hb8%GFp[62O:k+anw{x?UZ#^`zrWE<DTC0$B>MoAjXlsmSt'.indexOf(pU[HU]);
+               if (sU !== -xp[0])
+                 if (dU < xp[2]) dU = sU;
+                 else {
+                   ip(dU += sU * xp[33], cU |= dU << XU, XU += (dU & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                   do {
+                     ip(EU.push(cU & xp[11]), cU >>= xp[10], XU -= xp[10])
+                   } while (XU > xp[6]);
+                   dU = -xp[0]
+                 }
+             }
+             return dU > -xp[0] && EU.push((cU | dU << XU) & xp[11]), Yp(EU)
```

#### 762. `bundles/bloxd.io/main.js` (Changed code · before: `L22486-L22487` → after: `L84374-L84375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84374-L84375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84374-L84375) · [Before (L22486-L22487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22486-L22487)

```diff
-           function qD() {
-             return null !== BD() || "loss" === (0, ID.m)()
+           function rU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = CU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 763. `bundles/bloxd.io/main.js` (Changed code · before: `L22490-L22493` → after: `L84378-L84390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84378-L84390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84378-L84390) · [Before (L22490-L22493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22490-L22493)

```diff
-           function BD() {
-             const DD = jD();
-             return null === DD ? null : WD(DD, Date.now()) ? DD : null
-           }
+           function TU(...UU) {
+             function pU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[-xp[69]] = '"ld/:)4{wXxWgi_m}J9Y`Rh7b=L$>|BfAz&j1%,D*cnQ([M!yq@;6N.IpVPvuKG5F+UsZ3e<0r^8T#O]ES?2t~HkaoC', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[4]] = UU[xp[14]].length, UU[xp[70]] = [], UU[-xp[29]] = xp[2], UU[xp[8]] = xp[2], UU[x … [truncated]
+                 if (UU[xp[26]] = UU[-xp[69]].indexOf(UU[xp[14]][UU[xp[10]]]), UU[xp[26]] !== -xp[0])
+                   if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[xp[26]];
+                   else {
+                     ip(UU[xp[32]] += UU[xp[26]] * xp[33], UU[-xp[29]] |= UU[xp[32]] << UU[xp[8]], UU[xp[8]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[xp[70]].push(UU[-xp[29]] & xp[11]), UU[-xp[29]] >>= xp[10], UU[xp[8]] -= xp[10])
+                     } while (UU[xp[8]] > xp[6]);
+                     UU[xp[32]] = -xp[0]
+                   } return UU[xp[32]] > -xp[0] && UU[xp[70]].push((UU[-xp[29]] | UU[xp[32]] << UU[xp[8]]) & xp[11]), Yp(UU[xp[70]])
+             }
```

#### 764. `bundles/bloxd.io/main.js` (Changed code · before: `L22495-L22499` → after: `L84392-L84395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84392-L84395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84392-L84395) · [Before (L22495-L22499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22495-L22499)

```diff
-           function JD() {
-             var DD;
-             if ("loss" === (0, ID.m)()) return !0;
-             const ED = BD();
-             return null !== ED && ("ios" !== (0, vD.getOperatingSystem)() || (null !== (DD = ED.losses) && void 0 !== DD ? DD : 1) > 1)
+             function aU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
+             UU[xp[12]] = xp[2], ip(UU[xp[71]] = aU(110) + aU(111) + aU(112), UU[xp[0]] = aU(xp[80]) + aU(xp[57]) + aU(xp[81]) + aU(xp[94]) + aU(117) + "?", UU[xp[14]] = aU(118) + aU(119) + aU(xp[98]) + aU(xp[87]) + aU(122), UU[xp[71]].match(UU[xp[0]] + UU[xp[14]]))
```

#### 765. `bundles/bloxd.io/main.js` (Changed code · before: `L22501-L22507` → after: `L84397-L84423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84397-L84423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84397-L84423) · [Before (L22501-L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22501-L22507)

```diff
- 
-           function RD() {
-             const DD = eD("none" === AD ? ["restored"] : yD);
-             return Object.fromEntries(yD.map((ED => {
-               var aD;
-               return [ED, null !== (aD = DD[ED]) && void 0 !== aD ? aD : null]
-             })))
+           rU(109) + "1" in Lp && TU(), sU = hU[UU]()
+         }
+         if (aU === dU(123) + dU(xp[132])) {
+           function fU(...UU) {
+             ip(UU[xp[12]] = xp[2], UU[xp[30]] = function(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[-xp[73]] = xp[2], UU[xp[14]] = {}, UU[xp[4]] = xp[2], UU[-xp[33]] = xp[2], UU[xp[7]] = xp[2], UU[-xp[72]] = UU[xp[2]].length), UU[xp[32]] = xp[2]; UU[xp[32]] < UU[-xp[72]]; UU[xp[32]]++) {
+                 for (ip(UU[xp[14]] = {}, UU[xp[4]] = xp[2], UU[-xp[33]] = xp[0]), UU[xp[10]] = UU[xp[32]] + xp[0]; UU[xp[10]] < UU[-xp[72]]; UU[xp[10]]++) UU[xp[2]][UU[xp[32]]].x !== UU[xp[2]][UU[xp[10]]].x || UU[xp[2]][UU[xp[32]]].y !== UU[xp[2]][UU[xp[10]]].y ? (UU[xp[2]][UU[xp … [truncated]
+                 ip(UU[xp[4]] += UU[-xp[33]], UU[-xp[73]] = Math.max(UU[-xp[73]], UU[xp[4]]))
+               }
+               return UU[-xp[73]]
+             }, console.log(UU[xp[30]]))
+           }
+           return dU(125) + "O" in Lp && fU(), {
+             [dU(126) + dU(xp[74])]: sU
+           }
+         } {
+ ... (11 more added lines; see GitHub link above)
```

#### 766. `bundles/bloxd.io/main.js` (Changed code · before: `L22510-L22511` → after: `L84426-L84427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84426-L84427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84426-L84427) · [Before (L22510-L22511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22510-L22511)

```diff
-           function XD() {
-             return null !== jD()
+           function qU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = WU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 767. `bundles/bloxd.io/main.js` (Changed code · before: `L22514-L22518` → after: `L84430-L84511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84430-L84511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84430-L84511) · [Before (L22514-L22518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22514-L22518)

```diff
-           function oD() {
-             return {
-               atLoad: wD,
-               now: sD.h.getItem(mD.Gc),
-               unreported: sD.h.getItem(SD)
+           function lU(...UU) {
+             ip(UU[xp[12]] = xp[2], UU[xp[30]] = function(...pU) {
+               return pU[xp[12]] = xp[14], UU[xp[28]]({}, pU[xp[2]], pU[xp[0]])
+             }, UU[xp[28]] = function(...pU) {
+               if (ip(pU[xp[12]] = xp[4], pU[xp[30]] = {}), pU[xp[2]][pU[xp[0]] + pU[xp[14]]] !== xp[18]) return pU[xp[2]][pU[xp[0]] + pU[xp[14]]];
+               if (pU[xp[0]] === pU[xp[14]]) return xp[64];
+               for (pU[xp[80]] = xp[2]; pU[xp[80]] < pU[xp[0]].length; pU[xp[80]]++) pU[xp[30]][pU[xp[0]][pU[xp[80]]]] === xp[18] && (pU[xp[30]][pU[xp[0]][pU[xp[80]]]] = xp[2]), pU[xp[30]][pU[xp[14]][pU[xp[80]]]] === xp[18] && (pU[xp[30]][pU[xp[14]][pU[xp[80]]]] = xp[2]), ip(pU[xp … [truncated]
+               for (pU[xp[77]] in pU[xp[30]])
+                 if (pU[xp[30]][pU[xp[77]]] !== xp[2]) return pU[xp[2]][pU[xp[0]] + pU[xp[14]]] = xp[52], xp[52];
+               for (pU[xp[81]] = xp[0]; pU[xp[81]] < pU[xp[0]].length; pU[xp[81]]++)
+                 if (UU[xp[28]](pU[xp[2]], pU[xp[0]].substr(xp[2], pU[xp[81]]), pU[xp[14]].substr(xp[2], pU[xp[81]])) && UU[xp[28]](pU[xp[2]], pU[xp[0]].substr(pU[xp[81]]), pU[xp[14]].substr(pU[xp[81]])) || UU[xp[28]](pU[xp[2]], pU[xp[0]].substr(xp[2], pU[xp[81]]), pU[xp[14]].subs … [truncated]
+               return pU[xp[2]][pU[xp[0]] + pU[xp[14]]] = xp[52], xp[52]
+             }, console.log(UU[xp[30]]))
+           }
+           return qU(xp[79]) in Lp && lU(), sU
+         }
+ ... (66 more added lines; see GitHub link above)
```

#### 768. `bundles/bloxd.io/main.js` (Changed code · before: `L22532-L22535` → after: `L84514-L84554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84514-L84554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84514-L84554) · [Before (L22532-L22535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22532-L22535)

```diff
-           function TD() {
-             kD || (kD = !0, document.addEventListener("visibilitychange", (() => {
-               cD = performance.now()
-             })))
+             function EU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = aU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
+ 
+             function cU(...UU) {
+               function pU(...UU) {
+                 for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = 'CmrlFWKwdOXTBbGcLIjgofUZQvh9PA[E_2xyt&n.D#Jsu<"0=}1,>YV]i{4~N6k/q7@S^aRe(+p?5)H3$Mz!*`;%8:|', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[-xp[9]] = UU[xp[28]].length, UU[xp[40]] = [], UU[xp[7]] = xp[2], UU[xp[50]] = xp[2], UU[x … [truncated]
+                   if (UU[xp[26]] = UU[xp[0]].indexOf(UU[xp[28]][UU[xp[76]]]), UU[xp[26]] !== -xp[0])
+                     if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[26]];
+                     else {
+                       ip(UU[xp[6]] += UU[xp[26]] * xp[33], UU[xp[7]] |= UU[xp[6]] << UU[xp[50]], UU[xp[50]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                       do {
+                         ip(UU[xp[40]].push(UU[xp[7]] & xp[11]), UU[xp[7]] >>= xp[10], UU[xp[50]] -= xp[10])
+                       } while (UU[xp[50]] > xp[6]);
+                       UU[xp[6]] = -xp[0]
+                     } return UU[xp[6]] > -xp[0] && UU[xp[40]].push((UU[xp[7]] | UU[xp[6]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[40]])
+ ... (25 more added lines; see GitHub link above)
```

#### 769. `bundles/bloxd.io/main.js` (Changed code · before: `L22538-L22539` → after: `L84595-L84605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84595-L84605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84595-L84605) · [Before (L22538-L22539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22538-L22539)

```diff
-           function vD() {
-             return cD
+           function hU(...UU) {
+             for (ip(UU[xp[12]] = xp[0], UU[xp[5]] = '[e<X?3Cb:I~xUN#/4HSVp,t$&ZBmja7;=YFTEdG@oJ6`"QziLD^c9nwh%sAR8v>!gMfy.K(P5*]kuq{Or2_l0+|)1}W', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[-xp[74]] = UU[xp[28]].length, UU[xp[40]] = [], UU[-xp[8]] = xp[2], UU[xp[50]] = xp[2], UU[xp[ … [truncated]
+               if (UU[xp[26]] = UU[xp[5]].indexOf(UU[xp[28]][UU[-xp[89]]]), UU[xp[26]] !== -xp[0])
+                 if (UU[xp[32]] < xp[2]) UU[xp[32]] = UU[xp[26]];
+                 else {
+                   ip(UU[xp[32]] += UU[xp[26]] * xp[33], UU[-xp[8]] |= UU[xp[32]] << UU[xp[50]], UU[xp[50]] += (UU[xp[32]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                   do {
+                     ip(UU[xp[40]].push(UU[-xp[8]] & xp[11]), UU[-xp[8]] >>= xp[10], UU[xp[50]] -= xp[10])
+                   } while (UU[xp[50]] > xp[6]);
+                   UU[xp[32]] = -xp[0]
+                 } return UU[xp[32]] > -xp[0] && UU[xp[40]].push((UU[-xp[8]] | UU[xp[32]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[40]])
```

#### 770. `bundles/bloxd.io/main.js` (Changed code · before: `L22542-L22543` → after: `L84608-L84609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84608-L84609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84608-L84609) · [Before (L22542-L22543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22542-L22543)

```diff
-           function nD(DD) {
-             mD = DD
+           function DU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = hU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 771. `bundles/bloxd.io/main.js` (Changed code · before: `L22546-L22547` → after: `L84612-L84619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84612-L84619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84612-L84619) · [Before (L22546-L22547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22546-L22547)

```diff
-           function sD() {
-             return mD
+           function vU(...UU) {
+             ip(UU[xp[12]] = xp[2], UU[xp[30]] = function(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[30]] = xp[2], UU[xp[14]] = {}, UU[-xp[16]] = xp[2], UU[xp[9]] = xp[2], UU[xp[7]] = xp[2], UU[xp[50]] = UU[xp[2]].length), UU[xp[32]] = xp[2]; UU[xp[32]] < UU[xp[50]]; UU[xp[32]]++) {
+                 for (ip(UU[xp[14]] = {}, UU[-xp[16]] = xp[2], UU[xp[9]] = xp[0]), UU[xp[76]] = UU[xp[32]] + xp[0]; UU[xp[76]] < UU[xp[50]]; UU[xp[76]]++) UU[xp[2]][UU[xp[32]]].x !== UU[xp[2]][UU[xp[76]]].x || UU[xp[2]][UU[xp[32]]].y !== UU[xp[2]][UU[xp[76]]].y ? (UU[xp[2]][UU[xp[ … [truncated]
+                 ip(UU[-xp[16]] += UU[xp[9]], UU[xp[30]] = Math.max(UU[xp[30]], UU[-xp[16]]))
+               }
+               return UU[xp[30]]
+             }, console.log(UU[xp[30]]))
```

#### 772. `bundles/bloxd.io/main.js` (Changed code · before: `L22549-L22562` → after: `L84621-L84633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84621-L84633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84621-L84633) · [Before (L22549-L22562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22549-L22562)

```diff
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => mD,
-             i: () => nD,
-             l: () => vD,
-             m: () => ID
-           });
-           var cD = aD(1001);
-           const mD = {
-               setting: "webgl2-unsaved",
-               loss: "webgl2-lost"
-             },
-             kD = "bloxd-storageProbe",
-             TD = "0".repeat(2048);
+           if (DU(140) in Lp && vU(), HU = void 0, Cp[xp[108]](UU)) {
+             function AU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[30]] = 's,ZSNlFBVT:/`@mKxreA6}0X<#obJ8RLWw[pf2kqU+HOh]vj{9i(;c^g1u>!aDM|En"G*4C)_$~tQYP.73yz&?dI5%=', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[77]] = UU[xp[14]].length, UU[-xp[90]] = [], UU[-xp[91]] = xp[2], UU[xp[50]] = xp[2], UU … [truncated]
+                 if (UU[xp[44]] = UU[xp[30]].indexOf(UU[xp[14]][UU[xp[92]]]), UU[xp[44]] !== -xp[0])
+                   if (UU[-xp[93]] < xp[2]) UU[-xp[93]] = UU[xp[44]];
+                   else {
+                     ip(UU[-xp[93]] += UU[xp[44]] * xp[33], UU[-xp[91]] |= UU[-xp[93]] << UU[xp[50]], UU[xp[50]] += (UU[-xp[93]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[-xp[90]].push(UU[-xp[91]] & xp[11]), UU[-xp[91]] >>= xp[10], UU[xp[50]] -= xp[10])
+                     } while (UU[xp[50]] > xp[6]);
+                     UU[-xp[93]] = -xp[0]
+                   } return UU[-xp[93]] > -xp[0] && UU[-xp[90]].push((UU[-xp[91]] | UU[-xp[93]] << UU[xp[50]]) & xp[11]), Yp(UU[-xp[90]])
+             }
```

#### 773. `bundles/bloxd.io/main.js` (Changed code · before: `L22564-L22568` → after: `L84635-L84650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84635-L84650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84635-L84650) · [Before (L22564-L22568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22564-L22568)

```diff
-           function vD() {
-             try {
-               return new URLSearchParams(window.location.search).get(cD.d)
-             } catch {
-               return null
+             function nU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = AU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
+             Cp[nU(xp[27])](UU, Sp(UU, pU))
+           } else if (typeof((HU = pU) === xp[42] || HU === void xp[2] ? void xp[2] : HU[xp[97]]) === DU(142)) {
+             function MU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = '`&;091)?+D5xNu8OLnQdo%WqYGv.:4$Fr3Hj*VSEI}mwCR6y<t{B=#lT~7"g2a@/Pb[,(ehiM^JzAZU|fs>K_X]ck!p', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[xp[95]] = UU[xp[28]].length, UU[xp[94]] = [], UU[xp[43]] = xp[2], UU[xp[50]] = xp[2], UU[xp … [truncated]
+                 if (UU[xp[26]] = UU[xp[0]].indexOf(UU[xp[28]][UU[xp[76]]]), UU[xp[26]] !== -xp[0])
+                   if (UU[xp[85]] < xp[2]) UU[xp[85]] = UU[xp[26]];
+                   else {
+                     ip(UU[xp[85]] += UU[xp[26]] * xp[33], UU[xp[43]] |= UU[xp[85]] << UU[xp[50]], UU[xp[50]] += (UU[xp[85]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[xp[94]].push(UU[xp[43]] & xp[11]), UU[xp[43]] >>= xp[10], UU[xp[50]] -= xp[10])
+                     } while (UU[xp[50]] > xp[6]);
+                     UU[xp[85]] = -xp[0]
+                   } return UU[xp[85]] > -xp[0] && UU[xp[94]].push((UU[xp[43]] | UU[xp[85]] << UU[xp[50]]) & xp[11]), Yp(UU[xp[94]])
```

#### 774. `bundles/bloxd.io/main.js` (Changed code · before: `L22572-L22576` → after: `L84653-L84655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84653-L84655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84653-L84655) · [Before (L22572-L22576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22572-L22576)

```diff
-           function nD() {
-             const DD = vD();
-             return DD === mD.setting ? "setting" : DD === mD.loss ? "loss" : null
-           }
-           let sD = null;
+             function KU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = MU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
```

#### 775. `bundles/bloxd.io/main.js` (Changed code · before: `L22578-L22584` → after: `L84657-L84700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84657-L84700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84657-L84700) · [Before (L22578-L22584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22578-L22584)

```diff
-           function ID() {
-             const DD = nD();
-             return null === DD ? null : (sD ??= function() {
-               try {
-                 return localStorage.setItem(kD, TD), localStorage.removeItem(kD), !0
-               } catch {
-                 return !1
+             function VU(...UU) {
+               var pU;
+               ip(UU[xp[12]] = xp[2], pU = function(...UU) {
+                 ip(UU[xp[12]] = xp[0], this.capacity = UU[xp[2]], this.length = xp[2], this.map = {}, this.head = xp[42], this.tail = xp[42])
+               }, pU.prototype.get = function(...UU) {
+                 var pU;
+                 return ip(UU[xp[12]] = xp[0], pU = this.map[UU[xp[2]]]), pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -xp[0]
+               }, pU.prototype.put = function(...UU) {
+                 ip(UU[xp[12]] = xp[14], this.map[UU[xp[2]]] ? (this.remove(this.map[UU[xp[2]]]), this.insert(UU[xp[2]], UU[xp[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[xp[2]], UU[xp[0]])) : (this.insert(UU[xp[2]], UU[xp[0]]), this.length++))
+               }, pU.prototype.remove = function(...UU) {
+                 ip(UU[xp[12]] = xp[0], UU[xp[0]] = UU[xp[2]].prev, UU[-xp[96]] = UU[xp[2]].next), UU[-xp[96]] && (UU[-xp[96]].prev = UU[xp[0]]), UU[xp[0]] && (UU[xp[0]].next = UU[-xp[96]]), this.head === UU[xp[2]] && (this.head = UU[-xp[96]]), this.tail === UU[xp[2]] && (this.tai … [truncated]
+               }, pU.prototype.insert = function(...UU) {
+                 ip(UU[xp[12]] = xp[14], UU[xp[30]] = new List(UU[xp[2]], UU[xp[0]]), this.tail ? (this.tail.next = UU[xp[30]], UU[xp[30]].prev = this.tail, this.tail = UU[xp[30]]) : (this.tail = UU[xp[30]], this.head = UU[xp[30]]), this.map[UU[xp[2]]] = UU[xp[30]])
+               }, console.log(pU))
+             }
+             KU(143) in Lp && VU(), Cp[KU(144) + KU(xp[93]) + KU(146)](pU[xp[97]])
+ ... (28 more added lines; see GitHub link above)
```

#### 776. `bundles/bloxd.io/main.js` (Changed code · before: `L22609-L22619` → after: `L84703-L84705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84703-L84705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84703-L84705) · [Before (L22609-L22619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22609-L22619)

```diff
-           function vD(DD, ED) {
-             const aD = {};
-             return "string" === typeof DD && (aD.reason = DD.slice(0, TD)), "string" === typeof ED && (aD.message = Array.from(ED).slice(0, kD).join("")), aD
-           }
-           const nD = 28 * mD.g,
-             sD = [mD.g, 7 * mD.g, nD];
-           cD.s.filter((DD => "not_ios" !== DD && "_unloaded" !== DD));
-           const ID = {
-             crazygames: "crazyGamesAuthUid",
-             discord: "discordAuthUid"
-           };
+               function fU(...UU) {
+                 return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = TU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+               }
```

#### 777. `bundles/bloxd.io/main.js` (Changed code · before: `L22621-L22622` → after: `L84707-L84730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84707-L84730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84707-L84730) · [Before (L22621-L22622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22621-L22622)

```diff
-           function uD(DD, ED) {
-             return `${DD} ${ED}`
+               function WU(...UU) {
+                 ip(UU[xp[12]] = xp[2], UU[xp[30]] = function(...UU) {
+                   if (ip(UU[xp[12]] = xp[0], UU[xp[30]] = UU[xp[2]].length), UU[xp[30]] < xp[14]) return xp[2];
+                   if (ip(UU[xp[28]] = Math.max(...UU[xp[2]]), UU[-xp[116]] = Math.min(...UU[xp[2]])), UU[xp[28]] === UU[-xp[116]]) return xp[2];
+                   for (ip(UU[xp[9]] = Array(UU[xp[30]] - xp[0]).fill(Number.MAX_SAFE_INTEGER), UU[xp[7]] = Array(UU[xp[30]] - xp[0]).fill(Number.MIN_SAFE_INTEGER), UU[xp[8]] = Math.ceil((UU[xp[28]] - UU[-xp[116]]) / (UU[xp[30]] - xp[0])), UU[xp[109]] = xp[2]), UU[xp[10]] = xp[2]; … [truncated]
+                   for (ip(UU[xp[44]] = Number.MIN_SAFE_INTEGER, UU[xp[118]] = UU[-xp[116]]), UU[xp[117]] = xp[2]; UU[xp[117]] < UU[xp[30]] - xp[0]; UU[xp[117]]++) UU[xp[9]][UU[xp[117]]] === Number.MAX_SAFE_INTEGER && UU[xp[7]][UU[xp[117]]] === Number.MIN_SAFE_INTEGER || ip(UU[xp[ … [truncated]
+                   return UU[xp[44]] = Math.max(UU[xp[44]], UU[xp[28]] - UU[xp[118]]), UU[xp[44]]
+                 }, console.log(UU[xp[30]]))
+               }
+               EU(xp[88]) + "B" in Lp && WU(), Cp[fU(xp[3]) + fU(163)](CU, UU, pU)
+             }
+           } else Vp(UU, pU, bU)
+         } else {
+           function qU(...UU) {
+             for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = '6GHXQjWYRsNqBKLCAOrhpdo<4P/3MkJ=[Tgi!x.wcta9{`vUfy_l+FV1ZI:;7(>&E"n8^%be5muSD$z|})@~]2,?*0#', UU[xp[28]] = "" + (UU[xp[2]] || ""), UU[xp[4]] = UU[xp[28]].length, UU[xp[9]] = [], UU[xp[7]] = xp[2], UU[xp[99]] = xp[2], UU[xp[32]] … [truncated]
+               if (UU[xp[98]] = UU[xp[0]].indexOf(UU[xp[28]][UU[xp[10]]]), UU[xp[98]] !== -xp[0])
+ ... (8 more added lines; see GitHub link above)
```

#### 778. `bundles/bloxd.io/main.js` (Changed code · before: `L22637-L22639` → after: `L84733-L84734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84733-L84734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84733-L84734) · [Before (L22637-L22639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22637-L22639)

```diff
-           function ID() {
-             const DD = (0, TD.d)();
-             return "not_ios" === DD ? null : DD
+           function lU(...UU) {
+             return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = qU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
```

#### 779. `bundles/bloxd.io/main.js` (Changed code · before: `L22642-L22655` → after: `L84737-L84748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84737-L84748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84737-L84748) · [Before (L22642-L22655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22642-L22655)

```diff
-           function uD() {
-             const DD = ID();
-             if (null === DD) return null;
-             const ED = (0, nD.w)();
-             if (null === ED) return null;
-             const {
-               reason: aD,
-               message: cD,
-               causeSent: mD,
-               ...kD
-             } = ED;
-             return {
-               device: DD,
-               loss: kD
+           function RU(...UU) {
+             function pU(...UU) {
+               for (ip(UU[xp[12]] = xp[0], UU[xp[100]] = 'feyEpHxI_g!JUA56w:/q{t]znbvrh<FMZ1)W&,u70#*kLBOS$cD>"|4V.K298j?=Rd~GolCN[`Q^3+TY(;@P%s}mXai', UU[-xp[101]] = "" + (UU[xp[2]] || ""), UU[xp[4]] = UU[-xp[101]].length, UU[-xp[102]] = [], UU[xp[43]] = xp[2], UU[xp[50]] = xp[2] … [truncated]
+                 if (UU[xp[26]] = UU[xp[100]].indexOf(UU[-xp[101]][UU[xp[10]]]), UU[xp[26]] !== -xp[0])
+                   if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[26]];
+                   else {
+                     ip(UU[xp[6]] += UU[xp[26]] * xp[33], UU[xp[43]] |= UU[xp[6]] << UU[xp[50]], UU[xp[50]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                     do {
+                       ip(UU[-xp[102]].push(UU[xp[43]] & xp[11]), UU[xp[43]] >>= xp[10], UU[xp[50]] -= xp[10])
+                     } while (UU[xp[50]] > xp[6]);
+                     UU[xp[6]] = -xp[0]
+                   } return UU[xp[6]] > -xp[0] && UU[-xp[102]].push((UU[xp[43]] | UU[xp[6]] << UU[xp[50]]) & xp[11]), Yp(UU[-xp[102]])
```

#### 780. `bundles/bloxd.io/main.js` (Changed code · before: `L22659-L22682` → after: `L84751-L84753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84751-L84753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84751-L84753) · [Before (L22659-L22682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22659-L22682)

```diff
-           function yD(DD) {
-             const ED = ID();
-             if (null === ED) return !1;
-             const aD = (0, cD.b)(DD, (0, mD.j)(ED, (0, nD.k)())),
-               TD = (0, nD.w)();
-             return !(void 0 === aD || null !== TD && TD.at >= aD.at) && (null === TD || !0 === TD.causeSent || void 0 === TD.reason && void 0 === TD.message || (0, sD.e)({
-               reason: TD.reason,
-               message: TD.message,
-               browser: TD.browser,
-               at: TD.at
-             }), vD.h.setItem(kD.Gc, aD), !0)
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => nD,
-             h: () => sD,
- ... (8 more removed lines; see GitHub link above)
+             function aU(...UU) {
+               return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+             }
```

#### 781. `bundles/bloxd.io/main.js` (Changed code · before: `L22684-L22686` → after: `L84755-L84782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84755-L84782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84755-L84782) · [Before (L22684-L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22684-L22686)

```diff
-           function nD(DD) {
-             const ED = kD.h.getItem(vD);
-             ("number" !== typeof(null === ED || void 0 === ED ? void 0 : ED.at) || ED.browser !== DD.browser || ED.at <= DD.at) && kD.h.setItem(vD, DD)
+             function cU(...UU) {
+               if (UU[xp[12]] = xp[0], !UU[xp[2]]) return -xp[0];
+               const pU = cU(UU[xp[2]].left),
+                 aU = cU(UU[xp[2]].right),
+                 EU = Math.abs(pU - aU);
+               if (pU === 1 / 0 || aU === 1 / 0 || EU > xp[0]) return 1 / 0;
+               return Math.max(pU, aU) + xp[0]
+             }
+             UU[xp[12]] = xp[2], window[EU(xp[96]) + aU(149) + aU(150) + xp[103]] = {
+               buildCharacterMap: function(...UU) {
+                 UU[xp[12]] = xp[0];
+                 const pU = {};
+                 for (let aU of UU[xp[2]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + xp[0] || xp[0];
+                 return pU
+               },
+               isAnagrams: function(...UU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 782. `bundles/bloxd.io/main.js` (Changed code · before: `L22689-L22694` → after: `L84807-L84812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84807-L84812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84807-L84812) · [Before (L22689-L22694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22689-L22694)

```diff
-           function sD(DD) {
-             void 0 === DD.reason && void 0 === DD.message || nD({
-               ...DD,
-               browser: (0, TD.k)(),
-               at: Date.now()
-             })
+                 function aU(...UU) {
+                   return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = pU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+                 }
+                 return void 0 === await UU() ? aU(156) + xp[107] : ""
+               })(), xp[64]
+             }))
```

#### 783. `bundles/bloxd.io/main.js` (Changed code · before: `L22696-L22702` → after: `L84814-L84869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84814-L84869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84814-L84869) · [Before (L22696-L22702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22696-L22702)

```diff
-           const ID = (() => {
-             try {
-               return kD.h.getItem(vD)
-             } catch {
-               return null
-             }
-           })();
+           yU[EU(157)]({
+             [EU(158) + xp[7]]: UU,
+             [lU(xp[54])]: pU
+           })
+         }
+       }), Vp = (...UU) => {
+         if (UU[xp[12]] = xp[4], (xp[2], DU[xp[121]])(UU[xp[0]])) {
+           function pU(...UU) {
+             ip(UU[xp[12]] = xp[2], UU[-xp[133]] = function(...UU) {
+               function pU(...UU) {
+                 return UU[xp[12]] = xp[14], dU(cU(sU(UU[xp[2]]), sU(UU[xp[0]])))
+               }
+ 
+               function aU(...UU) {
+                 return UU[xp[12]] = xp[4], HU(cU(sU(UU[xp[2]]), sU(UU[xp[0]])), UU[xp[14]])
+               }
+ ... (40 more added lines; see GitHub link above)
```

#### 784. `bundles/bloxd.io/main.js` (Changed code · before: `L22704-L22706` → after: `L84871-L84882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84871-L84882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84871-L84882) · [Before (L22704-L22706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22704-L22706)

```diff
-           function uD() {
-             return ID
-           }
+                 function cU(...UU) {
+                   return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = EU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+                 }
+                 pU[xp[12]] = xp[0];
+                 try {
+                   UU[-xp[127]]
+                 } catch (aU) {
+                   UU[-xp[127]] = xp[2]
+                 }
+                 for (ip(pU[-xp[129]] = UU[-xp[127]] ? cU(xp[128]) + cU(179) + cU(180) : cU(xp[128]) + cU(181) + cU(xp[55]), pU[xp[14]] = "", pU[xp[77]] = xp[18]), pU[xp[40]] = xp[2]; pU[xp[40]] < pU[xp[2]].length; pU[xp[40]]++) ip(pU[xp[77]] = pU[xp[2]].charCodeAt(pU[xp[40]]), pU … [truncated]
+                 return pU[xp[14]]
+               }
```

#### 785. `bundles/bloxd.io/main.js` (Changed code · before: `L22708-L22747` → after: `L84884-L84896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84884-L84896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84884-L84896) · [Before (L22708-L22747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22708-L22747)

```diff
-           function yD() {
-             const DD = (0, TD.w)(),
-               ED = null === DD || !0 === DD.causeSent || void 0 === DD.reason && void 0 === DD.message ? null : DD;
-             null !== ED && kD.h.setItem(cD.Gc, {
-               ...ED,
-               causeSent: !0
-             });
-             const aD = function() {
-               const DD = kD.h.getItem(vD);
-               if (null === DD) return null;
-               kD.h.removeItem(vD);
-               const ED = DD;
-               if ("object" !== typeof DD || ED.browser !== (0, TD.k)() || "number" !== typeof ED.at) return null;
-               return Date.now() - ED.at < mD.f ? ED : null
-             }();
-             return null !== aD && (null === ED || aD.at > ED.at) ? {
- ... (24 more removed lines; see GitHub link above)
+               function dU(...pU) {
+                 function EU(...UU) {
+                   for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = 'F6erAlUoLK<0g%:VTy#Jb$B>nh|sQS=5RM&duc(DZ]Xat7H")CE[Yk.;83+Nz/v*ji2GIw{1xq,`Op^f@PW4!m?_~9}', UU[xp[14]] = "" + (UU[xp[2]] || ""), UU[xp[72]] = UU[xp[14]].length, UU[xp[9]] = [], UU[-xp[130]] = xp[2], UU[xp[8]] = xp[2], U … [truncated]
+                     if (UU[xp[132]] = UU[xp[0]].indexOf(UU[xp[14]][UU[-xp[131]]]), UU[xp[132]] !== -xp[0])
+                       if (UU[xp[6]] < xp[2]) UU[xp[6]] = UU[xp[132]];
+                       else {
+                         ip(UU[xp[6]] += UU[xp[132]] * xp[33], UU[-xp[130]] |= UU[xp[6]] << UU[xp[8]], UU[xp[8]] += (UU[xp[6]] & xp[36]) > xp[37] ? xp[38] : xp[39]);
+                         do {
+                           ip(UU[xp[9]].push(UU[-xp[130]] & xp[11]), UU[-xp[130]] >>= xp[10], UU[xp[8]] -= xp[10])
+                         } while (UU[xp[8]] > xp[6]);
+                         UU[xp[6]] = -xp[0]
+                       } return UU[xp[6]] > -xp[0] && UU[xp[9]].push((UU[-xp[130]] | UU[xp[6]] << UU[xp[8]]) & xp[11]), Yp(UU[xp[9]])
+                 }
```

#### 786. `bundles/bloxd.io/main.js` (Changed code · before: `L22749-L22757` → after: `L84898-L84910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84898-L84910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84898-L84910) · [Before (L22749-L22757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22749-L22757)

```diff
-           function nD(DD) {
-             if ("loss" === DD && TD || null !== (0, kD.l)() && null === (0, kD.i)()) return !1;
-             try {
-               cD.currentUrl.replaceSearchParams({
-                 [mD.d]: kD.e[DD]
-               })
-             } catch {}
-             return (0, kD.i)() === DD && (vD = DD, !0)
-           }
+                 function cU(...UU) {
+                   return UU[xp[12]] = xp[0], typeof rp[UU[xp[2]]] === xp[17] ? rp[UU[xp[2]]] = EU(Tp[UU[xp[2]]]) : rp[UU[xp[2]]]
+                 }
+                 pU[xp[12]] = xp[0];
+                 try {
+                   UU[xp[0]]
+                 } catch (aU) {
+                   UU[xp[0]] = ""
+                 }
+                 for (ip(pU[-xp[134]] = cU(183) + cU(xp[133]) + cU(185) + cU(186) + cU(187) + cU(188) + cU(xp[71]) + "/", pU[xp[28]] = "", pU[xp[80]] = pU[xp[2]].length), pU[xp[40]] = xp[2]; pU[xp[40]] < pU[xp[80]]; pU[xp[40]] += xp[4])
+                   for (pU[xp[7]] = pU[xp[2]].charCodeAt(pU[xp[40]]) << xp[124] | (pU[xp[40]] + xp[0] < pU[xp[80]] ? pU[xp[2]].charCodeAt(pU[xp[40]] + xp[0]) << xp[10] : xp[2]) | (pU[xp[40]] + xp[14] < pU[xp[80]] ? pU[xp[2]].charCodeAt(pU[xp[40]] + xp[14]) : xp[2]), pU[xp[50]] = x … [truncated]
+                 return pU[xp[28]]
+               }
```

#### 787. `bundles/bloxd.io/main.js` (Changed code · before: `L22759-L22763` → after: `L84912-L84922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84912-L84922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84912-L84922) · [Before (L22759-L22763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22759-L22763)

```diff
-           function sD() {
-             if (vD = null, null !== (0, kD.i)()) try {
-               cD.currentUrl.removeSearchParam(mD.d)
-             } catch {}
-           }
+               function HU(...UU) {
+                 var pU, aU, EU, cU;
+                 for (ip(UU[xp[12]] = xp[14], UU[xp[30]] = UU[xp[0]].length, UU[xp[135]] = Array()), UU[xp[77]] = Array(Math.ceil(UU[xp[2]].length / xp[14])), pU = xp[2]; pU < UU[xp[77]].length; pU++) UU[xp[77]][pU] = UU[xp[2]].charCodeAt(pU * xp[14]) << xp[10] | UU[xp[2]].charCod … [truncated]
+                 for (; UU[xp[77]].length > xp[2];) {
+                   for (ip(cU = Array(), EU = xp[2]), pU = xp[2]; pU < UU[xp[77]].length; pU++) ip(EU = (EU << xp[124]) + UU[xp[77]][pU], aU = Math.floor(EU / UU[xp[30]]), EU -= aU * UU[xp[30]]), (cU.length > xp[2] || aU > xp[2]) && (cU[cU.length] = aU);
+                   ip(UU[xp[135]][UU[xp[135]].length] = EU, UU[xp[77]] = cU)
+                 }
+                 for (UU[xp[48]] = "", pU = UU[xp[135]].length - xp[0]; pU >= xp[2]; pU--) UU[xp[48]] += UU[xp[0]].charAt(UU[xp[135]][pU]);
+                 for (UU[xp[7]] = Math.ceil(UU[xp[2]].length * xp[10] / (Math.log(UU[xp[0]].length) / Math.log(xp[14]))), pU = UU[xp[48]].length; pU < UU[xp[7]]; pU++) UU[xp[48]] = UU[xp[0]][xp[2]] + UU[xp[48]];
+                 return UU[xp[48]]
+               }
```

#### 788. `bundles/bloxd.io/main.js` (Changed code · before: `L22765-L22790` → after: `L84924-L84928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84924-L84928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84924-L84928) · [Before (L22765-L22790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22765-L22790)

```diff
-           function ID(DD) {
-             const ED = new URL(DD, window.location.origin),
-               aD = ED.searchParams.get(mD.d),
-               cD = vD && kD.e[vD];
-             return aD === cD || null !== aD && aD !== kD.e.setting && aD !== kD.e.loss ? DD : (null === cD ? ED.searchParams.delete(mD.d) : ED.searchParams.set(mD.d, cD), ED.pathname + ED.search + ED.hash)
-           }
-         }, , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => uD,
-             d: () => ID,
-             e: () => yD,
-             f: () => SD
-           });
-           var cD = aD(44);
-           const mD = "useWebGpuV2Stamp",
-             kD = 36e5,
- ... (10 more removed lines; see GitHub link above)
+               function sU(...UU) {
+                 var pU, aU;
+                 for (ip(UU[xp[12]] = xp[0], UU[xp[0]] = "", UU[xp[28]] = -xp[0]); ++UU[xp[28]] < UU[xp[2]].length;) ip(pU = UU[xp[2]].charCodeAt(UU[xp[28]]), aU = UU[xp[28]] + xp[0] < UU[xp[2]].length ? UU[xp[2]].charCodeAt(UU[xp[28]] + xp[0]) : xp[2]), 55296 <= pU && pU <= 56319 … [truncated]
+                 return UU[xp[0]]
+               }
```

#### 789. `bundles/bloxd.io/main.js` (Changed code · before: `L22792-L22800` → after: `L84930-L84934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84930-L84934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84930-L84934) · [Before (L22792-L22800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22792-L22800)

```diff
-           function ID(DD, ED, aD) {
-             const kD = {
-               value: DD,
-               at: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now(),
-               by: ED,
-               offReason: null !== aD && void 0 !== aD ? aD : "none"
-             };
-             cD.h.setItem(mD, kD)
-           }
+               function hU(...UU) {
+                 for (ip(UU[xp[12]] = xp[0], UU[-xp[137]] = Array(UU[xp[2]].length >> xp[14])), UU[xp[28]] = xp[2]; UU[xp[28]] < UU[-xp[137]].length; UU[xp[28]]++) UU[-xp[137]][UU[xp[28]]] = xp[2];
+                 for (UU[xp[28]] = xp[2]; UU[xp[28]] < UU[xp[2]].length * xp[10]; UU[xp[28]] += xp[10]) UU[-xp[137]][UU[xp[28]] >> xp[43]] |= (UU[xp[2]].charCodeAt(UU[xp[28]] / xp[10]) & xp[11]) << xp[141] - UU[xp[28]] % xp[139];
+                 return UU[-xp[137]]
+               }
```

#### 790. `bundles/bloxd.io/main.js` (Changed code · before: `L22802-L22804` → after: `L84936-L84939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84936-L84939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84936-L84939) · [Before (L22802-L22804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22802-L22804)

```diff
-           function uD() {
-             cD.h.removeItem(mD)
-           }
+               function DU(...UU) {
+                 for (ip(UU[xp[12]] = xp[0], UU[-xp[140]] = ""), UU[-xp[138]] = xp[2]; UU[-xp[138]] < UU[xp[2]].length * xp[139]; UU[-xp[138]] += xp[10]) UU[-xp[140]] += String.fromCharCode(UU[xp[2]][UU[-xp[138]] >> xp[43]] >>> xp[141] - UU[-xp[138]] % xp[139] & xp[11]);
+                 return UU[-xp[140]]
+               }
```

#### 791. `bundles/bloxd.io/main.js` (Changed code · before: `L22806-L22811` → after: `L84941-L84943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84941-L84943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84941-L84943) · [Before (L22806-L22811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22806-L22811)

```diff
-           function yD(DD) {
-             if (DD < -nD) return "skew";
-             for (const [ED, aD] of vD)
-               if (DD < ED) return aD;
-             return "ge90d"
-           }
+               function vU(...UU) {
+                 return UU[xp[12]] = xp[14], UU[xp[2]] >>> UU[xp[0]] | UU[xp[2]] << xp[139] - UU[xp[0]]
+               }
```

#### 792. `bundles/bloxd.io/main.js` (Changed code · before: `L22813-L22850` → after: `L84945-L84947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84945-L84947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84945-L84947) · [Before (L22813-L22850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22813-L22850)

```diff
-           function SD(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             const aD = cD.h.getItem(mD);
-             if ("object" !== typeof aD || null === aD) return "nostamp";
-             const {
-               value: kD,
-               at: TD,
-               by: vD,
-               offReason: nD
-             } = aD;
-             if (kD !== DD || "number" !== typeof TD || !Number.isFinite(TD) || "toggle" !== vD && "code" !== vD) return "nostamp";
-             const ID = "string" === typeof nD && sD.test(nD) ? nD : "other";
-             return `${yD(ED-TD)}:${vD}:${ID}`
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
- ... (22 more removed lines; see GitHub link above)
+               function AU(...UU) {
+                 return UU[xp[12]] = xp[14], UU[xp[2]] >>> UU[xp[0]]
+               }
```

#### 793. `bundles/bloxd.io/main.js` (Changed code · before: `L22852-L22860` → after: `L84949-L84951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84949-L84951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84949-L84951) · [Before (L22852-L22860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22852-L22860)

```diff
-           function eD(DD, ED) {
-             return DD === (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "webgl_default") && !ED
-           }
-           const bD = !CD.b && eD(TD.b.webgl_holdback_v1, VD) && !0 !== yD.h.getItem(SD.z),
-             WD = cD.Ec && !bD,
-             wD = cD.Ec && !WD,
-             MD = eD(TD.b.intel_gen9_lite_v1, VD),
-             AD = eD(TD.b.win_old_chromium_webgl_v1, VD, "old_chromium_webgl2") && (0, jD.e)(),
-             PD = 26;
+               function nU(...UU) {
+                 return UU[xp[12]] = xp[4], UU[xp[2]] & UU[xp[0]] ^ ~UU[xp[2]] & UU[xp[14]]
+               }
```

#### 794. `bundles/bloxd.io/main.js` (Changed code · before: `L22862-L22875` → after: `L84953-L84955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84953-L84955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84953-L84955) · [Before (L22862-L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22862-L22875)

```diff
-           function ND() {
-             try {
-               return "undefined" !== typeof navigator && function(DD, ED, aD, cD) {
-                 if ("ios" !== DD) return !1;
-                 if ((0, sD.b)(DD, ED, aD, cD)) return !0;
-                 if (aD) return !0;
-                 const mD = (0, kD.i)(ED);
-                 return !(null !== mD && mD >= nD.b) || mD >= PD
-               }((0, vD.getOperatingSystem)(), navigator.userAgent, (0, sD.l)(), uD.o)
-             } catch {
-               return !1
-             }
-           }
-           const GD = ["gpu_class_webgl_v2_bifrost", "gpu_class_webgl_v3_adreno6_app", "gpu_class_webgl_v4_gen11_low", "gpu_class_webgl_v5_n100", "gpu_class_webgl_v6_cros_intel"];
+               function MU(...UU) {
+                 return UU[xp[12]] = xp[4], UU[xp[2]] & UU[xp[0]] ^ UU[xp[2]] & UU[xp[14]] ^ UU[xp[0]] & UU[xp[14]]
+               }
```

#### 795. `bundles/bloxd.io/main.js` (Changed code · before: `L22877-L22901` → after: `L84957-L84959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84957-L84959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84957-L84959) · [Before (L22877-L22901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22877-L22901)

```diff
-           function tD(DD) {
-             const ED = !0 === DD ? "webgl_default" : DD;
-             return "string" === typeof ED && (eD(function(DD) {
-               const ED = GD.find((ED => Object.hasOwn(mD.Ob[ED].bucketWeights, DD)));
-               return TD.b[null !== ED && void 0 !== ED ? ED : "gpu_class_webgl_v1"]
-             }(ED), VD, ED) || !VD && ND())
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => uD,
-             f: () => SD,
-             i: () => CD
-           });
-           const cD = ["amazon_silk", "android", "bada", "blackberry", "chromium", "electron", "epiphany", "focus", "generic", "googlebot", "google_search", "ie", "k_meleon", "maxthon", "mz", "naver", "opera", "opera_coast", "phantomjs", "puffin", "qupzilla", "qq", "qqlite", "sail … [truncated]
-             mD = "[1-9][0-9]{0,3}",
-             kD = new RegExp(`^${mD}$`);
- ... (9 more removed lines; see GitHub link above)
+               function KU(...UU) {
+                 return UU[xp[12]] = xp[0], vU(UU[xp[2]], xp[14]) ^ vU(UU[xp[2]], xp[38]) ^ vU(UU[xp[2]], 22)
+               }
```

#### 796. `bundles/bloxd.io/main.js` (Changed code · before: `L22903-L22921` → after: `L84961-L84963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84961-L84963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84961-L84963) · [Before (L22903-L22921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22903-L22921)

```diff
-           function uD(DD, ED, aD) {
-             if (null !== aD) {
-               const DD = String(parseInt(aD, 10));
-               if (kD.test(DD)) return `ios_app_${DD}`;
-               console.warn("The iOS app passed an iOS version with no major browser_major takes", aD)
-             }
-             const cD = ID.get(DD);
-             if (void 0 === cD) return null;
-             if (!nD.has(cD)) return function(DD, ED) {
-               var aD;
-               if (!sD.has(DD)) return null;
-               const cD = null !== (aD = null === ED || void 0 === ED ? void 0 : ED.split(".")[0]) && void 0 !== aD ? aD : "";
-               return kD.test(cD) ? `${DD}_${cD}` : DD
-             }(cD, ED);
-             if (!ED) return "safari" === cD ? "webview" : null;
-             const mD = ED.split(".")[0];
- ... (3 more removed lines; see GitHub link above)
+               function VU(...UU) {
+                 return UU[xp[12]] = xp[0], vU(UU[xp[2]], xp[8]) ^ vU(UU[xp[2]], 11) ^ vU(UU[xp[2]], 25)
+               }
```

#### 797. `bundles/bloxd.io/main.js` (Changed code · before: `L22923-L22925` → after: `L84965-L84967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84965-L84967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84965-L84967) · [Before (L22923-L22925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22923-L22925)

```diff
-           function SD() {
-             return yD.test(navigator.userAgent) && !("brave" in navigator)
-           }
+               function bU(...UU) {
+                 return UU[xp[12]] = xp[0], vU(UU[xp[2]], xp[6]) ^ vU(UU[xp[2]], xp[119]) ^ AU(UU[xp[2]], xp[4])
+               }
```

#### 798. `bundles/bloxd.io/main.js` (Changed code · before: `L22927-L22943` → after: `L84969-L84971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84969-L84971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84969-L84971) · [Before (L22927-L22943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22927-L22943)

```diff
-           function CD(DD) {
-             const ED = vD().getParser(DD);
-             if ("Safari" !== ED.getBrowserName()) return null;
-             const aD = uD("Safari", ED.getBrowserVersion(), null);
-             return null === aD || "webview" === aD ? null : parseInt(aD, 10)
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           function cD(DD) {
-             const ED = /\b(?:iOS |iPadOS |FBSV\/)(\d+(?:[_.]\d+)*)/.exec(DD);
-             return null === ED ? null : ED[1].replaceAll("_", ".")
-           }
-           aD.d(ED, {
-             b: () => mD,
-             e: () => cD,
-             g: () => kD
-           });
- ... (1 more removed lines; see GitHub link above)
+               function CU(...UU) {
+                 return UU[xp[12]] = xp[0], vU(UU[xp[2]], 17) ^ vU(UU[xp[2]], xp[143]) ^ AU(UU[xp[2]], xp[142])
+               }
```

#### 799. `bundles/bloxd.io/main.js` (Changed code · before: `L22945-L22965` → after: `L84973-L84980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84973-L84980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84973-L84980) · [Before (L22945-L22965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22945-L22965)

```diff
-           function kD(DD) {
-             var ED, aD, kD;
-             const TD = null !== (ED = null !== (aD = cD(DD)) && void 0 !== aD ? aD : null === (kD = /\bVersion\/(\d+)/.exec(DD)) || void 0 === kD ? void 0 : kD[1]) && void 0 !== ED ? ED : null,
-               vD = null === TD ? NaN : parseInt(TD, 10);
-             return Number.isNaN(vD) || vD < mD ? null : vD
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => sD,
-             e: () => yD,
-             f: () => SD,
-             g: () => FD,
-             j: () => CD,
-             l: () => uD
-           });
-           var cD = aD(785),
- ... (5 more removed lines; see GitHub link above)
+               function rU(...pU) {
+                 var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, rU;
+                 for (ip(pU[xp[12]] = xp[14], pU[xp[145]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), pU[xp[4]] = new Array(xp[144])), ip(pU[xp[2]][pU[xp[0]] >> xp[43]] |= xp[79] << xp[141] - pU[xp[0]] % xp[139], p … [truncated]
+                   for (ip(aU = pU[xp[145]][xp[2]], EU = pU[xp[145]][xp[0]], cU = pU[xp[145]][xp[14]], XU = pU[xp[145]][xp[4]], dU = pU[xp[145]][xp[9]], HU = pU[xp[145]][xp[43]], sU = pU[xp[145]][xp[8]], hU = pU[xp[145]][xp[6]]), vU = xp[2]; vU < xp[144]; vU++) ip(vU < xp[124] ? p … [truncated]
+                   ip(pU[xp[145]][xp[2]] = TU(aU, pU[xp[145]][xp[2]]), pU[xp[145]][xp[0]] = TU(EU, pU[xp[145]][xp[0]]), pU[xp[145]][xp[14]] = TU(cU, pU[xp[145]][xp[14]]), pU[xp[145]][xp[4]] = TU(XU, pU[xp[145]][xp[4]]), pU[xp[145]][xp[9]] = TU(dU, pU[xp[145]][xp[9]]), pU[xp[145]][ … [truncated]
+                 }
+                 return pU[xp[145]]
+               }
```

#### 800. `bundles/bloxd.io/main.js` (Changed code · before: `L22967-L22974` → after: `L84982-L85618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R84982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L84982-L85618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L84982-L85618) · [Before (L22967-L22974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22967-L22974)

```diff
-           function sD(DD, ED, aD, cD) {
-             if ("ios" !== DD) return !1;
-             if (aD) return function(DD) {
-               const ED = (0, TD.e)(DD);
-               return null === ED || ED >= vD
-             }(cD);
-             const mD = (0, kD.g)(ED);
-             return null === mD || mD >= vD
+               function TU(...UU) {
+                 return ip(UU[xp[12]] = xp[14], UU[xp[127]] = (UU[xp[2]] & xp[147]) + (UU[xp[0]] & xp[147]), UU[xp[28]] = (UU[xp[2]] >> xp[124]) + (UU[xp[0]] >> xp[124]) + (UU[xp[127]] >> xp[124])), UU[xp[28]] << xp[124] | UU[xp[127]] & xp[147]
+               }
+               return ip(UU[xp[12]] = xp[2], UU[-xp[127]] = xp[2], UU[xp[0]] = ""), UU[xp[146]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -168 … [truncated]
+                 hex: function(...UU) {
+                   return UU[xp[12]] = xp[0], XU(EU(sU(UU[xp[2]])))
+                 },
+                 b64: pU,
+                 any: aU,
+                 hex_hmac: function(...UU) {
+                   return UU[xp[12]] = xp[14], XU(cU(sU(UU[xp[2]]), sU(UU[xp[0]])))
+                 },
+                 b64_hmac: pU,
+                 any_hmac: aU
+               }
+             }(), console.log(UU[-xp[133]]))
+ ... (621 more added lines; see GitHub link above)
```

#### 801. `bundles/bloxd.io/main.js` (Changed code · before: `L22976-L22978` → after: `L85620-L85631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R85620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L85620-L85631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L85620-L85631) · [Before (L22976-L22978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22976-L22978)

```diff
- 
-           function ID(DD, ED, aD) {
-             return "ios" === DD && ED && (0, TD.e)(aD) === nD
+           try {
+             HU = void 0 === aU ? {
+               module_or_path: dU.module
+             } : {
+               module_or_path: dU.module,
+               memory: new WebAssembly.Memory({
+                 initial: cU.e,
+                 maximum: aU / cU.f
+               })
+             }
+           } catch (XU) {
+             return eU(XU, "instantiate"), sU = !0, !1
```

#### 802. `bundles/bloxd.io/main.js` (Changed code · before: `L22980-L22982` → after: `L85633-L85837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R85633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L85633-L85837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L85633-L85837) · [Before (L22980-L22982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22980-L22982)

```diff
- 
-           function uD() {
-             return (0, mD.isMobileApp)() || void 0 !== window.ReactNativeWebView
+           try {
+             iU(pU, pU.bindings, dU.workerModule, await pU.init(HU))
+           } catch (XU) {
+             eU(XU, "instantiate")
+           }
+         }
+         return rU()
+       }
+ 
+       function zU(UU) {
+         "failed" !== XU && eU(UU, "call")
+       }
+ 
+       function BU() {
+         return (0, EU.V)(HU)
+       }
+ ... (189 more added lines; see GitHub link above)
```

#### 803. `bundles/bloxd.io/main.js` (Changed code · before: `L22984-L22986` → after: `L85839-L86230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R85839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L85839-L86230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L85839-L86230) · [Before (L22984-L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22984-L22986)

```diff
- 
-           function yD() {
-             return "undefined" !== typeof navigator && "gpu" in navigator
+         };
+         try {
+           return await tU(UU, XU, aU, !1)
+         } catch (HU) {
+           if (!cU) throw HU;
+           console.warn(`${(0,EU.i)(HU)}: downloading it again past the HTTP cache`)
+         }
+         aU.onRefetch?.();
+         const dU = await tU(UU, pU, aU, !0);
+         return pU.onReloaded?.(), dU
+       }
+ 
+       function tU(UU, pU, aU, EU) {
+         let {
+           hideThen: cU = !1,
+           priority: XU,
+ ... (376 more added lines; see GitHub link above)
```

#### 804. `bundles/bloxd.io/main.js` (Changed code · before: `L22989-L22993` → after: `L86290-L86307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R86290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L86290-L86307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L86290-L86307) · [Before (L22989-L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22989-L22993)

```diff
-           function SD() {
-             try {
-               return yD() && (DD = (0, mD.getOperatingSystem)(), ED = navigator.userAgent, aD = uD(), kD = TD.o, vD = cD.b.ios26_app_webgpu_hold_v1, sD(DD, ED, aD, kD) || "webgl_hold" === vD && ID(DD, aD, kD))
-             } catch {
-               return !1
+               function EU(...pU) {
+                 switch (pU[UU[0]] = UU[4], ((pU[UU[2]] & UU[6]) !== UU[2]) * UU[4] + (pU[UU[2]] < UU[2]) * UU[1]) {
+                   case UU[2]:
+                     return [pU[UU[2]] % UU[6], Math.trunc(pU[UU[2]] / UU[7])];
+                   case UU[4]:
+                     return [pU[UU[2]] % UU[6] - UU[6], Math.trunc(pU[UU[2]] / UU[7]) + UU[4]];
+                   case UU[1]:
+                     return [((pU[UU[2]] + UU[6]) % UU[6] + UU[6]) % UU[6], Math.round(pU[UU[2]] / UU[7])];
+                   case UU[8]:
+                     return [pU[UU[2]] % UU[6], Math.trunc(pU[UU[2]] / UU[7])]
+                 }
+               }
+               pU[UU[0]] = UU[2], cU(pU[UU[9]] = aU([UU[1], 4]), pU[UU[4]] = aU([UU[4], UU[1]]), pU[UU[1]] = pU[UU[9]] + pU[UU[4]], pU[UU[10]] = pU[UU[1]] - pU[UU[4]], pU[UU[11]] = pU[UU[10]] * UU[1], pU[UU[12]] = pU[UU[11]] / UU[1], console.log(EU(pU[UU[1]])), console.log(EU(pU[U … [truncated]
+             }
+             "QdZwdS" in pU && HU(), EU[UU[9]] = dU[EU[UU[2]]]
+           } catch {
+ ... (2 more added lines; see GitHub link above)
```

#### 805. `bundles/bloxd.io/main.js` (Changed code · before: `L22995` → after: `L86309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R86309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L86309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L86309) · [Before (L22995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22995)

```diff
-             var DD, ED, aD, kD, vD
+             "FSo5rv" in pU && sU()
```

#### 806. `bundles/bloxd.io/main.js` (Changed code · before: `L22997-L23002` → after: `L86311-L86630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R86311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L86311-L86630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L86311-L86630) · [Before (L22997-L23002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L22997-L23002)

```diff
- 
-           function CD() {
-             try {
-               return yD() && ID((0, mD.getOperatingSystem)(), uD(), TD.o)
-             } catch {
-               return !1
+           cU(dU[EU[UU[2]]] = XU, aU = {
+             [UU[25]]: EU[UU[2]],
+             [UU[26] + UU[27]]: EU[UU[9]]
+           })
+         }, HU = (...XU) => (XU[UU[0]] = UU[4], "cWl3p6" in pU && function(...pU) {
+           cU(pU[UU[0]] = UU[2], pU[-UU[24]] = function(...pU) {
+             if (cU(pU[UU[0]] = UU[4], pU[UU[9]] = pU[UU[2]].length), pU[UU[9]] < UU[1]) return UU[2];
+             if (cU(pU[-UU[14]] = Math.max(...pU[UU[2]]), pU[UU[15]] = Math.min(...pU[UU[2]])), pU[-UU[14]] === pU[UU[15]]) return UU[2];
+             for (cU(pU[-UU[19]] = Array(pU[UU[9]] - UU[4]).fill(Number.MAX_SAFE_INTEGER), pU[UU[20]] = Array(pU[UU[9]] - UU[4]).fill(Number.MIN_SAFE_INTEGER), pU[UU[18]] = Math.ceil((pU[-UU[14]] - pU[UU[15]]) / (pU[UU[9]] - UU[4])), pU[UU[17]] = UU[2]), pU[UU[16]] = UU[2]; pU[UU[ … [truncated]
+             for (cU(pU[UU[22]] = Number.MIN_SAFE_INTEGER, pU[UU[23]] = pU[UU[15]]), pU[UU[21]] = UU[2]; pU[UU[21]] < pU[UU[9]] - UU[4]; pU[UU[21]]++) pU[-UU[19]][pU[UU[21]]] === Number.MAX_SAFE_INTEGER && pU[UU[20]][pU[UU[21]]] === Number.MIN_SAFE_INTEGER || cU(pU[UU[22]] = Math. … [truncated]
+             return pU[UU[22]] = Math.max(pU[UU[22]], pU[-UU[14]] - pU[UU[23]]), pU[UU[22]]
+           }, console.log(pU[-UU[24]]))
+         }(), aU && aU[UU[25]] === XU[UU[2]] ? {
+           [UU[26] + UU[27]]: aU[UU[26] + UU[27]],
+           reports: EU
+         } : UU[13])
+ ... (304 more added lines; see GitHub link above)
```

#### 807. `bundles/bloxd.io/main.js` (Changed code · before: `L23005-L23044` → after: `L86633-L86642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R86633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L86633-L86642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L86633-L86642) · [Before (L23005-L23044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23005-L23044)

```diff
- 
-           function FD() {
-             return "webgpu_packs_paused" === cD.b.ios26_app_webgpu_hold_v1 && CD()
-           }
-         }, , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => eD,
-             i: () => wD,
-             k: () => MD,
-             n: () => FD,
-             o: () => VD,
-             r: () => KD,
-             s: () => HD
-           });
-           var cD = aD(875),
-             mD = aD(802),
- ... (24 more removed lines; see GitHub link above)
+           null === XU ? (XU = 65533, dU = 1) : XU > 65535 && (XU -= 65536, EU.push(XU >>> 10 & 1023 | 55296), XU = 56320 | 1023 & XU), EU.push(XU), cU += dU
+         }
+         return BU(EU)
+       }
+       pU.kMaxLength = dU, sU.TYPED_ARRAY_SUPPORT = function() {
+         try {
+           const UU = new Uint8Array(1),
+             pU = {
+               foo: function() {
+                 return 42
```

#### 808. `bundles/bloxd.io/main.js` (Changed code · before: `L23046-L23056` → after: `L86644-L87086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R86644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L86644-L87086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L86644-L87086) · [Before (L23046-L23056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23046-L23056)

```diff
-               const DD = sD.j.getItem(yD);
-               return (0, TD.isMobileApp)() && SD(DD) ? DD : null
-             }() : null;
- 
-           function jD(DD, ED, aD, cD, mD) {
-             if (!nD.currentUrl.hasSearchParam(DD)) {
-               const DD = sD.j.getItem(ED);
-               return vD.siteUsed === aD && "string" === typeof DD && cD.test(DD) ? DD : null
-             }
-             const kD = nD.currentUrl.getSearchParam(DD);
-             return nD.currentUrl.removeSearchParam(DD), vD.siteUsed === aD && cD.test(kD) ? (sD.j.setItem(ED, kD), kD) : (sD.j.removeItem(ED), console.warn(`Ignoring ${mD} that analytics would refuse, or passed outside ${aD}`, kD), null)
+             };
+           return Object.setPrototypeOf(pU, Uint8Array.prototype), Object.setPrototypeOf(UU, pU), 42 === UU.foo()
+         } catch (UU) {
+           return !1
+         }
+       }(), sU.TYPED_ARRAY_SUPPORT || "undefined" === typeof console || "function" !== typeof console.error || console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."), Object.def … [truncated]
+         enumerable: !0,
+         get: function() {
+           if (sU.isBuffer(this)) return this.buffer
+         }
+       }), Object.defineProperty(sU.prototype, "offset", {
+         enumerable: !0,
+         get: function() {
+           if (sU.isBuffer(this)) return this.byteOffset
+         }
+       }), sU.poolSize = 8192, sU.from = function(UU, pU, aU) {
+ ... (427 more added lines; see GitHub link above)
```

#### 809. `bundles/bloxd.io/main.js` (Changed code · before: `L23058-L23062` → after: `L87088-L87100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87088-L87100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87088-L87100) · [Before (L23058-L23062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23058-L23062)

```diff
-           const VD = CD ? jD("iosVersion", "mobileAppIosVersion", "mobileIos", /^\d+(\.\d+){0,2}$/, "an iOS version") : null;
- 
-           function eD(DD) {
-             const ED = null === DD ? NaN : parseInt(DD, 10);
-             return Number.isNaN(ED) ? null : ED
+           get code() {
+             return UU
+           }
+           set code(UU) {
+             Object.defineProperty(this, "code", {
+               configurable: !0,
+               enumerable: !0,
+               value: UU,
+               writable: !0
+             })
+           }
+           toString() {
+             return `${this.name} [${UU}]: ${this.message}`
```

#### 810. `bundles/bloxd.io/main.js` (Changed code · before: `L23064` → after: `L87102-L87103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87102-L87103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87102-L87103) · [Before (L23064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23064)

```diff
-           const bD = "mobileAppDevice";
+         }
+       }
```

#### 811. `bundles/bloxd.io/main.js` (Changed code · before: `L23066-L23095` → after: `L87105-L87111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87105-L87111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87105-L87111) · [Before (L23066-L23095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23066-L23095)

```diff
-           function WD(DD) {
-             const {
-               maker: ED,
-               model: aD,
-               playServices: TD
-             } = null !== DD && void 0 !== DD ? DD : {}, vD = DD => "string" === typeof DD && mD.e.test(DD) ? DD : "", nD = {
-               maker: vD(ED),
-               model: vD(aD)
-             };
-             return "string" === typeof TD && (0, kD.f)(cD.Z, TD) && (nD.playServices = TD), "" === nD.maker && "" === nD.model && void 0 === nD.playServices ? null : nD
-           }
-           const wD = CD ? function() {
-               const DD = ["deviceMaker", "deviceModel", "playServices"],
-                 [ED, aD, cD] = DD.map((DD => nD.currentUrl.getSearchParam(DD)));
-               if (null === ED && null === aD && null === cD) return "mobileAndroid" === vD.siteUsed ? WD(sD.j.getItem(bD)) : null;
-               for (const kD of DD) nD.currentUrl.removeSearchParam(kD);
- ... (14 more removed lines; see GitHub link above)
+       function kU(UU) {
+         let pU = "",
+           aU = UU.length;
+         const EU = "-" === UU[0] ? 1 : 0;
+         for (; aU >= EU + 4; aU -= 3) pU = `_${UU.slice(aU-3,aU)}${pU}`;
+         return `${UU.slice(0,aU)}${pU}`
+       }
```

#### 812. `bundles/bloxd.io/main.js` (Changed code · before: `L23097-L23115` → after: `L87113-L87115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87113-L87115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87113-L87115) · [Before (L23097-L23115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23097-L23115)

```diff
-           function ND(DD) {
-             if (!(0, TD.isMobileApp)() || !nD.currentUrl.hasSearchParam(DD)) return null;
-             const ED = nD.currentUrl.getSearchParam(DD);
-             return nD.currentUrl.removeSearchParam(DD), ED
-           }
-           let GD = CD ? function() {
-             const DD = ND("rendererGone");
-             return null === DD ? null : (0, kD.f)(AD, DD) ? DD : (console.warn("Ignoring an unknown renderer gone reason from the app", DD), null)
-           }() : null;
-           let tD = CD ? function() {
-             const DD = ND("lastExit");
-             if (null === DD) return null;
-             const ED = DD.endsWith("_bg"),
-               aD = ED ? DD.slice(0, -3) : DD;
-             return (0, kD.f)(PD, aD) ? {
-               reason: aD,
- ... (3 more removed lines; see GitHub link above)
+       function oU(UU, pU, aU) {
+         mU(pU, "offset"), void 0 !== UU[pU] && void 0 !== UU[pU + aU] || wU(pU, UU.length - (aU + 1))
+       }
```

#### 813. `bundles/bloxd.io/main.js` (Changed code · before: `L23117-L23120` → after: `L87117-L87609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87117-L87609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87117-L87609) · [Before (L23117-L23120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23117-L23120)

```diff
-           function KD() {
-             const DD = tD;
-             return tD = null, DD
-           }
+       function gU(UU, pU, aU, EU, cU, XU) {
+         if (UU > aU || UU < pU) {
+           const EU = "bigint" === typeof pU ? "n" : "";
+           let cU;
+           throw cU = XU > 3 ? 0 === pU || pU === BigInt(0) ? `>= 0${EU} and < 2${EU} ** ${8*(XU+1)}${EU}` : `>= -(2${EU} ** ${8*(XU+1)-1}${EU}) and < 2 ** ${8*(XU+1)-1}${EU}` : `>= ${pU}${EU} and <= ${aU}${EU}`, new JU.ERR_OUT_OF_RANGE("value", cU, UU)
+         }
+         oU(EU, cU, XU)
+       }
+ 
+       function mU(UU, pU) {
+         if ("number" !== typeof UU) throw new JU.ERR_INVALID_ARG_TYPE(pU, "number", UU)
+       }
+ 
+       function wU(UU, pU, aU) {
+         if (Math.floor(UU) !== UU) throw mU(UU, aU), new JU.ERR_OUT_OF_RANGE(aU || "offset", "an integer", UU);
+         if (pU < 0) throw new JU.ERR_BUFFER_OUT_OF_BOUNDS;
+ ... (477 more added lines; see GitHub link above)
```

#### 814. `bundles/bloxd.io/main.js` (Changed code · before: `L23122-L23133` → after: `L87611-L87613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87611-L87613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87611-L87613) · [Before (L23122-L23133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23122-L23133)

```diff
-           function HD() {
-             const DD = GD;
-             return GD = null, DD
-           }
-         }, , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => vD,
-             e: () => mD,
-             f: () => kD,
-             h: () => TD
-           });
-           var cD = aD(866);
+       function WU(...UU) {
+         return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = fU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+       }
```

#### 815. `bundles/bloxd.io/main.js` (Changed code · before: `L23135-L23137` → after: `L87615-L87617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87615-L87617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87615-L87617) · [Before (L23135-L23137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23135-L23137)

```diff
-           function mD(DD) {
-             return "object" === typeof DD && null !== DD && !Array.isArray(DD)
-           }
+       function qU(...UU) {
+         return UU[TU[13]] = TU[2], typeof nc !== TU[18] && nc ? (new nc).decode(new Mc(UU[TU[1]])) : typeof Kc !== TU[18] && Kc ? Kc.from(UU[TU[1]]).toString("utf-8") : Cc(UU[TU[1]])
+       }
```

#### 816. `bundles/bloxd.io/main.js` (Changed code · before: `L23139-L23141` → after: `L87619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87619) · [Before (L23139-L23141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23139-L23141)

```diff
-           function kD(DD, ED) {
-             return DD.includes(ED)
-           }
+       function lU() {}
```
