# Changed — Bundle Modifications Report (Part 002 / 077)

- **Updated at**: `2026-12-16T01:21 JST`
- **Part**: `2 / 77` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 001](part-001.md) · [Part 003 →](part-003.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/106.js` (bgtm8b.a4ed267c → f5x29.8b65fa83 · continued)

- **File**: `bundles/bloxd.io/chunks/js/106.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e)

#### 14. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L241-L246` → after: `L180-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L180-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L180-L186) · [Before (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L241-L246)

```diff
-       playVideoAd(OO, yO) {
-         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (yO ? ` (alias: ${yO})` : "")), window.aiptag.cmd.player.push((function() {
-           window.aiptag.adplayer.startPreRoll({
-             alias: yO
-           })
-         })), window.adStartSoPause(OO)) : (OO(), console.error("AIP ad lib not loaded, no ad playing"))
+       edit(DD, JD) {
+         var FD;
+         const kD = null !== (FD = this.pending.get(DD)) && void 0 !== FD ? FD : [];
+         kD.push({
+           editAt: JD,
+           meshJobId: 0
+         }), this.pending.set(DD, kD)
```

#### 15. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L248-L249` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L188-L189) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L248-L249)

```diff
-       whenVideoAdShows(OO) {
-         return (0, KO.d)(OO)
+       frame(DD) {
+         this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, DD - this.lastFrameAt)), this.lastFrameAt = DD, this.frames++, DD - this.windowStart >= this.summaryMs && this.summarise(DD)
```

#### 16. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L251-L253` → after: `L191-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L191-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L191-L204) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L251-L253)

```diff
-       isVideoAdLayerShowing() {
-         const OO = document.getElementById(KO.j);
-         return null !== OO && OO.childElementCount > 0 && "none" !== getComputedStyle(OO).display
+       sent(DD, JD, FD, kD, sD, UD, xD) {
+         this.jobs.set(JD, {
+           key: DD,
+           sentAt: xD,
+           receivedAt: 0,
+           ahead: FD,
+           inFlight: kD,
+           capacity: sD,
+           jobMs: 0
+         }), this.staleMeshes.jobSent(DD, JD, xD), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, FD), this.maxCapacity = Math.max(this.maxCapacity, sD);
+         for (const uD of null !== (dD = this.pending.get(DD)) && void 0 !== dD ? dD : []) {
+           var dD;
+           UD.includes(uD.meshJobId) || (uD.meshJobId = JD)
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L255-L271` → after: `L206-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L206-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L206-L218) · [Before (L255-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L255-L271)

```diff
-       clearUnseenVideoAd() {
-         const OO = document.getElementById(KO.j);
-         if (null === OO) return;
-         const yO = () => {
-           null !== OO.firstChild && OO.replaceChildren(), "none" !== OO.style.display && (OO.style.display = "none")
-         };
-         yO(), this.stopKeepingCleared();
-         const EO = new MutationObserver(yO);
-         EO.observe(OO, {
-           childList: !0,
-           attributeFilter: ["style"]
-         });
-         const kO = setTimeout((() => {
-           this.stopKeepingCleared()
-         }), pO);
-         this.stopKeepingCleared = () => {
- ... (1 more removed lines; see GitHub link above)
+       received(DD, JD, FD) {
+         const kD = this.jobs.get(DD);
+         void 0 !== kD && (this.roundTrips.push(FD - kD.sentAt), kD.receivedAt = FD, kD.jobMs = JD, this.staleMeshes.jobBack(kD.key, DD, FD))
+       }
+       failed(DD, JD) {
+         const FD = this.jobs.get(DD);
+         void 0 !== FD && this.staleMeshes.jobEnded(FD.key, DD, "failed", JD), this.jobs.delete(DD)
+       }
+       reassign(DD, JD, FD, kD) {
+         this.staleMeshes.jobEnded(DD, JD, "replaced", kD), this.jobs.delete(JD);
+         for (const UD of null !== (sD = this.pending.get(DD)) && void 0 !== sD ? sD : []) {
+           var sD;
+           UD.meshJobId === JD && (UD.meshJobId = FD)
```

#### 18. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L274-L288` → after: `L221-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L221-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L221-L237) · [Before (L274-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L274-L288)

```diff
-       willRequestBanner() {
-         return "undefined" !== typeof window.aiptag.adplayer
-       }
-       renderBanner(OO) {
-         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
-         const {
-           divId: yO,
-           alias: EO
-         } = OO;
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.display({
-             adUnitName: yO,
-             alias: EO
-           })
-         })), console.log("AD: Requested aip banner", document.getElementById(OO.divId), EO ? `(alias: ${EO})` : "")
+       applied(DD, JD, FD) {
+         this.staleMeshes.jobEnded(DD, JD, "shown", FD);
+         const kD = this.jobs.get(JD);
+         this.jobs.delete(JD), void 0 !== kD && this.show(DD, kD, FD, (DD => DD.meshJobId === JD))
+       }
+       emptied(DD, JD, FD) {
+         if (this.staleMeshes.emptied(DD, FD), !JD) return;
+         const kD = {
+           key: DD,
+           sentAt: FD,
+           receivedAt: FD,
+           ahead: 0,
+           inFlight: 0,
+           capacity: 0,
+           jobMs: 0
+         };
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L290-L293` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L239-L240) · [Before (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L290-L293)

```diff
-       clearBanner(OO) {
-         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.destroy(OO.divId)
-         })), console.log(`AD: Clearing aip banner ad ${OO.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       stale(DD, JD, FD, kD, sD) {
+         this.staleMeshes.stale(DD, JD, FD, kD, sD)
```

#### 20. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L295-L298` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L242-L243) · [Before (L295-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L295-L298)

```diff
-       setBannerAutoRefreshEnabled(OO, yO) {
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.setAutoRefresh(OO.divId, yO)
-         }))
+       audited(DD, JD, FD, kD) {
+         this.staleMeshes.audited(DD, JD, FD, kD)
```

#### 21. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L300-L305` → after: `L245-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L245-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L245-L302) · [Before (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L300-L305)

```diff
-       newPageSession() {
-         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
-           window.__VM.push((function(OO, yO) {
-             yO.Instances.pageManager.newPageSession(!1)
-           }))
-         }))
+       recordsLost(DD) {
+         this.staleMeshes.recordsLost(), this.line(`${DD} core records lost to a full log`)
+       }
+       line(DD) {
+         if (this.remote) {
+           if (200 === eD && (eD++, (0, UD.h)("remesh", "line cap (200) reached: no more remesh lines this page")), eD > 200) return;
+           eD++
+         }(0, UD.h)("remesh", DD)
+       }
+       show(DD, JD, FD, kD) {
+         const sD = this.pending.get(DD);
+         if (!sD) return;
+         const UD = sD.filter((sD => !kD(sD) || (this.record(DD, sD.editAt, JD, FD), !1)));
+         UD.length > 0 ? this.pending.set(DD, UD) : this.pending.delete(DD)
+       }
+       Bj(DD) {
+ ... (42 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L308-L323` → after: `L305-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L305-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L305-L307) · [Before (L308-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L308-L323)

```diff
-   },
-   7116: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => RO,
-       g: () => hO,
-       j: () => LO,
-       n: () => VO,
-       p: () => bO
-     });
-     var kO = EO(7119);
-     const LO = "preroll",
-       zO = "PrerollWaiting",
-       nO = 1e4,
-       dO = /click the play icon/i,
-       BO = 200;
-     let HO = 0,
+     let BD = null,
+       LD = null,
+       SD = !1,
```

#### 23. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L327-L330` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L311-L313) · [Before (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L327-L330)

```diff
-       return {
-         waiting: HO > 0,
-         newest: QO
-       }
+       return new Promise((DD => {
+         null !== BD && BD.reported >= jD ? DD() : LD = DD
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L334-L340` → after: `L317-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L317-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L317-L322) · [Before (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L334-L340)

```diff
-       const OO = document.getElementById(LO);
-       return null === OO ? null : tO(OO).filter(gO).map((OO => ({
-         width: OO.clientWidth,
-         height: OO.clientHeight,
-         state: OO.ended ? "ended" : wO(OO) ? "playing" : "paused",
-         playedS: OO.currentTime
-       })))
+       const DD = new GD;
+       return BD = DD, (0, UD.q)() || ((0, UD.e)("remesh", (() => DD.dump())), (0, UD.b)("remeshStats", (() => {
+         console.log(DD.stats())
+       })), SD || (SD = !0, (0, kD.e)((JD => {
+         DD.line(JD)
+       }), nD))), DD
```

#### 25. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L343-L350` → after: `L325-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L325-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L325-L348) · [Before (L343-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L343-L350)

```diff
-     function tO(OO) {
-       const yO = [...OO.querySelectorAll("video")];
-       for (const EO of OO.querySelectorAll("iframe")) {
-         let OO = null;
-         try {
-           OO = EO.contentDocument
-         } catch {}
-         null !== OO && yO.push(...tO(OO))
+     function ID(DD, JD, FD) {
+       var kD;
+       null === (kD = fD) || void 0 === kD || kD.edit(DD, JD, FD)
+     }
+   },
+   44137: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => mD,
+       f: () => KD,
+       i: () => ZD,
+       k: () => ED,
+       m: () => ND,
+       p: () => aD,
+       t: () => CD
+     });
+     var kD = FD(44145),
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L352` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L350) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L352)

```diff
-       return yO
+       return -1
```

#### 27. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L356` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L358-L359) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L356)

```diff
-       return OO.clientWidth > 1 && OO.clientHeight > 1
+       const JD = xD("ABCDEFGHIJKLMNOPQRSTUVWXYZ", DD);
+       return -1 === JD ? DD : "abcdefghijklmnopqrstuvwxyz" [JD]
```

#### 28. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L359-L360` → after: `L362-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L362-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L362-L405) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L359-L360)

```diff
-     function wO(OO) {
-       return !OO.paused && OO.currentTime > 0
+     function tD(DD, JD, FD, kD) {
+       for (let sD = 0; sD < kD.length; sD++)
+         if (FD - JD === kD[sD].length && xD(DD, kD[sD], JD) === JD) return !0;
+       return !1
+     }
+ 
+     function eD(DD, JD) {
+       const FD = xD(DD, "://");
+       if (-1 === FD) return DD;
+       let kD = "";
+       for (let xD = 0; xD < FD; xD++) kD += jD(DD[xD]);
+       const sD = kD + "://";
+       let UD = "";
+       for (let xD = FD + 3; xD < DD.length && (":" !== DD[xD] || "[" === UD[0]); xD++) UD += jD(DD[xD]);
+       if ("" === UD) return sD;
+       if (function(DD, JD) {
+ ... (28 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L362-L364` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L407-L408) · [Before (L362-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L362-L364)

```diff
-     const bO = 6e4,
-       DO = 1e3,
-       UO = 5e3;
+     const yD = /[(@\s]([^\s(@]+)$/,
+       hD = /:\d/;
```

#### 30. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L367-L422` → after: `L411-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L411-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L411-L472) · [Before (L367-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L367-L422)

```diff
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO,
-         EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bO;
-       const hO = document.getElementById(LO);
-       if (null === hO) return OO(!0), () => {};
-       const VO = {
-         opened: null,
-         shown: null
-       };
-       QO = VO;
-       let RO = !1;
-       const KO = OO => {
-         RO || (RO = !0, VO.opened = {
-           why: OO,
-           at: performance.now()
-         }, clearTimeout(NO), HO--, 0 === HO && hO.classList.remove(zO))
-       };
- ... (40 more removed lines; see GitHub link above)
+       return "(" === DD || ")" === DD || "@" === DD || "," === DD || " " === DD || "\t" === DD
+     }
+ 
+     function GD(DD, JD) {
+       let FD = JD;
+       for (; FD > 0 && !rD(DD[FD - 1]);) FD--;
+       let kD = JD;
+       for (; kD < DD.length && !rD(DD[kD]);) kD++;
+       let sD = "";
+       for (let UD = FD; UD < kD; UD++) sD += DD[UD];
+       return sD
+     }
+     const BD = [{
+         origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
+         tag: "TM"
+       }, {
+ ... (46 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L424-L434` → after: `L474-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L474-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L474-L543) · [Before (L424-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L424-L434)

```diff
-         },
-         jO = OO => {
-           let yO = !1;
-           for (const LO of OO) {
-             var EO;
-             "characterData" === LO.type && dO.test(null !== (EO = LO.target.textContent) && void 0 !== EO ? EO : "") && (yO = !0), "attributes" === LO.type && (null === LO.oldValue || LO.target.hasAttribute("autoplay") || fO.add(LO.target));
-             for (const OO of LO.addedNodes) {
-               var kO;
-               if (dO.test(null !== (kO = OO.textContent) && void 0 !== kO ? kO : "") && (yO = !0), "IFRAME" === OO.nodeName) mO(OO);
-               else if (OO.nodeType === Node.ELEMENT_NODE)
-                 for (const yO of OO.querySelectorAll("iframe")) mO(yO)
+           return kD
+         }(kD[1]);
+       return "" === sD ? JD[0] : BD[FD].tag + " " + sD
+     }
+ 
+     function CD(DD, JD) {
+       return (0, kD.B)(VD(DD, JD))
+     }
+ 
+     function ZD(DD, JD, FD) {
+       const UD = (0, sD.i)(DD);
+       let dD = 0;
+       for (; dD < FD && -1 === xD(UD, JD[dD]);) dD++;
+       return (0, kD.k)(VD(UD, dD < FD ? JD[dD] : null))
+     }
+ 
+ ... (54 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L437-L449` → after: `L546-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L546-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L546-L555) · [Before (L437-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L437-L449)

```diff
-           yO && FO("clickToPlay")
-         },
-         sO = new MutationObserver(jO);
-       vO(hO);
-       for (const kO of hO.querySelectorAll("iframe")) mO(kO);
-       HO++, hO.classList.add(zO);
-       const oO = setInterval((() => {
-         if (jO(sO.takeRecords()), !cO) {
-           for (const OO of hO.querySelectorAll("iframe")) mO(OO);
-           if ((0, kO.c)(hO)) FO("frame");
-           else
-             for (const OO of tO(hO))
-               if (OO.autoplay ? GO.add(OO) : GO.has(OO) && fO.add(OO), gO(OO) && (wO(OO) || fO.has(OO) && !OO.autoplay)) return void FO("video")
+           if (pD[4] !== sD) return {
+             reader: "inline",
+             frame: TD("inline", uD[0])
+           }
+         } else if (null !== jD) {
+           const DD = -1 !== xD(uD[0], "userscript") || -1 !== xD(uD[0], ".user.js");
+           return {
+             reader: DD ? "userscript" : "inline",
+             frame: TD(DD ? "userscript" : "eval", uD[0])
+           }
```

#### 33. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L451-L470` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L557) · [Before (L451-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L451-L470)

```diff
-       }), BO);
-       let iO = -1 / 0;
-       const lO = () => {
-           iO = Date.now()
-         },
-         TO = [window, ...window.visualViewport ? [window.visualViewport] : []];
-       for (const kO of TO) kO.addEventListener("resize", lO);
-       window.addEventListener("orientationchange", lO);
-       const uO = Date.now(),
-         qO = uO + yO + UO,
-         xO = () => {
-           const yO = iO + DO - Date.now();
-           yO > 0 && Date.now() < qO ? NO = setTimeout(xO, Math.min(yO, qO - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-uO)/1e3}s, letting it take clicks`), KO("bound"), OO(!1))
-         };
-       let NO = setTimeout(xO, yO);
-       const IO = setTimeout((() => {
- ... (4 more removed lines; see GitHub link above)
+         uD = (0, UD.l)(UD.X, JD, [DD])
```

#### 34. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L474` → after: `L617-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L617-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L617-L620) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L474)

```diff
-   7119: (OO, yO, EO) => {
+   44145: (DD, JD, FD) => {
+     function kD(DD) {
+       return "string" !== typeof DD || 2 !== DD.length && ":" !== DD[2] ? null : DD[0] + DD[1]
+     }
```

#### 35. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L476` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L622-L624) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L476)

```diff
-       c: () => dO,
+       B: () => LD,
+       D: () => GD,
+       d: () => BD,
```

#### 36. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L478` → after: `L626-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L626-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L626-L634) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L478)

```diff
-       i: () => kO
+       g: () => CD,
+       k: () => TD,
+       o: () => mD,
+       p: () => dD,
+       q: () => xD,
+       t: () => UD,
+       x: () => bD,
+       y: () => ZD,
+       z: () => uD
```

#### 37. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L480-L481` → after: `L636-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L636-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L636-L675) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L480-L481)

```diff
-     const kO = .05,
-       LO = .25;
+     const sD = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];
+ 
+     function UD(DD) {
+       if (function(DD) {
+           for (let JD = 0; JD < sD.length; JD++)
+             if (DD === sD[JD]) return !0;
+           return !1
+         }(DD)) return !1;
+       const JD = kD(DD);
+       return "op" === JD || "ep" === JD || "wi" === JD || "pp" === JD || "fp:call" === DD || "fp:t" === DD
+     }
+ 
+     function xD(DD) {
+       return "fp" === kD(DD) && !UD(DD)
+     }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L484-L485` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L678) · [Before (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L484-L485)

```diff
-       const EO = Number.parseFloat(yO.getComputedStyle(OO).opacity);
-       return Number.isNaN(EO) ? 1 : EO
+       return DD[JD] >= "\ud800" && DD[JD] <= "\udbff" && JD + 1 < DD.length && DD[JD + 1] >= "\udc00" && DD[JD + 1] <= "\udfff" ? 2 : 1
```

#### 39. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L489-L491` → after: `L682-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L682-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L682-L692) · [Before (L489-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L489-L491)

```diff
-       let kO = 1,
-         LO = OO;
-       for (; null !== LO;) kO *= zO(LO, EO), LO = LO === yO ? null : LO.parentElement;
+       return 2 === FD ? 4 : DD[JD] <= "\x7f" ? 1 : DD[JD] <= "\u07ff" ? 2 : 3
+     }
+ 
+     function yD(DD, JD, FD) {
+       let kD = 0;
+       for (; kD < JD;) {
+         const JD = tD(DD, kD),
+           sD = eD(DD, kD, JD);
+         if (sD > FD) break;
+         FD -= sD, kD += JD
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L496-L503` → after: `L715-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L715-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L715-L725) · [Before (L496-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L496-L503)

```diff
-       const yO = OO.ownerDocument.defaultView;
-       if (null === yO) return !1;
-       const EO = yO.innerWidth * yO.innerHeight * LO;
-       for (const LO of OO.querySelectorAll("iframe")) {
-         var zO;
-         if (!(LO.clientWidth * LO.clientHeight < EO || !1 === (null === (zO = LO.checkVisibility) || void 0 === zO ? void 0 : zO.call(LO, {
-             visibilityProperty: !0
-           }))) && nO(LO, OO, yO) >= kO) return !0
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
+       if ("string" !== typeof DD) return "t";
+       const FD = rD(DD, 0);
+       if (null === FD || DD.length - FD.where > pD) return "t";
+       let kD = "";
+       for (let pD = FD.where; pD < DD.length; pD++) kD += DD[pD];
+       if (!jD(kD)) return "t";
+       let sD = 2;
+       for (let pD = 0; pD < DD.length;) {
+         const JD = tD(DD, pD);
+         sD += eD(DD, pD, JD), pD += JD
```

#### 41. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L505` → after: `L727-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L727-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/106.js#L727-L761) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/106.js#L505)

```diff
-       return !1
+       if (sD <= JD) return `t ${DD}`;
+       const UD = zD(DD),
+         xD = JD - 2 - (DD.length - UD);
+       if (xD < FD.where) return "t";
+       const dD = yD(DD, UD, xD);
+       let uD = "t ";
+       for (let pD = 0; pD < dD; pD++) uD += DD[pD];
+       for (let pD = UD; pD < DD.length; pD++) uD += DD[pD];
+       return uD
+     }
+     const BD = 62;
+ 
+     function LD(DD) {
+       let JD = "so:";
+       const FD = yD(DD, DD.length, BD - JD.length);
+       for (let kD = 0; kD < FD; kD++) JD += DD[kD];
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/107.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/107.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa)

#### 1. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L4)

```diff
-   7146: (OO, yO, EO) => {
+   7353: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L6)

```diff
-       d: () => dO,
+       b: () => hF,
```

#### 3. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L8-L9` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L8-L9)

```diff
-       g: () => VO,
-       j: () => nO,
+       i: () => wJ,
```

#### 4. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L11` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L10-L12) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L11)

```diff
-       n: () => gO
+       n: () => yF,
+       p: () => eF,
+       t: () => RJ
```

#### 5. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13-L33` → after: `L14-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L14-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L14-L50) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L13-L33)

```diff
-     var kO = EO(1611),
-       LO = EO(7154);
-     const zO = "skyblock_hub";
- 
-     function nO() {
-       var OO;
-       const yO = (0, kO.e)();
-       return yO.gameNameWithVariation !== zO || null === yO.websocketUrl ? null : `${yO.websocketUrl} ${null!==(OO=yO.lobbyName)&&void 0!==OO?OO:""}`
-     }
-     const dO = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
- ... (5 more removed lines; see GitHub link above)
+     var kD = FD(3289);
+     const sD = Function.prototype.toString,
+       UD = RegExp.prototype.exec,
+       xD = Reflect.apply,
+       dD = Function.prototype.call,
+       uD = Function.prototype.apply,
+       pD = Function.prototype.bind,
+       zD = Object.defineProperty,
+       jD = Uint8Array;
+     let tD, eD;
+     try {
+       tD = globalThis.crypto, eD = void 0 === tD || null === tD ? void 0 : tD.getRandomValues
+     } catch {}
+     const yD = "bloxdBindApply";
+     let hD;
+     try {
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L35-L36` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L52-L53) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L35-L36)

```diff
-     function VO() {
-       HO.clear(), QO = null
+     function CD(DD, JD) {
+       return DD === `function ${JD}() { [native code] }` || DD === `function ${JD}() {\n    [native code]\n}`
```

#### 7. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L39-L70` → after: `L60-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L60-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L60-L93) · [Before (L39-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L39-L70)

```diff
-     function tO(OO, yO, EO, kO) {
-       var zO, VO;
-       const tO = nO();
-       if (null === tO) return;
-       tO !== QO && (HO.clear(), QO = tO);
-       const gO = (0, LO.n)(OO, {}),
-         wO = "string" === typeof gO.opts ? gO.opts : null,
-         bO = "string" === typeof gO.top ? gO.top : null,
-         DO = JSON.stringify(null !== (zO = gO.around) && void 0 !== zO ? zO : null),
-         UO = function(OO) {
-           var yO;
-           const EO = null === (yO = (0, LO.n)(OO, null)) || void 0 === yO ? void 0 : yO.leaderboard;
-           return "string" === typeof EO ? EO : ""
-         }(wO),
-         RO = null !== (VO = dO.get(UO)) && void 0 !== VO ? VO : BO;
-       let KO = hO.get(RO);
- ... (16 more removed lines; see GitHub link above)
+     function iD(DD, JD, FD) {
+       if (TD === bD && qD === LD && ! function() {
+           const DD = nD;
+           return cD >= GD && (ID(eD, tD, [DD]), cD = 0), DD[cD++] < 256 / rD
+         }()) return function(DD, JD, FD) {
+         return ID(DD, JD, FD ?? 0)
+       }(...arguments);
+       if (TD === ZD || qD === SD) return xD(DD, JD, FD);
+       let kD;
+       TD = ZD;
+       try {
+         qD === BD && (qD = fD, qD = function() {
+           const DD = xD(sD, xD, []);
+           if (CD(DD, "apply")) return SD;
+           if (null === xD(UD, /\(\.\.\.arguments\)/, [DD]) && null === xD(UD, /^function\s*\(\.\.\.[\w$]+\)/, [DD])) return SD;
+           if ("function" !== typeof hD || "function" !== typeof dD || "function" !== typeof uD || "function" !== typeof pD || "function" !== typeof zD || "function" !== typeof eD || "function" !== typeof jD || !CD(xD(sD, dD, []), "call") || !CD(xD(sD, uD, []), "apply") || !CD(xD( … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L74-L75` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L98) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L74-L75)

```diff
-       const OO = hO;
-       return hO = new Map, OO
+       return (mD === xD ? 0 : 3) + TD
```

#### 9. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L96-L103` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L101-L103) · [Before (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L96-L103)

```diff
-     function QO(OO, yO, EO) {
-       if ("string" !== typeof OO) return yO;
-       try {
-         const EO = JSON.parse(OO);
-         return EO && "object" === typeof EO ? EO : yO
-       } catch (kO) {
-         return void 0 !== EO && console.error(`Couldn't parse ${EO}`, kO), yO
-       }
+     function ED() {
+       const DD = KD();
+       return mD = xD, DD
```

#### 10. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L107` → after: `L107-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L107-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L107-L132) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L107)

```diff
-       return QO(OO, null, "a leaderboard's rows")
+       mD = DD >= 3 ? iD : xD, TD = DD % 3
+     }
+     const MD = Function.prototype.toString,
+       ND = Object.getOwnPropertyDescriptor,
+       aD = Object.prototype.hasOwnProperty,
+       RD = RegExp.prototype.exec,
+       HD = TextEncoder.prototype.encodeInto,
+       oD = String.prototype.startsWith,
+       gD = Number.prototype.toString,
+       vD = WeakMap.prototype.get,
+       PD = WeakMap.prototype.set,
+       lD = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
+       OD = new TextEncoder,
+       QD = new Uint8Array(1024),
+       XD = 9999999,
+       wD = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L111-L115` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L137) · [Before (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L111-L115)

```diff
-       var EO, kO;
-       return null !== yO && void 0 !== yO ? yO : {
-         status: null !== (EO = OO.status) && void 0 !== EO ? EO : "loading",
-         entries: null !== (kO = OO.entries) && void 0 !== kO ? kO : []
-       }
+       return "load" === JD ? `wb:${DD}` : `wb:${DD}:${JD}`
```

#### 12. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L118-L119` → after: `L140-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L140-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L140-L146) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L118-L119)

```diff
-     function tO(OO, yO) {
-       return "number" === typeof OO && Number.isFinite(OO) && OO > 0 ? OO : yO
+     function FJ(DD) {
+       if (DD.length < 2 || "w" !== DD[0] || "b" !== DD[1]) return null;
+       if (2 === DD.length) return "load";
+       if (3 === DD.length || ":" !== DD[2]) return null;
+       let JD = 3;
+       for (; JD < DD.length && ":" !== DD[JD];) JD++;
+       return JD === DD.length ? "load" : kJ(DD, JD + 1, "ahead") ? "ahead" : kJ(DD, JD + 1, "reload") ? "reload" : "optional"
```

#### 13. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L122-L128` → after: `L149-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L149-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L149-L171) · [Before (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L122-L128)

```diff
-     function gO(OO, yO) {
-       const EO = tO(OO.size, 1);
-       let kO = tO(OO.width, tO(2.5 * EO, 2.5)),
-         LO = tO(OO.height, tO(3.75 * EO, 3.75));
-       Number.isFinite(zO * LO / kO) && Number.isFinite(nO * kO / LO) || (kO = 2.5, LO = 3.75);
-       const dO = LO / kO,
-         BO = Math.max(1, Math.min(zO, yO / dO));
+     function kJ(DD, JD, FD) {
+       if (DD.length - JD !== FD.length) return !1;
+       for (let kD = 0; kD < FD.length; kD++)
+         if (DD[JD + kD] !== FD[kD]) return !1;
+       return !0
+     }
+ 
+     function sJ(DD) {
+       return "load" === FJ(DD)
+     }
+     const UJ = Function.prototype.toString,
+       xJ = Object.getOwnPropertyDescriptor,
+       dJ = RegExp.prototype.exec,
+       uJ = Object.prototype.hasOwnProperty,
+       pJ = Set.prototype.has,
+       zJ = WeakMap.prototype.get,
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L130-L135` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L173-L177) · [Before (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L130-L135)

```diff
-         width: kO,
-         height: LO,
-         layoutWidth: Math.max(zO, nO / dO),
-         layoutHeight: Math.max(nO, zO * dO),
-         pixelWidth: Math.round(BO),
-         pixelHeight: Math.round(Math.max(1, Math.min(yO, BO * dO)))
+         code: DD,
+         holder: JD,
+         key: FD,
+         ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+         native: new RegExp(`^function (get )?${FD}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 15. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L139-L234` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L181-L182) · [Before (L139-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L139-L234)

```diff
-     function wO(OO, yO, EO, nO, QO, hO) {
-       OO.setTransform(1, 0, 0, 1, 0, 0), OO.fillStyle = LO.v.defaultNameTagBackground, OO.fillRect(0, 0, yO, EO), OO.scale(yO / nO.layoutWidth, EO / nO.layoutHeight), OO.translate((nO.layoutWidth - zO) / 2, 0),
-         function(OO, yO, EO, zO) {
-           var nO, QO, hO, VO;
-           const {
-             top: tO,
-             around: gO,
-             showPlayerText: wO,
-             localPlayerDbId: UO
-           } = EO, {
-             whiteUiText: RO,
-             grayUiText: KO,
-             yellowUiText: cO
-           } = LO.v;
-           OO.textBaseline = "middle";
-           const FO = function(yO, EO, kO, LO, zO, nO) {
- ... (80 more removed lines; see GitHub link above)
+     function GJ() {
+       return hJ
```

#### 16. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L237-L238` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L187-L188) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L237-L238)

```diff
-     function bO(OO, yO) {
-       return Array.isArray(OO) ? OO.slice(0, yO).filter((OO => OO && Number.isFinite(OO.rank) && Number.isFinite(OO.value))) : []
+     function SJ() {
+       return LJ
```

#### 17. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L242-L259` → after: `L198-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L198-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L198-L201) · [Before (L242-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L242-L259)

```diff
-       const EO = [];
-       let kO = !1;
-       return OO.forEach(((LO, zO) => {
-         if (null !== yO && LO.value === yO.value) return void EO.push(yO.rank);
-         const nO = zO > 0 && LO.value === OO[zO - 1].value;
-         nO || (kO = 0 === zO && 1 !== LO.rank), EO.push(nO && !kO ? EO[zO - 1] : LO.rank)
-       })), EO
-     }
-   },
-   40514: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => kO
-     });
-     const kO = {
-       Nametag: 1,
-       MultilineText: 2,
- ... (2 more removed lines; see GitHub link above)
+       for (let FD = DD; void 0 !== FD && null !== FD; FD = eJ(FD)) {
+         const DD = xJ(FD, JD);
+         if (DD) return DD
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L261-L272` → after: `L203-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L203-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L203-L256) · [Before (L261-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L261-L272)

```diff
-   },
-   40519: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => AO,
-       h: () => qO,
-       k: () => IO
-     });
-     var kO = EO(40599),
-       LO = EO(7146),
-       zO = EO(1527),
-       nO = EO(40525);
-     const dO = 32;
+     const IJ = [rJ("in", GJ, "instantiate", {
+       tier: "weighted",
+       onNamespace: !0
+     }), rJ("is", GJ, "instantiateStreaming", {
+       tier: "weighted",
+       onNamespace: !0
+     }), rJ("co", GJ, "compile", {
+       tier: "weighted",
+       onNamespace: !0
+     }), rJ("cs", GJ, "compileStreaming", {
+       tier: "weighted",
+       onNamespace: !0
+     }), rJ("mo", GJ, "Module", {
+       isConstructor: !0,
+       tier: "punished",
+       onNamespace: !0
+ ... (38 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L275` → after: `L259-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L259-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L259-L264) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L275)

```diff
-       return Array.from(OO).length
+       let JD;
+       try {
+         const FD = tJ(globalThis, DD);
+         JD = "function" === typeof FD ? FD.prototype : void 0
+       } catch {}
+       return () => JD
```

#### 20. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L278-L283` → after: `L267-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L267-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L267-L275) · [Before (L278-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L278-L283)

```diff
-     function HO(OO) {
-       const yO = [""];
-       let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         kO = "";
-       const LO = () => {
-         yO.push(""), EO = 0, kO = ""
+     function CJ(DD, JD, FD) {
+       return FD.map((FD => rJ(DD, JD, FD)))
+     }
+     const ZJ = rJ("rx", cJ("HTMLCanvasElement"), "getContext"),
+       VJ = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
+       bJ = {
+         webgpu: [...CJ("gd", cJ("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...CJ("gq", cJ("GPUQueue"), ["submit", "writeBuffer"]), ...CJ("ge", cJ("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...CJ("gp", cJ("GPURenderPassEncoder … [truncated]
+         webgl: [...CJ("g2", cJ("WebGL2RenderingContext"), [...VJ, "drawArraysInstanced", "drawElementsInstanced"]), ZJ],
+         webgl1: [...CJ("g1", cJ("WebGLRenderingContext"), VJ), ZJ]
```

#### 21. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L285-L291` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L277-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L277-L285) · [Before (L285-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L285-L291)

```diff
-       for (const zO of OO.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(zO)) LO();
-         else if (/^\s+$/.test(zO)) kO += zO;
-       else if (zO.length > 0) {
-         const OO = Array.from(zO);
-         EO > 0 && EO + kO.length + OO.length > dO && LO(), yO[yO.length - 1] += kO, EO += kO.length, kO = "";
-         for (const kO of OO) EO >= dO && LO(), yO[yO.length - 1] += kO, EO++
+     let TJ = [];
+     const iJ = new WeakMap;
+ 
+     function mJ(DD, JD) {
+       const FD = ED();
+       try {
+         mD(jJ, iJ, [DD, JD])
+       } finally {
+         YD(FD)
```

#### 22. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L297-L382` → after: `L289-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L289-L295) · [Before (L297-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L297-L382)

```diff
-     function hO(OO, yO, EO) {
-       const kO = "object" === typeof OO && null !== OO ? OO : {},
-         LO = function(OO, yO, EO) {
-           if (!Array.isArray(OO) || 0 === OO.length) return [];
-           const kO = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const zO of (0, QO.h)(OO, QO.d.DEFAULT_FONT_SIZE, EO)) {
-             if ("text" !== zO.kind) {
-               kO[kO.length - 1].items.push({
-                 content: zO,
-                 chars: 1,
-                 size: {
- ... (70 more removed lines; see GitHub link above)
+     function KJ(DD) {
+       try {
+         const JD = jF(DD),
+           FD = mD(zJ, iJ, [JD]);
+         return AJ(FD, DD) ? EJ(DD, !0) : `${EJ(DD,!1)}${AD(FD??JD)}`
+       } catch {
+         return `${EJ(DD,!1)}${AD(void 0)}`
```

#### 23. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L388-L390` → after: `L299-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L299-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L299-L304) · [Before (L388-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L388-L390)

```diff
-     function gO(OO) {
-       const yO = /(\d*\.?\d+)px/.exec(OO);
-       return yO ? Number(yO[1]) : null
+     function EJ(DD, JD) {
+       let {
+         code: FD,
+         key: kD
+       } = DD;
+       return `wh:${FD}${JD?"-dbg":""}:${kD}`
```

#### 24. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L394` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L308) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L394)

```diff
-       return OO.split(/[\s,]+/).pop()
+       return Object.values(bJ).flatMap((JD => JD.map((JD => EJ(JD, DD)))))
```

#### 25. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L396-L547` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L310-L312) · [Before (L396-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L396-L547)

```diff
-     let bO = !1;
-     const DO = {
-         debug: !1,
-         align: "center",
-         vAlign: "middle",
-         fontSize: 14,
-         fontWeight: "",
-         fontStyle: "",
-         fontVariant: "",
-         font: "Arial",
-         lineHeight: null,
-         justify: !1,
-         drawText: function(OO, yO, kO, LO, zO, nO) {
-           if (zO <= 0 || nO <= 0 || this.fontSize <= 0) return {
-             height: 0
-           };
- ... (136 more removed lines; see GitHub link above)
+     const MJ = new Set(YJ(!0)),
+       NJ = new Set([...YJ(!1), ...MJ]),
+       aJ = EJ(ZJ, !1);
```

#### 26. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L549-L552` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L314-L315) · [Before (L549-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L549-L552)

```diff
-     function qO(OO, yO) {
-       const EO = uO.encode(JSON.stringify(yO)),
-         kO = new Uint8Array(EO.length + 1);
-       return kO[0] = OO, kO.set(EO, 1), kO
+     function RJ(DD) {
+       TJ = bJ[DD]
```

#### 27. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L587-L601` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L319) · [Before (L587-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L587-L601)

```diff
-       fO.i.load().then((() => {
-         if (OO()) return;
-         const yO = "undefined" === typeof document ? (0, nO.d)(1, 1, {
-           willReadFrequently: !0
-         }) : document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         });
-         var EO;
-         yO && (EO = yO.canvas, NO.map((OO => AO(OO, EO))))
-       }))
-     }
-     let YO = fO.y;
- 
-     function XO() {
-       iO.clear(), lO.clear()
+       return mD(pJ, NJ, [DD])
```

#### 28. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L604-L606` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L322-L323) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L604-L606)

```diff
-     function aO(OO, yO) {
-       const EO = OO.get(yO);
-       return void 0 !== EO && (OO.delete(yO), OO.set(yO, EO)), EO
+     function oJ(DD) {
+       return new Set(IJ.filter((JD => JD.tier === DD)).map((DD => `wh:${DD.code}`)))
```

#### 29. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L609-L610` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L330-L331) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L609-L610)

```diff
-     function CO(OO, yO, EO) {
-       OO.set(yO, EO), OO.size > vO && OO.delete(OO.keys().next().value)
+     function OJ(DD) {
+       return mD(pJ, lJ, [DD])
```

#### 30. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L613-L690` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L334-L335) · [Before (L613-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L613-L690)

```diff
-     function PO(OO, yO, EO) {
-       if (OO === GO.e.Nametag) {
-         let OO = aO(iO, yO);
-         return void 0 === OO && (OO = (0, VO.d)(JSON.parse(yO), EO, sO), CO(iO, yO, OO)), OO
-       }
-       if (OO === GO.e.MultilineText) {
-         var LO;
-         const OO = JSON.parse(yO),
-           kO = JSON.stringify(null !== (LO = OO.box) && void 0 !== LO ? LO : null),
-           zO = "number" === typeof OO.shown ? OO.shown : null;
-         let nO = aO(lO, kO);
-         void 0 === nO && (nO = hO(OO.box, EO, sO), CO(lO, kO, nO));
-         const dO = null === zO ? null : Math.min(Math.max(0, Math.floor(zO)), nO.chars),
-           BO = nO;
-         return {
-           width: BO.width,
- ... (62 more removed lines; see GitHub link above)
+     function QJ(DD) {
+       return mD(pJ, PJ, [DD])
```

#### 31. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L693-L694` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L338-L339) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L693-L694)

```diff
-     function rO(OO, yO) {
-       TO < JO && (TO++, console.warn(`[bloxd-wasm-client] ${OO}`, yO))
+     function XJ(DD) {
+       return sJ(DD) || mD(pJ, gJ, [DD])
```

#### 32. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L698-L700` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L342-L343) · [Before (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L698-L700)

```diff
-     function AO(OO, yO) {
-       let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+     function wJ(DD) {
+       const JD = ED();
```

#### 33. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L702-L748` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L345-L347) · [Before (L702-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L702-L748)

```diff
-         if (OO.length < 2) return [0, 0];
-         const BO = (0, nO.b)(yO);
-         if (!BO) return [0, 0];
-         const HO = YO();
-         HO !== oO && (oO = HO, XO());
-         const [QO] = OO, hO = jO.decode(OO.subarray(1));
-         QO !== GO.e.Board && QO !== GO.e.Leaderboard || (sO.boardDrawn(hO, QO === GO.e.Leaderboard), sO.canSeePlayerWrittenText && sO.glyphsShown(hO));
-         const VO = QO === GO.e.Leaderboard && (0, zO.n)("boards") ? performance.now() : null;
-         let tO;
-         BO.save();
-         try {
-           tO = PO(QO, hO, BO)
-         } finally {
-           BO.restore()
-         }
-         if (null === tO || !(tO.width > 0 && tO.height > 0)) return [0, 0];
- ... (31 more removed lines; see GitHub link above)
+         return sJ(DD) || vJ && XJ(DD)
+       } finally {
+         YD(JD)
```

#### 34. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L787-L788` → after: `L351-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L351-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L351-L356) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L787-L788)

```diff
-     function zO(OO) {
-       return (0, kO.o)(OO.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+     function WJ(DD, JD) {
+       let {
+         isGetter: FD
+       } = JD;
+       const kD = xJ(DD, FD ? "get" : "value");
+       return void 0 === kD ? void 0 : kD.value
```

#### 35. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L792-L796` → after: `L360-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L360-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L360-L364) · [Before (L792-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L792-L796)

```diff
-       const {
-         numLines: EO,
-         charsPerLine: kO
-       } = LO[yO];
-       return fO(OO, EO, kO, !1)
+       let {
+         isConstructor: FD,
+         native: kD
+       } = JD;
+       return "function" === typeof DD && (!(!FD && mD(uJ, DD, ["prototype"])) && null !== mD(dJ, kD, [mD(UJ, DD, [])]))
```

#### 36. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L803-L806` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L368-L370) · [Before (L803-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L803-L806)

```diff
-       return {
-         width: Math.min(OO, HO) - 2 * BO,
-         height: Math.min(yO, HO) - 2 * BO
-       }
+       return AJ(DD, rJ("", (() => {}), JD, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
+         isConstructor: !0
+       } : {}))
```

#### 37. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L809-L817` → after: `L382-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L382-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L382-L386) · [Before (L809-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L809-L817)

```diff
-     function hO(OO, yO, EO) {
-       const kO = QO(OO, yO),
-         {
-           numLines: zO,
-           charsPerLine: nO
-         } = LO[EO];
-       return {
-         numLines: Math.max(1, Math.floor(zO / dO * kO.height)),
-         charsPerLine: Math.max(1, Math.floor(nO * kO.width))
+     function uF() {
+       try {
+         return globalThis.WebAssembly === hJ
+       } catch {
+         return !1
```

#### 38. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L821-L826` → after: `L390-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L390-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L390-L413) · [Before (L821-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L821-L826)

```diff
-     function VO(OO, yO, EO, kO) {
-       const {
-         numLines: LO,
-         charsPerLine: zO
-       } = hO(EO, kO, yO);
-       return fO(OO, LO, zO, !1)
+     function pF(DD) {
+       try {
+         return function(DD) {
+           const {
+             holder: JD,
+             key: FD,
+             onNamespace: kD,
+             inSecureContext: sD
+           } = DD, UD = JD(), xD = qJ(UD, FD);
+           if (!xD) return !(sD && !0 === globalThis.isSecureContext);
+           const dD = WJ(xD, DD);
+           if (!AJ(dD, DD)) return !1;
+           if (kD) {
+             const JD = globalThis.WebAssembly;
+             if (JD !== UD && null !== JD && ("object" === typeof JD || "function" === typeof JD)) {
+               const kD = tJ(JD, FD);
+ ... (8 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L838` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L417-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L417-L423) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L838)

```diff
-       return OO.slice(0, gO)
+       const JD = `wh:${DD.code}`;
+       if ("punished" === DD.tier) return JD;
+       try {
+         return `${JD}${AD(jF(DD))}`
+       } catch {
+         return `${JD}${AD(void 0)}`
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L845-L846` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L427-L429) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L845-L846)

```diff
-       const yO = Math.max(0, UO - OO);
-       return Math.min(bO, yO)
+       const JD = qJ(DD.holder(), DD.key),
+         FD = void 0 === JD ? void 0 : WJ(JD, DD);
+       return DD.onNamespace && !uF() && AJ(FD, DD) ? tJ(globalThis.WebAssembly, DD.key) : FD
```

#### 41. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L849-L850` → after: `L432-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L432-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L432-L440) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L849-L850)

```diff
-     function KO(OO, yO) {
-       return OO.slice(0, RO(yO))
+     function tF(DD) {
+       if (XJ(DD)) return 5;
+       const JD = function(DD) {
+         const JD = mD(RD, wD, [DD]);
+         return null === JD ? DD : JD[1]
+       }(DD);
+       return OJ(JD) ? 4 : QJ(DD) ? 3 : HJ(JD) ? function(DD) {
+         return mD(pJ, MJ, [DD])
+       }(JD) ? -1 : JD === aJ ? 0 : 1 : 2
```

#### 42. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L852-L866` → after: `L442-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L442-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L442-L470) · [Before (L852-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L852-L866)

```diff
-     const cO = {
-       book: {
-         numLines: 13,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       nH: {
-         numLines: 1,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       nameTag: {
-         numLines: 1,
-         charsPerLine: 13,
-         uiFontSize: 4.6
+ 
+     function eF() {
+       const DD = function() {
+         const DD = KD();
+         return qD === BD || qD === LD ? (mD = iD, TD = VD) : mD = xD, DD
+       }();
+       try {
+         if (null === JF || !XJ(JF)) {
+           const DD = function() {
+             if (void 0 === hJ) return null;
+             let DD = uF() ? null : "wh:wa";
+             const JD = JD => {
+               null !== JD && (null === DD || tF(JD) > tF(DD)) && (DD = JD)
+             };
+             for (let FD = 0; FD < IJ.length; FD++) {
+               const DD = IJ[FD];
+ ... (13 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L868` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L472) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L868)

```diff
-     };
+     }
```

#### 44. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L871-L884` → after: `L475-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L475-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L475-L495) · [Before (L871-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L871-L884)

```diff
-       const {
-         numLines: EO,
-         charsPerLine: kO
-       } = cO[yO];
-       return fO(OO, EO, kO, !1)
-     }
- 
-     function fO(OO, yO, EO, kO, LO) {
-       (LO || kO) && (OO = OO.slice(0, null !== LO && void 0 !== LO ? LO : yO * EO));
-       const zO = OO.split("\n");
-       if (zO.length > yO && zO.splice(yO, zO.length - yO), !kO)
-         for (let nO = 0; nO < zO.length; nO++) {
-           const OO = zO[nO];
-           OO.length > EO && (zO[nO] = OO.substring(0, EO), zO.length < yO && zO.splice(nO + 1, 0, OO.substring(EO)))
+       if ("load" === JD) return void(FF ??= JJ(DD, JD));
+       const FD = JJ(DD, JD);
+       for (let kD = 0; kD < sF; kD++)
+         if (kF[kD] === FD) return;
+       sF < xF && (kF[sF++] = FD)
+     }
+ 
+     function hF() {
+       let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if (null !== FF) return FF;
+       if (DD && eF(), null !== JF) return JF;
+       if (void 0 === hJ) return "wn:unsupported";
+       const JD = (0, kD.q)();
+       return null === JD ? function(DD) {
+         if (0 === sF) return null;
+         if (DD || null === UF) {
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L886` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/107.js#L497-L498) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/107.js#L886)

```diff
-       return zO.join("\n")
+         return UF
+       }(DD) : `wn:${JD}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 1. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/108.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/108.js#L2)

```diff
- export const ids = [108];
+ export const ids = [108, 280, 281];
```

#### 2. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L6` → after: `L4-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/108.js#L4-L372) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/108.js#L4-L6)

```diff
-   7166: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       reportCarriedGlLossWait: () => LO
+   38717: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => uD,
+       e: () => xD,
+       h: () => dD,
+       j: () => UD
+     });
+     var kD = FD(424),
+       sD = FD(38720);
+ 
+     function UD(DD) {
+       return Object.entries(DD).sort(((DD, JD) => JD[1] - DD[1]))
+     }
+ 
+     function xD(DD, JD) {
+       var FD, kD;
+ ... (353 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8` → after: `L374-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L374-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/108.js#L374-L1905) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/108.js#L8)

```diff
-     var kO = EO(6377);
+     var kD = FD(1530),
+       sD = FD(66),
+       UD = FD(38478),
+       xD = FD(1710),
+       dD = FD(6738),
+       uD = FD(4106),
+       pD = FD(105),
+       zD = FD(2772),
+       jD = FD(1875),
+       tD = FD(1349);
+ 
+     function eD(DD) {
+       let {
+         show: JD,
+         onClose: FD
+       } = DD;
+ ... (1516 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12` → after: `L2254-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2254-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/108.js#L2254-L2273) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/108.js#L12)

```diff
-         (0, kO.e)(OO.message, OO.code, void 0, {}, {})
+         const JD = await createImageBitmap(DD, {
+           resizeWidth: dD,
+           resizeHeight: dD,
+           resizeQuality: "high"
+         });
+         try {
+           const DD = document.createElement("canvas");
+           DD.width = dD, DD.height = dD;
+           const FD = DD.getContext("2d", {
+             willReadFrequently: !0
+           });
+           return FD.drawImage(JD, 0, 0, dD, dD),
+             function(DD) {
+               for (let JD = 0; JD < DD.length; JD += 4)
+                 if (DD[JD] > uD || DD[JD + 1] > uD || DD[JD + 2] > uD) return !1;
+               return !0
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14` → after: `L2275-L2884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2275-L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/108.js#L2275-L2884) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/108.js#L14)

```diff
-         console.warn("Couldn't report the last page's WebGL context wait", yO)
+         return console.warn("Screenshot mode: couldn't check whether a photo is blank", JD), !1
+       }
+     }
+     var zD = FD(38503);
+     const jD = 8294400,
+       tD = .92,
+       eD = 3;
+     class yD extends Error {
+       constructor(DD) {
+         super(`The photo came out blank ${DD} times`), this.name = "BlankPhotoError"
+       }
+     }
+ 
+     function hD() {
+       (0, UD.i)(), kD.e.set({
+         screenshotMode: !0
+ ... (594 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L17` → after: `L2887-L3192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2887-L3192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/108.js#L2887-L3192) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/108.js#L17)

```diff
-   }
+   },
+   38865: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => kD.e,
+       g: () => xD,
+       j: () => kD.i
+     });
+     var kD = FD(38869);
+     class sD {
+       constructor(DD) {
+         this.load = DD, this.loaded = null, this.loading = null
+       }
+       run(DD) {
+         return null !== this.loaded ? DD(this.loaded) : (this.loading ??= this.load().then((DD => (this.loaded = DD, DD)), (DD => {
+           throw this.loading = null, DD
+         })), this.loading.then(DD))
+ ... (290 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L2)

```diff
- export const ids = [109, 127];
+ export const ids = [109];
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L510` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L4-L28) · [Before (L4-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L4-L510)

```diff
-     7175: (OO, yO, EO) => {
-         EO.r(yO), EO.d(yO, {
-           default: () => On
-         });
-         var kO = EO(58),
-           LO = EO(1230),
-           zO = EO.n(LO),
-           nO = EO(1831),
-           dO = EO(1836),
-           BO = EO(21),
-           HO = EO(74),
-           QO = EO(7182),
-           hO = EO(7193),
-           VO = EO(7201),
-           tO = EO(5019),
-           gO = EO(1265);
- ... (491 more removed lines; see GitHub link above)
+   9668: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       AdinPlaySdkAdaptor: () => bD
+     });
+     var kD = FD(1717),
+       sD = FD(383),
+       UD = FD(1438),
+       xD = FD(877),
+       dD = FD(5698),
+       uD = FD(5705);
+ 
+     function pD(DD) {
+       let JD = 0;
+       DD("addEventListener", 2, ((DD, FD) => {
+         if (!FD) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === DD.gdprApplies && (0, dD.noteNoGdprChoiceComing)();
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L512-L523` → after: `L30-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L30-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L30-L74) · [Before (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L512-L523)

```diff
-           const EO = AO(OO);
-           if (null === (yO = EO.at(-1)) || void 0 === yO || !yO.trimEnd().endsWith("*/")) return {
-             lines: EO,
-             doc: ""
-           };
-           const kO = EO.findLastIndex((OO => OO.startsWith("/**")));
-           return -1 === kO ? {
-             lines: EO,
-             doc: ""
-           } : {
-             lines: AO(EO.slice(0, kO)),
-             doc: EO.slice(kO).join("\n")
+           sD === JD && (0, dD.updateAnalyticsConsent)(FD && !0 === (null === (kD = DD.nonIabVendorConsents) || void 0 === kD ? void 0 : kD[5]))
+         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+       }))
+     }
+     var zD = FD(861),
+       jD = FD(5843),
+       tD = FD(1921);
+ 
+     function eD(DD) {
+       const JD = Array.isArray(DD) ? DD.flat(2)[0] : void 0;
+       if ("string" !== typeof JD) return "";
+       const FD = JD.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
+       return zD.j.test(FD) ? FD : ""
+     }
+ 
+     function yD(DD) {
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L525-L532` → after: `L76-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L76-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L76-L113) · [Before (L525-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L525-L532)

```diff
-         }
- 
-         function SO(OO) {
-           var yO;
-           const EO = OO.split("\n"),
-             kO = EO.flatMap(((OO, yO) => PO.test(OO) ? [yO] : []));
-           let LO = eO(EO.slice(0, null !== (yO = kO[0]) && void 0 !== yO ? yO : EO.length)).doc;
-           return kO.map(((OO, yO) => {
+           of this.counts.values())(0, tD.reportClientAnalyticsEvent)({
+           type: "adAdvertiser",
+           ...DD,
+           count: JD
+         });
+         this.counts.clear()
+       }
+     }
+ 
+     function GD(DD, JD) {
+       return FD => {
+         try {
+           JD(FD)
+         } catch (kD) {
+           console.error(`AD: couldn't count ${DD}`, kD)
+         }
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L534-L544` → after: `L115-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L115-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L115-L136) · [Before (L534-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L534-L544)

```diff
-             const nO = eO(EO.slice(OO, null !== (zO = kO[yO + 1]) && void 0 !== zO ? zO : EO.length)),
-               dO = {
-                 name: EO[OO].match(PO)[1],
-                 doc: LO,
-                 lines: nO.lines
-               };
-             return LO = nO.doc, dO
-           }))
-         }
- 
-         function MO(OO) {
+             DD.add({
+               ...hD(null === JD || void 0 === JD ? void 0 : JD.adUnitCode),
+               source: "prebid",
+               advertiserDomain: eD(null === JD || void 0 === JD || null === (FD = JD.meta) || void 0 === FD ? void 0 : FD.advertiserDomains),
+               gptAdvertiserId: 0,
+               gptOrderId: 0
+             })
+           }(JD, DD)
+         })),
+         sD = GD("a GPT render", (DD => {
+           FD || function(DD, JD) {
+             var FD, kD, sD, UD;
+             !1 === (null === JD || void 0 === JD ? void 0 : JD.isEmpty) && DD.add({
+               ...hD(null === (FD = JD.slot) || void 0 === FD || null === (kD = FD.getSlotElementId) || void 0 === kD ? void 0 : kD.call(FD)),
+               source: "gpt",
+               advertiserDomain: eD(null === (sD = JD.slot) || void 0 === sD || null === (UD = sD.getTargeting) || void 0 === UD ? void 0 : UD.call(sD, "hb_adomain")),
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L546-L558` → after: `L138-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L138-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L138-L179) · [Before (L546-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L546-L558)

```diff
-           const EO = OO.match(/^readonly \[([\s\S]*)\]$/);
-           return EO ? null !== (yO = EO[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== yO ? yO : [] : null
-         }
- 
-         function Oy(OO) {
-           if (!OO.startsWith("{") || !OO.endsWith("}")) return null;
-           const yO = {
-               keys: [],
-               values: []
-             },
-             EO = OO => {
-               const EO = OO.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
-               EO && (yO.keys.push(EO[1].startsWith('"') ? EO[1] : `"${EO[1]}"`), yO.values.push(EO[2].trim()))
+           return null === (JD = DD.pbjs) || void 0 === JD ? void 0 : JD.que
+         }), GD("Prebid's wins: no listener", (() => {
+           var JD, FD;
+           null === (JD = DD.pbjs) || void 0 === JD || null === (FD = JD.onEvent) || void 0 === FD || FD.call(JD, "bidWon", kD)
+         }))),
+         xD = BD("googletag.cmd", (() => {
+           var JD;
+           return null === (JD = DD.googletag) || void 0 === JD ? void 0 : JD.cmd
+         }), GD("GPT's renders: no listener", (() => {
+           var JD, FD, kD, UD;
+           null === (JD = DD.googletag) || void 0 === JD || null === (FD = JD.pubads) || void 0 === FD || null === (kD = (UD = FD.call(JD)).addEventListener) || void 0 === kD || kD.call(UD, "slotRenderEnded", sD)
+         }))),
+         dD = setInterval((() => {
+           JD.send()
+         }), 3e5),
+         uD = (0, tD.onFlushingClientAnalyticsEvents)((() => {
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L560-L760` → after: `L181-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L181-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L181-L234) · [Before (L560-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L560-L760)

```diff
-           let kO = 0,
-             LO = "";
-           for (const zO of OO.slice(1, -1)) "{[(".includes(zO) ? kO++ : "}])".includes(zO) && kO--, ";" === zO && 0 === kO ? (EO(LO), LO = "") : LO += zO;
-           return EO(LO), yO
-         }
- 
-         function yy(OO) {
-           return OO.length > WO ? `\n\t| ${OO.join("\n\t| ")}` : OO.join(" | ")
-         }
- 
-         function Ey(OO, yO) {
-           const EO = function(OO, yO) {
-             return OO.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((OO, EO) => {
-               var kO;
-               const LO = null === (kO = yO.get(EO)) || void 0 === kO ? void 0 : kO.object;
-               return LO ? yy(LO.values) : OO
- ... (185 more removed lines; see GitHub link above)
+             FD(DD, 1)
+           }(DD);
+           const sD = null !== DD.firstElementChild && function() {
+             if ((0, nD.h)()) return !0;
+             const DD = (0, nD.e)();
+             return null !== DD && performance.now() - DD.endedAt < 5e3
+           }();
+           sD && null === FD ? FD = setInterval(kD, 250) : sD || null === FD || (clearInterval(FD), FD = null)
+         },
+         sD = new MutationObserver(kD);
+       return sD.observe(DD, {
+         subtree: !0,
+         childList: !0,
+         attributeFilter: ["style", "class"]
+       }), (0, nD.o)(kD), kD(), () => {
+         JD = !0, sD.disconnect(), null !== FD && clearInterval(FD)
+ ... (38 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L763-L817` → after: `L239-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L239-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L239-L244) · [Before (L763-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L763-L817)

```diff
-         }
- 
-         function Fy(OO) {
-           let {
-             code: yO
-           } = OO;
-           const EO = (0, kO.useContext)(gy);
-           if ((0, kO.useContext)(by)) return (0, gO.jsx)("code", {
-             className: "DocsInlineCode",
-             children: yO
-           });
-           if (By().has(yO)) return (0, gO.jsx)(vy, {
-             type: yO
-           });
-           const LO = Vy(yO);
-           if (LO) return (0, gO.jsx)(nO.c, {
- ... (39 more removed lines; see GitHub link above)
+         } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), JD()
+       }
+       playVideoAd(DD, JD) {
+         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (JD ? ` (alias: ${JD})` : "")), window.aiptag.cmd.player.push((function() {
+           window.aiptag.adplayer.startPreRoll({
+             alias: JD
```

#### 9. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L819-L852` → after: `L246-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L246-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L246-L286) · [Before (L819-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L819-L852)

```diff
-         }
-         const Gy = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
-           Zy = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);
- 
-         function vy(OO) {
-           let {
-             type: yO
-           } = OO;
-           const EO = By(),
-             LO = [];
-           for (const kO of yO.trim().matchAll(Gy)) {
-             const [OO, yO, zO, nO, dO] = kO;
-             yO ? LO.push((0, gO.jsx)("span", {
-               className: "DocsTypeString",
-               children: OO
-             })) : zO && EO.has(zO) ? LO.push((0, gO.jsx)(jy, {
- ... (18 more removed lines; see GitHub link above)
+         })), window.adStartSoPause(DD)) : (DD(), console.error("AIP ad lib not loaded, no ad playing"))
+       }
+       whenVideoAdShows(DD) {
+         return (0, SD.c)(DD)
+       }
+       isVideoAdLayerShowing() {
+         const DD = document.getElementById(SD.h);
+         return null !== DD && DD.childElementCount > 0 && "none" !== getComputedStyle(DD).display
+       }
+       clearUnseenVideoAd() {
+         const DD = document.getElementById(SD.h);
+         if (null === DD) return;
+         const JD = () => {
+           null !== DD.firstChild && DD.replaceChildren(), "none" !== DD.style.display && (DD.style.display = "none")
+         };
+         JD(), this.stopKeepingCleared();
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L854-L971` → after: `L288-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L288-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L288-L404) · [Before (L854-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L854-L971)

```diff
-         }
-         const Jy = 480,
-           py = 6;
-         let my = 0;
- 
-         function jy(OO) {
-           let {
-             name: yO,
-             definition: EO
-           } = OO;
-           const LO = (0, kO.useContext)(gy),
-             zO = Hy[yO],
-             dO = (0, kO.useRef)(null),
-             BO = (0, kO.useRef)(null),
-             QO = (0, kO.useRef)(null),
-             [hO, VO] = (0, kO.useState)(!1),
- ... (102 more removed lines; see GitHub link above)
+         })), console.log("AD: Requested aip banner", document.getElementById(DD.divId), FD ? `(alias: ${FD})` : "")
+       }
+       clearBanner(DD) {
+         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.destroy(DD.divId)
+         })), console.log(`AD: Clearing aip banner ad ${DD.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       }
+       setBannerAutoRefreshEnabled(DD, JD) {
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.setAutoRefresh(DD.divId, JD)
+         }))
+       }
+       newPageSession() {
+         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
+           window.__VM.push((function(DD, JD) {
+             JD.Instances.pageManager.newPageSession(!1)
+ ... (101 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L973-L1035` → after: `L406-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L406-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L406-L422) · [Before (L973-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L973-L1035)

```diff
-         }
-         var sy = EO(809),
-           oy = EO(7238),
-           iy = EO(7242),
-           ly = EO(7249);
-         const Ty = {
-           progressBar: {
-             lE: 30,
-             TE: .075,
-             uE: 5,
-             qE: !1,
-             description: [{
-               str: "Click repeatedly to complete!"
-             }],
-             xE: "fa-solid fa-computer-mouse",
-             scale: 3,
- ... (47 more removed lines; see GitHub link above)
+         },
+         ZD = new WeakSet,
+         VD = new AbortController,
+         bD = DD => {
+           if (fD) return;
+           ZD.has(DD) || (ZD.add(DD), DD.addEventListener("load", (() => {
+             bD(DD)
+           }), {
+             signal: VD.signal
+           }));
+           let JD = null;
+           try {
+             JD = DD.contentDocument
+           } catch {}
+           if (null !== JD && !cD.has(JD)) {
+             cD.add(JD), CD(JD);
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1037-L1207` → after: `L424-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L424-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L424-L427) · [Before (L1037-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L1037-L1207)

```diff
-         };
-         var uy = EO(399),
-           qy = EO(2411);
- 
-         function xy(OO) {
-           return OO.startsWith("fa-")
-         }
-         const Ny = {
-             text: "Text",
-             icon: "Icon",
-             progressBar: "Progress bar",
-             keyBinding: "Key binding",
-             other: "Other"
-           },
-           Iy = {
-             text: "Text",
- ... (155 more removed lines; see GitHub link above)
+         },
+         TD = DD => {
+           let JD = !1;
+           for (const sD of DD) {
```

#### 13. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1209-L1278` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L429-L430) · [Before (L1209-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L1209-L1278)

```diff
-             const nO = yO[LO],
-               dO = {
-                 ...OO
-               };
-             if (LO === yO.length - 1) return void 0 === EO ? delete dO[nO] : dO[nO] = EO, dO;
-             const BO = kO(null !== (zO = OO[nO]) && void 0 !== zO ? zO : {}, LO + 1);
-             return 0 === Object.keys(BO).length ? delete dO[nO] : dO[nO] = BO, dO
-           };
-           return function(OO) {
-             const yO = Object.keys(OO);
-             return "string" === typeof OO.str && 1 === yO.length ? OO.str : OO
-           }(kO(Cy(OO), 0))
-         }
- 
-         function Wy(OO, yO) {
-           const EO = Yy(OO),
- ... (54 more removed lines; see GitHub link above)
+             "characterData" === sD.type && dD.test(null !== (FD = sD.target.textContent) && void 0 !== FD ? FD : "") && (JD = !0), "attributes" === sD.type && (null === sD.oldValue || sD.target.hasAttribute("autoplay") || qD.add(sD.target));
+             for (const DD of sD.addedNodes) {
```

#### 14. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1280-L1329` → after: `L432-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L432-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L432-L434) · [Before (L1280-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L1280-L1329)

```diff
-               yO += null !== (kO = OE[zO]) && void 0 !== kO ? kO : zO
-             }
-           }
-           return `"${yO}"`
-         }
- 
-         function EE(OO) {
-           if ("string" === typeof OO) return !0;
-           if (!OO || "object" !== typeof OO || Array.isArray(OO)) return !1;
-           const yO = OO;
-           return "ProgressBar" === yO.type ? "number" === typeof yO.progress : "StyledKeyBinding" === yO.type ? qy.l.includes(yO.action) : "string" === typeof yO.icon || "string" === typeof yO.str || "string" === typeof yO.entityName || "string" === typeof yO.translationKey
-         }
- 
-         function kE(OO) {
-           let yO;
-           try {
- ... (34 more removed lines; see GitHub link above)
+               if (dD.test(null !== (kD = DD.textContent) && void 0 !== kD ? kD : "") && (JD = !0), "IFRAME" === DD.nodeName) bD(DD);
+               else if (DD.nodeType === Node.ELEMENT_NODE)
+                 for (const JD of DD.querySelectorAll("iframe")) bD(JD)
```

#### 15. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1332-L6968` → after: `L437-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L437-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/109.js#L437-L510) · [Before (L1332-L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/109.js#L1332-L6968)

```diff
-           if (!Array.isArray(yO)) return {
-             parts: null,
-             error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
-           };
-           const EO = yO.findIndex((OO => !EE(OO)));
-           return -1 !== EO ? {
-             parts: null,
-             error: `Part ${EO+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
-           } : {
-             parts: yO,
-             error: null
-           }
-         }
-         const LE = 1 / sy.i.clientTicksPerSecond,
-           zE = 700,
-           nE = {
- ... (5621 more removed lines; see GitHub link above)
+           JD && nD("clickToPlay")
+         },
+         iD = new MutationObserver(TD);
+       CD(jD);
+       for (const kD of jD.querySelectorAll("iframe")) bD(kD);
+       pD++, jD.classList.add(UD);
+       const mD = setInterval((() => {
+         if (TD(iD.takeRecords()), !fD) {
+           for (const DD of jD.querySelectorAll("iframe")) bD(DD);
+           if ((0, kD.d)(jD)) nD("frame");
+           else
+             for (const DD of eD(jD))
+               if (DD.autoplay ? ID.add(DD) : ID.has(DD) && qD.add(DD), yD(DD) && (hD(DD) || qD.has(DD) && !DD.autoplay)) return void nD("video")
+         }
+       }), uD);
+       let KD = -1 / 0;
+ ... (58 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 1. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4-L146` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L4-L15) · [Before (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L4-L146)

```diff
-   7186: OO => {
-     function yO(OO) {
-       return OO instanceof Map ? OO.clear = OO.delete = OO.set = function() {
-         throw new Error("map is read-only")
-       } : OO instanceof Set && (OO.add = OO.clear = OO.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(OO), Object.getOwnPropertyNames(OO).forEach((EO => {
-         const kO = OO[EO],
-           LO = typeof kO;
-         "object" !== LO && "function" !== LO || Object.isFrozen(kO) || yO(kO)
-       })), OO
-     }
-     class EO {
-       constructor(OO) {
-         void 0 === OO.data && (OO.data = {}), this.data = OO.data, this.isMatchIgnored = !1
-       }
- ... (127 more removed lines; see GitHub link above)
+   7420: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => dD,
+       d: () => uD,
+       h: () => tD,
+       i: () => xD,
+       l: () => eD,
+       n: () => yD
+     });
+     var kD = FD(1725),
+       sD = FD(7423);
+     const UD = "skyblock_hub";
```

#### 2. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L148-L149` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L17-L20) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L148-L149)

```diff
-     function hO(OO) {
-       return gO("(?=", OO, ")")
+     function xD() {
+       var DD;
+       const JD = (0, kD.d)();
+       return JD.gameNameWithVariation !== UD || null === JD.websocketUrl ? null : `${JD.websocketUrl} ${null!==(DD=JD.lobbyName)&&void 0!==DD?DD:""}`
```

#### 3. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L152-L153` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L35-L36) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L152-L153)

```diff
-     function VO(OO) {
-       return gO("(?:", OO, ")*")
+     function tD() {
+       pD.clear(), zD = null
```

#### 4. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L156-L157` → after: `L39-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L39-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L39-L70) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L156-L157)

```diff
-     function tO(OO) {
-       return gO("(?:", OO, ")?")
+     function eD(DD, JD, FD, kD) {
+       var UD, tD;
+       const eD = xD();
+       if (null === eD) return;
+       eD !== zD && (pD.clear(), zD = eD);
+       const yD = (0, sD.n)(DD, {}),
+         hD = "string" === typeof yD.opts ? yD.opts : null,
+         rD = "string" === typeof yD.top ? yD.top : null,
+         GD = JSON.stringify(null !== (UD = yD.around) && void 0 !== UD ? UD : null),
+         BD = function(DD) {
+           var JD;
+           const FD = null === (JD = (0, sD.n)(DD, null)) || void 0 === JD ? void 0 : JD.leaderboard;
+           return "string" === typeof FD ? FD : ""
+         }(hD),
+         LD = null !== (tD = dD.get(BD)) && void 0 !== tD ? tD : uD;
+       let SD = jD.get(LD);
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L161-L162` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L74-L75) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L161-L162)

```diff
-       for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
-       return yO.map((OO => QO(OO))).join("")
+       const DD = jD;
+       return jD = new Map, DD
```

#### 6. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L165-L171` → after: `L96-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L96-L103) · [Before (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L165-L171)

```diff
-     function wO() {
-       for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
-       const kO = function(OO) {
-         const yO = OO[OO.length - 1];
-         return "object" === typeof yO && yO.constructor === Object ? (OO.splice(OO.length - 1, 1), yO) : {}
-       }(yO);
-       return "(" + (kO.capture ? "" : "?:") + yO.map((OO => QO(OO))).join("|") + ")"
+     function zD(DD, JD, FD) {
+       if ("string" !== typeof DD) return JD;
+       try {
+         const FD = JSON.parse(DD);
+         return FD && "object" === typeof FD ? FD : JD
+       } catch (kD) {
+         return void 0 !== FD && console.error(`Couldn't parse ${FD}`, kD), JD
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L175` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L107) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L175)

```diff
-       return new RegExp(OO.toString() + "|").exec("").length - 1
+       return zD(DD, null, "a leaderboard's rows")
```

#### 8. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L180-L197` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L111-L115) · [Before (L180-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L180-L197)

```diff
-       let {
-         joinWith: EO
-       } = yO, kO = 0;
-       return OO.map((OO => {
-         kO += 1;
-         const yO = kO;
-         let EO = QO(OO),
-           LO = "";
-         for (; EO.length > 0;) {
-           const OO = DO.exec(EO);
-           if (!OO) {
-             LO += EO;
-             break
-           }
-           LO += EO.substring(0, OO.index), EO = EO.substring(OO.index + OO[0].length), "\\" === OO[0][0] && OO[1] ? LO += "\\" + String(Number(OO[1]) + yO) : (LO += OO[0], "(" === OO[0] && kO++)
-         }
- ... (2 more removed lines; see GitHub link above)
+       var FD, kD;
+       return null !== JD && void 0 !== JD ? JD : {
+         status: null !== (FD = DD.status) && void 0 !== FD ? FD : "loading",
+         entries: null !== (kD = DD.entries) && void 0 !== kD ? kD : []
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L336` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L119) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L336)

```diff
-       "." === OO.input[OO.index - 1] && yO.ignoreMatch()
+       return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? DD : JD
```

#### 10. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L340` → after: `L123-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L123-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L123-L136) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L340)

```diff
-       void 0 !== OO.className && (OO.scope = OO.className, delete OO.className)
+       const FD = eD(DD.size, 1);
+       let kD = eD(DD.width, eD(2.5 * FD, 2.5)),
+         sD = eD(DD.height, eD(3.75 * FD, 3.75));
+       Number.isFinite(UD * sD / kD) && Number.isFinite(xD * kD / sD) || (kD = 2.5, sD = 3.75);
+       const dD = sD / kD,
+         uD = Math.max(1, Math.min(UD, JD / dD));
+       return {
+         width: kD,
+         height: sD,
+         layoutWidth: Math.max(UD, xD / dD),
+         layoutHeight: Math.max(xD, UD * dD),
+         pixelWidth: Math.round(uD),
+         pixelHeight: Math.round(Math.max(1, Math.min(JD, uD * dD)))
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L343-L344` → after: `L139-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L139-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L139-L234) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L343-L344)

```diff
-     function YO(OO, yO) {
-       yO && OO.beginKeywords && (OO.ph = "\\b(" + OO.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", OO.__beforeBegin = NO, OO.keywords = OO.keywords || OO.beginKeywords, delete OO.beginKeywords, void 0 === OO.relevance && (OO.relevance = 0))
+     function hD(DD, JD, FD, xD, zD, jD) {
+       DD.setTransform(1, 0, 0, 1, 0, 0), DD.fillStyle = sD.F.defaultNameTagBackground, DD.fillRect(0, 0, JD, FD), DD.scale(JD / xD.layoutWidth, FD / xD.layoutHeight), DD.translate((xD.layoutWidth - UD) / 2, 0),
+         function(DD, JD, FD, UD) {
+           var xD, zD, jD, tD;
+           const {
+             top: eD,
+             around: yD,
+             showPlayerText: hD,
+             localPlayerDbId: BD
+           } = FD, {
+             whiteUiText: LD,
+             grayUiText: SD,
+             yellowUiText: fD
+           } = sD.F;
+           DD.textBaseline = "middle";
+           const nD = function(JD, FD, kD, sD, UD, xD) {
+ ... (80 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L348` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L238) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L348)

```diff
-       Array.isArray(OO.illegal) && (OO.illegal = wO(...OO.illegal))
+       return Array.isArray(DD) ? DD.slice(0, JD).filter((DD => DD && Number.isFinite(DD.rank) && Number.isFinite(DD.value))) : []
```

#### 13. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L352-L355` → after: `L242-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L242-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L242-L248) · [Before (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L352-L355)

```diff
-       if (OO.match) {
-         if (OO.ph || OO.end) throw new Error("begin & end are not supported with match");
-         OO.ph = OO.match, delete OO.match
-       }
+       const FD = [];
+       let kD = !1;
+       return DD.forEach(((sD, UD) => {
+         if (null !== JD && sD.value === JD.value) return void FD.push(JD.rank);
+         const xD = UD > 0 && sD.value === DD[UD - 1].value;
+         xD || (kD = 0 === UD && 1 !== sD.rank), FD.push(xD && !kD ? FD[UD - 1] : sD.rank)
+       })), FD
```

#### 14. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L357-L359` → after: `L250-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L250-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L250-L259) · [Before (L357-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L357-L359)

```diff
- 
-     function CO(OO, yO) {
-       void 0 === OO.relevance && (OO.relevance = 1)
+   },
+   41229: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => kD
+     });
+     const kD = {
+       Nametag: 1,
+       MultilineText: 2,
+       Board: 3,
+       Leaderboard: 4
```

#### 15. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L361-L381` → after: `L261-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L261-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L261-L272) · [Before (L361-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L361-L381)

```diff
-     const PO = (OO, yO) => {
-         if (!OO.beforeMatch) return;
-         if (OO.starts) throw new Error("beforeMatch cannot be used with starts");
-         const EO = Object.assign({}, OO);
-         Object.keys(OO).forEach((yO => {
-           delete OO[yO]
-         })), OO.keywords = EO.keywords, OO.ph = gO(EO.beforeMatch, hO(EO.ph)), OO.starts = {
-           relevance: 0,
-           contains: [Object.assign(EO, {
-             endsParent: !0
-           })]
-         }, OO.relevance = 0, delete EO.beforeMatch
-       },
-       rO = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];
- 
-     function WO(OO, yO) {
- ... (5 more removed lines; see GitHub link above)
+   },
+   41231: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => XD,
+       f: () => ND,
+       i: () => HD
+     });
+     var kD = FD(41328),
+       sD = FD(7420),
+       UD = FD(1633),
+       xD = FD(41240);
+     const dD = 32;
```

#### 16. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L383-L388` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L274-L275) · [Before (L383-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L383-L388)

```diff
-       function LO(OO, EO) {
-         yO && (EO = EO.map((OO => OO.toLowerCase()))), EO.forEach((function(yO) {
-           const EO = yO.split("|");
-           kO[EO[0]] = [OO, AO(EO[0], EO[1])]
-         }))
-       }
+     function uD(DD) {
+       return Array.from(DD).length
```

#### 17. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L391-L394` → after: `L278-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L278-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L278-L293) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L391-L394)

```diff
-     function AO(OO, yO) {
-       return yO ? Number(yO) : function(OO) {
-         return rO.includes(OO.toLowerCase())
-       }(OO) ? 0 : 1
+     function pD(DD) {
+       const JD = [""];
+       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         kD = "";
+       const sD = () => {
+         JD.push(""), FD = 0, kD = ""
+       };
+       for (const UD of DD.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
+         if (/^\r?\n$/.test(UD)) sD();
+         else if (/^\s+$/.test(UD)) kD += UD;
+       else if (UD.length > 0) {
+         const DD = Array.from(UD);
+         FD > 0 && FD + kD.length + DD.length > dD && sD(), JD[JD.length - 1] += kD, FD += kD.length, kD = "";
+         for (const kD of DD) FD >= dD && sD(), JD[JD.length - 1] += kD, FD++
+       }
+       return JD[JD.length - 1] += kD, JD
```

#### 18. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L396-L407` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L295) · [Before (L396-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L396-L407)

```diff
-     const eO = {},
-       SO = OO => {
-         console.error(OO)
-       },
-       MO = function(OO) {
-         for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
-         console.log(`WARN: ${OO}`, ...EO)
-       },
-       Oy = (OO, yO) => {
-         eO[`${OO}/${yO}`] || (console.log(`Deprecated as of ${OO}. ${yO}`), eO[`${OO}/${yO}`] = !0)
-       },
-       yy = new Error;
+     var zD = FD(41248);
```

#### 19. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L410-L436` → after: `L298-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L298-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L298-L338) · [Before (L410-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L410-L436)

```diff
-       let {
-         key: kO
-       } = EO, LO = 0;
-       const zO = OO[kO],
-         nO = {},
-         dO = {};
-       for (let BO = 1; BO <= yO.length; BO++) dO[BO + LO] = zO[BO], nO[BO + LO] = !0, LO += bO(yO[BO - 1]);
-       OO[kO] = dO, OO[kO]._emit = nO, OO[kO]._multi = !0
-     }
- 
-     function ky(OO) {
-       ! function(OO) {
-         OO.scope && "object" === typeof OO.scope && null !== OO.scope && (OO.beginScope = OO.scope, delete OO.scope)
-       }(OO), "string" === typeof OO.beginScope && (OO.beginScope = {
-           _wrap: OO.beginScope
-         }), "string" === typeof OO.endScope && (OO.endScope = {
- ... (11 more removed lines; see GitHub link above)
+       const kD = "object" === typeof DD && null !== DD ? DD : {},
+         sD = function(DD, JD, FD) {
+           if (!Array.isArray(DD) || 0 === DD.length) return [];
+           const kD = [{
+             width: 0,
+             height: 0,
+             y: 0,
+             items: []
+           }];
+           for (const UD of (0, zD.i)(DD, zD.d.DEFAULT_FONT_SIZE, FD)) {
+             if ("text" !== UD.kind) {
+               kD[kD.length - 1].items.push({
+                 content: UD,
+                 chars: 1,
+                 size: {
+                   x: 0,
+ ... (25 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L438-L447` → after: `L340-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L340-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L340-L350) · [Before (L438-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L438-L447)

```diff
-         }(OO),
-         function(OO) {
-           if (Array.isArray(OO.end)) {
-             if (OO.skip || OO.excludeEnd || OO.returnEnd) throw SO("skip, excludeEnd, returnEnd not compatible with endScope: {}"), yy;
-             if ("object" !== typeof OO.endScope || null === OO.endScope) throw SO("endScope must be object"), yy;
-             Ey(OO, OO.end, {
-               key: "endScope"
-             }), OO.end = UO(OO.end, {
-               joinWith: ""
-             })
+           let sD = zD.d.VERTICAL_PADDING / 2;
+           for (const UD of kD) {
+             if (0 === UD.items.length) continue;
+             const {
+               width: DD,
+               height: kD,
+               sizes: xD
+             } = (0, zD.f)(UD.items.map((DD => DD.content)), JD, FD);
+             UD.items.forEach(((DD, JD) => {
+               DD.size = xD[JD]
+             })), UD.width = DD, UD.height = kD, UD.y = sD, sD += kD + zD.d.LINE_SPACING
```

#### 21. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L449-L509` → after: `L352-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L352-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L352-L381) · [Before (L449-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L449-L509)

```diff
-         }(OO)
-     }
- 
-     function Ly(OO) {
-       function yO(yO, EO) {
-         return new RegExp(QO(yO), "m" + (OO.case_insensitive ? "i" : "") + (OO.unicodeRegex ? "u" : "") + (EO ? "g" : ""))
-       }
-       class EO {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
-         }
-         addRule(OO, yO) {
-           yO.position = this.position++, this.matchIndexes[this.matchAt] = yO, this.regexes.push([yO, OO]), this.matchAt += bO(OO) + 1
-         }
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
- ... (45 more removed lines; see GitHub link above)
+           return kD
+         }(kD.content, JD, FD);
+       let UD = 0,
+         xD = zD.d.VERTICAL_PADDING,
+         dD = 0;
+       for (const uD of sD) {
+         UD = Math.max(UD, uD.width + 2 * zD.d.HORIZONTAL_PADDING), xD += uD.height + zD.d.LINE_SPACING;
+         for (const DD of uD.items) dD += DD.chars
+       }
+       const jD = "string" === typeof kD.backgroundColor ? kD.backgroundColor : "#22283b";
+       return {
+         width: UD,
+         height: xD,
+         chars: dD,
+         draw: (DD, JD) => {
+           const kD = [];
+ ... (14 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L550-L555` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L389-L390) · [Before (L550-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L550-L555)

```diff
-       return !!OO && (OO.endsWithParent || zy(OO.starts))
-     }
-     class ny extends Error {
-       constructor(OO, yO) {
-         super(OO), this.name = "HTMLInjectionError", this.html = yO
-       }
+       const JD = /(\d*\.?\d+)px/.exec(DD);
+       return JD ? Number(JD[1]) : null
```

#### 23. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L582-L592` → after: `L393-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L393-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L393-L410) · [Before (L582-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L582-L592)

```diff
-         function bO(OO) {
-           return QO.noHighlightRe.test(OO)
-         }
- 
-         function DO(OO, yO, EO) {
-           let kO = "",
-             LO = "";
-           "object" === typeof yO ? (kO = OO, EO = yO.ignoreIllegals, LO = yO.language) : (Oy("10.7.0", "highlight(lang, code, ...args) has been deprecated."), Oy("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), LO … [truncated]
-           const zO = {
-             code: kO,
-             language: LO
+     function hD(DD) {
+       return DD.split(/[\s,]+/).pop()
+     }
+     let rD = !1;
+     const GD = {
+         debug: !1,
+         align: "center",
+         vAlign: "middle",
+         fontSize: 14,
+         fontWeight: "",
+         fontStyle: "",
+         fontVariant: "",
+         font: "Arial",
+         lineHeight: null,
+         justify: !1,
+         drawText: function(DD, JD, kD, sD, UD, xD) {
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L594-L652` → after: `L412-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L412-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L412-L425) · [Before (L594-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L594-L652)

```diff
-           vO("before:highlight", zO);
-           const nO = zO.result ? zO.result : UO(zO.language, zO.code, EO);
-           return nO.code = zO.code, vO("after:highlight", nO), nO
-         }
- 
-         function UO(OO, yO, LO, zO) {
-           const BO = Object.create(null);
- 
-           function HO() {
-             if (!vO.keywords) return void pO.addText(mO);
-             let OO = 0;
-             vO.keywordPatternRe.lastIndex = 0;
-             let yO = vO.keywordPatternRe.exec(mO),
-               EO = "";
-             for (; yO;) {
-               EO += mO.substring(OO, yO.index);
- ... (43 more removed lines; see GitHub link above)
+           const {
+             fontStyle: dD,
+             fontVariant: uD,
+             fontWeight: pD,
+             fontSize: zD,
+             font: jD
+           } = this, tD = [dD, uD, pD, `${zD}px`, jD].filter(Boolean).join(" "), eD = [
+             [pD, `${zD}px`, hD(jD)].filter(Boolean).join(" "), `${zD}px sans-serif`
+           ], GD = DD.font, BD = function(DD, JD, FD) {
+             for (const kD of JD) {
+               DD.font = kD;
+               const JD = yD(DD.font),
+                 sD = hD(kD);
+               if (null !== JD && Math.abs(JD - FD) <= .5 && DD.font.toLowerCase().includes(sD.toLowerCase())) return kD
```

#### 25. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L654-L676` → after: `L427-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L427-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L427-L447) · [Before (L654-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L654-L676)

```diff
-           }
- 
-           function gO(OO, yO) {
-             return OO.scope && "string" === typeof OO.scope && pO.openNode(FO.classNameAliases[OO.scope] || OO.scope), OO.beginScope && (OO.beginScope._wrap ? (VO(mO, FO.classNameAliases[OO.beginScope._wrap] || OO.beginScope._wrap), mO = "") : OO.beginScope._multi && (tO(OO.begin … [truncated]
-               parent: {
-                 value: vO
-               }
-             }), vO
-           }
- 
-           function wO(OO, yO, kO) {
-             let LO = function(OO, yO) {
-               const EO = OO && OO.exec(yO);
-               return EO && 0 === EO.index
-             }(OO.endRe, kO);
-             if (LO) {
- ... (7 more removed lines; see GitHub link above)
+             return null
+           }(DD, [tD, ...eD], zD);
+           BD !== tD && function(DD, JD, kD) {
+             rD || (rD = !0, Promise.resolve().then((() => FD(1585))).then((FD => {
+               let {
+                 zB: sD
+               } = FD;
+               sD(new Error("A canvas didn't take canvasTxt's font"), {
+                 font: DD,
+                 ej: JD,
+                 drawnWith: null !== kD && void 0 !== kD ? kD : "the kept font, scaled"
+               })
+             })).catch((() => {})))
+           }(tD, GD, BD);
+           const LD = yD(DD.font);
+           if (null === BD && null !== LD && LD > 0) {
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L681-L731` → after: `L453-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L453-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L453-L461) · [Before (L681-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L681-L731)

```diff
- 
-           function bO(OO) {
-             return 0 === vO.matcher.regexIndex ? (mO += OO[0], 1) : (iO = !0, 0)
-           }
- 
-           function DO(OO) {
-             const EO = OO[0],
-               kO = yO.substring(OO.index),
-               LO = wO(vO, OO, kO);
-             if (!LO) return Hy;
-             const zO = vO;
-             vO.endScope && vO.endScope._wrap ? (hO(), VO(EO, vO.endScope._wrap)) : vO.endScope && vO.endScope._multi ? (hO(), tO(vO.endScope, OO)) : zO.skip ? mO += EO : (zO.returnEnd || zO.excludeEnd || (mO += EO), hO(), zO.excludeEnd && (mO = EO));
-             do {
-               vO.scope && pO.closeNode(), vO.skip || vO.subLanguage || (jO += vO.relevance), vO = vO.parent
-             } while (vO !== LO.parent);
-             return LO.starts && gO(LO.starts, OO), zO.returnEnd ? 0 : EO.length
- ... (35 more removed lines; see GitHub link above)
+           return this.drawLines(DD, JD, kD, sD, UD, xD, zD)
+         },
+         drawLines: function(DD, JD, FD, kD, sD, UD, xD) {
+           const dD = FD + sD,
+             uD = kD + UD;
+           let pD, zD = kD + UD / 2 + xD / 2;
+           "right" === this.align ? (pD = dD, DD.textAlign = "right") : "left" === this.align ? (pD = FD, DD.textAlign = "left") : (pD = FD + sD / 2, DD.textAlign = "center");
+           for (const eD of JD) {
+             DD.measureText(eD).width >= sD && (JD = JD.replace(eD, ""))
```

#### 27. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L733-L751` → after: `L463-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L463-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L463-L469) · [Before (L733-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L733-L751)

```diff
-           const FO = fO(OO);
-           if (!FO) throw SO(dO.replace("{}", OO)), new Error('Unknown language: "' + OO + '"');
-           const GO = Ly(FO);
-           let ZO = "",
-             vO = zO || GO;
-           const JO = {},
-             pO = new QO.__emitter(QO);
-           ! function() {
-             const OO = [];
-             for (let yO = vO; yO !== FO; yO = yO.parent) yO.scope && OO.unshift(yO.scope);
-             OO.forEach((OO => pO.openNode(OO)))
-           }();
-           let mO = "",
-             jO = 0,
-             sO = 0,
-             oO = 0,
- ... (3 more removed lines; see GitHub link above)
+           JD = (0, eD.R)(JD);
+           const jD = [],
+             tD = JD.split("\n"),
+             yD = this.justify ? DD.measureText("\u200a").width : 0;
+           tD.forEach((JD => {
+             let FD = DD.measureText(JD).width;
+             if (FD <= sD) jD.push(JD);
```

#### 28. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L753-L758` → after: `L471-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L471-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L471-L483) · [Before (L753-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L753-L758)

```diff
-               for (vO.matcher.considerAll();;) {
-                 oO++, iO ? iO = !1 : vO.matcher.considerAll(), vO.matcher.lastIndex = sO;
-                 const OO = vO.matcher.exec(yO);
-                 if (!OO) break;
-                 const EO = cO(yO.substring(sO, OO.index), OO);
-                 sO = OO.index + EO
+               let kD = JD;
+               const UD = sD;
+               let xD, dD, uD;
+               for (FD = DD.measureText(kD).width; FD > UD;) {
+                 for (xD = 0, dD = 0, uD = ""; dD < UD;) xD++, uD = kD.substr(0, xD), dD = DD.measureText(uD).width;
+                 xD--, uD = uD.substr(0, xD);
+                 const JD = xD;
+                 if (" " !== kD.substr(xD, 1)) {
+                   for (;
+                     " " !== kD.substr(xD, 1) && 0 !== xD;) xD--;
+                   0 === xD && (xD = JD), uD = kD.substr(0, xD)
+                 }
+                 uD = this.justify ? this.justifyLine(DD, uD, yD, "\u200a", sD) : uD, kD = kD.substr(xD), FD = DD.measureText(kD).width, jD.push(uD)
```

#### 29. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L760-L768` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L485) · [Before (L760-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L760-L768)

```diff
-               cO(yO.substring(sO))
-             }
-             return pO.finalize(), ZO = pO.toHTML(), {
-               language: OO,
-               value: ZO,
-               relevance: jO,
-               illegal: !1,
-               _emitter: pO,
-               _top: vO
+               FD > 0 && jD.push(kD)
```

#### 30. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L770-L794` → after: `L487-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L487-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L487-L496) · [Before (L770-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L770-L794)

```diff
-           } catch (lO) {
-             if (lO.message && lO.message.includes("Illegal")) return {
-               language: OO,
-               value: dy(yO),
-               illegal: !0,
-               relevance: 0,
-               _illegalBy: {
-                 message: lO.message,
-                 index: sO,
-                 context: yO.slice(sO - 100, sO + 100),
-                 mode: lO.mode,
-                 resultSoFar: ZO
-               },
-               _emitter: pO
-             };
-             if (nO) return {
- ... (9 more removed lines; see GitHub link above)
+           }));
+           const hD = this.lineHeight ? this.lineHeight : this.getTextHeight(DD, JD),
+             rD = hD * (jD.length - 1),
+             GD = rD / 2;
+           let BD = kD;
+           "top" === this.vAlign ? zD = kD + xD : "bottom" === this.vAlign ? (zD = uD - rD, BD = uD) : (BD = kD + UD / 2, zD -= GD), jD.forEach((JD => {
+             JD = JD.trim(), DD.fillText(JD, pD, zD), zD += hD
+           })), this.debug && (DD.lineWidth = 3, DD.strokeStyle = "#00909e", DD.strokeRect(FD, kD, sD, UD), DD.lineWidth = 2, DD.strokeStyle = "#f6d743", DD.beginPath(), DD.moveTo(pD, kD), DD.lineTo(pD, uD), DD.stroke(), DD.strokeStyle = "#ff6363", DD.beginPath(), DD.moveTo(FD, BD … [truncated]
+           return {
+             height: rD + hD
```

#### 31. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L798-L822` → after: `L549-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L549-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L549-L570) · [Before (L798-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L798-L822)

```diff
-         function RO(OO, yO) {
-           yO = yO || QO.languages || Object.keys(kO);
-           const EO = function(OO) {
-               const yO = {
-                 value: dy(OO),
-                 illegal: !1,
-                 relevance: 0,
-                 _top: BO,
-                 _emitter: new QO.__emitter(QO)
-               };
-               return yO._emitter.addText(OO), yO
-             }(OO),
-             LO = yO.filter(fO).filter(ZO).map((yO => UO(yO, OO, !1)));
-           LO.unshift(EO);
-           const zO = LO.sort(((OO, yO) => {
-               if (OO.relevance !== yO.relevance) return yO.relevance - OO.relevance;
- ... (9 more removed lines; see GitHub link above)
+     function ND(DD, JD) {
+       const FD = MD.encode(JSON.stringify(JD)),
+         kD = new Uint8Array(FD.length + 1);
+       return kD[0] = DD, kD.set(FD, 1), kD
+     }
+     const aD = {
+         name: "Ag",
+         info: null,
+         colour: "default",
+         ranks: [],
+         effects: [],
+         health: .5,
+         Dp: null,
+         hideNameSeed: null
+       },
+       RD = [ND(ID.b.Nametag, aD), ND(ID.b.Nametag, {
+ ... (6 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L825-L843` → after: `L586-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L586-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L586-L631) · [Before (L825-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L825-L843)

```diff
-         function KO(OO) {
-           let yO = null;
-           const EO = function(OO) {
-             let yO = OO.className + " ";
-             yO += OO.parentNode ? OO.parentNode.className : "";
-             const EO = QO.languageDetectRe.exec(yO);
-             if (EO) {
-               const yO = fO(EO[1]);
-               return yO || (MO(dO.replace("{}", EO[1])), MO("Falling back to no-highlight mode for this block.", OO)), yO ? EO[1] : "no-highlight"
-             }
-             return yO.split(/\s+/).find((OO => bO(OO) || fO(OO)))
-           }(OO);
-           if (bO(EO)) return;
-           if (vO("before:highlightElement", {
-               el: OO,
-               language: EO
- ... (3 more removed lines; see GitHub link above)
+     function HD(DD) {
+       qD.k.load().then((() => {
+         if (DD()) return;
+         const JD = "undefined" === typeof document ? (0, xD.f)(1, 1, {
+           willReadFrequently: !0
+         }) : document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         });
+         var FD;
+         JD && (FD = JD.canvas, RD.map((DD => XD(DD, FD))))
+       }))
+     }
+     let oD = qD.v;
+ 
+     function gD() {
+       KD.clear(), ED.clear()
+ ... (30 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L846-L866` → after: `L656-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L656-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L656-L665) · [Before (L846-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L846-L866)

```diff
-           const kO = yO.textContent,
-             zO = EO ? DO(kO, {
-               language: EO,
-               ignoreIllegals: !0
-             }) : RO(kO);
-           OO.innerHTML = zO.value, OO.dataset.highlighted = "yes",
-             function(OO, yO, EO) {
-               const kO = yO && LO[yO] || EO;
-               OO.classList.add("hljs"), OO.classList.add(`language-${kO}`)
-             }(OO, EO, zO.language), OO.result = {
-               language: zO.language,
-               re: zO.relevance,
-               relevance: zO.relevance
-             }, zO.secondBest && (OO.secondBest = {
-               language: zO.secondBest.language,
-               relevance: zO.secondBest.relevance
- ... (5 more removed lines; see GitHub link above)
+         dD || (uD = (0, kD.r)(uD, jD, UD, xD), eD = (0, kD.z)(UD, xD), yD = Math.min(BD, LD / Math.max(eD.width, eD.height)));
+         const hD = Math.round(yD * eD.width),
+           rD = Math.round(yD * eD.height),
+           fD = yD / BD;
+         return {
+           width: hD,
+           height: rD,
+           draw: DD => {
+             GD.fontSize = tD * fD, GD.fontWeight = "bold", GD.font = "'Jetbrains Mono', monospace", GD.drawText(DD, uD, 0, (-10 - 7 * jD) * fD, hD, rD)
+           }
```

#### 34. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L868-L874` → after: `L667-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L667-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L667-L687) · [Before (L868-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L868-L874)

```diff
-         let cO = !1;
- 
-         function FO() {
-           if ("loading" === document.readyState) return cO || window.addEventListener("DOMContentLoaded", (function() {
-             FO()
-           }), !1), void(cO = !0);
-           document.querySelectorAll(QO.cssSelector).forEach(KO)
+       }(JSON.parse(JD), iD);
+       if (DD === ID.b.Leaderboard) return function(DD, JD, FD) {
+         var kD;
+         const sD = (0, fD.n)(DD.opts, nD),
+           UD = (0, fD.g)(sD, FD),
+           xD = {
+             top: (0, fD.j)(sD, (0, fD.r)(DD.top)),
+             around: null !== (kD = DD.around) && void 0 !== kD ? kD : null,
+             showPlayerText: JD.canSeePlayerWrittenText,
+             localPlayerDbId: JD.localPlayerDbId
+           };
+         return {
+           width: UD.pixelWidth,
+           height: UD.pixelHeight,
+           draw: DD => {
+             const {
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L877-L879` → after: `L693-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L693-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L693-L696) · [Before (L877-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L877-L879)

```diff
-         function fO(OO) {
-           return OO = (OO || "").toLowerCase(), kO[OO] || kO[LO[OO]]
-         }
+     function OD(DD, JD) {
+       YD < ZD && (YD++, console.warn(`[bloxd-wasm-client] ${DD}`, JD))
+     }
+     const QD = 2 ** Math.floor(Math.log2(cD));
```

#### 36. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L881-L887` → after: `L698-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L698-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L698-L715) · [Before (L881-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L881-L887)

```diff
-         function GO(OO, yO) {
-           let {
-             languageName: EO
-           } = yO;
-           "string" === typeof OO && (OO = [OO]), OO.forEach((OO => {
-             LO[OO.toLowerCase()] = EO
-           }))
+     function XD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       try {
+         if (DD.length < 2) return [0, 0];
+         const uD = (0, xD.c)(JD);
+         if (!uD) return [0, 0];
+         const pD = oD();
+         pD !== mD && (mD = pD, gD());
+         const [zD] = DD, jD = TD.decode(DD.subarray(1));
+         zD !== ID.b.Board && zD !== ID.b.Leaderboard || (iD.boardDrawn(jD, zD === ID.b.Leaderboard), iD.canSeePlayerWrittenText && iD.glyphsShown(jD));
+         const tD = zD === ID.b.Leaderboard && (0, UD.n)("boards") ? performance.now() : null;
+         let eD;
+         uD.save();
+         try {
+           eD = lD(zD, jD, uD)
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L889-L892` → after: `L717-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L717-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L717-L735) · [Before (L889-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L889-L892)

```diff
- 
-         function ZO(OO) {
-           const yO = fO(OO);
-           return yO && !yO.disableAutodetect
+         if (null === eD || !(eD.width > 0 && eD.height > 0)) return [0, 0];
+         const yD = Math.min(1, cD / eD.width, cD / eD.height),
+           hD = DD => kD ? function(DD) {
+             const JD = 2 ** Math.ceil(Math.log2(DD));
+             return Math.min(QD, JD - DD > DD - JD / 2 ? JD / 2 : JD)
+           }(DD) : Math.min(cD, Math.ceil(DD * yD)),
+           [rD, GD] = [hD(eD.width), hD(eD.height)];
+         ! function(DD, JD, FD, kD, sD) {
+           const UD = Math.max(DD.width, FD),
+             xD = Math.max(DD.height, kD),
+             dD = sD || UD * xD > Math.max(VD * FD * kD, bD),
+             [uD, pD] = dD ? [FD, kD] : [UD, xD];
+           uD === DD.width && pD === DD.height ? JD.clearRect(0, 0, uD, pD) : (DD.width = uD, DD.height = pD)
+         }(JD, uD, rD, GD, FD), uD.save();
+         try {
+           const [DD, JD] = kD ? [rD / eD.width, GD / eD.height] : [yD, yD];
+ ... (3 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L894-L899` → after: `L737-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L737-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L737-L740) · [Before (L894-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L894-L899)

```diff
- 
-         function vO(OO, yO) {
-           const EO = OO;
-           zO.forEach((function(OO) {
-             OO[EO] && OO[EO](yO)
-           }))
+         if (null !== tD) try {
+           (0, sD.l)(jD, rD, GD, performance.now() - tD)
+         } catch (dD) {
+           OD("could not count a leaderboard raster", dD)
```

#### 39. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L901-L978` → after: `L742-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L742-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L742-L750) · [Before (L901-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L901-L978)

```diff
-         Object.assign(OO, {
-           highlight: DO,
-           highlightAuto: RO,
-           highlightAll: FO,
-           highlightElement: KO,
-           highlightBlock: function(OO) {
-             return Oy("10.7.0", "highlightBlock will be removed entirely in v12.0"), Oy("10.7.0", "Please use highlightElement now."), KO(OO)
-           },
-           configure: function(OO) {
-             QO = By(QO, OO)
-           },
-           initHighlighting: () => {
-             FO(), Oy("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
-           },
-           initHighlightingOnLoad: function() {
-             FO(), Oy("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
- ... (62 more removed lines; see GitHub link above)
+         return [rD, GD]
+       } catch (dD) {
+         OD("could not raster a text plane", dD);
+         try {
+           JD.width = 1
+         } catch {}
+         return [0, 0]
+       }
+     }
```

#### 40. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L980` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L752) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L980)

```diff
-   7193: (OO, yO, EO) => {
+   41328: (DD, JD, FD) => {
```

#### 41. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L982` → after: `L754-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L754-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L754-L767) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L982)

```diff
-       b: () => hO
+       B: () => jD,
+       F: () => LD,
+       J: () => GD,
+       L: () => BD,
+       P: () => fD,
+       b: () => sD,
+       e: () => yD,
+       g: () => xD,
+       k: () => hD,
+       o: () => SD,
+       r: () => tD,
+       v: () => nD,
+       w: () => UD,
+       z: () => zD
```

#### 42. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L984-L991` → after: `L769-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L769-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L769-L785) · [Before (L984-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L984-L991)

```diff
-     const kO = "[A-Za-z$_][0-9A-Za-z$_]*",
-       LO = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugge … [truncated]
-       zO = ["true", "false", "null", "undefined", "NaN", "Infinity"],
-       nO = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigU … [truncated]
-       dO = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
-       BO = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
-       HO = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
-       QO = [].concat(BO, nO, dO);
+     var kD = FD(2673);
+     const sD = [{
+       numLines: 7,
+       charsPerLine: 16,
+       uiFontSize: 3.3,
+       ingameFontSize: 25
+     }, {
+       numLines: 5,
+       charsPerLine: 11,
+       uiFontSize: 4.6,
+       ingameFontSize: 36
+     }, {
+       numLines: 3,
+       charsPerLine: 7,
+       uiFontSize: 7.5,
+       ingameFontSize: 58
+ ... (1 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L994-L1217` → after: `L788-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L788-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L788-L802) · [Before (L994-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L994-L1217)

```diff
-       const yO = OO.regex,
-         EO = kO,
-         hO = "<>",
-         VO = "</>",
-         tO = {
-           ph: /<[A-Za-z0-9\\._:-]+/,
-           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
-           isTrulyOpeningTag: (OO, yO) => {
-             const EO = OO[0].length + OO.index,
-               kO = OO.input[EO];
-             if ("<" === kO || "," === kO) return void yO.ignoreMatch();
-             let LO;
-             ">" === kO && (((OO, yO) => {
-               let {
-                 after: EO
-               } = yO;
- ... (208 more removed lines; see GitHub link above)
+       return (0, kD.r)(DD.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+     }
+ 
+     function xD(DD, JD) {
+       const {
+         numLines: FD,
+         charsPerLine: kD
+       } = sD[JD];
+       return qD(DD, FD, kD, !1)
+     }
+     const dD = 7 / 8,
+       uD = .25,
+       pD = 8;
+ 
+     function zD(DD, JD) {
```

#### 44. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1219-L1322` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L804-L805) · [Before (L1219-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L1219-L1322)

```diff
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: gO,
-         exports: {
-           PARAMS_CONTAINS: JO,
-           CLASS_REFERENCE: jO
-         },
-         illegal: /#(?![$_A-z])/,
-         contains: [OO.SHEBANG({
-           label: "shebang",
-           binary: "node",
-           relevance: 5
-         }), {
-           label: "use_strict",
-           className: "meta",
-           relevance: 10,
- ... (88 more removed lines; see GitHub link above)
+         width: Math.min(DD, pD) - 2 * uD,
+         height: Math.min(JD, pD) - 2 * uD
```

#### 45. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1339-L1563` → after: `L809-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L809-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L809-L814) · [Before (L1339-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L1339-L1563)

```diff
-     function hO(OO) {
-       const yO = OO.regex,
-         EO = kO,
-         hO = "<>",
-         VO = "</>",
-         tO = {
-           ph: /<[A-Za-z0-9\\._:-]+/,
-           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
-           isTrulyOpeningTag: (OO, yO) => {
-             const EO = OO[0].length + OO.index,
-               kO = OO.input[EO];
-             if ("<" === kO || "," === kO) return void yO.ignoreMatch();
-             let LO;
-             ">" === kO && (((OO, yO) => {
-               let {
-                 after: EO
- ... (209 more removed lines; see GitHub link above)
+     function jD(DD, JD, FD) {
+       const kD = zD(DD, JD),
+         {
+           numLines: UD,
+           charsPerLine: xD
+         } = sD[FD];
```

#### 46. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1565-L1668` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L816-L817) · [Before (L1565-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L1565-L1668)

```diff
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: gO,
-         exports: {
-           PARAMS_CONTAINS: JO,
-           CLASS_REFERENCE: jO
-         },
-         illegal: /#(?![$_A-z])/,
-         contains: [OO.SHEBANG({
-           label: "shebang",
-           binary: "node",
-           relevance: 5
-         }), {
-           label: "use_strict",
-           className: "meta",
-           relevance: 10,
- ... (88 more removed lines; see GitHub link above)
+         numLines: Math.max(1, Math.floor(UD / dD * kD.height)),
+         charsPerLine: Math.max(1, Math.floor(xD * kD.width))
```

#### 47. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1673-L1723` → after: `L838-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L838-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/110.js#L838-L886) · [Before (L1673-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/110.js#L1673-L1723)

```diff
-       const yO = OO.regex,
-         EO = hO(OO),
-         nO = kO,
-         dO = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
-         BO = {
-           ph: [/namespace/, /\s+/, OO.IDENT_RE],
-           beginScope: {
-             1: "keyword",
-             3: "title.class"
-           }
-         },
-         VO = {
-           beginKeywords: "interface",
-           end: /\{/,
-           excludeEnd: !0,
-           keywords: {
- ... (35 more removed lines; see GitHub link above)
+       return DD.slice(0, yD)
+     }
+     const rD = 512e3,
+       GD = 64,
+       BD = rD;
+ 
+     function LD(DD) {
+       const JD = Math.max(0, BD - DD);
+       return Math.min(rD, JD)
+     }
+ 
+     function SD(DD, JD) {
+       return DD.slice(0, LD(JD))
+     }
+     const fD = {
+       book: {
+ ... (33 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/111.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/111.js#L4-L6)

```diff
-   7210: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => wO
+   7430: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       reportCarriedGlLossWait: () => sD
```

#### 2. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L8-L17` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/111.js#L8) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/111.js#L8-L17)

```diff
-     const kO = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       LO = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       zO = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       nO = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       dO = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       BO = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var HO = EO(7214),
-       QO = EO(7220);
-     const hO = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       VO = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+     var kD = FD(6637);
```

#### 3. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L20` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/111.js#L11-L15) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/111.js#L20)

```diff
-       return OO.split("\n").filter((OO => OO.startsWith("## "))).map((OO => OO.replace(/^## (.+)$/gm, "$1").trim()))
+       try {
+         (0, kD.e)(DD.message, DD.code, void 0, {}, {})
+       } catch (JD) {
+         console.warn("Couldn't report the last page's WebGL context wait", JD)
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112];
+ export const ids = [112, 129];
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L9` → after: `L4-L8182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4-L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/112.js#L4-L8182) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/112.js#L4-L9)

```diff
-   7214: OO => {
-     OO.exports = '# Block Names (1591 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
-   }
- };
- Object.freeze(modules);
- for (const OO in modules) Object.freeze(modules[OO]);
+     7432: (DD, JD, FD) => {
+         FD.r(JD), FD.d(JD, {
+           default: () => xd
+         });
+         var kD = FD(66),
+           sD = FD(1319),
+           UD = FD.n(sD),
+           xD = FD(1948),
+           dD = FD(1952),
+           uD = FD(18),
+           pD = FD(84),
+           zD = FD(7440),
+           jD = FD(7455),
+           tD = FD(7458),
+           eD = FD(5199),
+           yD = FD(1349);
+ ... (8163 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L5` → after: `L4-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L4-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/113.js#L4-L1724) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/113.js#L4-L5)

```diff
-   7220: OO => {
-     OO.exports = "# Item Names (1571 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   7448: DD => {
+     function JD(DD) {
+       return DD instanceof Map ? DD.clear = DD.delete = DD.set = function() {
+         throw new Error("map is read-only")
+       } : DD instanceof Set && (DD.add = DD.clear = DD.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(DD), Object.getOwnPropertyNames(DD).forEach((FD => {
+         const kD = DD[FD],
+           sD = typeof kD;
+         "object" !== sD && "function" !== sD || Object.isFrozen(kD) || JD(kD)
+       })), DD
+     }
+     class FD {
+       constructor(DD) {
+         void 0 === DD.data && (DD.data = {}), this.data = DD.data, this.isMatchIgnored = !1
+       }
+ ... (1705 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L2)

```diff
- export const ids = [114, 709];
+ export const ids = [114];
```

#### 2. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L4)

```diff
-   54767: (OO, yO, EO) => {
+   7461: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L6-L15771` → after: `L6-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L6-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L6-L17) · [Before (L6-L15771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L6-L15771)

```diff
-       d: () => tO,
-       g: () => VO,
-       i: () => hO,
-       l: () => HO,
-       p: () => nO,
-       t: () => QO,
-       w: () => dO
-     });
-     var kO = EO(58),
-       LO = EO(54727),
-       zO = EO(54732);
-     const nO = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new LO.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (OO => {
-           this.setStatus(OO)
-         }), (() => {
- ... (15750 more removed lines; see GitHub link above)
+       e: () => hD
+     });
+     const kD = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       sD = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       UD = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       xD = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       dD = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       uD = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var pD = FD(7469),
+       zD = FD(7478);
+     const jD = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       tD = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15773-L15810` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L19-L20) · [Before (L15773-L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L15773-L15810)

```diff
-   function cO(OO, yO, EO, nO) {
-     var HO, hO, VO, tO;
-     let {
-       hasWorldCodeFiles: wO,
-       hasLookedUp: bO,
-       movesToWorldCode: DO,
-       listedPrefabs: RO,
-       guidesToPrefabs: cO,
-       callStyle: FO = (0, dO.y)(EO),
-       fencesCalls: fO = !1,
-       entryPath: GO = "index.js"
-     } = nO;
-     const ZO = yO ? zO.e : GO,
-       vO = yO ? `${zO.k}index.js` : ZO,
-       JO = (OO, yO) => (0, dO.l)(EO, OO, yO),
-       pO = yO => OO.some((OO => OO.name === yO)),
- ... (22 more removed lines; see GitHub link above)
+     function eD(DD) {
+       return DD.split("\n").filter((DD => DD.startsWith("## "))).map((DD => DD.replace(/^## (.+)$/gm, "$1").trim()))
```

#### 5. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15845-L15863` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L23-L24) · [Before (L15845-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L15845-L15863)

```diff
-   function JO(OO) {
-     var yO, EO, kO;
-     return {
-       codeBlock: !0 === OO.codeBlock,
-       hasCode: "" !== (null !== (yO = OO.files[null !== (EO = OO.activePath) && void 0 !== EO ? EO : ""]) && void 0 !== yO ? yO : "").trim(),
-       hasBigFile: Object.values(OO.files).some((OO => OO.length > gO)),
-       wantsExport: (0, dO.v)(OO.request),
-       canAsk: !0 === OO.canAsk,
-       canRemember: !0 === (null === (kO = OO.about) || void 0 === kO ? void 0 : kO.canRemember),
-       isBigRequest: (0, nO.b)(OO.request),
-       canLookUp: !0 === OO.canLookUp,
-       hasOtherFiles: Object.keys(OO.files).length > 1,
-       hasErrors: OO.errors.length > 0,
-       canChangeWorldCode: !0 === OO.canChangeWorldCode,
-       hasWorldCodeFiles: Object.keys(OO.files).some(zO.g),
-       addsToEntryFile: !0 === OO.addsToEntryFile,
- ... (3 more removed lines; see GitHub link above)
+     function yD(DD) {
+       return DD.split("\n").map(((DD, JD) => 0 === JD ? DD.trim() : DD.trim().replace(/^# ?/gm, " "))).join("\n\n")
```

#### 6. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L15865-L16178` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L26-L29) · [Before (L15865-L16178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L15865-L16178)

```diff
-   }
- 
-   function pO(OO) {
-     var yO;
-     return null !== (yO = OO.prefabs) && void 0 !== yO ? yO : HO.d
-   }
- 
-   function mO(OO, yO) {
-     return "deepseek" === yO ? (0, dO.g)(!0 === OO.codeBlock) : (0, dO.u)(JO(OO))
-   }
- 
-   function jO(OO, yO) {
-     var EO, kO;
-     const LO = JO(OO),
-       zO = !0 === LO.canLookUp,
-       nO = (null !== (EO = null === (kO = OO.lookups) || void 0 === kO ? void 0 : kO.length) && void 0 !== EO ? EO : 0) > 0,
- ... (298 more removed lines; see GitHub link above)
+     const hD = [{
+       id: "readme",
+       title: "Getting started",
+       content: '# Getting started\n\nThere are three places to write JavaScript in Bloxd: code blocks, code boards and World Code. Code in any of them controls the game through `api`, in custom games and worlds. Only players who can edit code (the `canEditCode` client option) can … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16180-L16207` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L31-L34) · [Before (L16180-L16207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16180-L16207)

```diff
-       name: "use_prefab",
-       title: "Use a ready-made game",
-       description: "Puts a prefab (ready-made, tested code for a game or a feature) into a file, with its settings filled in. The code goes in by itself and fits around the code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
-           },
-           settings: {
-             type: "string",
-             description: 'The settings to change, one per line as key: value, e.g. finishBlock: "Block of Gold"'
-           },
-           path: {
-             type: "string",
- ... (12 more removed lines; see GitHub link above)
+       id: "snippets",
+       title: "Snippets",
+       content: tD,
+       subsections: eD(tD)
```

#### 8. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16209-L16227` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L36-L38) · [Before (L16209-L16227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16209-L16227)

```diff
-       name: "add_world_code",
-       title: "Add to World Code",
-       description: "For a code block: the part of the request that needs World Code, which the creator adds there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           code: {
-             type: "string",
-             description: "Only the World Code to add"
-           }
-         },
-         required: ["code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
- ... (3 more removed lines; see GitHub link above)
+       id: "changelog",
+       title: "Changelog",
+       content: '# Changelog\n\nHere you can discover the latest changes to the API.\n\n### 24th November 2026\n- A `"follow"` [`gameCamera`](#clientOptions-gameCamera) takes `anchor: "eye"`, to watch another player through their eyes: it sits at their eye and looks where they loo … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16229-L16255` → after: `L40-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L40-L43) · [Before (L16229-L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16229-L16255)

```diff
-       name: "edit_code_in_place",
-       title: "Change my code now",
-       description: "Changes one part of the code open in the editor straight away, as the Apply button does: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           why: nO,
-           search: {
-             type: "string",
-             description: "Lines to find, copied exactly from the open code"
-           },
-           replace: {
-             type: "string",
-             description: "Lines to put instead"
-           }
-         },
- ... (11 more removed lines; see GitHub link above)
+       id: "howTo",
+       title: "How-Tos",
+       content: jD,
+       subsections: eD(jD)
```

#### 10. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16257-L16270` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L45-L48) · [Before (L16257-L16270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16257-L16270)

```diff
-       name: "export_game",
-       title: "Save my game",
-       description: "Saves the world and its code as the creator's custom game, by sending //export in chat. Only this call saves: an answer that says it saved without it saves nothing",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
+       id: "apiReference",
+       title: "API Reference",
+       content: uD,
+       subsections: eD(uD)
```

#### 11. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16272-L16290` → after: `L50-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L50-L53) · [Before (L16272-L16290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16272-L16290)

```diff
-       name: "switch_to_world_code",
-       title: "Go to World Code",
-       description: "For a code block: closes it and opens World Code, with a request waiting in World Code's AI Helper",
-       inputSchema: {
-         type: "object",
-         properties: {
-           request: {
-             type: "string",
-             description: "What to ask there; left out, it asks to add the answer's World Code part"
-           }
-         },
-         required: []
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
- ... (3 more removed lines; see GitHub link above)
+       id: "callbacks",
+       title: "Callbacks",
+       content: kD,
+       subsections: eD(kD)
```

#### 12. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16292-L16318` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L55-L58) · [Before (L16292-L16318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16292-L16318)

```diff
-       name: "ask_creator",
-       title: "Ask you a question",
-       description: "Asks the creator one multiple-choice question instead of changing code, only when the request is too unclear to build anything sensible. Never asks for personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           question: {
-             type: "string",
-             description: "One short question"
-           },
-           choices: {
-             type: "string",
-             description: "2 to 4 short answers, one per line"
-           },
-           allow_other: {
-             type: "string",
- ... (11 more removed lines; see GitHub link above)
+       id: "clientOptions",
+       title: "Client Options",
+       content: sD,
+       subsections: eD(sD)
```

#### 13. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16320-L16338` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L60-L63) · [Before (L16320-L16338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16320-L16338)

```diff
-       name: "plan",
-       title: "Plan a big request in steps",
-       description: "Splits a big request into 2 to 5 small steps instead of building it all at once. The creator builds and tries them one at a time. Writes no code: never in the same answer as a change",
-       inputSchema: {
-         type: "object",
-         properties: {
-           steps: {
-             type: "string",
-             description: "2 to 5 short steps, one per line, each small enough to build and try on its own"
-           }
-         },
-         required: ["steps"]
-       },
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
- ... (3 more removed lines; see GitHub link above)
+       id: "entitySettings",
+       title: "Entity Settings",
+       content: UD,
+       subsections: eD(UD)
```

#### 14. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16340-L16358` → after: `L65-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L65-L68) · [Before (L16340-L16358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16340-L16358)

```diff
-       name: "remember",
-       title: "Remember something about your game",
-       description: "Suggests one short note about the creator's game (its idea, rules, or names in it) to keep in AI notes, which goes with every later request. The creator says yes or no before it is kept. Never personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           note: {
-             type: "string",
-             description: "One short sentence about the game, under 120 characters"
-           }
-         },
-         required: ["note"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
- ... (3 more removed lines; see GitHub link above)
+       id: "mobSettings",
+       title: "Mob Settings",
+       content: xD,
+       subsections: eD(xD)
```

#### 15. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16360-L16376` → after: `L70-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L70-L73) · [Before (L16360-L16376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16360-L16376)

```diff
-       name: "view_file",
-       title: "Look at a file",
-       description: "Shows the whole code of one of the creator's files, from the list of their files. Look at a file before changing it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
-             type: "string",
-             description: "The file's path, e.g. shop.js"
-           }
-         },
-         required: ["path"]
-       },
-       annotations: dO,
-       _meta: {
-         isLookup: !0
- ... (1 more removed lines; see GitHub link above)
+       id: "vehicleSettings",
+       title: "Vehicle Settings",
+       content: dD,
+       subsections: eD(dD)
```

#### 16. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16378-L16389` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L75-L77) · [Before (L16378-L16389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16378-L16389)

```diff
-       name: "view_world_code",
-       title: "Look at World Code",
-       description: "For a code block: shows every World Code file, so the answer can change World Code itself",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: dO,
-       _meta: {
-         isLookup: !0
-       }
+       id: "meshEntities",
+       title: "Mesh Entities",
+       content: '# Mesh Entities, Throwables & Node Mesh Attachment\n\nMesh entities are server-created 3D objects whose position is synced with all clients. Throwables are a specialised subset that use the engine\'s built-in projectile physics. Node mesh attachment lets you attac … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16391-L16407` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L79-L81) · [Before (L16391-L16407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16391-L16407)

```diff
-       name: "view_chunk",
-       title: "Look at blocks in the world",
-       description: "Shows the blocks in one 32 by 32 by 32 chunk of the world, layer by layer, and where the player is. Only chunks near the player can be seen",
-       inputSchema: {
-         type: "object",
-         properties: {
-           position: {
-             type: "string",
-             description: 'Any "x y z" in the chunk; left out, the chunk the player is in'
-           }
-         },
-         required: []
-       },
-       annotations: dO,
-       _meta: {
-         isLookup: !0
- ... (1 more removed lines; see GitHub link above)
+       id: "qte",
+       title: "QTEs",
+       content: '# Quick Time Events (QTEs)\n\nQTEs are interactive prompts shown to a player that require a response (clicking, holding, etc). They are triggered from server-side game code via `api.addQTE()` and the result is received via the `onPlayerFinishQTE` callback.\n\n## O … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16409-L16420` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L83-L85) · [Before (L16409-L16420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16409-L16420)

```diff
-       name: "view_game_state",
-       title: "Look at the game",
-       description: "Shows what the creator sees in their world now: where they stand, their health, creative mode, what they hold and their inventory, and the players and mobs near them",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: dO,
-       _meta: {
-         isLookup: !0
-       }
+       id: "dialogueVoices",
+       title: "Dialogue Voices",
+       content: '# Dialogue Voices\n\nEach line of [dialogue](#clientOptions-dialogue) blips once for each syllable in its speaker\'s voice, as its words appear. Give `voice` a preset\'s name, or every parameter of the synth for a voice of your own. The [Dialogue](#howTo-Dialogue) … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16422-L16438` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L87-L89) · [Before (L16422-L16438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16422-L16438)

```diff
-       name: "fetch_url",
-       title: "Read a docs page",
-       description: `Reads a page of Bloxd's docs as Markdown. ${kO.g} lists every page with its link; then read the page, or the part of a long page, you need`,
-       inputSchema: {
-         type: "object",
-         properties: {
-           url: {
-             type: "string",
-             description: `${kO.g}, or a page it links to`
-           }
-         },
-         required: ["url"]
-       },
-       annotations: dO,
-       _meta: {
-         isLookup: !0
- ... (1 more removed lines; see GitHub link above)
+       id: "particles",
+       title: "Particles",
+       content: '# Particles\n\nThese are the strings you can give to functions that take a particle effect `texture` as input:\n\n`arrow`\n`bubble`\n`critical_hit`\n`drift`\n`effect_5`\n`fishingFishSilhouette`\n`generic_2`\n`glint`\n`heart`\n`pixel_puff_6`\n`scary_face`\n`snowfla … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16440-L16460` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L91-L93) · [Before (L16440-L16460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16440-L16460)

```diff
-       name: "get_docs",
-       title: "Read the docs",
-       description: "Lists every api method, callback or client option, a line each, or shows the full docs of one of them: its arguments, what it returns and an example",
-       inputSchema: {
-         type: "object",
-         properties: {
-           list: {
-             type: "string",
-             description: `${zO}, to list every one of them`
-           },
-           name: {
-             type: "string",
-             description: "One exact name to show in full, e.g. setClientOption, onPlayerJoin or RightInfoText"
-           }
-         },
-         required: []
- ... (5 more removed lines; see GitHub link above)
+       id: "sounds",
+       title: "Sounds & Music",
+       content: '# Sounds and Songs\n\nThis document lists all available sound effects and songs that can be used in game modes.\n\n---\n\n## Sound Effects\n\nSound effects are short audio clips (e.g., footsteps, hits, ambient sounds). Use the `playSound`, or `broadcastSound` API  … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16462-L16478` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L95-L97) · [Before (L16462-L16478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16462-L16478)

```diff
-       name: "find_names",
-       title: "Look up block and item names",
-       description: "Finds the exact block, item and mob names that match some words",
-       inputSchema: {
-         type: "object",
-         properties: {
-           words: {
-             type: "string",
-             description: "A few words, e.g. gold sword"
-           }
-         },
-         required: ["words"]
-       },
-       annotations: dO,
-       _meta: {
-         isLookup: !0
- ... (1 more removed lines; see GitHub link above)
+       id: "icons",
+       title: "Icons",
+       content: '# Icons\n\nIcons can be used in `CustomTextStyling` arrays with the `StyledIcon` type:\n\n```js\napi.sendMessage(playerId, [{ icon: "fa-solid fa-heart" }, " You gained a life!"])\napi.sendMessage(playerId, [{ icon: "fa-solid fa-star", style: { color: "gold" } }, " … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16480-L16496` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L99-L101) · [Before (L16480-L16496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16480-L16496)

```diff
-       name: "list_prefabs",
-       title: "Look at ready-made games",
-       description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           category: {
-             type: "string",
-             description: "The kind of game, e.g. pvp; left out, every prefab"
-           }
-         },
-         required: []
-       },
-       annotations: dO,
-       _meta: {
-         isLookup: !0
- ... (1 more removed lines; see GitHub link above)
+       id: "skins",
+       title: "Skins & Poses",
+       content: '# Skins and Poses\n\nThis document lists all API-selectable skins and poses that can be used with the game API.\n\n## Usage\n\n### Changing Player Skin\n\nUse `api.changePlayerIntoSkin(playerId, part, skinName)` to change a player\'s skin:\n\n```js\napi.changePlay … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16498-L16514` → after: `L103-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L103-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L103-L106) · [Before (L16498-L16514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16498-L16514)

```diff
-       name: "view_prefab",
-       title: "Look at a ready-made game",
-       description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
-           }
-         },
-         required: ["name"]
-       },
-       annotations: dO,
-       _meta: {
-         isLookup: !0
- ... (1 more removed lines; see GitHub link above)
+       id: "blockNames",
+       title: "Block Names",
+       content: yD(pD),
+       raw: pD
```

#### 24. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L16516-L18161` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/114.js#L108-L112) · [Before (L16516-L18161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/114.js#L16516-L18161)

```diff
-       name: "view_errors",
-       title: "Look at errors",
-       description: "Shows every error their world showed recently, not only the newest few",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
-       },
-       annotations: dO,
-       _meta: {
-         isLookup: !0
-       }
-     }];
- 
-   function HO(OO) {
-     return BO.some((yO => yO.name === OO))
- ... (1630 more removed lines; see GitHub link above)
+       id: "itemNames",
+       title: "Item Names",
+       content: yD(zD),
+       raw: zD
+     }]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L33279` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/115.js#L4-L9) · [Before (L4-L33279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/115.js#L4-L33279)

```diff
-     8996: (OO, yO, EO) => {
-       EO.d(yO, {
-         c: () => RO
-       });
-       var kO = EO(58),
-         LO = EO(1768),
-         zO = EO(1812),
-         nO = EO(2762),
-         dO = EO(1284),
-         BO = EO(1772),
-         HO = EO(1643),
-         QO = EO(1674),
-         hO = EO(1230),
-         VO = EO.n(hO),
-         tO = EO(8989),
-         gO = EO(1265);
- ... (33260 more removed lines; see GitHub link above)
+   7469: DD => {
+     DD.exports = '# Block Names (1592 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const DD in modules) Object.freeze(modules[DD]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L4585` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/116.js#L4-L5) · [Before (L4-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/116.js#L4-L4585)

```diff
-   7233: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       default: () => kO
-     });
-     const kO = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
- ... (4566 more removed lines; see GitHub link above)
+   7478: DD => {
+     DD.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L2)

```diff
- export const ids = [117];
+ export const ids = [117, 722];
```

#### 2. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L4)

```diff
-   7316: (OO, yO, EO) => {
+   55769: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L7` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L7-L12) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L7)

```diff
-       h: () => DO
+       e: () => tD,
+       f: () => jD,
+       j: () => pD,
+       n: () => xD,
+       o: () => zD,
+       r: () => dD
```

#### 4. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L9-L19` → after: `L14-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L14-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L14-L46) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L9-L19)

```diff
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(58),
-       nO = EO(1358),
-       dO = EO(7318),
-       BO = EO(2391),
-       HO = EO(4082),
-       QO = EO(7324),
-       hO = EO(1265);
-     const VO = new WeakMap;
-     let tO = 0;
+     var kD = FD(66),
+       sD = FD(55728),
+       UD = FD(55743);
+     const xD = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new sD.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (DD => {
+           this.setStatus(DD)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = DD => (this.listeners.add(DD), () => {
+           this.listeners.delete(DD)
+         })
+       }
+       setStatus(DD) {
+         this.status = DD;
+         for (const JD of this.listeners) JD()
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22-L23` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L49-L61) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L22-L23)

```diff
-       let yO = VO.get(OO);
-       return void 0 === yO && (yO = tO++, VO.set(OO, yO)), yO
+       var JD;
+       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (DD.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,UD.d)((null!==(JD=DD.availableFrom)&&void 0!==JD?JD:FD)-FD)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${uD(DD,FD)}`;
+         case "ok":
+         case "unavailable":
+           return null
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L27-L40` → after: `L65-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L65-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L65-L77) · [Before (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L27-L40)

```diff
-       let {
-         piece: yO
-       } = OO;
-       return "space" === yO.kind ? (0, hO.jsx)(hO.Fragment, {
-         children: yO.text
-       }) : (0, hO.jsx)("span", {
-         className: "DialogueWord",
-         style: {
-           "--word-delay": `${yO.delayMs}ms`
-         },
-         children: (0, hO.jsx)(dO.c, {
-           text: "icon" === yO.kind ? `[[${yO.icon}]]` : yO.text
-         })
-       })
+       var JD;
+       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (DD.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (JD = DD.availableFrom) && void 0 !== JD ? JD : 0) > FD;
+         case "noUsageLeft":
+           return DD.resetsAt > FD;
+         case "ok":
+         case "unavailable":
+           return !1
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L44-L66` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L81) · [Before (L44-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L44-L66)

```diff
-       let {
-         display: yO
-       } = OO;
-       const {
-         selectedLanguage: EO
-       } = (0, nO.B)(), kO = (0, zO.useMemo)((() => (0, QO.d)((0, QO.h)(yO).plan.pieces)), [yO, EO.code]);
-       return (0, hO.jsxs)("div", {
-         className: LO()("Dialogue", {
-           DialogueAnimateIn: !1 !== yO.animateIn
-         }),
-         children: [yO.speakerName && (0, hO.jsx)(BO.b, {
-           text: yO.speakerName,
-           className: "DialogueSpeaker"
-         }), (0, hO.jsx)("p", {
-           className: "DialogueLine",
-           children: kO.map(((OO, yO) => 1 === OO.length && "space" === OO[0].kind ? OO[0].text : (0, hO.jsx)("span", {
- ... (7 more removed lines; see GitHub link above)
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${uD(DD,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 8. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L92-L116` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L85) · [Before (L92-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L92-L116)

```diff
-       let {
-         text: yO
-       } = OO;
-       const EO = [];
-       let dO = "";
-       return (0, LO.Rb)(yO).forEach(((OO, yO) => {
-         if ("string" === typeof OO || !(0, zO.g)(OO.icon)) return void(dO += "string" === typeof OO ? OO : OO.icon);
-         const LO = Math.max(0, dO.trimEnd().search(/\S{1,12}$/));
-         EO.push((0, nO.jsxs)(kO.Fragment, {
-           children: [dO.slice(0, LO), (0, nO.jsxs)("span", {
-             className: "InlineIconTextGlue",
-             children: [dO.slice(LO), (0, nO.jsx)("span", {
-               className: "InlineIconTextIcon",
-               role: "img",
-               "aria-label": OO.icon,
-               children: (0, nO.jsx)(zO.c, {
- ... (9 more removed lines; see GitHub link above)
+       return "guest" === (null === DD || void 0 === DD ? void 0 : DD.availability) ? "Log in to use Bot.xd." : null
```

#### 9. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L505-L531` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L89-L91) · [Before (L505-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L505-L531)

```diff
-       let {
-         qte: yO
-       } = OO;
-       switch (yO.type) {
-         case "progressBar":
-           return (0, dO.jsx)(BO, {
-             initialParameters: yO.parameters
-           });
-         case "timedClick":
-           return (0, dO.jsx)(VO, {
-             initialParameters: yO.parameters
-           });
-         case "gravityBar":
-           return (0, dO.jsx)(tO, {
-             initialParameters: yO.parameters
-           });
- ... (11 more removed lines; see GitHub link above)
+       var JD, FD;
+       const kD = null === DD ? "" : null !== (JD = pD(DD)) && void 0 !== JD ? JD : "ok" === DD.availability ? (0, UD.v)(DD) : "";
+       return null !== (FD = tD(DD)) && void 0 !== FD ? FD : `Bloxd's own AI. ${kD}`.trim()
```

#### 10. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L551` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L94) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L551)

```diff
-   7242: (OO, yO, EO) => {
+   55716: (DD, JD, FD) => {
```

#### 11. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L553-L554` → after: `L96-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L96-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L96-L105) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L553-L554)

```diff
-       e: () => dO,
-       f: () => BO
+       c: () => hD,
+       f: () => GD,
+       h: () => ID,
+       l: () => fD,
+       o: () => BD,
+       s: () => LD,
+       w: () => nD,
+       z: () => rD,
+       C: () => yD,
+       E: () => qD
```

#### 12. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L556-L563` → after: `L107-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L107-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L107-L147) · [Before (L556-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L556-L563)

```diff
-     var kO = EO(58),
-       LO = EO(1478),
-       zO = EO(7249);
-     const nO = {
-         getState: () => zO.c.getCurrentState(),
-         onFrame: LO.L
-       },
-       dO = (0, kO.createContext)(nO);
+     FD(1473);
+     var kD = FD(55684);
+     FD(55724);
+     const sD = 6e4;
+     new class {
+       constructor() {
+         this.calls = new Map, this.fullUntil = new Map
+       }
+       record(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         this.calls.set(DD, [...this.recent(DD, JD), JD])
+       }
+       markFull(DD) {
+         var JD;
+         let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
+           kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L565-L566` → after: `L149-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L149-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L149-L156) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L565-L566)

```diff
-     function BO() {
-       return (0, kO.useContext)(dO)
+     function UD(DD) {
+       return DD > 36e5
+     }
+ 
+     function xD(DD, JD) {
+       var FD;
+       const kD = null === (FD = DD.headers.get(JD)) || void 0 === FD ? void 0 : FD.trim();
+       return void 0 !== kD && /^\d+$/.test(kD) ? Number(kD) : null
```

#### 14. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L596-L598` → after: `L160-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L160-L162) · [Before (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L596-L598)

```diff
-       let yO = 2166136261;
-       for (let EO = 0; EO < OO.length; EO++) yO ^= OO.charCodeAt(EO), yO = Math.imul(yO, 16777619);
-       return (yO >>> 0) / 4294967295 * 2 - 1
+       var JD;
+       const FD = null !== (JD = xD(DD, "retry-after")) && void 0 !== JD ? JD : xD(DD, "ratelimit-reset");
+       return null === FD ? null : 1e3 * FD
```

#### 15. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L603-L611` → after: `L192-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L192-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L192-L199) · [Before (L603-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L603-L611)

```diff
-       if (KO.test(OO)) return 1;
-       const EO = OO.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         kO = EO.replace(/[^0-9]/g, "");
-       if (kO.length > 0 && !/\p{L}/u.test(EO)) return Math.min(kO.length, 4);
-       const LO = null !== (yO = EO.match(FO)) && void 0 !== yO ? yO : [];
-       if (0 === LO.length) {
-         var zO, nO;
-         const OO = null !== (zO = null === (nO = EO.match(/\p{L}/gu)) || void 0 === nO ? void 0 : nO.length) && void 0 !== zO ? zO : 0;
-         return 0 === OO ? 0 : Math.min(Math.max(1, Math.round(OO / 2.5)), tO)
+       return {
+         format: null !== (JD = DD.callFormat) && void 0 !== JD ? JD : "simple",
+         nativeTools: !0 === DD.nativeTools
+       }
+     }
+     class hD extends Error {
+       constructor(DD, JD) {
+         super(`World Code AI ${DD}`), this.reason = DD, this.why = JD
```

#### 16. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L619` → after: `L204-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L204-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L204-L227) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L619)

```diff
-       return OO.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       switch (DD) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
+       }
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L623-L624` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L231) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L623-L624)

```diff
-       const yO = OO.replace(/[^\p{L}]/gu, "");
-       return yO.length >= 2 && yO === yO.toUpperCase() && yO !== yO.toLowerCase()
+       return "mcp" === DD ? "simple" : DD
```

#### 18. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L627-L704` → after: `L234-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L234-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L234-L273) · [Before (L627-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L627-L704)

```diff
-     function JO(OO, yO) {
-       var EO;
-       const tO = yO && (0, kO.j)(yO),
-         gO = null !== (EO = null === tO || void 0 === tO ? void 0 : tO.syllableMs) && void 0 !== EO ? EO : kO.d,
-         RO = function(OO) {
-           const yO = [];
-           for (const kO of (0, LO.Rb)(OO))
-             if ("string" === typeof kO)
-               for (const OO of kO.split(/(\s+)/)) {
-                 if ("" === OO) continue;
-                 if (/^\s+$/.test(OO)) {
-                   yO.push({
-                     kind: "space",
-                     text: OO
-                   });
-                   continue
- ... (62 more removed lines; see GitHub link above)
+     function LD(DD, JD, FD, kD) {
+       let sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return SD(DD, JD, FD, BD(kD), sD).answer
+     }
+ 
+     function SD(DD, JD, FD, sD, UD) {
+       const xD = FD.flatMap((DD => {
+         const JD = (0, tD.g)(DD.name, DD.args);
+         return null === JD ? [] : [(0, eD.h)((0, kD.b)(sD), JD.name, JD.args)]
+       }));
+       let dD = !1;
+       return 0 !== xD.length || 0 !== (0, tD.i)(DD, sD).length || DD.includes("```") || (xD.push(...UD ? [] : (0, tD.c)(JD, sD, pD.v)), dD = xD.length > 0), {
+         answer: [DD, ...xD].join("\n\n").trim(),
+         hasCallsFromReasoning: dD
+       }
+     }
+ ... (24 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L706` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L275) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L706)

```diff
-           mO += kO * gO + (wO.test(DO.text) ? nO : UO.test(DO.text) ? zO : 0)
+           JD(kD)
```

#### 20. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L727-L729` → after: `L281-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L281-L288) · [Before (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L727-L729)

```diff
-       if ("string" === typeof OO) return OO;
-       const yO = mO.d.get().getCurrentLanguageCode();
-       return (0, pO.s)(yO, OO.translationKey, (0, pO.r)(OO.params, jO.c.shown))
+       return DD.map((DD => ({
+         type: "function",
+         function: {
+           name: DD.name,
+           description: DD.description,
+           parameters: DD.inputSchema
+         }
+       })))
```

#### 21. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L732-L737` → after: `L291-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L291-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L291-L311) · [Before (L732-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L732-L737)

```diff
-     function oO(OO) {
-       const yO = void 0 === OO.voice ? null : (0, kO.m)(OO.voice),
-         EO = yO && (0, kO.j)(yO);
-       return {
-         plan: JO(sO(OO.line), EO),
-         synth: EO
+     function qD(DD, JD, FD, kD, sD) {
+       var UD;
+       let xD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         dD = JD;
+       var uD;
+       DD.nativeTools && xD && (dD = null !== (uD = function(DD) {
+         const JD = DD.trimStart(),
+           FD = zD.exec(JD),
+           kD = jD.exec(JD);
+         if (null === FD || null !== kD && kD.index < FD.index) return null;
+         const sD = JD.slice(FD.index + FD[0].length);
+         return "" === sD.trim() ? null : sD
+       }(dD)) && void 0 !== uD ? uD : dD);
+       dD = dD.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
+       const pD = SD(dD, FD, kD, null !== (UD = DD.callFormat) && void 0 !== UD ? UD : "simple", sD);
+       return "" === pD.answer ? null : {
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L742-L748` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L316-L317) · [Before (L742-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L742-L748)

```diff
-       const yO = [];
-       let EO = [];
-       for (const [LO, zO] of OO.entries()) {
-         var kO;
-         "space" === zO.kind && (" " !== zO.text || "icon" !== (null === (kO = OO[LO + 1]) || void 0 === kO ? void 0 : kO.kind)) ? (EO.length > 0 && yO.push(EO), yO.push([zO]), EO = []) : EO.push(zO)
-       }
-       return EO.length > 0 && yO.push(EO), yO
+       const JD = DD.trim();
+       return JD.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(JD) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(JD) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L751` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L320) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L751)

```diff
-   7249: (OO, yO, EO) => {
+   55724: (DD, JD, FD) => {
```

#### 24. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L753-L754` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L322) · [Before (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L753-L754)

```diff
-       c: () => KO,
-       g: () => DO
+       e: () => zD
```

#### 25. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L756-L767` → after: `L324-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L324-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L324-L375) · [Before (L756-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L756-L767)

```diff
-     var kO = EO(1594),
-       LO = EO(24);
-     var zO = EO(404);
-     var nO = EO(692);
-     var dO = EO(4041),
-       BO = EO(7253),
-       HO = EO(7275),
-       QO = EO(7286);
-     class hO {
-       constructor(OO, yO, EO, kO, LO, zO) {
-         this.id = OO, this.type = yO, this.parameters = EO, this.tearDownNotification = kO, this.onDonePromise = LO, this.resolveRequest = zO
-       }
+     var kD = FD(55736),
+       sD = FD(55728);
+     const UD = 15e3,
+       xD = kD.d;
+     let dD = [],
+       uD = 0,
+       pD = null;
+ 
+     function zD() {
+       uD += 1, jD()
+     }
+ 
+     function jD() {
+       pD ??= setTimeout((() => {
+         tD()
+       }), UD)
+ ... (36 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L771-L780` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L378-L380) · [Before (L771-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L771-L780)

```diff
-       constructor(OO, yO, EO, kO, LO, zO) {
-         this.id = OO, this.type = yO, this.parameters = EO, this.resolveRequest = kO, this.onDonePromise = LO, this.tearDownNotification = zO, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.i … [truncated]
-         const nO = DO[yO];
-         if (!nO) throw console.error(`No QTE implementation registered for type: ${yO}`), new Error(`No QTE implementation registered for type: ${yO}`);
-         this.implementation = new nO(EO, (OO => {
-           this.isCompleted = !0, this.resolveRequest(OO)
-         }), this.tearDownNotification), this.setupInputHandlers()
-       }
-       setupInputHandlers() {
-         this.mouseSub = LO.l.subscribe("QTEMouseState", (OO => {
+       constructor(DD, JD, FD, sD) {
+         let UD;
+         this.path = DD, this.botName = JD, this.onStatus = FD, this.pending = null, kD.h.subscribe("userContextUpdated", (DD => {
```

#### 27. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L782` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L382) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L782)

```diff
-             isDown: yO
+             whamm: JD
```

#### 28. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L784-L792` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L384) · [Before (L784-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L784-L792)

```diff
-           this.isCompleted || this.implementation.handleMouseInput(yO)
-         })), this.stopInputActions = (0, HO.f)((OO => {
-           this.isCompleted || !VO.has(OO.action) && !(0, HO.c)(OO) || this.implementation.handleMouseInput(OO.down)
-         })), this.tickSub = LO.l.subscribe("noaTick", (OO => {
-           if (this.isCompleted) return;
-           const yO = OO / 1e3;
-           this.implementation.handleTick(yO)
-         })), this.stopShellTicks = (0, BO.C)((() => {
-           this.isCompleted || this.implementation.handleTick(dO.w / 1e3)
+           void 0 !== UD && JD !== UD && sD(), UD = JD
```

#### 29. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L795-L806` → after: `L387-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L387-L395) · [Before (L795-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L795-L806)

```diff
-       cleanup() {
-         var OO, yO;
-         this.mouseSub && (LO.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (OO = this.stopInputActions) || void 0 === OO || OO.call(this), this.stopInputActions = null, null === (yO = this.stopShellTicks) || void 0 === yO || yO.call(this), this.stopShellTicks = nu … [truncated]
-       }
-       async waitUntilDone() {
-         await this.onDonePromise
-       }
-       getState() {
-         return this.implementation.getState()
-       }
-       tearDown() {
-         this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
+       run() {
+         let {
+           fresh: DD
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           fresh: !1
+         };
+         return DD && null !== this.pending ? this.pending.then((() => this.run())) : (this.pending ??= sD(this.path, {}).then((DD => (this.onStatus(DD), DD))).catch((DD => (console.warn(`AI Helper: ${this.botName}'s usage couldn't be checked`, DD), null))).finally((() => {
+           this.pending = null
+         })), this.pending)
```

#### 30. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L809-L1031` → after: `L398-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L398-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L398-L444) · [Before (L809-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L809-L1031)

```diff
-     const gO = new kO.e,
-       wO = new Map;
-     let bO = null;
-     const DO = {
-       progressBar: class {
-         constructor(OO, yO, EO) {
-           var kO, LO, zO, nO;
-           this.resolveRequest = yO, this.tearDownNotification = EO, this.progress = 0, this.TE = void 0, this.uE = void 0, this.qE = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
-           const dO = OO;
-           this.TE = null !== (kO = dO.TE) && void 0 !== kO ? kO : .075, this.uE = null !== (LO = dO.uE) && void 0 !== LO ? LO : 1, this.progress = null !== (zO = dO.lE) && void 0 !== zO ? zO : 30, this.qE = null !== (nO = dO.qE) && void 0 !== nO && nO, this.parameters = dO
-         }
-         handleMouseInput(OO) {
-           OO && !this.isCompleted && (this.clickCount++, this.progress += this.uE, this.progress >= 100 && this.complete(!0))
-         }
-         handleTick() {
-           if (!this.isCompleted)
- ... (207 more removed lines; see GitHub link above)
+   },
+   55743: (DD, JD, FD) => {
+     FD.d(JD, {
+       A: () => ZD,
+       C: () => MD,
+       D: () => cD,
+       H: () => mD,
+       L: () => fD,
+       P: () => TD,
+       R: () => rD,
+       U: () => GD,
+       b: () => yD,
+       d: () => KD,
+       e: () => eD,
+       h: () => YD,
+       l: () => ND,
+ ... (31 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1034` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L461) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1034)

```diff
-     };
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1037-L1041` → after: `L464-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L464-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L464-L466) · [Before (L1037-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1037-L1041)

```diff
-       (0, QO.f)(dO.z.Qte, bO ? dO.z.Qte : 0), bO ? LO.l.Bh("qteStateUpdated", bO.getState()) : LO.l.Bh("qteStateUpdated", {
-         type: null,
-         typeSpecificParameters: null,
-         isActive: !1
-       })
+       try {
+         window.localStorage.setItem(tD, "1")
+       } catch {}
```

#### 33. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1043-L1045` → after: `L468-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L468-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L468-L473) · [Before (L1043-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1043-L1045)

```diff
-     class RO {
-       constructor(OO, yO) {
-         this.resultPromise = OO, this.tearDownQTE = yO
+ 
+     function hD() {
+       try {
+         return "undefined" !== typeof window && "1" === window.sessionStorage.getItem(jD)
+       } catch {
+         return !1
```

#### 34. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1047-L1049` → after: `L475-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L475-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L475-L495) · [Before (L1047-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1047-L1049)

```diff
-       static create(OO, yO, EO) {
-         const kO = Promise.race([OO, yO]);
-         return new RO(kO, EO)
+     }
+     const rD = new class {
+       constructor() {
+         this.state = void 0, this.listeners = new Set, this.statusRequest = new dD.ServerBotStatusRequest("/ai-helper/super-bot-xd/status", uD, (DD => {
+           this.setStatus(DD)
+         }), (() => {
+           this.update({
+             status: null
+           })
+         })), this.getState = () => this.state, this.subscribe = DD => (this.listeners.add(DD), () => {
+           this.listeners.delete(DD)
+         }), this.state = {
+           picked: hD(),
+           status: null,
+           canBuySuperRank: null,
+           holdsSuperGems: null
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1051-L1052` → after: `L497-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L497-L499) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1051-L1052)

```diff
-       async getResult() {
-         return await this.resultPromise
+       isAnswering() {
+         var DD;
+         return this.state.picked && "ok" === (null === (DD = this.state.status) || void 0 === DD ? void 0 : DD.availability)
```

#### 36. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1054-L1082` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L501-L504) · [Before (L1054-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1054-L1082)

```diff
-     }
-     class KO {
-       static queueQTE(OO, yO, EO) {
-         let kO, LO;
-         const zO = new Promise((OO => {
-             kO = OO
-           })),
-           nO = new Promise((OO => {
-             LO = () => {
-               OO("qteTornDown")
-             }
-           })),
-           dO = Promise.race([zO, nO]).then((() => {})),
-           BO = new hO(OO, yO, EO, LO, dO, kO);
-         return wO.set(OO, BO), gO.enqueue(BO), bO || this.processNextQTE(), RO.create(zO, nO, LO)
-       }
- ... (13 more removed lines; see GitHub link above)
+       pe() {
+         UD.o.select(null), this.update({
+           picked: !0
+         })
```

#### 37. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1084-L1087` → after: `L506-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L506-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L506-L509) · [Before (L1084-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1084-L1087)

```diff
-       static cancelQTE(OO) {
-         if (bO && bO.id === OO) return bO.tearDown(), bO = null, UO(), void this.processNextQTE();
-         const yO = wO.get(OO);
-         yO && (wO.delete(OO), yO.tearDownNotification())
+       unpick() {
+         this.update({
+           picked: !1
+         })
```

#### 38. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1089-L1095` → after: `L511-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L511-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L511-L521) · [Before (L1089-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1089-L1095)

```diff
-       static getCurrentState() {
-         return bO ? bO.getState() : {
-           type: null,
-           parameters: null,
-           state: null,
-           isActive: !1
-         }
+       setStatus(DD) {
+         const JD = this.state.picked && qD(DD, this.state) && eD(DD.provider);
+         this.update({
+           status: DD,
+           picked: JD
+         })
+       }
+       setCanBuySuperRank(DD) {
+         this.updateBuying({
+           canBuySuperRank: DD
+         })
```

#### 39. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1097-L1100` → after: `L523-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L523-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L523-L541) · [Before (L1097-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1097-L1100)

```diff
-       static reset() {
-         bO && (bO.tearDown(), bO = null), wO.forEach(((OO, yO) => {
-           this.cancelQTE(yO)
-         })), gO.emptyQueue(), wO.clear(), UO()
+       setHoldsSuperGems(DD) {
+         this.updateBuying({
+           holdsSuperGems: DD
+         })
+       }
+       updateBuying(DD) {
+         const {
+           status: JD
+         } = this.state, FD = {
+           ...this.state,
+           ...DD
+         };
+         this.update({
+           ...DD,
+           picked: this.state.picked && (null === JD || qD(JD, FD))
+         })
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1103-L1104` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L561-L562) · [Before (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1103-L1104)

```diff
-   },
-   7302: (OO, yO, EO) => {
+     const BD = "Get Hyper Rank to use Super Bot.xd.";
+ 
```

#### 41. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1106` → after: `L564-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L564-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L564-L576) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1106)

```diff
-       return `#${[0,1,2].map((yO=>Math.round(Math.min(255,Math.max(0,OO[yO]))).toString(16).padStart(2,"0"))).join("")}`
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       if (null === DD) return "Checking whether Super Bot.xd can answer for you\u2026";
+       switch (DD.availability) {
+         case "ok":
+           return null;
+         case "guest":
+         case "tooNew":
+           return BD;
+         case "noUsageLeft":
+           return DD.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(DD,JD){const FD=Math.ceil((DD-JD)/36e5);if(FD<=24)return FD<=1?"within the hour":`in ${FD} hours`;return`in ${KD(DD-JD)}`}(DD.resetsAt,JD)}.` : BD;
+         case "unavailable":
+           return "Super Bot.xd can't answer right now. Try again later."
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1110` → after: `L580-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L580-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L580-L664) · [Before (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1110)

```diff
-       return [parseInt(OO.slice(1, 3), 16), parseInt(OO.slice(3, 5), 16), parseInt(OO.slice(5, 7), 16)]
+       return null !== DD && !DD.isSuper && "noUsageLeft" === DD.availability
+     }
+ 
+     function fD(DD, JD) {
+       var FD;
+       let {
+         canBuySuperRank: kD,
+         holdsSuperGems: sD
+       } = JD;
+       return (!1 !== kD || !0 === sD) && (null !== (FD = null === DD || void 0 === DD ? void 0 : DD.usagePointsPerGem) && void 0 !== FD ? FD : 0) > 0
+     }
+ 
+     function nD(DD, JD) {
+       return fD(DD, JD) && ("noUsageLeft" === DD.availability || "guest" === DD.availability || "tooNew" === DD.availability)
+     }
+ 
+ ... (69 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1117` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L667) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1117)

```diff
-   7329: (OO, yO, EO) => {
+   55646: (DD, JD, FD) => {
```

#### 44. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1119-L1120` → after: `L669-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L669-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L669-L671) · [Before (L1119-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1119-L1120)

```diff
-       d: () => LO,
-       g: () => kO,
+       A: () => pD,
+       E: () => uD,
+       e: () => tD,
```

#### 45. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1123` → after: `L674-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L674-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L674-L680) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1123)

```diff
-       m: () => nO
+       n: () => jD,
+       o: () => BD,
+       p: () => rD,
+       t: () => GD,
+       w: () => zD,
+       y: () => LD,
+       z: () => hD
```

#### 46. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1125-L1264` → after: `L682-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L682-L689) · [Before (L1125-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1125-L1264)

```diff
-     const kO = ["sine", "triangle", "square", "sawtooth"],
-       LO = 55,
-       zO = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
- ... (124 more removed lines; see GitHub link above)
+     var kD = FD(55543),
+       sD = FD.n(kD);
+     const UD = 10,
+       xD = 7;
+ 
+     function dD(DD, JD) {
+       return sD().isCallExpression(DD) && sD().isPropertyAccessExpression(DD.expression) && "api" === DD.expression.expression.getText(JD)
+     }
```

#### 47. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1267` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L692) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1267)

```diff
-       return "string" !== typeof OO ? OO : Object.hasOwn(zO, OO) ? zO[OO] : null
+       return (null !== DD && void 0 !== DD && DD.isUnion() ? DD.types : DD ? [DD] : []).filter((DD => DD.isStringLiteral())).map((DD => DD.value))
```

#### 48. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1270-L1271` → after: `L695-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L695-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L695-L702) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1270-L1271)

```diff
-     function dO(OO, yO, EO) {
-       return Math.min(EO, Math.max(yO, OO))
+     function pD(DD, JD) {
+       var FD;
+       const kD = DD.getPropertiesOfType(DD.getNonNullableType(JD)),
+         sD = null !== (FD = kD.find((DD => "color" === DD.name))) && void 0 !== FD ? FD : kD[0];
+       if (!sD) return;
+       const UD = DD.typeToString(DD.getNonNullableType(DD.getTypeOfSymbol(sD))),
+         xD = "color" === sD.name ? '"red"' : UD.includes("number") ? "1" : "boolean" === UD ? "true" : '"..."';
+       return `{ ${sD.name}: ${xD} }`
```

#### 49. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1275-L1295` → after: `L706-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L706-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/117.js#L706-L719) · [Before (L1275-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/117.js#L1275-L1295)

```diff
-       const yO = dO(OO.durationMs, 10, 500),
-         EO = dO(OO.attackMs, 0, yO),
-         {
-           intonation: LO
-         } = OO;
-       return {
-         waveform: kO.includes(OO.waveform) ? OO.waveform : "sine",
-         pitchHz: dO(OO.pitchHz, 20, 4e3),
-         glideSemitones: dO(OO.glideSemitones, -24, 24),
-         durationMs: yO,
-         attackMs: EO,
-         releaseMs: dO(OO.releaseMs, 0, yO - EO),
-         lowpassHz: null === OO.lowpassHz ? null : dO(OO.lowpassHz, 20, 2e4),
-         volume: dO(OO.volume, 0, 2),
-         intonation: {
-           variationSemitones: dO(LO.variationSemitones, 0, 6),
- ... (5 more removed lines; see GitHub link above)
+       const JD = DD.replace(/\s+/g, " ");
+       return JD.length > 40 ? `${JD.slice(0,37)}...` : JD
+     }
+ 
+     function jD(DD) {
+       return DD.isUnion() ? DD.types.every((DD => 0 !== (DD.flags & sD().TypeFlags.Object))) : 0 !== (DD.flags & sD().TypeFlags.Object)
+     }
+ 
+     function tD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const kD = DD.getNonNullableType(JD);
+       if (kD.isUnion()) {
+         const JD = [...new Set(kD.types.map((JD => tD(DD, JD, FD))))];
+         return JD.length > xD ? `${JD.slice(0,xD).join(" or ")} or ...` : JD.join(" or ")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L14` → after: `L4-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L4-L171) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L4-L14)

```diff
-   41478: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => LO,
-       f: () => kO
-     });
-     const kO = 3,
-       LO = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
+     9334: (DD, JD, FD) => {
+       FD.d(JD, {
+         b: () => LD
+       });
+       var kD = FD(66),
+         sD = FD(1862),
+         UD = FD(1927),
+         xD = FD(3016),
+         dD = FD(1385),
+         uD = FD(1875),
+         pD = FD(1761),
+         zD = FD(1788),
+         jD = FD(1319),
+         tD = FD.n(jD),
+         eD = FD(9325),
+         yD = FD(1349);
+ ... (152 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L16-L77` → after: `L173-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L173-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L173-L214) · [Before (L16-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L16-L77)

```diff
-   },
-   41483: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => zO,
-       f: () => LO
-     });
-     let kO = () => null;
- 
-     function LO(OO) {
-       kO = OO
-     }
- 
-     function zO(OO, yO) {
-       return kO(OO, yO)
-     }
-   },
- ... (46 more removed lines; see GitHub link above)
+     },
+     7660: (DD, JD, FD) => {
+       FD.d(JD, {
+         b: () => tD
+       });
+       var kD = FD(1319),
+         sD = FD.n(kD),
+         UD = FD(1788),
+         xD = FD(1875),
+         dD = FD(4987),
+         uD = FD(791),
+         pD = FD(4928),
+         zD = FD(6306),
+         jD = FD(1349);
+ 
+       function tD(DD) {
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L79` → after: `L216-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L216-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L216-L231) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L79)

```diff
-     }
+     },
+     9325: (DD, JD, FD) => {
+       FD.d(JD, {
+         e: () => dD,
+         g: () => xD
+       });
+       var kD = FD(424),
+         sD = FD(1447);
+       const UD = {
+         manuallyApproved: "studio:approvalStatusManuallyApproved",
+         manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+         manuallyDenied: "studio:approvalStatusManuallyDenied",
+         autoApproved: "studio:approvalStatusAutoApproved",
+         notApproved: "studio:approvalStatusNotApproved",
+         notIndexed: "studio:approvalStatusNotIndexed"
+       };
```

#### 4. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L81-L85` → after: `L233-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L233-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L233-L292) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L81-L85)

```diff
-     function UO(OO, yO) {
-       for (const kO of BO) try {
-         kO(OO)
-       } catch (EO) {
-         yO(EO)
+       function xD() {
+         const {
+           t: DD,
+           selectedLanguage: JD
+         } = (0, sD.I)();
+         return {
+           statusText: JD => DD(UD[JD]),
+           rowText: FD => {
+             const UD = (DD, FD) => (0, kD.hb)((0, sD.s)(JD.code, DD), 0, FD),
+               xD = (JD, FD) => null === FD ? JD : DD("studio:approvalWithMinDays", {
+                 value: JD,
+                 days: FD
+               });
+             switch (FD.kind) {
+               case "ownerAccountAge": {
+                 const JD = FD.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+ ... (44 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L89-L91` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L295-L296) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L89-L91)

```diff
-     function RO(OO) {
-       return HO.add(OO), () => {
-         HO.delete(OO)
+       function dD(DD) {
+         return null === DD.manualOverride && DD.rows.some((DD => "reportHold" === DD.kind && !DD.passed))
```

#### 6. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L93-L101` → after: `L298-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L298-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L298-L436) · [Before (L93-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L93-L101)

```diff
-     }
- 
-     function KO(OO, yO) {
-       const EO = QO < 0 ? 0 : OO - QO;
-       QO = OO;
-       for (const LO of HO) try {
-         LO(EO)
-       } catch (kO) {
-         yO(kO)
+     },
+     7763: (DD, JD, FD) => {
+       FD.d(JD, {
+         d: () => rD
+       });
+       var kD = FD(66),
+         sD = FD(1319),
+         UD = FD.n(sD),
+         xD = FD(7723),
+         dD = FD(1875),
+         uD = FD(1447),
+         pD = FD(5916),
+         zD = FD(6033),
+         jD = FD(1788),
+         tD = FD(5924),
+         eD = FD(7772),
+ ... (123 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L103` → after: `L438-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L438-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L438-L449) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L103)

```diff
-     }
+     },
+     7781: (DD, JD, FD) => {
+       FD.d(JD, {
+         e: () => zD,
+         f: () => pD
+       });
+       var kD = FD(66),
+         sD = FD(1862),
+         UD = FD(1447),
+         xD = FD(105),
+         dD = FD(5864),
+         uD = FD(1349);
```

#### 8. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L105-L107` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L451-L452) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L105-L107)

```diff
-     function cO(OO) {
-       return hO.add(OO), () => {
-         hO.delete(OO)
+       function pD() {
+         return !(0, xD.isMobile)()
```

#### 9. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L111-L113` → after: `L455-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L455-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L455-L487) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L111-L113)

```diff
-     function FO(OO) {
-       return VO.add(OO), () => {
-         VO.delete(OO)
+       function zD(DD) {
+         let {
+           disabled: JD,
+           openFolderPicker: FD,
+           onFiles: xD
+         } = DD;
+         const {
+           t: zD
+         } = (0, UD.I)(), jD = (0, kD.useRef)(null);
+         return (0, uD.jsxs)("div", {
+           className: "PackPickButtons",
+           "data-pad-mouse-only": !0,
+           children: [(0, uD.jsx)("input", {
+             ref: jD,
+             type: "file",
+             accept: ".zip,application/zip",
+ ... (17 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L115-L116` → after: `L489-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L489-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L489-L506) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L115-L116)

```diff
-     }
-     let fO = 0;
+     },
+     7757: (DD, JD, FD) => {
+       FD.d(JD, {
+         d: () => hD,
+         g: () => rD
+       });
+       var kD = FD(5916),
+         sD = FD(3047),
+         UD = FD(66),
+         xD = FD(1319),
+         dD = FD.n(xD),
+         uD = FD(1530),
+         pD = FD(1875),
+         zD = FD(5913),
+         jD = FD(1748),
+         tD = FD(7763),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L118-L120` → after: `L508-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L508-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L508-L510) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L118-L120)

```diff
-     function GO(OO) {
-       fO += OO
-     }
+       function hD() {
+         var DD;
+         const [, JD] = (0, UD.useReducer)((DD => DD + 1), 0);
```

#### 12. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L122-L125` → after: `L512-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L512-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L512-L558) · [Before (L122-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L122-L125)

```diff
-     function ZO() {
-       const OO = fO;
-       return fO = 0, OO
-     }
+         function FD(DD) {
+           zD.c.setFromJson(DD, "player");
+           const FD = zD.c.saveTexturePack(),
+             kD = zD.c.toJson();
+           FD.then((DD => {
+             DD && (0, eD.d)(kD)
+           })), JD()
+         }
+         async function xD(DD) {
+           if (zD.c.getId() !== DD.metaData.id) {
+             if (zD.c.getId() === sD.p.CUSTOM && zD.c.getFromFolderName()) {
+               const DD = jD.NotificationProvider.showPromptPopup({
+                 title: "settingsMenu:loseChangesTitle",
+                 subtitle: "settingsMenu:loseChangesSubtitle",
+                 confirmText: "general:continue",
+                 destructive: !0,
+ ... (31 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L127-L129` → after: `L560-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L560-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L560-L602) · [Before (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L127-L129)

```diff
-     function vO(OO) {
-       return wO.add(OO), () => {
-         wO.delete(OO)
+       function rD(DD) {
+         let {
+           id: JD,
+           isSelected: FD,
+           setSelected: xD,
+           disabled: zD = !1
+         } = DD;
+         const [jD, tD] = (0, UD.useState)(!0), [eD, hD] = (0, UD.useState)(""), [rD, GD] = (0, UD.useState)(""), [BD, LD] = (0, UD.useState)(""), SD = (0, UD.useRef)({});
+         return (0, UD.useEffect)((() => {
+           (0, kD.j)(JD).then((DD => {
+             var JD;
+             DD && (SD.current = DD, tD(!1), hD(SD.current.metaData.name), GD(SD.current.metaData.author), LD(null !== (JD = SD.current.metaData.previewImage) && void 0 !== JD ? JD : ""))
+           })).catch((DD => {
+             console.warn(`Failed to fetch texture pack ${JD}`, DD)
+           }))
+         }), [JD]), (0, yD.jsxs)(uD.e, {
+ ... (27 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L131` → after: `L604-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L604-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L604-L612) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L131)

```diff
-     }
+     },
+     7772: (DD, JD, FD) => {
+       FD.d(JD, {
+         c: () => dD,
+         d: () => xD,
+         f: () => UD
+       });
+       var kD = FD(5579);
+       const sD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];
```

#### 15. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L133-L135` → after: `L614-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L614-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L614-L618) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L133-L135)

```diff
-     function JO(OO) {
-       return bO.add(OO), () => {
-         bO.delete(OO)
+       function UD(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const kD = {};
+         for (const sD in FD) kD[sD] = `\0${sD}\0`;
+         return DD(JD, kD).replace(/\0(\w+)\0/g, ((DD, JD) => FD[JD]))
```

#### 16. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L137-L157` → after: `L620-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L620-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L620-L656) · [Before (L137-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L137-L157)

```diff
-     }
- 
-     function pO() {
-       tO = 0, gO = 0, QO = -1
-     }
- 
-     function mO(OO, yO) {
-       if ("paced" === OO) return gO += yO, null;
-       if ("drawn" !== OO && "skipped" !== OO) return null;
-       const EO = yO + gO;
-       return gO = 0, EO
-     }
- 
-     function jO(OO, yO, EO, LO) {
-       const zO = (0, kO.i)(yO),
-         nO = OO > 0 ? performance.now() : 0;
- ... (5 more removed lines; see GitHub link above)
+ 
+       function xD(DD) {
+         return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
+       }
+ 
+       function dD(DD) {
+         const JD = new Map(DD.map((DD => [uD(DD).join("."), DD])));
+         if (0 === JD.size) return [];
+         const FD = zD([...JD.values()]);
+         return 0 === FD[0].length ? [] : FD
+       }
+ 
+       function uD(DD) {
+         return sD.map((JD => JD(DD)))
+       }
+       const pD = sD.map((DD => new Set(kD.e.map(DD)).size));
+ ... (21 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L159-L163` → after: `L658-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L658-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L658-L689) · [Before (L159-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L159-L163)

```diff
-       if (OO > 0 && GO(performance.now() - nO), null !== EO) {
-         for (const OO of hO) try {
-           OO(EO)
-         } catch (dO) {
-           LO(dO)
+         return [...FD.values()]
+       }
+     },
+     9306: (DD, JD, FD) => {
+       FD.d(JD, {
+         e: () => jD,
+         f: () => xD,
+         i: () => dD
+       });
+       FD(9304);
+       var kD = FD(66),
+         sD = FD(7502),
+         UD = FD(1349);
+       const xD = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+ 
+       function dD(DD, JD) {
+ ... (16 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L165` → after: `L691-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L691-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L691-L704) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L165)

```diff
-         tO += EO
+         return FD < DD.length && JD.push(DD.slice(FD)), JD
+       }
+ 
+       function pD(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         const kD = DD.map(((DD, JD) => (0, UD.jsxs)("li", {
+           children: [uD(DD.text), DD.children.length > 0 && pD(DD.children, !1)]
+         }, JD)));
+         return JD ? (0, UD.jsx)("ol", {
+           start: FD,
+           children: kD
+         }) : (0, UD.jsx)("ul", {
+           children: kD
+         })
```

#### 19. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L167-L173` → after: `L706-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L706-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L706-L750) · [Before (L167-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L167-L173)

```diff
-       if ("drawn" === yO) {
-         const OO = tO;
-         tO = 0;
-         for (const yO of VO) try {
-           yO(OO)
-         } catch (dO) {
-           LO(dO)
+ 
+       function zD(DD, JD) {
+         switch (DD.kind) {
+           case "heading":
+             return DD.level <= 2 ? (0, UD.jsx)("h3", {
+               children: uD(DD.text)
+             }, JD) : (0, UD.jsx)("h4", {
+               children: uD(DD.text)
+             }, JD);
+           case "paragraph":
+             return (0, UD.jsx)("p", {
+               children: uD(DD.text)
+             }, JD);
+           case "list":
+             return (0, UD.jsx)(kD.Fragment, {
+               children: pD(DD.items, DD.ordered)
+ ... (29 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L176-L179` → after: `L753-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L753-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L753-L767) · [Before (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L176-L179)

```diff
-       for (const kO of bO) try {
-         kO(OO, zO)
-       } catch (dO) {
-         LO(dO)
+ 
+       function jD(DD) {
+         let {
+           markdown: JD
+         } = DD, FD = 0;
+         return (0, UD.jsx)("div", {
+           className: "StudioAiAnswerText",
+           children: (0, sD.v)(JD).map(((DD, JD) => {
+             if ("list" !== DD.kind || !DD.ordered) return FD = 0, zD(DD, JD);
+             const sD = FD + 1;
+             return FD += DD.items.length, (0, UD.jsx)(kD.Fragment, {
+               children: pD(DD.items, !0, sD)
+             }, JD)
+           }))
+         })
```

#### 21. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L181-L479` → after: `L769-L4541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L769-L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L769-L4541) · [Before (L181-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L181-L479)

```diff
-     }
-   },
-   7279: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => LO,
-       f: () => zO,
-       i: () => nO,
-       k: () => kO,
-       n: () => dO
-     });
-     const kO = {
-         Mouse1: 1,
-         Mouse2: 2,
-         Mouse3: 3,
-         "Alt+Left Click": 4,
-         F2: 5,
- ... (283 more removed lines; see GitHub link above)
+     },
+     7671: (DD, JD, FD) => {
+         FD.r(JD), FD.d(JD, {
+           default: () => Og
+         });
+         var kD = FD(66),
+           sD = FD(1952),
+           UD = FD(1319),
+           xD = FD.n(UD),
+           dD = FD(1299),
+           uD = FD(409),
+           pD = FD(414),
+           zD = FD(734),
+           jD = FD(424),
+           tD = FD(1972),
+           eD = FD(1293),
+ ... (3757 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L481-L494` → after: `L4543-L4638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4543-L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L4543-L4638) · [Before (L481-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L481-L494)

```diff
-           LO !== yO && (yO = LO, OO(kO.j.UiCapture, kO.z.Keyboard, 0, 0, LO ? kO.z.Keyboard : 0))
-         },
-         LO = OO => {
-           EO(OO.target)
-         },
-         zO = OO => {
-           EO(OO.relatedTarget)
-         },
-         dO = () => {
-           EO(document.activeElement)
-         },
-         BO = {
-           capture: !0,
-           passive: !0
+           return {
+             ...DD,
+             nodes: DD.nodes.filter((DD => !JD.includes(DD)))
+           }
+         }
+ 
+         function bs(DD) {
+           if ("object" !== typeof DD || null === DD) return null;
+           const {
+             game_category_id: JD,
+             event_type: FD,
+             event_value: kD
+           } = DD;
+           return "string" !== typeof JD || "string" !== typeof FD || "string" !== typeof kD ? null : {
+             game_category_id: JD,
+             event_type: FD,
+ ... (80 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L496-L522` → after: `L4640-L32410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4640-L32410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/118.js#L4640-L32410) · [Before (L496-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/118.js#L496-L522)

```diff
-       return document.addEventListener("focusin", LO, BO), document.addEventListener("focusout", zO, BO), document.addEventListener("keydown", dO, BO), EO(document.activeElement), () => {
-         document.removeEventListener("focusin", LO, BO), document.removeEventListener("focusout", zO, BO), document.removeEventListener("keydown", dO, BO)
-       }
-     }
-     const BO = new Map;
- 
-     function HO(OO, yO) {
-       var EO;
-       let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       BO.set(kO, (null !== (EO = BO.get(kO)) && void 0 !== EO ? EO : 0) & ~OO | yO & OO);
-       let zO = 0;
-       for (const LO of BO.values()) zO |= LO;
-       return (0, LO.B)(OO, zO & OO)
-     }
-   },
-   12428: (OO, yO, EO) => {
- ... (11 more removed lines; see GitHub link above)
+ 
+         function ms(DD) {
+           let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+             FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : is;
+           const kD = DD.totals.length,
+             sD = DD.totals.map((DD => Math.max(0, DD))),
+             UD = [];
+           for (let SD = 0; SD < kD; SD++) {
+             UD.push([]);
+             for (let JD = 0; JD < kD; JD++) {
+               const kD = (Ys(DD.both, SD, JD) + Ys(DD.both, JD, SD)) / 2;
+               UD[SD].push(Math.round(Math.min(kD, Math.min(sD[SD], sD[JD]) * (1 + FD.sketchError))))
+             }
+           }
+           const xD = (JD, FD) => Math.min(Ys(DD.before, JD, FD), UD[JD][FD]),
+             dD = sD.map((DD => DD >= FD.minPlayers)),
+ ... (27755 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/119.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/119.js#L2)

```diff
- export const ids = [119, 120];
+ export const ids = [119];
```

#### 2. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4-L55` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/119.js#L4-L6) · [Before (L4-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/119.js#L4-L55)

```diff
-   7271: (OO, yO, EO) => {
-     EO.d(yO, {
-       $: () => QO,
-       $b: () => PO,
-       A: () => nO,
-       B: () => dO,
-       Db: () => TO,
-       E: () => kO,
-       Eb: () => rO,
-       Gb: () => CO,
-       Hb: () => YO,
-       I: () => zO,
-       Kb: () => uO,
-       Lb: () => NO,
-       M: () => FO,
-       Mb: () => qO,
- ... (36 more removed lines; see GitHub link above)
+   7511: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => kD
```

#### 3. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L57-L1003` → after: `L8-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/119.js#L8-L4585) · [Before (L57-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/119.js#L57-L1003)

```diff
-     const kO = 32,
-       LO = 33.333333333333336,
-       zO = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (931 more removed lines; see GitHub link above)
+     const kD = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4562 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4` → after: `L4-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/120.js#L4-L119) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/120.js#L4)

```diff
-   7271: (OO, yO, EO) => {
+   7589: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => rD,
+       f: () => GD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(66),
+       xD = FD(1447),
+       dD = FD(7598),
+       uD = FD(2677),
+       pD = FD(4150),
+       zD = FD(7600),
+       jD = FD(1349);
+     const tD = new WeakMap;
+     let eD = 0;
+ ... (100 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L34-L55` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/120.js#L122) · [Before (L34-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/120.js#L34-L55)

```diff
-       eb: () => fO,
-       gb: () => HO,
-       gc: () => aO,
-       h: () => SO,
-       j: () => cO,
-       jb: () => bO,
-       kc: () => JO,
-       m: () => eO,
-       nb: () => wO,
-       nc: () => pO,
-       p: () => gO,
-       qb: () => sO,
-       qc: () => WO,
-       s: () => vO,
-       ub: () => iO,
-       uc: () => LO,
- ... (6 more removed lines; see GitHub link above)
+       d: () => GD
```

#### 3. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L57-L362` → after: `L124-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L124-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/120.js#L124-L561) · [Before (L57-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/120.js#L57-L362)

```diff
-     const kO = 32,
-       LO = 33.333333333333336,
-       zO = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (290 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(1855),
+       UD = FD(2677),
+       xD = FD(7527),
+       dD = FD(1349);
+     const uD = (0, kD.memo)((function(DD) {
+       let {
+         initialParameters: JD
+       } = DD;
+       const FD = (0, kD.useRef)(null),
+         sD = (0, kD.useRef)(null),
+         uD = (0, kD.useRef)(0),
+         pD = (0, kD.useRef)(null),
+         zD = JD.description,
+         jD = JD.hU,
+         {
+ ... (422 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L365-L369` → after: `L581-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L581-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/120.js#L581-L845) · [Before (L365-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/120.js#L365-L369)

```diff
-       PO = {
-         UiText: 0,
-         Environment: 6,
-         Hud: 12,
-         Count: 19
+       zD = 1.08,
+       jD = .8,
+       tD = .95,
+       eD = 8,
+       yD = "[\"')\\]\u300d\u300f\uff09]*",
+       hD = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${yD}$`),
+       rD = new RegExp(`[?\uff1f]${yD}$`),
+       GD = new RegExp(`[!\uff01]${yD}$`),
+       BD = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+       LD = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
+       SD = new RegExp(`[${LD}]`),
+       fD = new RegExp(`[${LD}]|[^${LD}]+`, "g"),
+       nD = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;
+ 
+     function qD(DD) {
+       let JD = 2166136261;
+ ... (249 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L371-L384` → after: `L847-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L847-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/120.js#L847-L878) · [Before (L371-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/120.js#L371-L384)

```diff
-       rO = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShi … [truncated]
-       WO = {
-         SkyTable: 600,
-         SkyImagesReady: 601,
-         SkyTableHeaderBytes: 8,
-         SkyTableEntryBytes: 92,
-         SkyImagesReadyBytes: 32,
-         KindNone: 0,
-         KindCustom: 1,
-         KindEarth: 2,
-         AddedId: 65534,
-         MaxAdded: 32,
-         CubeFaces: 6,
-         Failed: 0
+       timedClick: class {
+         constructor(DD, JD, FD) {
+           var kD;
+           this.resolveRequest = JD, this.tearDownNotification = FD, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = DD, this.timeWindowMs = null !== (kD = this.parameters.GU) && void … [truncated]
+         }
+         handleMouseInput(DD) {
+           if (!DD || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(DD) {
+           this.isCompleted = !0, this.resolveRequest(DD)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L386-L411` → after: `L880-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L880-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/120.js#L880-L941) · [Before (L386-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/120.js#L386-L411)

```diff
-       AO = {
-         Bytes: 88,
-         Inclination: 0,
-         Turbidity: 1,
-         Luminance: 2,
-         Rayleigh: 3,
-         MieCoefficient: 4,
-         MieDirectionalG: 5,
-         Distance: 6,
-         Azimuth: 7,
-         Params: 8,
-         SunPosition: 256,
-         CameraOffsetX: 512,
-         CameraOffsetY: 1024,
-         CameraOffsetZ: 2048,
-         Up: 4096,
- ... (10 more removed lines; see GitHub link above)
+       gravityBar: class {
+         constructor(DD, JD, FD) {
+           var kD;
+           this.resolveRequest = JD, this.tearDownNotification = FD, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const sD = DD;
+           this.parameters = {
+             ...sD,
+             fU: UD.d.clamp(sD.fU, .05, 1)
+           }, this.progress = null !== (kD = sD.jU) && void 0 !== kD ? kD : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(DD) {
+           this.isMouseDown = DD
+         }
+         handleTick(DD) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(DD))
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L413-L569` → after: `L943-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L943-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/120.js#L943-L989) · [Before (L413-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/120.js#L413-L569)

```diff
-       eO = {
-         None: 0,
-         InputOverCapacity: 1,
-         InputTruncated: 2,
-         InputUnknownKind: 3,
-         InputNonFinite: 4,
-         NetOverCapacity: 16,
-         NetTruncated: 17,
-         NetOversize: 18,
-         NetBadKind: 19,
-         NetConnUnknown: 20,
-         NetConnBackwards: 21,
-         WorkerOverCapacity: 32,
-         WorkerTruncated: 33,
-         WorkerUnknownKind: 34,
-         TimeNonFinite: 48,
- ... (141 more removed lines; see GitHub link above)
+       precisionBar: class {
+         constructor(DD, JD, FD) {
+           var kD, sD, xD, dD, uD;
+           this.resolveRequest = JD, this.tearDownNotification = FD, this.startTime = void 0, this.speed = void 0, this.VU = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const pD = DD;
+           this.parameters = {
+             ...pD,
+             speed: null !== (kD = pD.speed) && void 0 !== kD ? kD : .5,
+             VU: UD.d.clamp(pD.VU, .05, 1),
+             label: null !== (sD = pD.label) && void 0 !== sD ? sD : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (xD = pD.icon) && void 0 !== xD ? xD : null,
+             scale: null !== (dD = pD.scale) && void 0 !== dD ? dD : 1,
+             rotation: null !== (uD = pD.rotation) && void 0 !== uD ? uD : 0
+           }, this.speed = this.parameters.speed, this.VU = this.parameters.VU, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L571` → after: `L991-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L991-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/120.js#L991-L1126) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/120.js#L571)

```diff
-       SO = 8,
+       rhythmClick: class {
+         constructor(DD, JD, FD) {
+           this.resolveRequest = JD, this.tearDownNotification = FD, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = DD, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(DD) {
+           if (!DD || this.isCompleted) return;
+           const JD = this.getOuterCircleProgress();
+           if (JD <= this.parameters.mU && JD >= -this.parameters.mU) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.TU) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, xD.B)(this.parameters.KU) && this.misses > this.parameters.KU ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (120 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L573-L598` → after: `L1128-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L1128-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/120.js#L1128-L1297) · [Before (L573-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/120.js#L573-L598)

```diff
-         GameCodeMessage: 4,
-         NewOtherEntitySettings: 23,
-         NewClientOptions: 37,
-         Chat: 64,
-         ChatRemoved: 108,
-         UiRequestPopup: 8,
-         TaskProgress: 9,
-         CustomKillfeed: 15,
-         TopRightHelper: 24,
-         NewUiRequest: 51,
-         PlayerKilled: 61,
-         OverShopInfo: 43,
-         ShowShopTutorial: 76,
-         SetCookie: 0,
-         LeaveValues: 85,
-         CustomAnalyticsEvent: 31,
- ... (10 more removed lines; see GitHub link above)
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+             exclaimLiftSemitones: 1.5
+           },
+           syllableMs: 60
+ ... (154 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L2)

```diff
- export const ids = [120, 121];
+ export const ids = [121];
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4-L25860` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L4) · [Before (L4-L25860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L4-L25860)

```diff
-   43580: (OO, yO, EO) => {
-     var kO = {
-       "./67/67_Atlas.png": 30140,
-       "./67/67_Model.glb": 36486,
-       "./67/67_Reconstructed.glb": 36489,
-       "./67/variations/0_67_default.png": 30148,
-       "./Armour Collector/Armour Collector_Atlas.png": 30152,
-       "./Armour Collector/Armour Collector_Model.glb": 36495,
-       "./Armour Collector/Armour Collector_Reconstructed.glb": 36502,
-       "./Armour Collector/variations/0_armour collector_default.png": 30159,
-       "./Bear/BearSaddle_Atlas.png": 30168,
-       "./Bear/Bear_Atlas.png": 30174,
-       "./Bear/Bear_Model.glb": 36509,
-       "./Bear/variations/0_bear_default.png": 30177,
-       "./Bobino Musculino/Bobino Musculino_Atlas.png": 30185,
-       "./Bobino Musculino/Bobino Musculino_Model.glb": 36517,
- ... (25841 more removed lines; see GitHub link above)
+   42215: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L25864-L25883` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L7) · [Before (L25864-L25883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L25864-L25883)

```diff
-       h: () => zO,
-       k: () => kO
-     });
-     const kO = 1 / 1200;
-     let LO = function(OO) {
-         return OO[OO.Rotation = 0] = "Rotation", OO[OO.Position = 1] = "Position", OO[OO.Scale = 2] = "Scale", OO
-       }({}),
-       zO = function(OO) {
-         return OO[OO.Once = 0] = "Once", OO[OO.Loop = 1] = "Loop", OO[OO.Hold = 2] = "Hold", OO
-       }({}),
-       nO = function(OO) {
-         return OO[OO.Warning = 0] = "Warning", OO[OO.Error = 1] = "Error", OO
-       }({})
-   },
-   43872: (OO, yO, EO) => {
-     EO.d(yO, {
- ... (4 more removed lines; see GitHub link above)
+       g: () => kD
```

#### 4. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L25885-L25938` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L9-L14) · [Before (L25885-L25938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L25885-L25938)

```diff
-     const kO = 2048,
-       LO = 8192,
-       zO = 10,
-       nO = 14,
-       dO = 2,
-       BO = 4,
-       HO = 8,
-       QO = new WeakMap;
- 
-     function hO(OO) {
-       let yO = QO.get(OO);
-       if (void 0 === yO) {
-         var EO, kO;
-         yO = gO(OO.blendWeight) + (null !== (EO = null === (kO = OO.animTimeUpdate) || void 0 === kO ? void 0 : kO.cost) && void 0 !== EO ? EO : 0);
-         for (const EO of OO.bones)
-           for (const OO of [EO.rotation, EO.position, EO.scale]) null !== OO && (yO += VO(OO));
- ... (38 more removed lines; see GitHub link above)
+     const kD = 3,
+       sD = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 5. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L25943` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L17) · [Before (L25943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L25943)

```diff
-   43879: (OO, yO, EO) => {
+   42221: (DD, JD, FD) => {
```

#### 6. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L25946-L26048` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L20) · [Before (L25946-L26048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L25946-L26048)

```diff
-       h: () => zO,
-       i: () => LO,
-       k: () => HO,
-       m: () => BO
-     });
-     var kO = EO(43863);
-     let LO = function(OO) {
-       return OO[OO.GroundSpeed = 0] = "GroundSpeed", OO[OO.ForwardSpeed = 1] = "ForwardSpeed", OO[OO.IntentSpeed = 2] = "IntentSpeed", OO[OO.VerticalSpeed = 3] = "VerticalSpeed", OO[OO.TurnRate = 4] = "TurnRate", OO[OO.Occupied = 5] = "Occupied", OO[OO.OnGround = 6] = "OnGround", … [truncated]
-     }({});
-     const zO = new Map([
-         ["groundSpeed", LO.GroundSpeed],
-         ["forwardSpeed", LO.ForwardSpeed],
-         ["intentSpeed", LO.IntentSpeed],
-         ["verticalSpeed", LO.VerticalSpeed],
-         ["turnRate", LO.TurnRate],
-         ["occupied", LO.Occupied],
- ... (87 more removed lines; see GitHub link above)
+       h: () => sD
```

#### 7. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26050-L26406` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L22) · [Before (L26050-L26406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26050-L26406)

```diff
-     var kO = EO(690),
-       LO = EO(687),
-       zO = EO(41977),
-       nO = EO(43845),
-       dO = EO(43854);
-     class BO extends Error {}
- 
-     function HO(OO) {
-       return {
-         constant: OO,
-         input: -1
-       }
-     }
- 
-     function QO(OO, yO) {
-       return void 0 === OO ? 0 : tO(OO, 0, .001, 1e3, yO)
- ... (341 more removed lines; see GitHub link above)
+     let kD = () => null;
```

#### 8. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26409-L26537` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L25) · [Before (L26409-L26537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26409-L26537)

```diff
-       return function(OO) {
-         return uO.has(OO)
-       }(OO) ? TO : lO
-     }
-     const IO = new Map([...qO].map((OO => [OO.toLowerCase(), OO])));
- 
-     function YO(OO, yO) {
-       const EO = "builtIn" === yO,
-         kO = EO ? xO : qO,
-         LO = [],
-         zO = (OO, yO) => {
-           LO.push({
-             severity: UO.b.Error,
-             source: OO,
-             message: yO
-           })
- ... (113 more removed lines; see GitHub link above)
+       kD = DD
```

#### 9. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26541-L26711` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L29) · [Before (L26541-L26711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26541-L26711)

```diff
-       return {
-         severity: UO.b.Warning,
-         source: OO,
-         message: yO
-       }
-     }
-   },
-   43883: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => LO,
-       h: () => nO,
-       i: () => zO
-     });
-     var kO = EO(43857);
-     class LO {
-       constructor(OO, yO) {
- ... (155 more removed lines; see GitHub link above)
+       return kD(DD, JD)
```

#### 10. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26714` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L32) · [Before (L26714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26714)

```diff
-   43854: (OO, yO, EO) => {
+   7532: (DD, JD, FD) => {
```

#### 11. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26716-L26717` → after: `L34-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L34-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L34-L39) · [Before (L26716-L26717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26716-L26717)

```diff
-       c: () => tO,
-       g: () => gO,
+       C: () => VD,
+       E: () => BD,
+       F: () => xD,
+       I: () => dD,
+       M: () => cD,
+       e: () => ID,
```

#### 12. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26722` → after: `L44-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L44-L48) · [Before (L26722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26722)

```diff
-       p: () => DO
+       o: () => nD,
+       p: () => LD,
+       t: () => fD,
+       x: () => CD,
+       y: () => ZD
```

#### 13. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26724-L26728` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L50-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L50-L56) · [Before (L26724-L26728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26724-L26728)

```diff
-     var kO = EO(43857),
-       LO = EO(43863);
-     const zO = /^-?\d+(\.\d+f?)?$/,
-       nO = "{([",
-       dO = "})]";
+     var kD = FD(7537);
+     const sD = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let UD = sD;
```

#### 14. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26731-L26756` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L59) · [Before (L26731-L26756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26731-L26756)

```diff
-       return "" === OO || "0" === OO || OO.length > LO.c ? OO : zO.test(OO) ? (-parseFloat(OO)).toString() : function(OO, yO) {
-         if (OO.includes("return ")) return function(OO, yO) {
-           let EO = "",
-             kO = 0,
-             LO = 0;
-           for (;;) {
-             const zO = OO.indexOf("return ", LO);
-             if (-1 === zO) break;
-             const nO = zO + 7,
-               dO = QO(OO, nO);
-             if (-1 !== dO) {
-               if (EO += OO.substring(kO, nO) + yO(OO.substring(nO, dO)), kO = dO, dO === OO.length) break;
-               LO = dO + 1
-             } else LO = hO(OO, nO) + 1
-           }
-           return EO + OO.substring(kO)
- ... (10 more removed lines; see GitHub link above)
+       UD = null !== DD && void 0 !== DD ? DD : sD
```

#### 15. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26759-L26781` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L62) · [Before (L26759-L26781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26759-L26781)

```diff
-     function HO(OO) {
-       let yO, EO = !0,
-         kO = 0,
-         LO = "";
-       for (const zO of OO) {
-         if (0 === kO) {
-           let OO, kO = !0;
-           if ("-" === zO && "*" !== yO && "/" !== yO) {
-             EO || yO || (LO += "+"), EO = !1;
-             continue
-           }
-           if (" " === zO || "\n" === zO) kO = !1;
-           else {
-             if ("+" === zO && "*" !== yO && "/" !== yO) {
-               LO += "-", EO = !1;
-               continue
- ... (7 more removed lines; see GitHub link above)
+     function dD() {
```

#### 16. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26785-L26789` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L75-L77) · [Before (L26785-L26789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26785-L26789)

```diff
-     function QO(OO, yO) {
-       if (yO >= OO.length || VO(OO[yO])) return -1;
-       for (let EO = yO + 1; EO < OO.length; EO++) {
-         if (";" === OO[EO]) return EO;
-         if (VO(OO[EO])) return -1
+     function GD(DD) {
+       return uD.add(DD), () => {
+         uD.delete(DD)
```

#### 17. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26795-L26797` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L82-L86) · [Before (L26795-L26797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26795-L26797)

```diff
-       for (let EO = yO; EO < OO.length; EO++)
-         if (VO(OO[EO])) return EO;
-       return OO.length
+       for (const kD of uD) try {
+         kD(DD)
+       } catch (FD) {
+         JD(FD)
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26801-L26810` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L90-L92) · [Before (L26801-L26810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26801-L26810)

```diff
-       return "\n" === OO || "\r" === OO || "\u2028" === OO || "\u2029" === OO
-     }
-     class tO extends Error {}
-     const gO = 3600,
-       wO = /^(\d+(\.\d*)?|\.\d+)$/;
- 
-     function bO(OO, yO) {
-       const EO = wO.test(OO) ? Number(OO) : NaN;
-       if (!(EO >= 0 && EO <= gO)) throw new tO(`${yO}: keyframe time "${OO}" must be a number of seconds from 0 to ${gO}`);
-       return EO
+       return pD.add(DD), () => {
+         pD.delete(DD)
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26814-L26817` → after: `L96-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L96-L102) · [Before (L26814-L26817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26814-L26817)

```diff
-       const EO = OO.lerp_mode;
-       if (void 0 === EO || "linear" === EO) return !1;
-       if ("catmullrom" === EO) return !0;
-       throw new tO(`${yO}: lerp_mode ${JSON.stringify(EO)} is not supported (linear or catmullrom)`)
+       const FD = zD < 0 ? 0 : DD - zD;
+       zD = DD;
+       for (const sD of pD) try {
+         sD(FD)
+       } catch (kD) {
+         JD(kD)
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26820-L26828` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L105-L107) · [Before (L26820-L26828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26820-L26828)

```diff
-     function UO(OO, yO, EO) {
-       if (fO(OO)) {
-         const kO = OO.pre,
-           LO = OO.post,
-           zO = [];
-         kO && zO.push(RO(kO, yO, EO));
-         const nO = Array.isArray(kO) && Array.isArray(LO) && kO.length === LO.length && kO.every(((OO, yO) => OO === LO[yO]));
-         if (LO && !nO && zO.push(RO(LO, yO, EO)), 0 === zO.length) throw new tO(`${EO}: a keyframe needs "post" and optionally "pre"`);
-         return zO
+     function fD(DD) {
+       return jD.add(DD), () => {
+         jD.delete(DD)
```

#### 21. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26833-L26854` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L111-L114) · [Before (L26833-L26854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26833-L26854)

```diff
-     function RO(OO, yO, EO) {
-       if ("number" === typeof OO || "string" === typeof OO) return [OO, OO, OO];
-       if (Array.isArray(OO)) return function(OO, yO) {
-         switch (yO) {
-           case kO.e.Position:
-             return [KO(OO[0]), OO[1], OO[2]];
-           case kO.e.Rotation:
-             return [KO(OO[0]), KO(OO[1]), OO[2]];
-           case kO.e.Scale:
-             return OO
-         }
-       }(function(OO, yO) {
-         for (const EO of OO)
-           if ("number" !== typeof EO && "string" !== typeof EO) throw new tO(`${yO}: vector elements must be numbers or Molang strings`);
-         if (1 === OO.length) {
-           const yO = OO[0];
- ... (6 more removed lines; see GitHub link above)
+     function nD(DD) {
+       return tD.add(DD), () => {
+         tD.delete(DD)
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26858` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L119) · [Before (L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26858)

```diff
-       return "number" === typeof OO ? 0 === OO ? 0 : -OO : BO(OO)
+       qD += DD
```

#### 23. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26861-L26868` → after: `L122-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L122-L124) · [Before (L26861-L26868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26861-L26868)

```diff
-     function cO(OO) {
-       let yO = !1;
-       for (let LO = 0; LO < OO.length; LO++) {
-         const zO = OO[LO],
-           nO = OO[LO + 1];
-         void 0 !== nO && 2 === nO.dataPoints.length && (EO = zO.dataPoints[zO.dataPoints.length - 1], kO = nO.dataPoints[0], String(EO[0]) === String(kO[0]) && String(EO[1]) === String(kO[1]) && String(EO[2]) === String(kO[2])) ? (nO.dataPoints.splice(0, 1), FO(zO), yO = !0) : vo … [truncated]
-       }
-       var EO, kO
+     function cD() {
+       const DD = qD;
+       return qD = 0, DD
```

#### 24. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26872` → after: `L128-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L128-L130) · [Before (L26872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26872)

```diff
-       OO.step = !0, OO.catmullRom = !1
+       return hD.add(DD), () => {
+         hD.delete(DD)
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L26876` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L134-L136) · [Before (L26876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L26876)

```diff
-       return "object" === typeof OO && null !== OO && !Array.isArray(OO)
+       return rD.add(DD), () => {
+         rD.delete(DD)
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27097` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L140) · [Before (L27097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27097)

```diff
-       return zE ??= (0, kE.n)(LE, "builtIn"), zE
+       eD = 0, yD = 0, zD = -1
```

#### 27. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27459-L27466` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L143-L147) · [Before (L27459-L27466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27459-L27466)

```diff
-     function NO(OO) {
-       return {
-         constant: OO,
-         readsClock: !1,
-         readsAnimTime: !1,
-         cost: 0,
-         evaluate: () => OO
-       }
+     function bD(DD, JD) {
+       if ("paced" === DD) return yD += JD, null;
+       if ("drawn" !== DD && "skipped" !== DD) return null;
+       const FD = JD + yD;
+       return yD = 0, FD
```

#### 28. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27468-L27571` → after: `L149-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L149-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L149-L157) · [Before (L27468-L27571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27468-L27571)

```diff
-     class IO {
-       constructor(OO, yO) {
-         this.tokens = OO, this.variableSlots = yO, this.index = 0, this.depth = 0, this.nodeCount = 0, this.readsClock = !1, this.readsAnimTime = !1
-       }
-       get nodes() {
-         return this.nodeCount
-       }
-       parseProgram() {
-         const OO = this.parseExpression();
-         if (this.accept(";") && this.peek().kind !== jO.End) throw new sO("multiple statements are not supported", this.peek().offset);
-         return this.expectEnd(), OO
-       }
-       parseExpression() {
-         this.enterNesting();
-         const OO = this.parseBinary(1);
-         if (!this.accept("?")) return this.depth--, OO;
- ... (88 more removed lines; see GitHub link above)
+ 
+     function TD(DD, JD, FD, sD) {
+       const UD = (0, kD.h)(JD),
+         xD = DD > 0 ? performance.now() : 0;
+       for (let kD = 0; kD < DD; kD++)
+         for (const DD of hD) try {
+           DD()
+         } catch (dD) {
+           sD(dD)
```

#### 29. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27573-L27590` → after: `L159-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L159-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L159-L163) · [Before (L27573-L27590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27573-L27590)

```diff
-         if (kO.length !== EO.arity) throw new sO(`'${yO.text}' takes ${EO.arity} argument(s) but was given ${kO.length}`, yO.offset);
-         const {
-           apply: LO
-         } = EO, [zO, nO, dO] = kO.map((OO => OO.evaluate));
-         if (kO.some((OO => null === OO.constant)))
-           for (let HO = 1; HO < (null !== (BO = EO.cost) && void 0 !== BO ? BO : 1); HO++) {
-             var BO;
-             this.countNode()
-           }
-         return 1 === kO.length ? this.compositeNode(kO, (OO => LO(zO(OO), 0, 0))) : 2 === kO.length ? this.compositeNode(kO, (OO => LO(zO(OO), nO(OO), 0))) : this.compositeNode(kO, (OO => LO(zO(OO), nO(OO), dO(OO))))
-       }
-       constantNode(OO) {
-         return this.countNode(), NO(OO)
-       }
-       dynamicNode(OO) {
-         return this.countNode(), {
- ... (2 more removed lines; see GitHub link above)
+       if (DD > 0 && ID(performance.now() - xD), null !== FD) {
+         for (const DD of jD) try {
+           DD(FD)
+         } catch (dD) {
+           sD(dD)
```

#### 30. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27593-L27615` → after: `L167-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L167-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L167-L173) · [Before (L27593-L27615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27593-L27615)

```diff
-       leafNode(OO) {
-         return this.countNode(), OO
-       }
-       compositeNode(OO, yO) {
-         return OO.every((OO => null !== OO.constant)) ? (this.countNode(), NO(yO(xO))) : this.dynamicNode(yO)
-       }
-       countNode() {
-         if (this.nodeCount++, this.nodeCount > 512) throw new sO("expression has more than 512 nodes", this.peek().offset)
-       }
-       enterNesting() {
-         if (this.depth++, this.depth > 64) throw new sO("expression is nested deeper than 64 levels", this.peek().offset)
-       }
-       peek() {
-         return this.tokens[Math.min(this.index, this.tokens.length - 1)]
-       }
-       accept(OO) {
- ... (7 more removed lines; see GitHub link above)
+       if ("drawn" === JD) {
+         const DD = eD;
+         eD = 0;
+         for (const JD of tD) try {
+           JD(DD)
+         } catch (dD) {
+           sD(dD)
```

#### 31. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27618-L27645` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L176-L177) · [Before (L27618-L27645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27618-L27645)

```diff
-       expectEnd() {
-         const OO = this.peek();
-         if (OO.kind !== jO.End) throw new sO(`unexpected ${lO(OO)}`, OO.offset)
-       }
-     }
-     const YO = OO => Number.isFinite(OO) ? OO : 0;
-     class XO {
-       constructor(OO, yO, EO, kO) {
-         this.root = OO, this.readsClock = yO, this.readsAnimTime = EO, this.cost = kO, this.constant = null
-       }
-       evaluate(OO) {
-         return YO(this.root(OO))
-       }
-     }
- 
-     function aO(OO, yO) {
- ... (12 more removed lines; see GitHub link above)
+       for (const kD of rD) try {
+         kD(DD, UD)
```

#### 32. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27647-L27651` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L179) · [Before (L27647-L27651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27647-L27651)

```diff
-         if (EO instanceof sO) return {
-           ok: !1,
-           error: `${EO.message} at offset ${EO.offset}`
-         };
-         throw EO
+         sD(dD)
```

#### 33. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27655` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L183) · [Before (L27655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27655)

```diff
-   44025: (OO, yO, EO) => {
+   7559: (DD, JD, FD) => {
```

#### 34. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27657` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L185) · [Before (L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27657)

```diff
-       b: () => bO,
+       e: () => sD,
```

#### 35. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27660-L27663` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L189) · [Before (L27660-L27663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27660-L27663)

```diff
-       k: () => BO,
-       l: () => VO,
-       m: () => wO,
-       o: () => gO
+       k: () => dD
```

#### 36. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27665-L27722` → after: `L191-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L191-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L191-L463) · [Before (L27665-L27722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27665-L27722)

```diff
-     var kO = EO(809),
-       LO = EO(12305),
-       zO = EO(44031);
- 
-     function nO(OO, yO) {
-       return null !== yO && void 0 !== yO ? yO : OO ? 0 : kO.i.ezBridgeGrowMs
-     }
-     const dO = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1]
-     ];
- 
-     function BO(OO, yO, EO, kO, LO) {
-       for (const [zO, nO, BO] of dO) {
- ... (42 more removed lines; see GitHub link above)
+     const kD = {
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+         F8: 8,
+         F9: 9,
+         Digit0: 10,
+         Digit1: 11,
+         Digit2: 12,
+         Digit3: 13,
+         Digit4: 14,
+         Digit5: 15,
+ ... (257 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27724-L27730` → after: `L465-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L465-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L465-L467) · [Before (L27724-L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27724-L27730)

```diff
-       e: () => DO,
-       i: () => tO,
-       l: () => hO,
-       n: () => dO,
-       p: () => RO,
-       q: () => BO,
-       u: () => VO
+       b: () => dD,
+       d: () => xD,
+       h: () => pD
```

#### 38. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27732-L27765` → after: `L469-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L469-L471) · [Before (L27732-L27765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27732-L27765)

```diff
-     var kO = EO(12400),
-       LO = EO(12305);
-     const zO = kO.v.map((OO => {
-         const yO = (0, kO.o)(OO.source, OO.reach).map((OO => LO.h[OO].id)),
-           EO = "water" === OO.family;
-         return Object.freeze({
-           name: OO.kind,
-           family: OO.family,
-           reach: OO.reach,
-           stepTicks: EO ? 5 : 10,
-           slopeDistance: EO ? 4 : 2,
-           sourceId: LO.h[OO.source].id,
-           fallingId: LO.h[(0, kO.k)(OO.source)].id,
-           flowingIds: Object.freeze(yO),
-           makesSources: EO,
-           stillId: LO.h[OO.still].id
- ... (18 more removed lines; see GitHub link above)
+     var kD = FD(4121),
+       sD = FD(4129);
+     const UD = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
```

#### 39. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27768` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L474) · [Before (L27768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27768)

```diff
-       return zO.find((yO => yO.name === OO))
+       return DD instanceof HTMLElement && (!!(DD.isContentEditable || DD instanceof HTMLTextAreaElement || DD instanceof HTMLSelectElement) || DD instanceof HTMLInputElement && !UD.has(DD.type))
```

#### 40. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27772` → after: `L478-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L478-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L478-L498) · [Before (L27772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27772)

```diff
-       return null === OO ? void 0 : nO.get(OO)
+       let JD = null;
+       const FD = FD => {
+           const sD = xD(FD);
+           sD !== JD && (JD = sD, DD(kD.j.UiCapture, kD.w.Keyboard, 0, 0, sD ? kD.w.Keyboard : 0))
+         },
+         sD = DD => {
+           FD(DD.target)
+         },
+         UD = DD => {
+           FD(DD.relatedTarget)
+         },
+         dD = () => {
+           FD(document.activeElement)
+         },
+         uD = {
+           capture: !0,
+ ... (5 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27815-L27818` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L504-L505) · [Before (L27815-L27818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27815-L27818)

```diff
-       return LO
-     }
- 
-     function KO() {
+       let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       uD.set(kD, (null !== (FD = uD.get(kD)) && void 0 !== FD ? FD : 0) & ~DD | JD & DD);
```

#### 42. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27820-L27900` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L507-L508) · [Before (L27820-L27900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27820-L27900)

```diff
-       for (const yO of zO) OO = Math.max(OO, yO.stillId, yO.sourceId, yO.fallingId, ...yO.flowingIds);
-       return OO
-     }
-   },
-   44358: (OO, yO, EO) => {
-     function kO(OO) {
-       return void 0 !== OO && null !== OO && OO > 0 ? OO : void 0
-     }
- 
-     function LO(OO, yO) {
-       var EO, LO;
-       const zO = OO.msPerRound,
-         nO = kO(yO.fireRate),
-         dO = void 0 === nO ? void 0 : 60 / nO * 1e3,
-         BO = null !== dO && void 0 !== dO ? dO : zO,
-         HO = kO(yO.fireRateWithHeldTouch),
- ... (65 more removed lines; see GitHub link above)
+       for (const sD of uD.values()) UD |= sD;
+       return (0, sD.v)(DD, UD & DD)
```

#### 43. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L27903-L27937` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/121.js#L511) · [Before (L27903-L27937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/121.js#L27903-L27937)

```diff
-   8948: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => hO,
-       f: () => LO,
-       j: () => VO
-     });
-     var kO = EO(8955);
- 
-     function LO(OO, yO) {
-       return OO && yO === kO.s.DEFAULT
-     }
-     const zO = 150,
-       nO = 1.6,
-       dO = 65,
-       BO = 500,
-       HO = .6,
- ... (19 more removed lines; see GitHub link above)
+   12805: (DD, JD, FD) => {
```
