# Changed — Bundle Modifications Report (Part 035 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `35 / 106` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 034](part-034.md) · [Part 036 →](part-036.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 33. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L449-L458` → after: `L267-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L267-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L267-L285) · [Before (L449-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L449-L458)

```diff
-         return !this.stopped
-       }
-       setEventWalker(TT) {
-         this.eventWalker = TT
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: TT
-         } = this.rings;
+         if (null !== jp) return void(Op() || this.isUsingCustomGameTexturePack(ap) || !await this.retryAfterFailure(ap, jp.error) || Op() || await this.packForGame(pp, op, void 0, Tp));
+         if (Op()) return void Dp();
+         null !== lp && (0, Bp.h)(lp.pack) && (this.host.warn(`the texture pack of ${ap} names files on other sites: the player's own shows`, null), lp = null);
+         const ip = null !== lp && null !== this.playerPack && (0, bp.b)(lp.pack, this.playerPack),
+           Up = null === lp || ip || await this.confirmed(lp.pack, ap) ? null : lp.key;
+         Op() ? Dp() : (null !== Up && (this.skippedKey = Up, lp = null), null === lp ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: lp.pack,
+           gameSource: lp.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+       holdsOtherGamePack(pp) {
+         return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(pp)
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L460-L478` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L287) · [Before (L460-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L460-L478)

```diff
-           const wT = this.unsentUiPrefs;
-           wT && TT.writeRecord(dT.sb.UiPrefs, 0, wT.nametagCutDistance, 0, (0, dT.Ne)(wT)) && (this.unsentUiPrefs = null);
-           const NT = this.unsentEnvPrefs;
-           NT && TT.writeRecord(dT.sb.EnvPrefs, (0, dT.te)(NT), NT.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
-           const yT = this.unsentLookPrefs;
-           yT && TT.writeRecord(dT.sb.Sensitivity, 0, yT.mouse, yT.touch, (0, mT.i)(yT.fovPercent)) && (this.unsentLookPrefs = null);
-           let rT = 0;
-           for (const {
-               aux: dT,
-               payload: xT
-             }
-             of this.unsentOptions) {
-             if (!TT.writeOptions(dT, xT)) {
-               if (TT.cursor > 0) break;
-               this.optionsDropped++
-             }
- ... (3 more removed lines; see GitHub link above)
+           return await gp(pp, op)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L480-L489` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L289) · [Before (L480-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L480-L489)

```diff
-           return this.crash(DT, wT), !1
-         }
-         return !0
-       }
-       setHoldDraws(TT) {
-         this.drawsHeld = TT
-       }
-       setUiPrefs(TT) {
-         this.unsentUiPrefs = {
-           ...TT
+           return this.host.warn(`the texture pack prompt of ${op} failed: the pack is skipped`, Zp), !1
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L492-L494` → after: `L292-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L292-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L292-L299) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L492-L494)

```diff
-       setEnvPrefs(TT) {
-         this.unsentEnvPrefs = {
-           ...TT
+       async retryAfterFailure(pp, op) {
+         var gp;
+         const Zp = null === (gp = this.confirmGamePack) || void 0 === gp ? void 0 : gp.failed;
+         if (void 0 === Zp) return !1;
+         try {
+           return await Zp(pp, op)
+         } catch (op) {
+           return this.host.warn(`the texture pack failure prompt of ${pp} failed: the pack is skipped`, op), !1
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L497-L499` → after: `L302-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L302-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L302-L311) · [Before (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L497-L499)

```diff
-       setLookPrefs(TT) {
-         this.unsentLookPrefs = {
-           ...TT
+       async readPlayerPack() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== pp && this.ownAnnouncements.delete(pp)) return;
+         await this.ready;
+         const op = this.ownChanges;
+         let gp;
+         try {
+           gp = await this.host.store.getItem(Op.c, !0)
+         } catch (Tp) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Tp)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L502-L554` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L320-L321) · [Before (L502-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L502-L554)

```diff
-       queueOptions(TT, wT) {
-         return !this.isStopped && (wT.byteLength > dT.mc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: TT,
-           payload: wT
-         }), !0))
-       }
-       setChunkCap(TT) {
-         return this.callCore("setChunkCap", null, (wT => wT.iwT(TT)))
-       }
-       shedMemory(TT) {
-         const wT = this.callCore("shedMemory", null, (wT => wT.pwT(TT)));
-         return 0 === wT ? null : wT
-       }
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (TT => {
-           TT.FwT()
- ... (37 more removed lines; see GitHub link above)
+       joinedWithout() {
+         this.picks++
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L556-L557` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L323-L324) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L556-L557)

```diff
-       setTextureLayers(TT) {
-         return this.callCore("setTextureLayers", !1, (wT => wT.swT(TT)))
+       dispose() {
+         this.Eb = !0, this.listeners.clear()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L559-L624` → after: `L326-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L326-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L326-L347) · [Before (L559-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L559-L624)

```diff
-       setBlockColours(TT) {
-         let {
-           blocks: wT,
-           counts: NT,
-           values: dT
-         } = TT;
-         return this.callCore("setBlockColours", !1, (TT => TT.h_(wT, NT, dT)))
-       }
-       terrainTextureNames() {
-         return this.callCore(nT, [], (TT => TT.CwT()))
-       }
-       setTerrainTextures(TT, wT, NT, dT) {
-         return this.callCore(nT, !1, (yT => yT.p_(TT, NT, wT, dT)))
-       }
-       setShaderPack(TT, wT, NT, dT, yT, rT) {
-         return this.callCore(vT, !1, (xT => {
- ... (50 more removed lines; see GitHub link above)
+       async readStored() {
+         const {
+           store: pp,
+           warn: op
+         } = this.host;
+         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, ap.d)(pp, !0, (pp => {
+           op("the custom game's texture pack wasn't removed from storage", pp)
+         })).then((pp => {
+           this.takeOneShot(pp)
+         }), (pp => {
+           op("the custom game's texture pack didn't read: the player's own shows", pp)
+         })), pp.getItem(Op.c, !0).then((pp => {
+           this.takeStoredOwn(pp)
+         }), (pp => {
+           op("the stored texture pack didn't read: the default pack shows", pp), this.takeStoredOwn(null)
+         }))]), this.update()
+ ... (6 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L627-L628` → after: `L350-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L350-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L350-L365) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L627-L628)

```diff
-       callCore(TT, wT, NT) {
-         if (this.stopped) return wT;
+       takeStoredOwn(pp) {
+         if (this.playerPicked || this.Eb) return;
+         if (this.ownChanges++, this.setOwn(Up(pp)), this.onGamePack) return;
+         const op = {
+           pack: this.playerPack,
+           gameSource: null
+         };
+         0 === this.changes ? this.state = op : this.change(op, !1)
+       }
+       async update() {
+         const pp = this.playerPack,
+           op = null === pp || void 0 === pp ? void 0 : pp.metaData.id;
+         if (!pp || !op || !this.host.fetchLatest || op === Tp.e || op === Tp.o.CUSTOM) return;
+         const gp = Tp.q[op];
+         if (void 0 === gp || pp.metaData.version >= gp) return;
+         let Zp;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L630` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L367) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L630)

```diff
-           return NT(this.core)
+           Zp = Up(await this.host.fetchLatest(op))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L632-L738` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L369) · [Before (L632-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L632-L738)

```diff
-           return this.crash(TT, dT), wT
-         }
-       }
-       readEvents(TT) {
-         this.netOffsets.length = 0;
-         const wT = this.headerView(),
-           NT = wT[dT.fb.EventsPtr],
-           yT = wT[dT.fb.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === yT) return aT;
-         const rT = [],
-           xT = this.memory().buffer;
-         if (NT % 4 !== 0 || NT + yT > xT.byteLength) return this.crash(sT, `events of ${yT} bytes at ${NT} outside ${xT.byteLength} bytes of memory`), aT;
-         const YT = new DataView(xT, NT, yT),
-           GT = this.rings.net,
-           oT = (wT, NT) => wT + NT <= TT ? GT.copyWritten(wT, NT) : null;
-         let VT = 0;
- ... (91 more removed lines; see GitHub link above)
+           return void this.host.warn(`texture pack ${op} didn't update to version ${gp}`, zp)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L740-L744` → after: `L371-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L371-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L371-L382) · [Before (L740-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L740-L744)

```diff
-         return rT
-       }
-       takeSends(TT) {
-         this.atSendsStop = !0;
-         try {
+         null === Zp || this.Eb || this.playerPack !== pp || (this.ownChanges++, this.setOwn(Zp), this.onGamePack || this.change({
+           pack: Zp,
+           gameSource: null
+         }, !1), await this.storePlayerPack(Zp) && this.announce())
+       }
+       announce() {
+         const pp = (0, Dp.c)();
+         null !== pp && this.ownAnnouncements.add(pp)
+       }
+       setOwn(pp) {
+         this.playerPack = pp;
+         for (const gp of [...this.ownListeners]) try {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L747-L749` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L385) · [Before (L747-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L747-L749)

```diff
-           this.crashOn(LT, wT)
-         } finally {
-           this.atSendsStop = !1
+           this.host.warn("a texture pack listener threw", op)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L766-L772` → after: `L388-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L388-L392) · [Before (L766-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L766-L772)

```diff
-       initOf(TT, wT) {
-         const NT = this.memory().buffer;
-         if (TT.byteLength !== dT.ib) return this.crash(kT, `worker-out Init record at ${wT} is ${TT.byteLength} bytes, not a view`), null;
-         const yT = new DataView(TT.buffer, TT.byteOffset, dT.ib),
-           rT = yT.getUint32(0, !0),
-           xT = yT.getUint32(4, !0);
-         return rT + xT > NT.byteLength ? (this.crash(kT, `worker-out Init record at ${wT} names ${xT} bytes at ${rT} outside ${NT.byteLength} bytes of memory`), null) : new Uint8Array(NT, rT, xT)
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L774-L789` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L394-L398) · [Before (L774-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L774-L789)

```diff
-       forEachOut(TT, wT, NT, yT, rT, xT, YT) {
-         if (!this.headerReadable()) return;
-         const GT = this.headerView(),
-           oT = GT[NT],
-           VT = GT[yT];
-         if (0 === VT) return;
-         const hT = this.memory().buffer;
-         if (oT % 4 !== 0 || oT + VT > hT.byteLength) return void this.crash(TT, `${wT} of ${VT} bytes at ${oT} outside ${hT.byteLength} bytes of memory`);
-         const mT = new DataView(hT, oT, VT);
-         let WT = 0;
-         for (; WT < VT;) {
-           const NT = WT + rT,
-             yT = NT <= VT ? mT.getUint32(WT + xT, !0) : -1;
-           if (yT < 0 || yT > VT - NT) return void this.crash(TT, `${wT} record at ${WT} overruns its ${VT} bytes`);
-           if (YT(mT.getUint32(WT, !0), mT.getUint32(WT + 4, !0), new Uint8Array(hT, oT + NT, yT), WT), this.stopped) return;
-           WT = NT + (0, dT.He)(yT)
+       async storePlayerPack(pp) {
+         try {
+           return null === pp ? (await this.host.store.removeItem(Op.c), !0) : await this.host.store.setItem(Op.c, pp)
+         } catch (op) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", op), !1
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L792-L807` → after: `L401-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L401-L404) · [Before (L792-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L792-L807)

```diff
-       forEachEvent(TT) {
-         if (this.stopped || null === this.lastHeader) return;
-         const wT = this.headerView(),
-           NT = wT[dT.fb.EventsPtr],
-           yT = wT[dT.fb.EventsLen];
-         if (0 === yT) return;
-         const rT = this.memory().buffer;
-         if (NT % 4 !== 0 || NT + yT > rT.byteLength) return void this.crash(sT, `events of ${yT} bytes at ${NT} outside ${rT.byteLength} bytes of memory`);
-         const xT = new DataView(rT, NT, yT);
-         let YT = 0;
-         for (; YT < yT;) {
-           const wT = YT + dT.S,
-             NT = wT <= yT ? xT.getUint32(YT, !0) : -1,
-             rT = NT >>> 16;
-           if (NT < 0 || rT > yT - wT) return void this.crash(sT, `event record at ${YT} overruns its ${yT} bytes`);
-           TT(65535 & NT, xT, wT, rT), YT = wT + (0, dT.He)(rT)
+       change(pp, op) {
+         if (!this.Eb) {
+           this.changes++, this.onGamePack = op, this.state = pp;
+           for (const pp of [...this.listeners.keys()]) this.deliver(pp)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L810-L851` → after: `L407-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L407-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L407-L415) · [Before (L810-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L810-L851)

```diff
-       crashOn(TT, wT) {
-         wT instanceof yT.d ? this.crash(sT, wT.message) : this.crash(TT, wT)
-       }
-       retire() {
-         this.stopped = !0
-       }
-       crash(TT, wT) {
-         this.stopped || (this.stopped = !0, this.handlers.onCrash({
-           site: TT,
-           error: wT,
-           header: this.lastHeader
-         }))
-       }
-       headerWord(TT) {
-         return this.headerReadable() ? this.headerView()[TT] : 0
-       }
- ... (26 more removed lines; see GitHub link above)
+       deliver(pp) {
+         if (!this.Eb && this.listeners.has(pp) && this.listeners.get(pp) !== this.state) {
+           this.listeners.set(pp, this.state);
+           try {
+             pp(this.state)
+           } catch (op) {
+             this.host.warn("a texture pack listener threw", op)
+           }
+         }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L854-L865` → after: `L418-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L418-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L418-L422) · [Before (L854-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L854-L865)

```diff
-   },
-   39884: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => xT,
-       h: () => rT
-     });
-     var dT = NT(7086);
-     let yT = null;
- 
-     function rT(TT) {
-       yT = {
-         scanned: !1
+     async function Cp(pp, op, gp) {
+       const Zp = (0, ap.b)(await gp.fetchPack(op));
+       if (null !== Zp) return {
+         pack: Zp,
+         key: op
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L867-L909` → after: `L424-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L424-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L424-L427) · [Before (L867-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L867-L909)

```diff
-       try {
-         return TT()
-       } finally {
-         yT = null
-       }
-     }
- 
-     function xT() {
-       const TT = yT;
-       if (null === TT) return (0, dT.e)();
-       const wT = (0, dT.e)(!TT.scanned);
-       return TT.scanned = !0, wT
-     }
-   },
-   39995: (TT, wT, NT) => {
-     NT.d(wT, {
- ... (27 more removed lines; see GitHub link above)
+       const Tp = await gp.packKey(pp);
+       if (null === Tp) return null;
+       const zp = (0, ap.b)(await gp.fetchPack(Tp));
+       if (null === zp) throw new Error(`no texture pack at ${Tp}`);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L911-L913` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L429-L430) · [Before (L911-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L911-L913)

```diff
-         sceneDepth: (0, yT.h)(wT) && yT.b[TT.builtIn].sceneDepth,
-         sunShadow: !1,
-         airShadow: !1
+         pack: zp,
+         key: Tp
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L925-L928` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L435) · [Before (L925-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L925-L928)

```diff
-       if (void 0 === TT.builtIn) return "compiled";
-       const wT = TT.plantless ? "builtin_plantless" : "builtin",
-         NT = (0, yT.f)(TT.builtIn);
-       return 0 === NT ? wT : `${wT}_levers${NT}`
+       return null === pp || pp.metaData.id === Tp.e
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L941-L943` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L439-L440) · [Before (L941-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L941-L943)

```diff
-       if (TT instanceof WebAssembly.RuntimeError) return !0;
-       const wT = TT instanceof Error ? TT.stack : void 0;
-       return "string" === typeof wT && yT.test(wT)
+       const op = (0, ap.b)(pp);
+       return ip(op) ? null : op
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L945-L956` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L442-L448) · [Before (L945-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L945-L956)

```diff
-     const xT = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
- 
-     function YT(TT) {
-       var wT;
-       let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(TT instanceof Error) || !xT.test(TT.message)) return {};
-       if (!("detached" in NT)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, dT.S)(null === (wT = (0, dT.I)(NT, "detached")) || void 0 === wT ? void 0 : wT.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
-       }
+     async function rp(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zp.b;
+       if (null === pp.pack) return null;
+       const {
+         packAssets: Zp
+       } = await Promise.all([gp.e(287), gp.e(59)]).then((() => gp(66146)));
+       return Zp(pp, op)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L961-L971` → after: `L452-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L452-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/285.js#L452-L457) · [Before (L961-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/285.js#L961-L971)

```diff
-       let wT = "[object Object]";
-       try {
-         wT = String(TT)
-       } catch {}
-       if ("[object Object]" !== wT) return wT;
-       try {
-         var NT, dT;
-         return null !== (NT = null === (dT = JSON.stringify(TT)) || void 0 === dT ? void 0 : dT.slice(0, GT)) && void 0 !== NT ? NT : wT
-       } catch {
-         return wT
-       }
+       const op = (0, Op.t)();
+       return null === op ? () => {} : (op.onmessage = op => {
+         pp.readPlayerPack((0, Dp.f)(op.data))
+       }, () => {
+         op.close()
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L150) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/286.js#L4)

```diff
-   39569: (TT, wT, NT) => {
+   38635: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Cp,
+       f: () => qp,
+       i: () => Up,
+       k: () => Op,
+       o: () => Dp,
+       q: () => zp,
+       u: () => ip,
+       x: () => bp,
+       A: () => jp,
+       E: () => ap,
+       I: () => lp
+     });
+     const Zp = 1179937895,
+       Tp = 1313821514;
+ ... (131 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6-L10` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/286.js#L152-L155) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/286.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => YT,
-       ITEM_SPRITES: () => rT,
-       ITEM_SPRITES_WITHOUT_FILE: () => xT,
-       ITEM_SPRITE_RUNS: () => yT,
-       MAX_SPRITE_ITEM_ID: () => dT
+       packDisplayName: () => Cp,
+       packModelMessage: () => ip,
+       packModelSummary: () => rp,
+       refusedPackModels: () => Up
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L12-L16` → after: `L157-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L157-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/286.js#L157-L308) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/286.js#L12-L16)

```diff
-     const dT = 10397,
-       yT = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       rT = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       xT = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       YT = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var Zp = gp(38631),
+       Tp = gp(38635);
+     const zp = "DRACO",
+       Op = 0,
+       Dp = 1,
+       ap = 0,
+       Bp = 1,
+       Ip = 32768;
+ 
+     function lp(pp) {
+       const op = new DataView(pp.buffer, pp.byteOffset, pp.byteLength);
+       let gp = 0;
+       const Zp = () => {
+           if (gp >= pp.byteLength) throw new RangeError("past the stream");
+           return pp[gp++]
+         },
+ ... (136 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L6)

```diff
-   39615: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       rasterNametag: () => xT
+   38631: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Mp,
+       g: () => kp,
+       i: () => Lp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L8-L11` → after: `L10-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L10-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/287.js#L10-L93) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/287.js#L8-L11)

```diff
-     var dT = NT(39617),
-       yT = NT(39620),
-       rT = NT(39695);
-     async function xT(TT) {
+     var Zp = gp(38635);
+     const Tp = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
+       zp = {
+         items: 1024,
+         perFile: 1024,
+ ... (68 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L13-L33` → after: `L95-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L95-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/287.js#L95-L379) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/287.js#L13-L33)

```diff
-       await rT.i.load();
-       const NT = {
-           name: TT.name,
-           info: null,
-           colour: null !== (wT = TT.nameColour) && void 0 !== wT ? wT : "default",
-           ranks: TT.ranks,
-           effects: [],
-           health: null,
-           gx: null,
-           hideNameSeed: null,
-           player: !TT.isYou && void 0 === TT.relation
-         },
-         xT = document.createElement("canvas");
-       xT.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (5 more removed lines; see GitHub link above)
+       return `${pp.normalized?"normalized ":""}${null!==(op=Zp.f[pp.componentType])&&void 0!==op?op:pp.componentType} ${pp.type}`
+     }
+ 
+     function Rp(pp) {
+       const op = op => {
+         var gp;
+         return null !== (gp = pp[op]) && void 0 !== gp ? gp : -1
+       };
+       return 255 === op(0) && 216 === op(1) ? "JPEG" : 82 === op(0) && 73 === op(1) && 87 === op(8) && 69 === op(9) ? "WebP" : 171 === op(0) && 75 === op(1) && 84 === op(2) && 88 === op(3) ? "KTX2" : "non-PNG"
+     }
+ 
+     function Fp(pp) {
+       return pp.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((op, gp) => pp[gp] === op)) && 73 === pp[12] && 72 === pp[13] && 68 === pp[14] && 82 === pp[15]
+     }
+ 
+     function Ap(pp) {
+ ... (269 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L36-L74` → after: `L382-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L382-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/287.js#L382-L394) · [Before (L36-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/287.js#L36-L74)

```diff
-   },
-   39577: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       capturePreviewPicture: () => UT,
-       holdPreviewsLow: () => rT.f,
-       openLiveFigure: () => XT,
-       pageRenderBackend: () => MT.J,
-       rasterNametag: () => DT.rasterNametag,
-       yoursOnly: () => uT
-     });
-     var dT = NT(37431),
-       yT = NT(37413),
-       rT = NT(39583),
-       xT = NT(39589),
-       YT = NT(5278),
-       GT = NT(5993);
- ... (23 more removed lines; see GitHub link above)
+ 
+     function Mp(pp) {
+       const op = Lp(pp.byteLength);
+       if (op) return op;
+       try {
+         const {
+           json: op,
+           bin: gp
+         } = (0, Zp.I)(pp);
+         return kp(op, gp)
+       } catch (gp) {
+         if (gp instanceof Zp.q) return gp.reason;
+         throw gp
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L13` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L5-L7) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L13)

```diff
-   42130: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => xT,
-       h: () => rT
-     });
-     var dT = NT(2859),
-       yT = NT(741);
- 
-     function rT(TT, wT) {
-       return null !== TT.gameSource && (0, dT.j)(wT, TT.gameSource)
+   41808: (pp, op, gp) => {
+     function Zp() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L16-L41` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L10-L11) · [Before (L16-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L16-L41)

```diff
-     function xT(TT, wT) {
-       if (null === TT.gameSource || "" === TT.gameSource || null === wT) return !0;
-       const NT = (0, yT.l)(wT) ? (0, yT.s)(wT) : null;
-       return null !== NT && rT(TT, NT)
-     }
-   },
-   42076: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => YT
-     });
-     var dT = NT(716),
-       yT = NT(42081),
-       rT = NT(39971);
-     async function xT(TT) {
-       const wT = await (0, yT.e)({
-         Helmet: NT(42090),
- ... (10 more removed lines; see GitHub link above)
+     function Tp(pp) {
+       return pp instanceof Uint8Array && (!Zp() || !Buffer.isBuffer(pp))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L43-L92` → after: `L13-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L13-L15) · [Before (L43-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L43-L92)

```diff
-     const YT = new class {
-       constructor() {
-         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT,
-           wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yT.k;
-         this.decode = TT, this.register = wT, this.decoded = new Map
-       }
-       warm() {
-         for (let TT = 0; TT < dT.c.length; TT++) this.part(TT).catch((wT => {
-           console.warn(`The grayscale armour ${dT.c[TT]} image didn't decode ahead of use`, wT)
-         }))
-       }
-       async load(TT, wT) {
-         const {
-           width: NT,
-           height: rT,
-           pixels: xT
- ... (34 more removed lines; see GitHub link above)
+ 
+     function zp(pp) {
+       return pp instanceof ArrayBuffer
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L131-L146` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L19) · [Before (L131-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L131-L146)

```diff
-       const wT = (0, dT.q)();
-       wT.catch((() => {}));
-       let yT = null;
-       return {
-         glbUrl: TT,
-         lifeformAtlasUrl: async TT => (await wT).lifeformAtlasUrl(TT),
-         armourAtlasUrl: async () => (await NT.e(10).then((() => NT(37636)))).armourAtlasUrl,
-         capeUrl: async TT => (await wT).capeUrl(TT),
-         attachmentImageUrl: async TT => (await wT).attachmentImageUrl(TT),
-         blockImageUrl: async TT => (await wT).blockImageUrl(TT),
-         groupAtlasUrl: async TT => (await wT).groupAtlasUrl(TT),
-         particleTextureUrl: async TT => (await wT).particleTextureUrl(TT),
-         particleItemUrl: async TT => (yT ??= NT.e(50).then((() => NT(54453))).catch((TT => {
-           throw yT = null, TT
-         })), (await yT).particleItemUrl(TT))
-       }
+       return !!Zp() && Buffer.isBuffer(pp)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L148-L304` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L21-L35) · [Before (L148-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L148-L304)

```diff
-     class ST {
-       constructor(TT, wT) {
-         var NT, YT, GT, oT, VT;
-         let hT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = TT, this.onFailure = wT, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-         const mT = null !== (NT = hT.pace) && void 0 !== NT ? NT : yT.g,
-           WT = null !== (YT = hT.load) && void 0 !== YT ? YT : (TT, wT, NT) => (0, xT.f)(this, TT, hT.fetchImage, wT, NT);
-         this.load = (TT, wT, NT) => mT((() => WT(TT, wT, NT))), this.release = null !== (GT = hT.release) && void 0 !== GT ? GT : TT => {
-           (0, xT.o)(this, TT)
-         }, this.fetchFile = null !== (oT = hT.fetchFile) && void 0 !== oT ? oT : TT => (0, dT.k)(TT), this.greyscaleArmour = null !== (VT = hT.greyscaleArmour) && void 0 !== VT ? VT : rT.e
-       }
-       get waiting() {
-         return this.ready.length
-       }
-       get inFlight() {
-         return this.loading.size
- ... (141 more removed lines; see GitHub link above)
+     var Dp = gp(41811).d,
+       ap = gp(41816).b,
+       Bp = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     op.b = function(pp) {
+       if (!Tp(pp) && !zp(pp) && !Op(pp)) throw new TypeError(Bp);
+       var op = !1,
+         gp = !1;
+       Tp(pp) ? op = !0 : zp(pp) && (gp = !0, pp = new Uint8Array(pp));
+       var Zp, Dp, Ip, lp = new ap(pp),
+         bp = lp.maxCompressedLength();
+       if (op ? (Zp = new Uint8Array(bp), Ip = lp.compressToBuffer(Zp)) : gp ? (Zp = new ArrayBuffer(bp), Dp = new Uint8Array(Zp), Ip = lp.compressToBuffer(Dp)) : (Zp = Buffer.alloc(bp), Ip = lp.compressToBuffer(Zp)), !Zp.slice) {
+         var jp = new Uint8Array(Array.prototype.slice.call(Zp, 0, Ip));
+         if (op) return jp;
+         if (gp) return jp.buffer;
+         throw new Error("Not implemented")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L308-L314` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L43-L44) · [Before (L308-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L308-L314)

```diff
-     function AT(TT) {
-       let {
-         kind: wT,
-         index: NT,
-         word: dT
-       } = TT;
-       return `${wT}:${NT}:${dT}`
+     function Zp(pp, op) {
+       return 506832829 * pp >>> op
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L318-L321` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L48) · [Before (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L318-L321)

```diff
-       if (null === TT) throw new xT.b("fetch", `no URL for image ${AT(wT)}`, {
-         cause: null
-       });
-       return TT
+       return pp[op] + (pp[op + 1] << 8) + (pp[op + 2] << 16) + (pp[op + 3] << 24)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L325-L355` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L52) · [Before (L325-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L325-L355)

```diff
-       var dT, yT, rT;
-       const xT = new Uint8Array(16),
-         YT = new DataView(xT.buffer);
-       return YT.setUint8(0, TT.kind), YT.setUint8(1, TT.index), YT.setUint8(2, wT), YT.setUint32(4, TT.word, !0), YT.setUint32(8, null !== (dT = null === NT || void 0 === NT ? void 0 : NT.id) && void 0 !== dT ? dT : 0, !0), YT.setUint16(12, Math.min(null !== (yT = null === NT ||  … [truncated]
-     }
-     const uT = 1179937895,
-       fT = 1313821514,
-       kT = 5130562;
- 
-     function XT(TT) {
-       var wT;
-       const NT = new DataView(TT.buffer, TT.byteOffset, TT.byteLength);
-       if (TT.byteLength < 20 || NT.getUint32(0, !0) !== uT || NT.getUint32(16, !0) !== fT) return [];
-       let dT, yT = 20 + NT.getUint32(12, !0);
-       try {
-         dT = JSON.parse((new TextDecoder).decode(TT.subarray(20, yT)))
- ... (15 more removed lines; see GitHub link above)
+       return pp[op] === pp[gp] && pp[op + 1] === pp[gp + 1] && pp[op + 2] === pp[gp + 2] && pp[op + 3] === pp[gp + 3]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L425-L442` → after: `L55-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L55-L60) · [Before (L425-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L425-L442)

```diff
-     function xT(TT, wT) {
-       return {
-         ...TT,
-         armourAtlasUrl: () => {
-           var NT, dT;
-           return null !== (NT = null === (dT = wT()) || void 0 === dT ? void 0 : dT.armourAtlasUrl()) && void 0 !== NT ? NT : TT.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: NT => GT(wT(), (TT => TT.LIFEFORM_ATLAS_PATHS[NT]), (() => TT.lifeformAtlasUrl(NT))),
-         groupAtlasUrl: NT => GT(wT(), (TT => TT.GROUP_ATLAS_PATHS[NT]), (() => TT.groupAtlasUrl(NT))),
-         particleItemUrl: dT => oT(wT(), (async () => {
-           const TT = await NT.e(50).then((() => NT(54453))).catch((() => null));
-           return (null === TT || void 0 === TT ? void 0 : TT.particleItemSprite(dT)) || null
-         }), (() => TT.particleItemUrl(dT))),
-         blockImageUrl: NT => oT(wT(), (async () => {
-           var TT, wT;
-           return null !== (TT = null === (wT = await YT()) || void 0 === wT ? void 0 : wT.blockImageName(NT)) && void 0 !== TT ? TT : null
- ... (2 more removed lines; see GitHub link above)
+     function Op(pp, op, gp, Zp, Tp) {
+       return gp <= 60 ? (Zp[Tp] = gp - 1 << 2, Tp += 1) : gp < 256 ? (Zp[Tp] = 240, Zp[Tp + 1] = gp - 1, Tp += 2) : (Zp[Tp] = 244, Zp[Tp + 1] = gp - 1 & 255, Zp[Tp + 2] = gp - 1 >>> 8, Tp += 3),
+         function(pp, op, gp, Zp, Tp) {
+           var zp;
+           for (zp = 0; zp < Tp; zp++) gp[Zp + zp] = pp[op + zp]
+         }(pp, op, Zp, Tp, gp), Tp + gp
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L445-L446` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L63-L64) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L445-L446)

```diff
-     function YT() {
-       return (0, yT.q)().catch((() => null))
+     function Dp(pp, op, gp, Zp) {
+       return Zp < 12 && gp < 2048 ? (pp[op] = 1 + (Zp - 4 << 2) + (gp >>> 8 << 5), pp[op + 1] = 255 & gp, op + 2) : (pp[op] = 2 + (Zp - 1 << 2), pp[op + 1] = 255 & gp, pp[op + 2] = gp >>> 8, op + 3)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L449-L464` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L67-L69) · [Before (L449-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L449-L464)

```diff
-     function GT(TT, wT, NT) {
-       return oT(TT, (async () => {
-         var TT;
-         const NT = await YT(),
-           dT = null === NT ? null : wT(NT),
-           yT = null !== (TT = null === dT || void 0 === dT ? void 0 : dT.slice(dT.lastIndexOf("/") + 1)) && void 0 !== TT ? TT : null;
-         return "Player_Atlas" === yT ? null : yT
-       }), NT)
-     }
-     async function oT(TT, wT, NT) {
-       if (null !== TT) {
-         const NT = await wT(),
-           dT = null === NT ? null : TT.textureUrl(NT);
-         if (null !== dT) return dT
-       }
-       return NT()
+     function ap(pp, op, gp, Zp) {
+       for (; Zp >= 68;) op = Dp(pp, op, gp, 64), Zp -= 64;
+       return Zp > 64 && (op = Dp(pp, op, gp, 60), Zp -= 60), Dp(pp, op, gp, Zp)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L468-L477` → after: `L72-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L72-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L72-L103) · [Before (L468-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L468-L477)

```diff
-     function hT(TT) {
-       const wT = [dT.h.ArmourAtlas, dT.h.LifeformAtlas, dT.h.GroupAtlas, dT.h.BlockImage, dT.h.Particle];
-       TT.reload(wT, (TT => {
-         switch (TT.kind) {
-           case dT.h.Particle:
-             return TT.index === dT.l.Item;
-           case dT.h.LifeformAtlas:
-             return TT.word !== VT;
-           default:
-             return !0
+     function Bp(pp, op, Dp, Bp, Ip) {
+       for (var lp = 1; 1 << lp <= Dp && lp <= 14;) lp += 1;
+       var bp = 32 - (lp -= 1);
+       "undefined" === typeof gp[lp] && (gp[lp] = new Uint16Array(1 << lp));
+       var jp, qp = gp[lp];
+       for (jp = 0; jp < qp.length; jp++) qp[jp] = 0;
+       var Cp, ip, Up, rp, dp, Vp, vp, Sp, Rp, Fp, Ap = op + Dp,
+         yp = op,
+         sp = op,
+         Jp = !0;
+       if (Dp >= 15)
+         for (Cp = Ap - 15, Up = Zp(Tp(pp, op += 1), bp); Jp;) {
+           Vp = 32, rp = op;
+           do {
+             if (ip = Up, vp = Vp >>> 5, Vp += 1, rp = (op = rp) + vp, op > Cp) {
+               Jp = !1;
+ ... (16 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L479` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L105) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L479)

```diff
-       }))
+       return sp < Ap && (Ip = Op(pp, sp, Ap - sp, Bp, Ip)), Ip
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L491-L494` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L108-L109) · [Before (L491-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L491-L494)

```diff
-     function yT() {
-       GT((() => {
-         window.location.reload()
-       }))
+     function Ip(pp) {
+       this.array = pp
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L497-L498` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L131-L133) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L497-L498)

```diff
-     function rT() {
-       return new Promise((() => {}))
+     function Zp(pp, op, gp, Zp, Tp) {
+       var zp;
+       for (zp = 0; zp < Tp; zp++) gp[Zp + zp] = pp[op + zp]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L501-L504` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L136-L138) · [Before (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L501-L504)

```diff
-     function xT(TT) {
-       GT((() => {
-         window.location.replace(TT(window.location.href))
-       }))
+     function Tp(pp, op, gp, Zp) {
+       var Tp;
+       for (Tp = 0; Tp < Zp; Tp++) pp[op + Tp] = pp[op - gp + Tp]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L508-L515` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L142) · [Before (L508-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L508-L515)

```diff
-       Promise.resolve().then((() => NT(129))).then((wT => {
-         let {
-           currentUrl: NT
-         } = wT;
-         xT((() => NT.mergeSearchParamsInto(TT)))
-       }), (() => {
-         xT((() => TT))
-       }))
+       this.array = pp, this.pos = 0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L517-L522` → after: `L144-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L144-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L144-L181) · [Before (L517-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L517-L522)

```diff
- 
-     function GT(TT) {
-       null !== window.onbeforeunload ? Promise.resolve().then((() => NT(2230))).then((wT => {
-         let {
-           prepareForUnloadWithoutConfirmation: NT
-         } = wT;
+     zp.prototype.readUncompressedLength = function() {
+       for (var pp, op, gp = 0, Zp = 0; Zp < 32 && this.pos < this.array.length;) {
+         if (pp = this.array[this.pos], this.pos += 1, (op = 127 & pp) << Zp >>> Zp !== op) return -1;
+         if (gp |= op << Zp, pp < 128) return gp;
+         Zp += 7
+       }
+       return -1
+     }, zp.prototype.uncompressToBuffer = function(pp) {
+       for (var op, zp, Op, Dp, ap = this.array, Bp = ap.length, Ip = this.pos, lp = 0; Ip < ap.length;)
+         if (op = ap[Ip], Ip += 1, 0 === (3 & op)) {
+           if ((zp = 1 + (op >>> 2)) > 60) {
+             if (Ip + 3 >= Bp) return !1;
+             Op = zp - 60, zp = 1 + ((zp = ap[Ip] + (ap[Ip + 1] << 8) + (ap[Ip + 2] << 16) + (ap[Ip + 3] << 24)) & gp[Op]), Ip += Op
+           }
+           if (Ip + zp > Bp) return !1;
+           Zp(ap, Ip, pp, lp, zp), Ip += zp, lp += zp
+ ... (22 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L524` → after: `L183-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L183-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L183-L192) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L524)

```diff
-           NT()
+           var zp;
+           try {
+             zp = new Tp.Blob([pp])
+           } catch (Bp) {
+             (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
+           }
+           var Op = Tp.URL || Tp.webkitURL,
+             Dp = Op.createObjectURL(zp),
+             ap = new Tp[op](Dp, gp);
+           return Op.revokeObjectURL(Dp), ap
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L526` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L194) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L526)

```diff
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", dT), window.onbeforeunload = null
+           return new Tp[op]("data:application/javascript,".concat(encodeURIComponent(pp)), gp)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L528-L531` → after: `L196-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L196-L199) · [Before (L528-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L528-L531)

```diff
-         TT()
-       }), (() => {
-         window.onbeforeunload = null, TT()
-       })) : TT()
+       } catch (Bp) {
+         if (!Zp) throw Error("Inline worker is not supported");
+         return new Tp[op](Zp, gp)
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L534` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L202) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L534)

```diff
-   39583: (TT, wT, NT) => {
+   41952: (pp, op, gp) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L536` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L204) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L536)

```diff
-       e: () => DT,
+       d: () => zp,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L540-L544` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L207-L209) · [Before (L540-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L540-L544)

```diff
-       l: () => WT,
-       p: () => MT,
-       s: () => ST,
-       u: () => AT,
-       y: () => FT
+       n: () => jp,
+       r: () => Op,
+       v: () => qp
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L546-L570` → after: `L211-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L211-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L211-L282) · [Before (L546-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L546-L570)

```diff
-     var dT = NT(6667);
-     const yT = 30,
-       rT = 4;
-     let xT = 0,
-       YT = [],
-       GT = !1,
-       oT = !1,
-       VT = Number.NEGATIVE_INFINITY,
-       hT = [];
- 
-     function mT() {
-       0 === xT && (GT = !1, oT = !1), xT++;
-       let TT = !1;
-       return () => {
-         TT || (TT = !0, xT--)
-       }
- ... (9 more removed lines; see GitHub link above)
+     var Zp = gp(41960);
+     const Tp = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       zp = [-1, 1, 2, 3, 4, 5, 6, 8],
+       Op = pp => {
+         if (!pp || pp.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const op = new Zp.b(pp),
+           gp = Dp(op),
+           {
+             frequencyIndex: Tp,
+             sampleRate: Op
+           } = ap(op),
+           Bp = op.readBits(4);
+         let Ip = null;
+         Bp >= 1 && Bp <= 7 && (Ip = zp[Bp]);
+         let lp = gp,
+           bp = !1,
+ ... (56 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L572` → after: `L284-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L284-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L284-L301) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L572)

```diff
-         TT >= 0 && YT.splice(TT, 1)
+         return -1 === op ? 15 : op
+       },
+       jp = pp => {
+         const op = new Uint8Array(7),
+           gp = new Zp.b(op),
+           {
+             coreObjectType: Tp,
+             frequencyIndex: zp,
+             channelConfiguration: Op
+           } = pp,
+           Dp = Tp - 1;
+         return gp.writeBits(12, 4095), gp.writeBits(1, 0), gp.writeBits(2, 0), gp.writeBits(1, 1), gp.writeBits(2, Dp), gp.writeBits(4, zp), gp.writeBits(1, 0), gp.writeBits(3, Op), gp.writeBits(1, 0), gp.writeBits(1, 0), gp.writeBits(1, 0), gp.writeBits(1, 0), gp.skipBits(13), g … [truncated]
+           header: op,
+           bitstream: gp
+         }
+       },
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L574-L598` → after: `L303-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L303-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L303-L310) · [Before (L574-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L574-L598)

```diff
-     }
- 
-     function BT(TT) {
-       TT && (oT = !0)
-     }
- 
-     function FT() {
-       return oT
-     }
- 
-     function RT(TT) {
-       GT = TT
-     }
- 
-     function ST() {
-       return xT > 0
- ... (9 more removed lines; see GitHub link above)
+   },
+   41960: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Zp
+     });
+     class Zp {
+       constructor(pp) {
+         this.bytes = pp, this.pos = 0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L600-L609` → after: `L312-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L312-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L312-L358) · [Before (L600-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L600-L609)

```diff
-     }
- 
-     function MT() {
-       if (0 === hT.length) return;
-       const TT = hT;
-       hT = [];
-       for (const NT of TT) try {
-         NT()
-       } catch (wT) {
-         console.warn("[bloxd-previews] an after-draw callback threw", wT)
+       seekToByte(pp) {
+         this.pos = 8 * pp
+       }
+       readBit() {
+         const pp = Math.floor(this.pos / 8),
+           op = this.bytes[pp] ?? 0,
+           gp = 7 - (7 & this.pos),
+           Zp = (op & 1 << gp) >> gp;
+         return this.pos++, Zp
+       }
+       readBits(pp) {
+         if (1 === pp) return this.readBit();
+         let op = 0;
+         for (let gp = 0; gp < pp; gp++) op <<= 1, op |= this.readBit();
+         return op
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L613` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L362) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L613)

```diff
-   42025: (TT, wT, NT) => {
+   41976: (pp, op, gp) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L618` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L366) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L618)

```diff
-       h: () => uT,
+       i: () => oo,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L620-L635` → after: `L368-L5756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L368-L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L368-L5756) · [Before (L620-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L620-L635)

```diff
-       n: () => kT
-     });
-     var dT = NT(854),
-       yT = NT(26),
-       rT = NT(32),
-       xT = NT(5499),
-       YT = NT(1553),
-       GT = NT(37266),
-       oT = NT(955),
-       VT = NT(120),
-       hT = NT(846);
- 
-     function mT() {
-       var TT;
-       const wT = (0, xT.E)(),
-         NT = function(TT, wT) {
+       n: () => Bp,
+       r: () => xp,
+       s: () => io,
+       w: () => Up,
+       y: () => rp,
+       A: () => Kp,
+       D: () => vp,
+       G: () => cp,
+       K: () => ep,
+       P: () => Yp,
+       N: () => dp,
+       Q: () => sp,
+       T: () => qp,
+       X: () => yp,
+       $: () => Pp,
+       db: () => bp,
+ ... (5373 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L637-L639` → after: `L5758-L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R5758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L5758-L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L5758-L5979) · [Before (L637-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L637-L639)

```diff
-             sampleCount: TT.antiAliasing ? 4 : 1,
-             n: (0, xT.t)(TT.pixelScale, wT),
-             pixelated: (0, xT.r)(TT.pixelSmoothing)
+             webvtt: "wvtt"
+           } [pp.track.source._codec]
+         }));
+         return (pp => {
+           let op = (pp.hasVideo ? "video/" : pp.hasAudio ? "audio/" : "application/") + (pp.isWebM ? "webm" : "x-matroska");
+           pp.codecStrings.length > 0 && (op += `; codecs="${[...new Set(pp.codecStrings.filter(Boolean))].join(", ")}"`);
+           return op
+         })({
+           isWebM: this.format instanceof ug,
+           hasVideo: this.trackDatas.some((pp => "video" === pp.type)),
+           hasAudio: this.trackDatas.some((pp => "audio" === pp.type)),
+           codecStrings: pp
+         })
+       }
+       getVideoTrackData(pp, op, gp) {
+         const Zp = this.trackDatas.find((op => op.track === pp));
+ ... (206 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L641-L642` → after: `L5981-L6693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R5981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L5981-L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L5981-L6693) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L641-L642)

```diff
-         }(yT.b.get("clientEscMenuOptions"), wT);
-       return NT.sampleCount > 1 && (0, GT.b)() && (NT.sampleCount = 1), NT.n = null !== (TT = (0, GT.p)()) && void 0 !== TT ? TT : NT.n, dT.i.includes((0, VT.getSoftwareRenderer)()) && (NT.sampleCount = 1, NT.n = Math.max(NT.n, (0, xT.t)(hT.p.pixelScale, wT))), NT
+           return
+         }
+         const ap = new Uint8Array(4),
+           Bp = new DataView(ap.buffer);
+         Bp.setUint8(0, 128 | pp.track.id), Bp.setInt16(1, zp, !1);
+         const Ip = Math.round(1e3 * op.duration);
+         if (!!op.additions || "subtitle" === pp.type) {
+           const Zp = {
+             id: Sg.BlockGroup,
+             data: [{
+               id: Sg.Block,
+               data: [ap, op.data]
+             }, "delta" === op.type ? {
+               id: Sg.ReferenceBlock,
+               data: new Vg(pp.lastWrittenMsTimestamp - gp)
+             } : null, op.additions ? {
+ ... (697 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L644` → after: `L6695-L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6695-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L6695-L6763) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L644)

```diff
-     let WT = null,
+   },
+   42041: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Mp,
+       c: () => jp,
+       f: () => Pp,
+       i: () => Gp,
+       j: () => vp
+     });
+     var Zp = gp(41933),
+       Tp = gp(41985),
+       zp = function(pp, op, gp) {
+         if (null !== op && void 0 !== op) {
+           if ("object" !== typeof op && "function" !== typeof op) throw new TypeError("Object expected.");
+           var Zp, Tp;
+           if (gp) {
+ ... (53 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L646-L650` → after: `L6765-L6772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6765-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L6765-L6772) · [Before (L646-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L646-L650)

```diff
-     const FT = new Set;
-     let RT = null;
- 
-     function ST() {
-       for (const TT of FT) TT()
+     "undefined" !== typeof FinalizationRegistry && (Bp = new FinalizationRegistry((pp => {
+       const op = performance.now();
+       "video" === pp.type ? (op - Dp >= 1e3 && (Tp.c._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Dp = op), "undefined" !== typeof V … [truncated]
+     })));
+     class Ip {
+       constructor() {
+         this._referenceCount = 0, this._lastAllocationBuffer = null
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L652-L656` → after: `L6774-L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6774-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L6774-L7307) · [Before (L652-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L652-L656)

```diff
- 
-     function AT() {
-       if (null === WT) {
-         const TT = document.createElement("div");
-         TT.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", TT.setAttribute("aria-hidden", "true"), document.body.append(TT), BT = TT, WT = new xT.e(TT, ST)
+     const lp = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
+       bp = new Set(lp);
+     class jp {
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
+       get microsecondTimestamp() {
+ ... (518 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L679-L681` → after: `L7310-L7362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7310-L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L7310-L7362) · [Before (L679-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L679-L681)

```diff
- 
-     function fT(TT, wT) {
-       TT.style.imageRendering = (0, xT.G)(wT.pixelated)
+     const qp = [],
+       Cp = [];
+     let ip = 0;
+     const Up = (pp, op) => {
+       for (const Zp of Cp)
+         if (Zp.canvas.width === pp && Zp.canvas.height === op) return Zp.age = ip++, {
+           canvas: Zp.canvas,
+           context: Zp.context,
+           isNew: !1
+         };
+       let gp;
+       if ("undefined" !== typeof OffscreenCanvas) gp = new OffscreenCanvas(pp, op);
+       else {
+         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
+         gp = document.createElement("canvas"), gp.width = pp, gp.height = op
+       }
+ ... (37 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L683-L691` → after: `L7364-L7579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7364-L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L7364-L7579) · [Before (L683-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L683-L691)

```diff
- 
-     function kT(TT, wT) {
-       const NT = (0, rT.i)("appManagerUpdated|clientEscMenuOptions", (() => {
-           fT(TT, mT()), wT()
-         })),
-         dT = (0, GT.B)(wT),
-         yT = (0, oT.s)(wT);
-       return AT(), FT.add(wT), () => {
-         NT(), dT(), yT(), FT.delete(wT)
+     const dp = pp => "undefined" !== typeof VideoFrame && pp instanceof VideoFrame,
+       Vp = (pp, op, gp) => {
+         const Tp = Math.min(pp.left, op),
+           zp = Math.min(pp.top, gp),
+           Op = Math.min(pp.width, op - Tp),
+           Dp = Math.min(pp.height, gp - zp);
+         return (0, Zp.K)(Op >= 0), (0, Zp.K)(Dp >= 0), {
+           left: Tp,
+           top: zp,
+           width: Op,
+           height: Dp
+         }
+       },
+       vp = (pp, op) => {
+         if (!pp || "object" !== typeof pp) throw new TypeError(op + "crop, when provided, must be an object.");
+         if (!Number.isInteger(pp.left) || pp.left < 0) throw new TypeError(op + "crop.left must be a non-negative integer.");
+ ... (200 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L694-L701` → after: `L7582-L7588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7582-L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L7582-L7588) · [Before (L694-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L694-L701)

```diff
-   },
-   42128: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => rT
-     });
-     var dT = NT(42130),
-       yT = NT(42119);
-     const rT = new class {
+     class Mp {
+       get microsecondTimestamp() {
+         return Math.trunc(Zp.s * this.timestamp)
+       }
+       get microsecondDuration() {
+         return Math.trunc(Zp.s * this.duration)
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L703-L705` → after: `L7590-L7621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7590-L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L7590-L7621) · [Before (L703-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L703-L705)

```diff
-         this.pack = TT, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, TT.onWanted((() => {
-           this.release()
-         }))
+         if (this._closed = !1, cp(pp)) {
+           if (null === pp.format) throw new TypeError("AudioData with null format is not supported.");
+           this._data = pp, this.format = pp.format, this.sampleRate = pp.sampleRate, this.numberOfFrames = pp.numberOfFrames, this.numberOfChannels = pp.numberOfChannels, this.timestamp = pp.timestamp / 1e6, this.duration = pp.numberOfFrames / pp.sampleRate
+         } else if (pp instanceof kp) {
+           if (this._data = pp, pp._referenceCount++, this.format = pp.getFormat(), !Lp.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
+           if (this.sampleRate = pp.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
+           if (this.numberOfFrames = pp.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
+           if (this.numberOfChannels = pp.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
+           if (this.timestamp = pp.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
+           this.duration = this.numberOfFrames / this.sampleRate
+         } else {
+           if (!pp || "object" !== typeof pp) throw new TypeError("Invalid AudioDataInit: must be an object.");
+           if (!Lp.has(pp.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
+           if (!Number.isFinite(pp.sampleRate) || pp.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
+           if (!Number.isInteger(pp.numberOfChannels) || 0 === pp.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
+           if (!Number.isFinite(pp?.timestamp)) throw new TypeError("init.timestamp must be a number.");
+ ... (16 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L707-L712` → after: `L7623-L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7623-L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L7623-L7639) · [Before (L707-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L707-L712)

```diff
-       setGame(TT) {
-         if (void 0 === TT && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const wT = this.inGame();
-         if (this.game = TT, this.update(), this.inGame() !== wT)
-           for (const NT of this.gameListeners) NT()
+       allocationSize(pp) {
+         if (!pp || "object" !== typeof pp) throw new TypeError("options must be an object.");
+         if (!Number.isInteger(pp.planeIndex) || pp.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
+         if (void 0 !== pp.format && !Lp.has(pp.format)) throw new TypeError("Invalid format.");
+         if (void 0 !== pp.frameOffset && (!Number.isInteger(pp.frameOffset) || pp.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
+         if (void 0 !== pp.frameCount && (!Number.isInteger(pp.frameCount) || pp.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const op = pp.format ?? this.format,
+           gp = pp.frameOffset ?? 0;
+         if (gp >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
+         const Zp = void 0 !== pp.frameCount ? pp.frameCount : this.numberOfFrames - gp;
+         if (Zp > this.numberOfFrames - gp) throw new RangeError("frameCount out of range");
+         const Tp = np(op),
+           zp = Xp(op);
+         if (zp && pp.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
+         if (!zp && 0 !== pp.planeIndex) throw new RangeError("planeIndex out of range");
+ ... (1 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L714-L715` → after: `L7641-L7738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7641-L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L7641-L7738) · [Before (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L714-L715)

```diff
-       inGame() {
-         return void 0 !== this.game
+       copyTo(pp, op) {
+         if (!(0, Zp.tb)(pp)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (!op || "object" !== typeof op) throw new TypeError("options must be an object.");
+         if (!Number.isInteger(op.planeIndex) || op.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
+         if (void 0 !== op.format && !Lp.has(op.format)) throw new TypeError("Invalid format.");
+         if (void 0 !== op.frameOffset && (!Number.isInteger(op.frameOffset) || op.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
+         if (void 0 !== op.frameCount && (!Number.isInteger(op.frameCount) || op.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const {
+           format: gp,
+           frameCount: Tp,
+           frameOffset: zp
+         } = op;
+         let {
+           planeIndex: Op
+         } = op, Dp = this.format;
+ ... (82 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L717-L719` → after: `L7740-L7748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7740-L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L7740-L7748) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L717-L719)

```diff
-       onGameChange(TT) {
-         return this.gameListeners.add(TT), () => {
-           this.gameListeners.delete(TT)
+       clone() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         if (this._data instanceof kp) {
+           const pp = new Mp(this._data);
+           return pp.setTimestamp(this.timestamp), pp
+         }
+         if (cp(this._data)) {
+           const pp = new Mp(this._data.clone());
+           return pp.setTimestamp(this.timestamp), pp
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L722-L725` → after: `L7793-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7793-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L7793-L7794) · [Before (L722-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L722-L725)

```diff
-       unwantedLeave(TT) {
-         TT && void 0 !== this.game ? this.hold = {
-           game: this.game
-         } : this.release()
+       close() {
+         this._closed || (Bp?.unregister(this), this._data instanceof kp ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : cp(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L727-L728` → after: `L7796-L7859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7796-L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L7796-L7859) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L727-L728)

```diff
-       rejoinHold() {
-         return this.hold
+       toAudioData() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         return this._data instanceof kp ? this._createAudioDataFromData() : cp(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
+           format: this.format,
+           sampleRate: this.sampleRate,
+           numberOfFrames: this.numberOfFrames,
+           numberOfChannels: this.numberOfChannels,
+           timestamp: this.microsecondTimestamp,
+           data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
+         })
+       }
+       _createAudioDataFromData() {
+         if (Xp(this.format)) {
+           const pp = this.allocationSize({
+               planeIndex: 0,
+               format: this.format
+ ... (48 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L730-L731` → after: `L7861-L7865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7861-L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L7861-L7865) · [Before (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L730-L731)

```diff
-       releaseHold(TT) {
-         null !== TT && TT === this.hold && this.release()
+       setTimestamp(pp) {
+         if (!Number.isFinite(pp)) throw new TypeError("newTimestamp must be a number.");
+         this.timestamp = pp
+       } [Symbol.dispose]() {
+         this.close()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L733-L736` → after: `L7867-L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7867-L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L7867-L7887) · [Before (L733-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L733-L736)

```diff
-       release() {
-         if (null === this.hold) return;
-         const TT = this.endedWhileHeld;
-         this.hold = null, this.endedWhileHeld = !1, TT && this.setGame(void 0)
+       static * _fromAudioBuffer(pp, op) {
+         if (!(pp instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const gp = pp.numberOfChannels,
+           Zp = pp.sampleRate,
+           Tp = pp.length,
+           zp = Math.floor(24e4 / gp);
+         let Op = 0,
+           Dp = Tp;
+         for (; Dp > 0;) {
+           const Tp = Math.min(zp, Dp),
+             ap = new Float32Array(gp * Tp);
+           for (let op = 0; op < gp; op++) pp.copyFromChannel(ap.subarray(op * Tp, (op + 1) * Tp), op, Op);
+           yield new Mp({
+             format: "f32-planar",
+             sampleRate: Zp,
+             numberOfFrames: Tp,
+ ... (5 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L738-L739` → after: `L7889-L7912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7889-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L7889-L7912) · [Before (L738-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L738-L739)

```diff
-       setSettled(TT) {
-         this.settle = TT, this.update()
+       static fromAudioBuffer(pp, op) {
+         if (!(pp instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const gp = pp.numberOfChannels,
+           Zp = pp.sampleRate,
+           Tp = pp.length,
+           zp = Math.floor(24e4 / gp);
+         let Op = 0,
+           Dp = Tp;
+         const ap = [];
+         for (; Dp > 0;) {
+           const Tp = Math.min(zp, Dp),
+             Bp = new Float32Array(gp * Tp);
+           for (let op = 0; op < gp; op++) pp.copyFromChannel(Bp.subarray(op * Tp, (op + 1) * Tp), op, Op);
+           const Ip = new Mp({
+             format: "f32-planar",
+             sampleRate: Zp,
+ ... (8 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L741-L742` → after: `L7914-L8068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L7914-L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L7914-L8068) · [Before (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L741-L742)

```diff
-       update() {
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, dT.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+     }
+     const np = pp => {
+         switch (pp) {
+           case "u8":
+           case "u8-planar":
+             return 1;
+           case "s16":
+           case "s16-planar":
+             return 2;
+           case "s32":
+           case "s32-planar":
+           case "f32":
+           case "f32-planar":
+             return 4;
+           default:
+             throw new Error("Unknown AudioSampleFormat")
+ ... (139 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L746` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L8071) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L746)

```diff
-   42081: (TT, wT, NT) => {
+   42e3: (pp, op, gp) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L752-L757` → after: `L8075-L8076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8075-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L8075-L8076) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L752-L757)

```diff
-       j: () => WT,
-       k: () => gT,
-       n: () => bT,
-       o: () => ET,
-       r: () => iT,
-       s: () => lT
+       g: () => zp,
+       j: () => ap
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L759-L782` → after: `L8078-L8117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8078-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L8078-L8117) · [Before (L759-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L759-L782)

```diff
-     var dT = NT(3213),
-       yT = NT(5456);
-     const rT = 8388608,
-       xT = 65536;
-     const YT = 1e3,
-       GT = 3e4;
-     class oT extends Error {
-       constructor(TT, wT, NT) {
-         super(`${"fetch"===TT?"fetching":"decoding"} ${wT} failed`, NT), this.stage = TT, this.source = wT, this.name = "ShellImageError"
-       }
-     }
-     async function VT(TT) {
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dT.L,
-         NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
-       return BT(await hT(TT, wT), "string" === typeof TT ? TT : null, NT)
-     }
- ... (8 more removed lines; see GitHub link above)
+     const Zp = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
+       Tp = /^WEBVTT(.|\n)*?\n{2}/,
+       zp = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
+     class Op {
+       constructor(pp) {
+         this.preambleText = null, this.preambleEmitted = !1, this.options = pp
+       }
+       parse(pp) {
+         let op;
+         if (pp = pp.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Zp.lastIndex = 0, !this.preambleText) {
+           if (!Tp.test(pp)) throw new Error("WebVTT preamble incorrect.");
+           op = Zp.exec(pp);
+           const gp = pp.slice(0, op?.index ?? pp.length).trimEnd();
+           if (!gp) throw new Error("No WebVTT preamble provided.");
+           this.preambleText = gp, op && (pp = pp.slice(op.index), Zp.lastIndex = 0)
+         }
+ ... (24 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L785-L807` → after: `L8120-L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8120-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L8120-L8131) · [Before (L785-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L785-L807)

```diff
-     let mT = null;
- 
-     function WT(TT) {
-       mT = TT
-     }
-     async function BT(TT, wT, NT) {
-       const dT = mT,
-         yT = null === dT ? 0 : performance.now();
-       let rT, xT = 0;
-       try {
-         const wT = new Blob([TT.slice()], {
-             type: "image/png"
-           }),
-           yT = createImageBitmap(wT, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none",
- ... (7 more removed lines; see GitHub link above)
+     const Dp = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
+       ap = pp => {
+         const op = Dp.exec(pp);
+         if (!op) throw new Error("Expected match.");
+         return 36e5 * Number(op[1] || "0") + 6e4 * Number(op[2]) + 1e3 * Number(op[3]) + Number(op[4])
+       },
+       Bp = pp => {
+         const op = Math.floor(pp / 36e5),
+           gp = Math.floor(pp % 36e5 / 6e4),
+           Zp = Math.floor(pp % 6e4 / 1e3),
+           Tp = pp % 1e3;
+         return op.toString().padStart(2, "0") + ":" + gp.toString().padStart(2, "0") + ":" + Zp.toString().padStart(2, "0") + "." + Tp.toString().padStart(3, "0")
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L809-L817` → after: `L8133-L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8133-L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L8133-L8155) · [Before (L809-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L809-L817)

```diff
-       if (null !== dT) try {
-         dT({
-           url: wT,
-           bytes: TT.byteLength,
-           width: rT.width,
-           height: rT.height,
-           startMs: yT,
-           returnedMs: xT,
-           resolvedMs: performance.now()
+   },
+   42015: (pp, op, gp) => {
+     var Zp;
+     gp.d(op, {
+       b: () => Bp,
+       f: () => Ip,
+       h: () => bp,
+       j: () => Op
+     });
+     var Tp = gp(42018),
+       zp = gp(41933);
+     "undefined" !== typeof(Zp || (Zp = gp.t(Tp, 2))) && (Zp || (Zp = gp.t(Tp, 2)));
+     class Op extends zp.j {
+       constructor() {
+         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L822-L837` → after: `L8158-L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8158-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L8158-L8160) · [Before (L822-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L822-L837)

```diff
-       return rT
-     }
-     let FT = null;
-     const RT = new Map;
-     let ST = 1;
-     const AT = new Map,
-       DT = new Map,
-       MT = new Map;
-     let uT = null;
- 
-     function fT(TT) {
-       var wT;
-       if (FT = TT, null !== TT) {
-         null === (wT = TT.BTT) || void 0 === wT || wT.call(TT, UT);
-         for (const [wT, NT] of RT) kT(TT, wT, NT);
-         RT.clear()
+       slice(pp) {
+         if (!Number.isInteger(pp) || pp < 0) throw new TypeError("offset must be a non-negative integer.");
+         return new lp(this, pp)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L840-L887` → after: `L8163-L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8163-L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L8163-L8188) · [Before (L840-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L840-L887)

```diff
- 
-     function kT(TT, wT, NT) {
-       AT.has(wT) && void 0 !== TT.ATT ? TT.ATT(wT, NT) : TT.FTT(wT, NT)
-     }
- 
-     function XT(TT, wT) {
-       FT ? kT(FT, TT, wT) : RT.set(TT, wT)
-     }
- 
-     function UT(TT) {
-       const wT = AT.get(TT);
-       void 0 === wT || wT.decoding || (wT.decoding = !0, BT(wT.bytes, wT.url, wT.orientation).then((NT => {
-         wT.decoding = !1, AT.get(TT) === wT ? (wT.failures = 0, XT(TT, NT)) : NT.close()
-       }), (NT => {
-         wT.decoding = !1, wT.failures++, 1 === wT.failures && console.warn(`shellImages: decoding image ${TT} again failed; trying again until it decodes`, NT), setTimeout((() => {
-           UT(TT)
- ... (32 more removed lines; see GitHub link above)
+     const Dp = 65536,
+       ap = 2 ** 32;
+     class Bp extends Op {
+       constructor() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (super(), this.buffer = null, this._maxPos = 0, !pp || "object" !== typeof pp) throw new TypeError("BufferTarget options, when provided, must be an object.");
+         if (void 0 !== pp.onFinalize && "function" !== typeof pp.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
+         if (this._options = pp, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
+           this._buffer = new ArrayBuffer(Dp, {
+             maxByteLength: ap
+           })
+         } catch {
+           this._buffer = new ArrayBuffer(Dp), this._supportsResize = !1
+         } else this._buffer = new ArrayBuffer(Dp);
+         this._bytes = new Uint8Array(this._buffer)
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L889-L931` → after: `L8190-L8202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8190-L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L8190-L8202) · [Before (L889-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L889-L931)

```diff
-           return uT
-         }()) {
-         const dT = function(TT, wT, NT, dT) {
-           const yT = `${NT} ${TT}`,
-             rT = DT.get(yT);
-           if (void 0 === rT) {
-             const rT = {
-               key: yT,
-               holders: new Set([dT]),
-               loaded: LT(TT, wT, NT, !0)
-             };
-             return DT.set(yT, rT), rT.loaded.then((TT => {
-               MT.set(TT.id, rT)
-             }), (() => {
-               DT.get(yT) === rT && DT.delete(yT)
-             })), rT.loaded
- ... (27 more removed lines; see GitHub link above)
+         }
+       }
+       _start() {}
+       _write(pp, op) {
+         this._ensureSize(op + pp.byteLength), this._bytes.set(pp, op), this._maxPos = Math.max(this._maxPos, op + pp.byteLength), this._dispatchWrite(op, op + pp.byteLength)
+       }
+       async _flush() {}
+       async _finalize() {
+         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
+       }
+       async _close() {}
+       _getSlice(pp, op) {
+         return this._bytes.slice(pp, op)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L934-L937` → after: `L8205-L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8205-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L8205-L8214) · [Before (L934-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L934-L937)

```diff
- 
-     function ET(TT, wT) {
-       const NT = MT.get(wT);
-       void 0 !== NT && (!NT.holders.delete(TT) || NT.holders.size > 0) || cT(wT)
+     class Ip extends Op {
+       _start() {}
+       _write(pp, op) {
+         this._dispatchWrite(op, op + pp.byteLength)
+       }
+       async _flush() {}
+       async _finalize() {
+         this._emit("finalized")
+       }
+       async _close() {}
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L939-L942` → after: `L8216-L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8216-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L8216-L8233) · [Before (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L939-L942)

```diff
- 
-     function iT(TT) {
-       const wT = MT.get(TT);
-       void 0 !== wT && wT.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${TT} is shared: releaseHeldImage releases it once its last holder does`) : cT(TT)
+     class lp extends Op {
+       constructor(pp, op) {
+         super(), this._baseTarget = pp, this._offset = op
+       }
+       _start() {}
+       _write(pp, op) {
+         this._baseTarget._write(pp, this._offset + op), this._dispatchWrite(op, op + pp.byteLength)
+       }
+       _flush() {
+         return this._baseTarget._flush()
+       }
+       async _finalize() {
+         this._emit("finalized")
+       }
+       async _close() {}
+       _setMonotonicity(pp) {
+ ... (2 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L944-L951` → after: `L8235-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8235-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/288.js#L8235-L8303) · [Before (L944-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/288.js#L944-L951)

```diff
- 
-     function cT(TT) {
-       var wT;
-       const NT = MT.get(TT);
-       void 0 !== NT && (MT.delete(TT), DT.get(NT.key) === NT && DT.delete(NT.key)), AT.delete(TT);
-       const dT = RT.get(TT);
-       if (dT) return dT.close(), void RT.delete(TT);
-       null === (wT = FT) || void 0 === wT || wT.DTT(TT)
+     class bp {
+       constructor(pp, op) {
+         if (this.rootPath = pp, this.getTarget = op, "string" !== typeof pp) throw new TypeError("rootPath must be a string.");
+         if ("function" !== typeof op) throw new TypeError("getTarget must be a function.")
+       }
+     }
+   },
+   41992: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Zp
+     });
+     const Zp = "Mediabunny v1.61.3"
+   },
+   42007: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Tp
+ ... (53 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/289.js#L4)

```diff
-   39615: (TT, wT, NT) => {
+   44581: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/289.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/289.js#L6)

```diff
-       rasterNametag: () => xT
+       default: () => zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L34` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L12) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L34)

```diff
-     var dT = NT(39617),
-       yT = NT(39620),
-       rT = NT(39695);
-     async function xT(TT) {
-       var wT;
-       await rT.i.load();
-       const NT = {
-           name: TT.name,
-           info: null,
-           colour: null !== (wT = TT.nameColour) && void 0 !== wT ? wT : "default",
-           ranks: TT.ranks,
-           effects: [],
-           health: null,
-           gx: null,
-           hideNameSeed: null,
-           player: !TT.isYou && void 0 === TT.relation
- ... (11 more removed lines; see GitHub link above)
+     var Zp = gp(40553),
+       Tp = gp.n(Zp);
+ 
+     function zp() {
+       return Tp()('/*! For license information please see replayMoments.worker.f4eb3110.worker.js.LICENSE.txt */\n(()=>{var pp={13:(pp,op,gp)=>{var Zp=gp(21),Tp=gp(40);pp.exports={Protocol:Zp.Service,assemble:Zp.assembleProtocol},Tp.copyOwnProperties(Zp,pp.exports)},21:(pp,op,gp) … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L37-L45` → after: `L15-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L15-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/289.js#L15-L36) · [Before (L37-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/289.js#L37-L45)

```diff
-   39625: (TT, wT, NT) => {
-     function dT(TT, wT, NT) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(TT, wT).getContext("2d", NT);
-       const dT = document.createElement("canvas");
-       return dT.width = TT, dT.height = wT, dT.getContext("2d", NT)
-     }
- 
-     function yT(TT, wT) {
-       return TT.getContext("2d", wT)
+   40553: pp => {
+     pp.exports = function(pp, op, gp, Zp) {
+       var Tp = self || window;
+       try {
+         try {
+           var zp;
+           try {
+             zp = new Tp.Blob([pp])
+           } catch (Bp) {
+             (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
+           }
+           var Op = Tp.URL || Tp.webkitURL,
+             Dp = Op.createObjectURL(zp),
+             ap = new Tp[op](Dp, gp);
+           return Op.revokeObjectURL(Dp), ap
+         } catch (Bp) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/290.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/290.js#L4)

```diff
-   39708: (TT, wT, NT) => {
+   65177: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       loadGlbAsset: () => Lo,
+       loadGlbTree: () => Jo
+     });
+     var Zp = gp(42373),
+       Tp = gp(848),
+       zp = gp(1536);
+ 
+     function Op(pp) {
+       return (0, Tp.isThroughDiscordProxy)() ? `https://${zp.e.discordDomain}/${pp.href}` : pp.href
+     }
+     const Dp = {
+       scriptUrl: Op(new gp.U(gp(65179))),
+       wasmBinaryUrl: Op(new gp.U(gp(65181)))
+     };
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L7` → after: `L25-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L25-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/290.js#L25-L42) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L7)

```diff
-       return NT(39711)
-     }
+       return Ip()('(()=>{class pp extends Error{}function op(op,gp){const Zp=op._malloc(gp);if(0===Zp)throw new pp(`Draco: the decoder\'s heap refused ${gp} bytes`);return Zp}function gp(gp,Zp,Tp,zp){let Op=null,Dp=null,ap=null;try{Op=new gp.Decoder,Dp=new gp.DecoderBuffer,Dp.Ini … [truncated]
+     }
+     var bp = gp(106),
+       jp = gp(6558),
+       qp = gp(1050);
+     const Cp = 2;
+     const ip = 1e3;
+     let Up = null,
+       rp = null;
+     const dp = [],
+       Vp = [];
+     let vp = 0;
+     const Sp = {
+       decodes: 0,
+       workersStarted: 0,
+       mostWorkers: 0
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L10-L19` → after: `L45-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L45-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/290.js#L45-L1056) · [Before (L10-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/290.js#L10-L19)

```diff
-       return NT(39719)
-     }
- 
-     function rT(TT) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(TT)
-     }
-     NT.d(wT, {
-       c: () => rT,
-       e: () => dT,
-       h: () => yT
+       if (!Up) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
+       const {
+         scriptUrl: pp,
+         wasmBinaryUrl: op
+       } = Up;
+       return rp ??= (0, ap.E)(op), rp.catch((() => {
+         rp = null
+       })), Sp.workersStarted++, Promise.all([rp, (0, qp.o)()]).then((op => {
+         let [gp] = op;
+         return new Promise(((op, Zp) => {
+           const Tp = new lp;
+           Tp.onerror = pp => {
+             Tp.onmessage = null, Tp.onerror = null, Tp.terminate(), Zp(new Error("Draco: the decode worker failed to start" + (pp.message ? `: ${pp.message}` : " (its script did not load)")))
+           }, Tp.onmessage = pp => {
+             let {
+               data: gp
+ ... (996 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L22-L23` → after: `L1059-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1059-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/290.js#L1059-L1081) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/290.js#L22-L23)

```diff
-   39711: (TT, wT, NT) => {
-     TT.exports = NT.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   40553: pp => {
+     pp.exports = function(pp, op, gp, Zp) {
+       var Tp = self || window;
+       try {
+         try {
+           var zp;
+           try {
+             zp = new Tp.Blob([pp])
+           } catch (Bp) {
+             (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
+           }
+           var Op = Tp.URL || Tp.webkitURL,
+             Dp = Op.createObjectURL(zp),
+             ap = new Tp[op](Dp, gp);
+           return Op.revokeObjectURL(Dp), ap
+         } catch (Bp) {
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L25-L26` → after: `L1083-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L1083-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/290.js#L1083-L1087) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/290.js#L25-L26)

```diff
-   39719: (TT, wT, NT) => {
-     TT.exports = NT.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   65181: (pp, op, gp) => {
+     pp.exports = gp.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
+   },
+   65179: (pp, op, gp) => {
+     pp.exports = gp.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/291.js#L4)

```diff
-   42392: (TT, wT, NT) => {
+   65186: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/291.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/291.js#L6-L8)

```diff
-       openMobLineupPreview: () => vT,
-       openMobPreview: () => nT,
-       openPetPreview: () => JT
+       default: () => zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L10-L65` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/291.js#L8-L9) · [Before (L10-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/291.js#L10-L65)

```diff
-     var dT = NT(41129),
-       yT = NT(41395),
-       rT = NT(42400),
-       xT = NT(41695),
-       YT = NT(41699),
-       GT = NT(41576),
-       oT = NT(42414),
-       VT = NT(43252),
-       hT = NT(43257),
-       mT = NT(40173),
-       WT = NT(42423),
-       BT = NT(42440),
-       FT = NT(42459),
-       RT = NT(42464),
-       ST = NT(42599),
-       AT = NT(42476),
- ... (40 more removed lines; see GitHub link above)
+     var Zp = gp(40553),
+       Tp = gp.n(Zp);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L68-L93` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/291.js#L12) · [Before (L68-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/291.js#L68-L93)

```diff
-       if (null !== iT) return iT;
-       const TT = document.createElement("canvas");
-       TT.classList.add("MobPreviewCanvas");
-       const wT = new dT.d(TT, !0, {
-         preserveDrawingBuffer: !0
-       });
-       wT.J9 = (0, DT.e)().Hh.engine.J9;
-       const NT = new yT.b(wT);
-       NT.clearColor = new xT.h(0, 0, 0, 0), NT.ambientColor = new xT.e(1, 1, 1);
-       const oT = new rT.d("xW", Math.PI / 2, Math.PI / 2, 1, YT.m.Zero(), NT),
-         VT = new GT.c("light", new YT.m(-.1, 1, -.3), NT);
-       return VT.diffuse = new xT.e(1, 1, 1), VT.specular = new xT.e(1, 1, 1), VT.groundColor = new xT.e(.5, .5, .5), NT.onBeforeCameraRenderObservable.add((() => {
-         const TT = (0, DT.e)();
-         TT.Tm && TT.Hh.K9.flushWithoutCulling()
-       })), iT = {
-         engine: wT,
- ... (10 more removed lines; see GitHub link above)
+       return Tp()('/*! For license information please see wzxp2c.procGen.worker.6a32796e.worker.js.LICENSE.txt */\n(()=>{var pp={62:pp=>{const op="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,gp=()=>op.now(),Zp=pp=>pp===1/0||(pp= … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L95-L156` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/291.js#L14-L19) · [Before (L95-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/291.js#L95-L156)

```diff
- 
-     function qT(TT) {
-       let wT = KT.get(TT);
-       return wT || (wT = bT.s[TT].loadModel(jT().AN, !1).then((TT => (TT.PU(!1), TT)), (wT => {
-         throw KT.delete(TT), wT
-       })), KT.set(TT, wT)), wT
-     }
- 
-     function zT(TT) {
-       var wT, NT, dT;
-       let {
-         mobType: yT,
-         variation: rT,
-         animation: xT
-       } = TT, GT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, ST = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, uT = arguments.length > 3 ? arguments[3] : void 0;
-       const fT = null !== (wT = null === GT || void 0 === GT ? void 0 : GT.size) && void 0 !== wT ? wT : 1,
- ... (46 more removed lines; see GitHub link above)
+   },
+   40553: pp => {
+     pp.exports = function(pp, op, gp, Zp) {
+       var Tp = self || window;
+       try {
+         try {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L158-L259` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/291.js#L21-L24) · [Before (L158-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/291.js#L158-L259)

```diff
-           const rT = bT.s[TT],
-             xT = (0, BT.j)();
-           (0, BT.h)(rT, null === (yT = (0, UT.b)(NT).meshMetadata.heldItemPositionParams) || void 0 === yT ? void 0 : yT.itemOffset, xT);
-           const GT = gT.c * xT.Ih.y,
-             VT = xT.usesQuaternion ? xT.quaternion : YT.h.FromEulerVector(xT.rotation),
-             hT = new oT.e(`${wT.name}Hand`, jT().AN);
-           hT.position.I9((0, FT.b)(xT.position, VT, GT, rT.heldModelOffsetY())), hT.rotationQuaternion = VT, hT.Ih.set(xT.Ih.x, GT, xT.Ih.z), wT.clone(`${wT.name}Held`, hT).PU(!0);
-           const mT = (0, DT.e)().Hh.K9;
-           mT.attachTransformNode(hT, dT, mT.getNamedNode(dT, "ArmRightMesh"))
-         }(ET, qT, yT, cT), sT.set(cT, "aOpacity", 1);
-         const nT = null !== (NT = (0, UT.b)(yT).meshMetadata.lifeformTypeForModelOverride) && void 0 !== NT ? NT : yT;
-         KT = new WT.b, KT.thinInstMgr = sT, KT.G9 = cT, KT.B3 = sT.YH(cT, 0), KT.modelLifeformType = nT, KT.nodeNameAliases = null !== (dT = null === (kT = (0, hT.d)(nT)) || void 0 === kT ? void 0 : kT.nodeNameAliases) && void 0 !== dT ? dT : null, KT.startAnimation(xT, mT.i.Move … [truncated]
-       })).catch((TT => {
-         console.error(`Mob preview: could not load ${yT}`, TT)
-       })), () => {
-         iT = !0, sT.onBeforeRenderObservable.remove(aT), null !== cT && (0, DT.e)().Hh.K9.delete(cT)
- ... (86 more removed lines; see GitHub link above)
+           try {
+             zp = new Tp.Blob([pp])
+           } catch (Bp) {
+             (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L261-L301` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/291.js#L26-L35) · [Before (L261-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/291.js#L261-L301)

```diff
-           of TT) null !== NT && qT(NT).catch(wT), kT(jT().AN, dT).catch(wT)
-       }
-       place() {
-         const {
-           figures: TT,
-           shown: wT
-         } = this.view, NT = TT.map(((NT, dT) => {
-           var yT;
-           const rT = null !== (yT = this.placed[dT]) && void 0 !== yT ? yT : null;
-           if (!wT[dT]) return null === rT || void 0 === rT || rT.remove(), null;
-           const xT = (YT = (dT + .5) / TT.length, GT = this.aspect, (.5 - YT) * XT.e * GT);
-           var YT, GT;
-           if (null !== rT && rT.figure === NT && rT.x === xT) return rT;
-           null === rT || void 0 === rT || rT.remove();
-           const oT = {
-             figure: NT,
- ... (25 more removed lines; see GitHub link above)
+           var Op = Tp.URL || Tp.webkitURL,
+             Dp = Op.createObjectURL(zp),
+             ap = new Tp[op](Dp, gp);
+           return Op.revokeObjectURL(Dp), ap
+         } catch (Bp) {
+           return new Tp[op]("data:application/javascript,".concat(encodeURIComponent(pp)), gp)
+         }
+       } catch (Bp) {
+         if (!Zp) throw Error("Inline worker is not supported");
+         return new Tp[op](Zp, gp)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L4)

```diff
-   39792: (TT, wT, NT) => {
+   40646: (pp, op, gp) => {
+     function Zp(pp, op, gp) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(pp, op).getContext("2d", gp);
+       const Zp = document.createElement("canvas");
+       return Zp.width = pp, Zp.height = op, Zp.getContext("2d", gp)
+     }
+ 
+     function Tp(pp, op) {
+       return pp.getContext("2d", op)
+     }
+     gp.d(op, {
+       b: () => Tp,
+       d: () => Zp
+     })
+   },
+   40900: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L6` → after: `L21-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L21-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L21-L38) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L6)

```diff
-       e: () => eT,
+       d: () => Dp
+     });
+     const Zp = 1 << 20,
+       Tp = 1 << 21,
+       zp = 1024,
+       Op = 2048;
+ 
+     function Dp(pp, op, gp) {
+       const Dp = pp + Zp,
+         ap = op + zp,
+         Bp = gp + Zp;
+       return Dp < 0 || Dp >= Tp || Bp < 0 || Bp >= Tp || ap < 0 || ap >= Op ? -1 : (Dp * Tp + Bp) * Op + ap
+     }
+   },
+   40898: (pp, op, gp) => {
+     gp.d(op, {
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L8` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L40) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L8)

```diff
-       l: () => OT,
+       m: () => zp,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L12` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L43-L44) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L12)

```diff
-       w: () => pT
+       w: () => ap,
+       x: () => Dp
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L14-L36` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L46-L47) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L14-L36)

```diff
-     var dT = NT(884),
-       yT = NT(120),
-       rT = NT(792),
-       xT = NT(949),
-       YT = NT(5564),
-       GT = NT(6365),
-       oT = NT(1198),
-       VT = NT(1574),
-       hT = NT(6368),
-       mT = NT(2961),
-       WT = NT(6377),
-       BT = NT(39801),
-       FT = NT(39807),
-       RT = NT(39811);
-     const ST = 1048576,
-       AT = 1024 * ST,
- ... (7 more removed lines; see GitHub link above)
+     gp(5576);
+     gp(40900);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L38-L64` → after: `L49-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L49-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L49-L90) · [Before (L38-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L38-L64)

```diff
-     function lT(TT, wT) {
-       const {
-         os: NT,
-         deviceMemory: dT
-       } = TT;
-       if (TT.oldIosLowMem) return {
-         footprintBytes: UT,
-         basis: "ios-old",
-         namesLimit: !0
-       };
-       if ("ios" === NT) switch ((0, xT.d)(TT)) {
-         case "ipad_m":
-           return {
-             footprintBytes: gT(BT.e, wT), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
- ... (11 more removed lines; see GitHub link above)
+     function Zp(pp) {}
+ 
+     function Tp(pp) {}
+ 
+     function zp(pp) {}
+ 
+     function Op(pp) {}
+ 
+     function Dp(pp) {}
+ 
+     function ap(pp, op, gp) {}
+ 
+     function Bp(pp) {}
+ 
+     function Ip(pp) {}
+   },
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L66-L77` → after: `L92-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L92-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L92-L180) · [Before (L66-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L66-L77)

```diff
-       return "number" === typeof dT && Number.isFinite(dT) && dT > 0 ? {
-         footprintBytes: dT * AT * uT,
-         basis: `memory-${dT}`,
-         namesLimit: !0
-       } : "android" === NT ? {
-         footprintBytes: XT,
-         basis: "android",
-         namesLimit: !0
-       } : {
-         footprintBytes: gT(BT.m, wT),
-         basis: "unreported",
-         namesLimit: !1
+       refresh() {
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, zp.H)(this.memory()), this.u32 = new zp.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new zp.h(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new zp.e(this.buffer,  … [truncated]
+       }
+       ensureViews() {
+         (0, zp.H)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+       room(pp) {
+         return !!this.fits(pp) || (this.dropped++, !1)
+       }
+       fits(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
+         this.ensureViews();
+         const gp = op + pp;
+ ... (73 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L82-L87` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L186-L189) · [Before (L82-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L82-L87)

```diff
-       var wT;
-       return DT + (0, FT.i)(null !== (wT = TT.jsFloor) && void 0 !== wT ? wT : null) - FT.e
-     }
- 
-     function gT(TT) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DT) + TT * MT
+       if (0 === pp) return Dp;
+       const op = new zp.e(Zp.kc);
+       for (let gp = 0; gp < Zp.kc; gp++) op[gp] = pp >>> 8 * gp & 255;
+       return op
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L89-L98` → after: `L191-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L191-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L191-L213) · [Before (L89-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L89-L98)

```diff
- 
-     function eT() {
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jT(),
-         wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rT.siteUsed;
-       if ("android" !== TT.os || "mobileAndroid" === wT) return !0;
-       const {
-         footprintBytes: NT,
-         basis: dT
-       } = lT(TT, bT(TT));
-       return "android" === dT || NT > 2 * AT
+     class Bp {
+       constructor(pp, op) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Op(op, {
+           ptr: () => pp.Rb(),
+           capacity: () => pp.o5(),
+           reserve: op => pp.Ipp(op)
+         }), this.net = new Op(op, {
+           ptr: () => pp.K8(),
+           capacity: () => pp.W8(),
+           reserve: op => pp.lpp(op)
+         }), this.worker = new Op(op, {
+           ptr: () => pp.Ppp(),
+           capacity: () => pp.wpp(),
+           reserve: op => pp.jpp(op)
+         }), this.cmd = new Op(op, {
+           ptr: () => pp.A_(),
+ ... (7 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L102-L130` → after: `L241-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L241-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L241-L253) · [Before (L102-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L102-L130)

```diff
-       const NT = Math.min(TT, gT(BT.e, wT));
-       return wT + Math.max(0, NT - wT) / 2
-     }
- 
-     function ET(TT, wT, NT) {
-       var yT, rT, xT, GT, oT;
-       let VT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const mT = bT(TT);
-       let {
-         footprintBytes: FT,
-         basis: RT,
-         namesLimit: ST
-       } = lT(TT, mT);
-       NT && (FT = LT(FT, mT), RT += "+killed", ST = !0), null !== wT && gT(wT, mT) < FT && (FT = gT(wT, mT), RT += "+learned", ST = !0), RT += (0, WT.z)(null !== (yT = TT.x32) && void 0 !== yT ? yT : null) + (0, hT.h)(null !== (rT = TT.lowRam) && void 0 !== rT ? rT : null) + (0,  … [truncated]
-       const AT = function(TT) {
-           let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DT;
- ... (13 more removed lines; see GitHub link above)
+       pp.forEachWorkerOut(((gp, Tp, zp) => {
+         if ((0, Zp.ye)(gp)) try {
+           var Op;
+           null === (Op = op.worldgen) || void 0 === Op || Op.take(gp, zp)
+         } catch (ap) {
+           pp.crash(Fp, ap)
+         } else try {
+           var Dp;
+           null === (Dp = op.mesh) || void 0 === Dp || Dp.take(gp, Tp, zp)
+         } catch (ap) {
+           pp.crash(Xp, ap)
+         }
+       }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L132-L134` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L255) · [Before (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L132-L134)

```diff
-     let iT = null,
-       cT = null,
-       KT = null;
+     const Wp = 1048576;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L136-L147` → after: `L257-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L257-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L257-L263) · [Before (L136-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L136-L147)

```diff
-     function jT() {
-       var TT, wT, NT;
-       return iT ??= {
-         os: (0, yT.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, xT.f)(),
-         oldIosLowMem: (0, mT.i)()
-       }, {
-         ...iT,
-         x32: null !== (TT = (0, WT.v)()) && void 0 !== TT ? TT : void 0,
-         lowRam: null !== (wT = (0, hT.e)()) && void 0 !== wT ? wT : void 0,
-         jsFloor: null !== (NT = (0, YT.b)()) && void 0 !== NT ? NT : void 0
+     function cp(pp, op) {
+       let gp = !1;
+       const Zp = () => {
+         gp = !1, op()
+       };
+       return () => {
+         !gp && pp.cursor >= Wp && (gp = !0, queueMicrotask(Zp))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L151-L156` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L268-L269) · [Before (L151-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L151-L156)

```diff
-     function PT() {
-       return ET(jT(), (0, GT.f)(), (0, oT.K)("wasm").length > 0, pT())
-     }
- 
-     function qT() {
-       return KT ??= (0, RT.n)(ET(jT(), null, !1, pT()).chunkCap), KT
+     function wp(pp) {
+       return Mp.has(pp.site) ? pp.error instanceof WebAssembly.RuntimeError || (0, Tp.k)(pp.error) : !Gp.has(pp.site) && pp.error instanceof Error
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L158` → after: `L271-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L271-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L271-L277) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L158)

```diff
-     const zT = "wasmMemoryRecord",
+     const Pp = "events",
+       Hp = [],
+       Yp = "debugLog",
+       xp = "terrainTextures",
+       Qp = "setShaderPack",
+       Ep = "sunShadowTextures",
+       hp = "joinWarm",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L160-L162` → after: `L279-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L279-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L279-L283) · [Before (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L160-L162)

```diff
-         halvedAt: null,
-         reloadSpent: !1
-       };
+         Home: 0,
+         Play: 1,
+         Joined: 2
+       },
+       ep = new TextDecoder;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L164-L166` → after: `L285-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L285-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L285-L348) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L164-L166)

```diff
-     function aT() {
-       let TT = null;
-       try {
+     function fp(pp, op) {
+       const {
+         site: gp,
+         error: Tp,
+         header: zp
+       } = pp, Op = zp ? (0, Zp.ue)(zp.lastError) : "noFrame", Dp = `CORE-${gp===Up?Op:gp}`, ap = null === Tp || void 0 === Tp ? "" : ` ${(0,lp.j)(Tp)}`, Bp = {
+         site: gp,
+         wasmBuild: op.wasm,
+         clientVersion: op.client
+       };
+       return zp && (Bp.status = String(zp.status), Bp.lastError = Op, Bp.lastErrorCode = String(zp.lastError), Bp.lastErrorDetail = String(zp.lastErrorDetail), Bp.errorCount = String(zp.errorCount), Bp.frameIndex = String(zp.frameIndex), Bp.tickIndex = String(zp.tickIndex)), {
+         code: Dp,
+         message: `core ${gp}, last error ${Op};${ap}`,
+         details: Bp
+       }
+     }
+ ... (48 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L168-L169` → after: `L350-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L350-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L350-L739) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L168-L169)

```diff
-         TT = JSON.parse(null !== (wT = (0, VT.p)((0, VT.t)(), zT)) && void 0 !== wT ? wT : "null")
-       } catch {
+         let zp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.stopped) return !1;
+         if (!this.writePendingInput()) return !1;
+         const {
+           input: Op,
+           net: Dp,
+           worker: ap,
+           cmd: Bp
+         } = this.rings, Ip = Dp.cursor, lp = op && !this.drawsHeld;
+         let bp = Zp.O.Fatal;
+         const Cp = Op.cursor,
+           rp = ap.cursor,
+           dp = Bp.cursor;
+         let vp, Sp = null;
+         const Rp = this.handlers.onSends;
+         try {
+ ... (374 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L172-L179` → after: `L742-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L742-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L742-L851) · [Before (L172-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L172-L179)

```diff
-       if ("object" !== typeof TT || null === TT) return sT;
-       const {
-         halvedAt: NT,
-         reloadSpent: dT
-       } = TT;
-       return {
-         halvedAt: "number" === typeof NT && Number.isFinite(NT) ? NT : null,
-         reloadSpent: !0 === dT
+       takeSends(pp) {
+         this.atSendsStop = !0;
+         try {
+           pp()
+         } catch (op) {
+           this.crashOn(kp, op)
+         } finally {
+           this.atSendsStop = !1
+         }
+         return !this.stopped
+       }
+       forEachNetOut(pp) {
+         this.forEachOut(Sp, "net-out", Zp.pb.NetOutPtr, Zp.pb.NetOutLen, Zp.lc, 0, ((op, gp, Tp, zp) => {
+           const Op = (0, Zp.Ae)(gp);
+           Op === Zp.nc.Frame ? pp((0, Zp.ze)(gp), Tp) : this.crash(Sp, `net-out record at ${zp} is kind ${Op}, not a frame`)
+         }))
+ ... (94 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L182-L185` → after: `L854-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L854-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L854-L861) · [Before (L182-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L182-L185)

```diff
- 
-     function pT() {
-       return null !== aT().halvedAt
-     }
+   },
+   40902: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Op,
+       e: () => zp
+     });
+     var Zp = gp(7247);
+     let Tp = null;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L188-L189` → after: `L864-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L864-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L864-L866) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L188-L189)

```diff
-       const wT = (0, VT.t)(),
-         NT = JSON.stringify(TT);
+       Tp = {
+         scanned: !1
+       };
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L191-L193` → after: `L868-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L868-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L868-L870) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L191-L193)

```diff
-         null === wT || void 0 === wT || wT.setItem(zT, NT)
-       } catch {
-         return !1
+         return pp()
+       } finally {
+         Tp = null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L199-L208` → after: `L875-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L875-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L875-L878) · [Before (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L199-L208)

```diff
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const NT = aT();
-       return null === NT.halvedAt ? nT({
-         halvedAt: TT,
-         reloadSpent: wT
-       }) ? (KT = null, cT = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : NT.reloadSpent ? "spent" : nT({
-         ...NT,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
+       const pp = Tp;
+       if (null === pp) return (0, Zp.e)();
+       const op = (0, Zp.e)(!pp.scanned);
+       return pp.scanned = !0, op
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L210-L212` → after: `L880-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L880-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L880-L888) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L210-L212)

```diff
- 
-     function JT() {
-       return cT ??= PT(), cT
+   },
+   41012: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Zp
+     });
+     const Zp = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L215-L217` → after: `L900-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L900-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L900-L914) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L215-L217)

```diff
-     function OT() {
-       var TT;
-       return (null !== (TT = cT) && void 0 !== TT ? TT : PT()).basis
+     function zp(pp, op) {
+       if (void 0 === pp.builtIn) return function(pp, op) {
+         const gp = pp.filter((pp => (0, Zp.n)([pp], op))),
+           Tp = pp => gp.some((op => op[pp]));
+         return {
+           sceneDepth: Tp("sceneDepth"),
+           sunShadow: Tp("sunShadow"),
+           airShadow: Tp("airShadow")
+         }
+       }(pp.variants, op);
+       return {
+         sceneDepth: (0, Tp.l)(op) && Tp.c[pp.builtIn].sceneDepth,
+         sunShadow: !1,
+         airShadow: !1
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L221` → after: `L918-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L918-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L918-L928) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L221)

```diff
-       return TT.setChunkCap(wT.chunkCap)
+       return op && function(pp) {
+         return Dp.test(pp)
+       }(pp) ? `${pp}_spot` : pp
+     }
+     const Dp = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);
+ 
+     function ap(pp) {
+       if (void 0 === pp.builtIn) return "compiled";
+       const op = pp.plantless ? "builtin_plantless" : "builtin",
+         gp = (0, Tp.h)(pp.builtIn);
+       return 0 === gp ? op : `${op}_levers${gp}`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L224` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L931) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L224)

```diff
-   39807: (TT, wT, NT) => {
+   40569: (pp, op, gp) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L227-L229` → after: `L934-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L934-L935) · [Before (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L227-L229)

```diff
-       e: () => xT,
-       i: () => VT,
-       m: () => oT
+       h: () => zp,
+       j: () => Bp
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L231-L236` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L937-L938) · [Before (L231-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L231-L236)

```diff
-     var dT = NT(39539);
-     const yT = 216 * dT.h,
-       rT = 92 * dT.d,
-       xT = 64 * dT.h,
-       YT = 136 * dT.h,
-       GT = 16 * dT.h;
+     var Zp = gp(8);
+     const Tp = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L238-L240` → after: `L940-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L940-L943) · [Before (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L238-L240)

```diff
-     function oT() {
-       var TT, wT;
-       return null !== (TT = null === (wT = performance.memory) || void 0 === wT ? void 0 : wT.eD) && void 0 !== TT ? TT : null
+     function zp(pp) {
+       if (pp instanceof WebAssembly.RuntimeError) return !0;
+       const op = pp instanceof Error ? pp.stack : void 0;
+       return "string" === typeof op && Tp.test(op)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L244-L280` → after: `L948-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L948-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L948-L955) · [Before (L244-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L244-L280)

```diff
-       return "floor" === TT ? YT : xT
-     }
-     class hT {
-       constructor(TT, wT) {
-         this.budgetBytes = TT, this.reads = wT, this.estimate = null, this.shedAt = null
-       }
-       read(TT) {
-         var wT;
-         const NT = this.reads.storedChunks(),
-           dT = this.reads.gpuBytes(),
-           xT = Math.max(null !== (wT = this.reads.jsHeapBytes()) && void 0 !== wT ? wT : 0, this.reads.jsHeapFloorBytes),
-           YT = yT + TT + xT + dT + NT * rT;
-         this.estimate = {
-           wasmBytes: TT,
-           jsHeapBytes: xT,
-           gpuBytes: dT,
- ... (21 more removed lines; see GitHub link above)
+       var op;
+       let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(pp instanceof Error) || !Op.test(pp.message)) return {};
+       if (!("detached" in gp)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, Zp.S)(null === (op = (0, Zp.L)(gp, "detached")) || void 0 === op ? void 0 : op.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L282-L295` → after: `L957-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L957-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/292.js#L957-L970) · [Before (L282-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/292.js#L282-L295)

```diff
-       snapshot() {
-         const {
-           estimate: TT,
-           budgetBytes: wT
-         } = this;
-         return {
-           ...null === TT ? {} : {
-             footprintMiB: Number((0, dT.i)(TT.totalBytes)),
-             footprintJsMiB: Number((0, dT.i)(TT.jsHeapBytes)),
-             gpuMiB: Number((0, dT.i)(TT.gpuBytes)),
-             storedChunks: TT.storedChunks
-           },
-           footprintBudgetMiB: null === wT ? -1 : Number((0, dT.i)(wT))
-         }
+     }
+     const ap = 500;
+ 
+     function Bp(pp) {
+       let op = "[object Object]";
+       try {
+         op = String(pp)
+       } catch {}
+       if ("[object Object]" !== op) return op;
+       try {
+         var gp, Zp;
+         return null !== (gp = null === (Zp = JSON.stringify(pp)) || void 0 === Zp ? void 0 : Zp.slice(0, ap)) && void 0 !== gp ? gp : op
+       } catch {
+         return op
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L875` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L16) · [Before (L4-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L875)

```diff
-   41906: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => dT,
-       g: () => yT
-     });
-     const dT = "The world isn't loaded, so no blocks can be seen.",
-       yT = "The world isn't loaded, so nothing in it can be seen."
-   },
-   41921: (TT, wT, NT) => {
-     function dT(TT) {
-       return !(!TT.lobbyLeaderboardInfo && !TT.lobbyManage)
-     }
-     NT.d(wT, {
-       e: () => dT
-     })
-   },
- ... (856 more removed lines; see GitHub link above)
+   40588: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       ITEM_FILES_WITHOUT_SPRITE: () => Dp,
+       ITEM_SPRITES: () => zp,
+       ITEM_SPRITES_WITHOUT_FILE: () => Op,
+       ITEM_SPRITE_RUNS: () => Tp,
+       MAX_SPRITE_ITEM_ID: () => Zp
+     });
+     const Zp = 10397,
+       Tp = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       zp = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       Op = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       Dp = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/294.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/294.js#L4)

```diff
-   40022: (TT, wT, NT) => {
+   40627: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/294.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/294.js#L6)

```diff
-       default: () => bT
+       rasterNametag: () => Op
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L8-L30` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/294.js#L8-L33) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/294.js#L8-L30)

```diff
-     var dT = NT(1318),
-       yT = NT.n(dT),
-       rT = NT(78),
-       xT = NT(1901),
-       YT = NT(1307),
-       GT = NT(143),
-       oT = NT(1414),
-       VT = NT(2514),
-       hT = NT(1828),
-       mT = NT(1891),
-       WT = NT(6092),
-       BT = NT(1763),
-       FT = NT(6038),
-       RT = NT(1513);
-     const ST = 2;
- 
- ... (7 more removed lines; see GitHub link above)
+     var Zp = gp(40636),
+       Tp = gp(40642),
+       zp = gp(40728);
+     async function Op(pp) {
+       var op;
+       await zp.j.load();
+       const gp = {
+           name: pp.name,
+           info: null,
+           colour: null !== (op = pp.nameColour) && void 0 !== op ? op : "default",
+           ranks: pp.ranks,
+           effects: [],
+           health: null,
+           Wa: null,
+           hideNameSeed: null,
+           player: !pp.isYou && void 0 === pp.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L33-L34` → after: `L36-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L36-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/294.js#L36-L58) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/294.js#L33-L34)

```diff
- 
-     function DT(TT) {
+   },
+   40594: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       capturePreviewPicture: () => Ap,
+       holdPreviewsLow: () => zp.e,
+       openLiveFigure: () => Fp,
+       pageRenderBackend: () => Vp.R,
+       rasterNametag: () => dp.rasterNametag,
+       yoursOnly: () => vp
+     });
+     var Zp = gp(38399),
+       Tp = gp(38382),
+       zp = gp(40600),
+       Op = gp(40606),
+       Dp = gp(5498),
+       ap = gp(6216);
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L36-L37` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/294.js#L60-L62) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/294.js#L36-L37)

```diff
-         game: wT,
-         showPlaceholder: NT
+         canvas: gp,
+         x: Zp,
+         width: Tp
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L39-L61` → after: `L64-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L64-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/294.js#L64-L95) · [Before (L39-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/294.js#L39-L61)

```diff
-       return null !== wT ? (0, RT.jsx)(FT.g, {
-         source: AT(wT),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         entrySource: "customGamePlace"
-       }) : NT ? (0, RT.jsx)(FT.c, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
-     }
- 
-     function MT(TT) {
-       var wT;
-       let {
-         category: NT,
-         title: dT,
- ... (7 more removed lines; see GitHub link above)
+       if (0 === Tp || 0 === gp.height) return null;
+       if (jp ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === jp) return null;
+       const zp = jp.canvas;
+       zp.height = Math.min(gp.height, op), zp.width = Math.max(1, Math.round(Tp * zp.height / gp.height));
+       const Op = jp;
+       return Op.imageSmoothingQuality = "high", Op.drawImage(gp, Zp, 0, Tp, gp.height, 0, 0, zp.width, zp.height), {
+         cols: zp.width,
+         rows: zp.height,
+         pixels: Op.getImageData(0, 0, zp.width, zp.height).data
+       }
+     }
+     var Cp = gp(812),
+       ip = gp(4494);
+     const Up = 30,
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L63-L294` → after: `L97-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L97-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/294.js#L97-L118) · [Before (L63-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/294.js#L63-L294)

```diff
-           "--custom-game-place-tint": yT
-         },
-         hT = rT.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
-         WT = rT.bigTiles ? 1 : ST;
-       return (0, RT.jsxs)("div", {
-         className: "CustomGamePlacePanel AnimFadeIn",
-         style: VT,
-         children: [(0, RT.jsx)("h2", {
-           className: "CustomGamePlacePanelHeading",
-           children: (0, RT.jsxs)(mT.LinkPreserveSearch, {
-             to: `/custom-games/${encodeURIComponent(NT)}`,
-             className: "CustomGamePlacePanelTitle SmallTextBold",
-             children: [(0, RT.jsx)("span", {
-               children: dT
-             }), (0, RT.jsx)(BT.d, {
-               name: "arrow-up"
- ... (216 more removed lines; see GitHub link above)
+           alpha: Zp.c.player.yaw,
+           beta: Zp.c.player.pitch
+         };
+       let Ap = null,
+         yp = null;
+       const sp = async () => {
+         const pp = jp.dev.canvas(),
+           op = await (Zp = () => pp.isConnected && function(pp) {
+             const op = qp((0, Bp.b)(pp), lp);
+             return null !== op && (0, Ip.b)(op.pixels)
+           }(pp), Tp = zp.c, Op = () => !dp && jp.isReady(), Dp = Sp, new Promise((pp => {
+             let op = Number.NEGATIVE_INFINITY;
+             const gp = () => {
+               Tp((() => {
+                 try {
+                   if (!Op()) return void pp(!1);
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L297-L298` → after: `L121-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L121-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/294.js#L121-L182) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/294.js#L297-L298)

```diff
-             }
-             YT || (rT = setTimeout(oT, AT))
+             };
+             gp()
+           })));
+         var Zp, Tp, Op, Dp;
+         return !op || dp || Vp || (Vp = !0, gp(!0)), op
+       };
+       return jp.ready.then((() => !dp && function(pp, op, gp) {
+         for (const Op of Cp.n) {
+           var Zp;
+           pp.setCosmetic(Op, null !== (Zp = op.cosmetics[Op]) && void 0 !== Zp ? Zp : (0, ip.c)(Op))
+         }
+         const Tp = Promise.all(Cp.n.map((op => pp.untilDrawn(op)))).then((() => !0)),
+           zp = new Promise((pp => {
+             setTimeout((() => {
+               gp((() => {
+                 pp(!1)
+ ... (46 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L300-L304` → after: `L184-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L184-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/294.js#L184-L189) · [Before (L300-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/294.js#L300-L304)

```diff
-           return oT(), () => {
-             YT = !0, clearTimeout(rT)
-           }
-         }), [TT, wT, yT, NT, dT]), rT.requestKey === yT ? rT.leaderboard : {
-           status: "loading"
+           op(Up)
+         },
+         hitMask: () => Ap,
+         close: () => {
+           var pp;
+           dp = !0, null === (pp = yp) || void 0 === pp || pp(), jp.close()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L306-L516` → after: `L191-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L191-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/294.js#L191-L200) · [Before (L306-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/294.js#L306-L516)

```diff
-       }(NT, lT), eT = function(TT) {
-         const wT = (0, YT.useRef)(null),
-           NT = (0, YT.useRef)(0),
-           dT = (0, YT.useRef)(),
-           [yT, rT] = (0, YT.useState)({});
-         return (0, YT.useEffect)((() => {
-           const yT = null === TT || void 0 === TT ? void 0 : TT.entries;
-           if (!yT) return;
-           const xT = new Map(yT.map((TT => [TT.player.name, TT.value]))),
-             YT = wT.current;
-           if (wT.current = xT, null === YT) return;
-           const GT = {};
-           for (const [TT, wT] of xT) {
-             const dT = YT.get(TT);
-             void 0 !== dT && wT > dT && (GT[TT] = {
-               amount: wT - dT,
- ... (195 more removed lines; see GitHub link above)
+       }
+     }
+ 
+     function Ap(pp, op) {
+       return new Promise((gp => {
+         const Zp = Tp => {
+           (0, zp.c)((() => {
+             if (!op()) return void gp(null);
+             const zp = pp.isConnected ? (0, Bp.g)((0, Bp.b)(pp)) : null;
+             null !== zp || Tp <= 1 || !pp.isConnected ? gp(zp) : Zp(Tp - 1)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L518-L519` → after: `L202-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L202-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/294.js#L202-L218) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/294.js#L518-L519)

```diff
-         })]
-       })
+         };
+         Zp(Up)
+       }))
+     }
+   },
+   40606: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Zp,
+       g: () => zp
+     });
+     const Zp = 4e5,
+       Tp = 2;
+ 
+     function zp(pp, op, gp) {
+       let [zp, Op] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [pp, op], Dp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Zp, ap = Math.min(Number.isFinite(gp) && gp > 0 ? gp : 1, Tp);
+       const Bp = Math.max(0, zp, pp) * Math.max(0, Op, op) * ap * ap;
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L4)

```diff
-   40041: (TT, wT, NT) => {
+   43186: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Op,
+       f: () => zp
+     });
+     var Zp = gp(2994),
+       Tp = gp(792);
+ 
+     function zp(pp, op) {
+       return null !== pp.gameSource && (0, Zp.m)(op, pp.gameSource)
+     }
+ 
+     function Op(pp, op) {
+       if (null === pp.gameSource || "" === pp.gameSource || null === op) return !0;
+       const gp = (0, Tp.l)(op) ? (0, Tp.t)(op) : null;
+       return null !== gp && zp(pp, gp)
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L8-L19` → after: `L26-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L26-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L26-L128) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L8-L19)

```diff
-     var dT = NT(78),
-       yT = NT(1318),
-       rT = NT.n(yT),
-       xT = NT(40043),
-       YT = NT(4253),
-       GT = NT(4260);
-     const oT = new Map([
-       [GT.cb, () => NT.e(334).then((() => NT(53022))).then((TT => TT.default))]
-     ]);
-     var VT = NT(1763),
-       hT = NT(1513);
-     const mT = new Map;
+     var Zp = gp(767),
+       Tp = gp(43132),
+       zp = gp(40992);
+     async function Op(pp) {
+       const op = await (0, Tp.h)({
+         Helmet: gp(43141),
+         Chestplate: gp(43143),
+         Gauntlets: gp(43152),
+         Leggings: gp(43161),
+         Boots: gp(43169)
+       } [Zp.d[pp]]);
+       try {
+         return (0, zp.q)(op)
+       } finally {
+         op.close()
+       }
+ ... (87 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L22-L35` → after: `L131-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L131-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L131-L241) · [Before (L22-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L22-L35)

```diff
-       var wT;
-       const [NT, yT] = (0, dT.useState)(null);
-       return (0, dT.useEffect)((() => {
-         if (null === TT || mT.has(TT) || ! function(TT) {
-             return oT.has(TT)
-           }(TT)) return;
-         let wT = !0;
-         return async function(TT) {
-           const wT = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oT).get(TT);
-           return wT ? wT().catch((wT => (console.error(`Failed to load achievement art for ${TT}`, wT), null))) : null
-         }(TT).then((NT => {
-           null !== NT && (mT.set(TT, NT), wT && yT({
-             scope: TT,
-             art: NT
+       const op = (0, Zp.p)();
+       op.catch((() => {}));
+       let Tp = null;
+       return {
+         glbUrl: pp,
+         lifeformAtlasUrl: async pp => (await op).lifeformAtlasUrl(pp),
+         armourAtlasUrl: async () => (await gp.e(10).then((() => gp(38640)))).armourAtlasUrl,
+         capeUrl: async pp => (await op).capeUrl(pp),
+         attachmentImageUrl: async pp => (await op).attachmentImageUrl(pp),
+         blockImageUrl: async pp => (await op).blockImageUrl(pp),
+         groupAtlasUrl: async pp => (await op).groupAtlasUrl(pp),
+         particleTextureUrl: async pp => (await op).particleTextureUrl(pp),
+         particleItemUrl: async pp => (Tp ??= gp.e(50).then((() => gp(55627))).catch((pp => {
+           throw Tp = null, pp
+         })), (await Tp).particleItemUrl(pp))
+       }
+ ... (95 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L37-L38` → after: `L243-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L243-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L243-L282) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L37-L38)

```diff
-         })), () => {
-           wT = !1
+         }), (Zp => {
+           if (this.Eb || this.loading.get(op) !== gp) return;
+           this.loading.delete(op), this.onFailure({
+             key: pp,
+             error: Zp
+           });
+           const Tp = Zp instanceof Op.d && "decode" === Zp.stage ? qp : Cp;
+           this.ready.push({
+             record: Vp(pp, Tp, null),
+             key: pp,
+             id: null
+           })
+         }))
+       }
+       async loadKey(pp) {
+         switch (pp.kind) {
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L40` → after: `L284-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L284-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L284-L305) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L40)

```diff
-       }), [TT]), null === TT ? null : (null === NT || void 0 === NT ? void 0 : NT.scope) === TT ? NT.art : null !== (wT = mT.get(TT)) && void 0 !== wT ? wT : null
+       }
+       async glbImage(pp) {
+         var op;
+         let gp = this.glbImages.get(pp.word);
+         if (void 0 === gp) {
+           const op = this.glbTakenCount.get(pp.word),
+             Zp = dp(await this.sources.glbUrl(pp.word), pp);
+           try {
+             gp = Fp(await this.fetchFile(Zp))
+           } catch (Tp) {
+             throw new Op.d("fetch", Zp, {
+               cause: Tp
+             })
+           }
+           this.glbTakenCount.get(pp.word) === op && this.glbImages.set(pp.word, gp)
+         }
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L47-L48` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L310-L312) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L47-L48)

```diff
-         src: wT,
-         silhouette: NT
+         kind: op,
+         index: gp,
+         word: Zp
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L50-L101` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L314) · [Before (L50-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L50-L101)

```diff
-       const [yT] = (0, dT.useState)((() => FT++)), [rT, xT] = (0, dT.useState)(!1);
-       if (rT) return null;
-       const YT = `AchievementArtOutline${yT}${NT?"Silhouette":""}`;
-       return (0, hT.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, hT.jsxs)("filter", {
-           id: YT,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, hT.jsx)("feComponentTransfer", {
-             in: NT ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
-             children: (0, hT.jsx)("feFuncA", {
-               type: "table",
-               tableValues: "0 1 1 1"
-             })
- ... (36 more removed lines; see GitHub link above)
+       return `${op}:${gp}:${Zp}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L103-L114` → after: `L316-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L316-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L316-L428) · [Before (L103-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L103-L114)

```diff
-     const ST = (0, dT.memo)((function(TT) {
-       let {
-         scope: wT,
-         id: NT,
-         locked: dT,
-         hidden: yT = !1,
-         lockBadge: GT = !0,
-         className: oT
-       } = TT;
-       const mT = WT(yT ? null : wT),
-         BT = mT && Object.hasOwn(mT, NT) ? mT[NT] : null,
-         FT = yT ? null : function(TT, wT) {
+ 
+     function dp(pp, op) {
+       if (null === pp) throw new Op.d("fetch", `no URL for image ${rp(op)}`, {
+         cause: null
+       });
+       return pp
+     }
+ 
+     function Vp(pp, op, gp) {
+       var Zp, Tp, zp;
+       const Op = new Uint8Array(16),
+         Dp = new DataView(Op.buffer);
+       return Dp.setUint8(0, pp.kind), Dp.setUint8(1, pp.index), Dp.setUint8(2, op), Dp.setUint32(4, pp.word, !0), Dp.setUint32(8, null !== (Zp = null === gp || void 0 === gp ? void 0 : gp.id) && void 0 !== Zp ? Zp : 0, !0), Dp.setUint16(12, Math.min(null !== (Tp = null === gp ||  … [truncated]
+     }
+     const vp = 1179937895,
+       Sp = 1313821514,
+ ... (97 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L116-L139` → after: `L430-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L430-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L430-L532) · [Before (L116-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L116-L139)

```diff
-           return null !== (NT = null === (dT = xT.f.getDefinition((0, YT.f)(TT, wT))) || void 0 === dT ? void 0 : dT.category) && void 0 !== NT ? NT : null
-         }(wT, NT);
-       return (0, hT.jsxs)("span", {
-         className: rT()("AchievementIcon", FT && `AchievementTile-${FT}`, oT, {
-           AchievementIconLocked: dT
-         }),
-         "aria-hidden": "true",
-         children: [(0, hT.jsxs)("span", {
-           className: "AchievementIconFace",
-           children: [yT && (0, hT.jsx)("span", {
-             className: "AchievementIconSecretMark",
-             children: "?"
-           }), null !== BT && (0, hT.jsx)(RT, {
-             src: BT,
-             silhouette: dT
-           }, BT)]
- ... (8 more removed lines; see GitHub link above)
+           return null !== (gp = null === (Zp = op()) || void 0 === Zp ? void 0 : Zp.armourAtlasUrl()) && void 0 !== gp ? gp : pp.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: gp => ap(op(), (pp => pp.LIFEFORM_ATLAS_PATHS[gp]), (() => pp.lifeformAtlasUrl(gp))),
+         groupAtlasUrl: gp => ap(op(), (pp => pp.GROUP_ATLAS_PATHS[gp]), (() => pp.groupAtlasUrl(gp))),
+         particleItemUrl: Zp => Bp(op(), (async () => {
+           const pp = await gp.e(50).then((() => gp(55627))).catch((() => null));
+           return (null === pp || void 0 === pp ? void 0 : pp.particleItemSprite(Zp)) || null
+         }), (() => pp.particleItemUrl(Zp))),
+         blockImageUrl: gp => Bp(op(), (async () => {
+           var pp, op;
+           return null !== (pp = null === (op = await Dp()) || void 0 === op ? void 0 : op.blockImageName(gp)) && void 0 !== pp ? pp : null
+         }), (() => pp.blockImageUrl(gp)))
+       }
+     }
+ 
+     function Dp() {
+ ... (87 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L141` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L534) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L141)

```diff
-   40056: (TT, wT, NT) => {
+   40600: (pp, op, gp) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L154` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L540) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L154)

```diff
-       o: () => kT,
+       n: () => jp,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L157-L159` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L543-L544) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L157-L159)

```diff
-       u: () => xT,
-       y: () => RT,
-       z: () => fT
+       t: () => rp,
+       v: () => Cp
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L161-L163` → after: `L546-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L546-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L546-L554) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L161-L163)

```diff
-     var dT = NT(4260),
-       yT = NT(4253),
-       rT = NT(4835);
+     var Zp = gp(6827);
+     const Tp = 30,
+       zp = 4;
+     let Op = 0,
+       Dp = [],
+       ap = !1,
+       Bp = !1,
+       Ip = Number.NEGATIVE_INFINITY,
+       lp = [];
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L165-L187` → after: `L556-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L556-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L556-L561) · [Before (L165-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L165-L187)

```diff
-     function xT(TT, wT) {
-       return TT(`achievements:set_${wT}`)
-     }
-     const YT = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
- 
-     function GT(TT, wT, NT) {
-       let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const rT = TT(YT[wT], {
- ... (7 more removed lines; see GitHub link above)
+     function bp() {
+       0 === Op && (ap = !1, Bp = !1), Op++;
+       let pp = !1;
+       return () => {
+         pp || (pp = !0, Op--)
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L190-L204` → after: `L564-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L564-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L564-L573) · [Before (L190-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L190-L204)

```diff
-     function oT(TT, wT, NT, rT) {
-       const YT = rT.filter((TT => {
-         var wT;
-         return (null === (wT = (0, yT.l)(TT)) || void 0 === wT ? void 0 : wT.scope) === NT
-       })).length;
-       if (NT === dT.cb) return 1 === YT ? TT("achievements:toastBackfillAccountOne") : TT("achievements:toastBackfillAccountMany", {
-         count: YT.toLocaleString(wT)
-       });
-       const GT = xT(TT, NT);
-       return 1 === YT ? TT("achievements:toastBackfillOne", {
-         game: GT
-       }) : TT("achievements:toastBackfillMany", {
-         count: YT.toLocaleString(wT),
-         game: GT
-       })
+     function jp() {
+       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tp;
+       Op + Dp.length === 0 && (ap = !1);
+       const op = {
+         fps: pp
+       };
+       return Dp.push(op), () => {
+         const pp = Dp.indexOf(op);
+         pp >= 0 && Dp.splice(pp, 1)
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L207-L213` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L576-L577) · [Before (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L207-L213)

```diff
-     function VT(TT, wT, NT) {
-       const dT = NT.amount.toLocaleString(wT);
-       return 1 === NT.amount ? TT(`achievements:reward_${NT.currency}_one`, {
-         count: dT
-       }) : TT(`achievements:reward_${NT.currency}_many`, {
-         count: dT
-       })
+     function qp(pp) {
+       pp && (Bp = !0)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L216-L220` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L580-L581) · [Before (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L216-L220)

```diff
-     function hT(TT, wT, NT) {
-       let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
-       return NT <= 0 || null === (0, rT.e)(dT) ? null : TT("achievements:seasonPassXp", {
-         xp: NT.toLocaleString(wT)
-       })
+     function Cp() {
+       return Bp
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L223-L227` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L584-L585) · [Before (L223-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L223-L227)

```diff
-     function mT(TT, wT, NT, dT) {
-       const yT = hT(TT, wT, NT),
-         rT = null === yT ? [] : [yT];
-       for (const xT of dT) rT.push(VT(TT, wT, xT));
-       return rT
+     function ip(pp) {
+       ap = pp
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L230-L240` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L588-L589) · [Before (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L230-L240)

```diff
-     function WT(TT, wT, NT, dT, yT) {
-       const rT = mT(TT, wT, NT, dT);
-       if (0 === rT.length) return null;
-       const YT = 1 === rT.length ? rT[0] : TT("achievements:claimAnd", {
-         first: rT.slice(0, -1).join(", "),
-         last: rT.at(-1)
-       });
-       return null === yT ? YT : TT("achievements:toastClaimIn", {
-         what: YT,
-         game: xT(TT, yT)
-       })
+     function Up() {
+       return Op > 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L243-L244` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L592-L593) · [Before (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L243-L244)

```diff
-     function BT(TT, wT) {
-       return TT(`achievements:difficulty_${wT}`)
+     function rp(pp) {
+       return (0, Zp.e)(pp), !(Op + Dp.length > 0 && (ap || pp - Ip < 1e3 / Math.min(Op > 0 ? Tp : 1 / 0, ...Dp.map((pp => pp.fps))) - zp)) && (Ip = pp, !0)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L247-L248` → after: `L596-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L596-L599) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L247-L248)

```diff
-     function FT(TT, wT) {
-       return wT.hidden ? TT("achievements:secretTitle") : wT.definition.title
+     function dp(pp) {
+       return lp.push(pp), () => {
+         lp = lp.filter((op => op !== pp))
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L251-L254` → after: `L602-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L602-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L602-L610) · [Before (L251-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L251-L254)

```diff
-     function RT(TT, wT) {
-       return TT("achievements:tier", {
-         tier: `${wT.index}/${wT.count}`
-       })
+     function Vp() {
+       if (0 === lp.length) return;
+       const pp = lp;
+       lp = [];
+       for (const gp of pp) try {
+         gp()
+       } catch (op) {
+         console.warn("[bloxd-previews] an after-draw callback threw", op)
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L257-L260` → after: `L632-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L632-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L632-L642) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L257-L260)

```diff
-     function ST(TT, wT) {
-       return wT.hidden ? wT.definition.hint ? TT("achievements:secretHint", {
-         hint: wT.definition.hint
-       }) : "" : wT.definition.description
+     function bp() {
+       var pp;
+       const op = (0, Op.F)(),
+         gp = function(pp, op) {
+           return {
+             sampleCount: pp.antiAliasing ? 4 : 1,
+             n: (0, Op.s)(pp.pixelScale, op),
+             pixelated: (0, Op.r)(pp.pixelSmoothing)
+           }
+         }(Tp.b.get("clientEscMenuOptions"), op);
+       return gp.sampleCount > 1 && (0, ap.d)() && (gp.sampleCount = 1), gp.n = null !== (pp = (0, ap.p)()) && void 0 !== pp ? pp : gp.n, Zp.i.includes((0, Ip.getSoftwareRenderer)()) && (gp.sampleCount = 1, gp.n = Math.max(gp.n, (0, Op.s)(lp.s.pixelScale, op))), gp
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L263-L264` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L649-L650) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L263-L264)

```diff
-     function AT(TT, wT) {
-       return null !== wT.unlockedAt || wT.hidden || null === wT.progressLimit ? null : TT(`achievements:progressLimit_${wT.progressLimit}`)
+     function Up() {
+       for (const pp of Cp) pp()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L267-L278` → after: `L653-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L653-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L653-L658) · [Before (L267-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L267-L278)

```diff
-     function DT(TT, wT, NT) {
-       const dT = TT(`achievements:rarity_${NT.tier}`);
-       if (NT.percent > 0 && NT.percent < .1) return TT("achievements:rarityUnderTenth", {
-         tier: dT
-       });
-       const yT = NT.percent < 1 ? 1 : 0;
-       return TT("achievements:rarityLine", {
-         tier: dT,
-         percent: (Math.floor(NT.percent * 10 ** yT) / 10 ** yT).toLocaleString(wT, {
-           maximumFractionDigits: yT
-         })
-       })
+     function rp() {
+       if (null === jp) {
+         const pp = document.createElement("div");
+         pp.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", pp.setAttribute("aria-hidden", "true"), document.body.append(pp), qp = pp, jp = new Op.e(pp, Up)
+       }
+       return jp
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L281-L286` → after: `L661-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L661-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L661-L664) · [Before (L281-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L281-L286)

```diff
-     function MT(TT, wT) {
-       return new Date(1e3 * wT).toLocaleDateString(TT, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+     function dp(pp) {
+       const op = (0, Op.k)(),
+         [gp, Zp] = rp().size(op);
+       return (0, Op.j)(gp, Zp, op, pp.n)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L289-L294` → after: `L667-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L667-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L667-L673) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L289-L294)

```diff
-     function uT(TT, wT) {
-       return new Date(wT).toLocaleDateString(TT, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
+     function Vp(pp) {
+       var op, gp, Zp, Tp;
+       const zp = (0, Op.k)(),
+         [ap, Bp] = rp().size(zp);
+       if (ap <= 0 || Bp <= 0) return null;
+       const Ip = (0, Op.j)(ap, Bp, zp, bp().n);
+       return (0, Op.i)(pp, Ip), pp.style.left = `${null!==(op=null===(gp=ip)||void 0===gp?void 0:gp.rect.left)&&void 0!==op?op:0}px`, pp.style.top = `${null!==(Zp=null===(Tp=ip)||void 0===Tp?void 0:Tp.rect.top)&&void 0!==Zp?Zp:0}px`, (0, Dp._)(pp.style, ip), Ip
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L297-L300` → after: `L676-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L676-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L676-L677) · [Before (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L297-L300)

```diff
-     function fT(TT, wT, NT) {
-       return TT(`achievements:timeLeft_${NT.unit}`, {
-         count: NT.count.toLocaleString(wT)
-       })
+     function vp(pp) {
+       ip = pp, rp(), (0, Dp.Q)(qp.style, pp, ""), Up()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L303-L306` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L680-L681) · [Before (L303-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L303-L306)

```diff
-     function kT(TT, wT, NT) {
-       return TT("achievements:endsIn", {
-         time: fT(TT, wT, NT)
-       })
+     function Sp(pp, op) {
+       pp.style.imageRendering = (0, Op.G)(op.pixelated)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L309-L314` → after: `L684-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L684-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L684-L692) · [Before (L309-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L309-L314)

```diff
-     function XT(TT, wT, NT) {
-       return TT("achievements:levelProgress", {
-         value: NT.xpIntoLevel.toLocaleString(wT),
-         target: NT.xpForNextLevel.toLocaleString(wT),
-         next: (NT.level + 1).toLocaleString(wT)
-       })
+     function Rp(pp, op) {
+       const gp = (0, zp.f)("appManagerUpdated|clientEscMenuOptions", (() => {
+           Sp(pp, bp()), op()
+         })),
+         Zp = (0, ap.C)(op),
+         Tp = (0, Bp.s)(op);
+       return rp(), Cp.add(op), () => {
+         gp(), Zp(), Tp(), Cp.delete(op)
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L317-L319` → after: `L695-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L695-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L695-L744) · [Before (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L317-L319)

```diff
-   40036: (TT, wT, NT) => {
-     const dT = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
-     (0, NT(1414).d)(dT)
+   43180: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => zp
+     });
+     var Zp = gp(43186),
+       Tp = gp(43176);
+     const zp = new class {
+       constructor(pp) {
+         this.pack = pp, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, pp.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(pp) {
+         if (void 0 === pp && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const op = this.inGame();
+ ... (34 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L321` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L746) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L321)

```diff
-   40071: (TT, wT, NT) => {
+   43132: (pp, op, gp) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L325` → after: `L750-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L750-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L750-L757) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L325)

```diff
-       f: () => fT
+       h: () => Ip,
+       i: () => Lp,
+       j: () => jp,
+       m: () => Jp,
+       n: () => sp,
+       p: () => Mp,
+       t: () => np,
+       w: () => yp
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L327-L341` → after: `L759-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L759-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L759-L785) · [Before (L327-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L327-L341)

```diff
-     var dT = NT(78),
-       yT = NT(2075),
-       rT = NT.n(yT),
-       xT = NT(714),
-       YT = NT(727),
-       GT = NT(2279),
-       oT = NT(1876),
-       VT = NT(2093),
-       hT = NT(2086),
-       mT = NT(1337);
-     const WT = new(rT())({
-         ttl: 6e4,
-         max: 100
-       }),
-       BT = new Set;
+     var Zp = gp(3341),
+       Tp = gp(5657);
+     const zp = 8388608,
+       Op = 65536;
+     const Dp = 1e3,
+       ap = 3e4;
+     class Bp extends Error {
+       constructor(pp, op, gp) {
+         super(`${"fetch"===pp?"fetching":"decoding"} ${op} failed`, gp), this.stage = pp, this.source = op, this.name = "ShellImageError"
+       }
+     }
+     async function Ip(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zp.E,
+         gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return qp(await lp(pp, op), "string" === typeof pp ? pp : null, gp)
+     }
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L343-L345` → after: `L787-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L787-L788) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L343-L345)

```diff
-     function FT() {
-       WT.clear();
-       for (const TT of BT) TT()
+     function jp(pp) {
+       bp = pp
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L349-L350` → after: `L833-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L833-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L833-L842) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L349-L350)

```diff
-       var wT, NT, dT;
-       return `${null!==(wT=TT.playerUrlId)&&void 0!==wT?wT:""}|${null!==(NT=TT.playerLowerCaseName)&&void 0!==NT?NT:""}|${null!==(dT=TT.achScope)&&void 0!==dT?dT:""}|${!0===TT.achAll}`
+       var op;
+       if (Cp = pp, null !== pp) {
+         null === (op = pp.f4) || void 0 === op || op.call(pp, Ap);
+         for (const [op, gp] of ip) Rp(pp, op, gp);
+         ip.clear()
+       }
+     }
+ 
+     function Rp(pp, op, gp) {
+       rp.has(op) && void 0 !== pp.N7 ? pp.N7(op, gp) : pp.K4(op, gp)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L357-L388` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L846) · [Before (L357-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L357-L388)

```diff
-       const NT = RT(wT),
-         dT = WT.get(NT);
-       if ((null === dT || void 0 === dT ? void 0 : dT.userContext) === TT) return dT.response;
-       const yT = async function(TT, wT) {
-         try {
-           return await TT()
-         } catch (dT) {
-           var NT;
-           if (!(dT instanceof xT.e) || 429 !== dT.httpCode) throw dT;
-           if (await (0, YT.w)((0, VT.m)(Math.max(DT, null !== (NT = dT.retryAfterMs) && void 0 !== NT ? NT : 0))), !wT()) throw AT.add(dT), dT;
-           return TT()
-         }
-       }((() => oT.e.makeSocialApiRequest("/social/get-player-achievements", TT, wT)), (() => {
-         var TT;
-         return (null === (TT = WT.get(NT)) || void 0 === TT ? void 0 : TT.response) === yT
-       })).then((TT => function(TT) {
- ... (16 more removed lines; see GitHub link above)
+       Cp ? Rp(Cp, pp, op) : ip.set(pp, op)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L392-L396` → after: `L850-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L850-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L850-L869) · [Before (L392-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L392-L396)

```diff
-       return TT.urlId ? {
-         playerUrlId: TT.urlId
-       } : {
-         playerLowerCaseName: TT.name.toLowerCase()
-       }
+       const op = rp.get(pp);
+       void 0 === op || op.decoding || (op.decoding = !0, qp(op.bytes, op.url, op.orientation).then((gp => {
+         op.decoding = !1, rp.get(pp) === op ? (op.failures = 0, Fp(pp, gp)) : gp.close()
+       }), (gp => {
+         op.decoding = !1, op.failures++, 1 === op.failures && console.warn(`shellImages: decoding image ${pp} again failed; trying again until it decodes`, gp), setTimeout((() => {
+           Ap(pp)
+         }), Math.min(Dp * 2 ** (op.failures - 1), ap))
+       })))
+     }
+ 
+     function yp() {
+       var pp;
+       return "function" === typeof(null === (pp = Cp) || void 0 === pp ? void 0 : pp.aop)
+     }
+ 
+     function sp(pp, op, gp) {
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L400-L424` → after: `L873-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L873-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L873-L887) · [Before (L400-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L400-L424)

```diff
-       const {
-         userContext: wT,
-         isUserContextUpdating: NT
-       } = (0, mT.b)(), yT = null === TT || void 0 === TT ? void 0 : TT.playerUrlId, rT = null === TT || void 0 === TT ? void 0 : TT.playerLowerCaseName, xT = null === TT || void 0 === TT ? void 0 : TT.achScope, YT = null === TT || void 0 === TT ? void 0 : TT.achAll, GT = TT && RT … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [hT, WT] = (0, dT.useState)(0);
-       return (0, dT.useEffect)((() => {
-         const TT = () => {
-           WT((TT => TT + 1))
-         };
-         return BT.add(TT), () => {
-           BT.delete(TT)
- ... (9 more removed lines; see GitHub link above)
+       const op = Up++;
+       return Fp(op, pp), op
+     }
+     async function Lp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zp.E,
+         Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         zp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (zp && "string" === typeof op && function() {
+           if (null === vp) {
+             if ("undefined" === typeof window) return !1;
+             let pp = new URLSearchParams(window.location.search).get("labAtlasReuse");
+             if (null === pp) try {
+               pp = window.localStorage.getItem("labAtlasReuse")
+             } catch {}
+             vp = "off" !== pp
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L426-L452` → after: `L889-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L889-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/295.js#L889-L909) · [Before (L426-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/295.js#L426-L452)

```diff
-         })), MT(wT, {
-           playerUrlId: yT,
-           playerLowerCaseName: rT,
-           achScope: xT,
-           achAll: YT
-         }).then((NT => {
-           TT && VT({
-             key: GT,
-             userContext: wT,
-             state: {
-               status: "loaded",
-               response: NT
-             }
-           })
-         })).catch((NT => {
-           console.error("Failed to load player achievements", NT), TT && VT({
- ... (11 more removed lines; see GitHub link above)
+           return vp
+         }()) {
+         const Zp = function(pp, op, gp, Zp) {
+           const Tp = `${gp} ${pp}`,
+             zp = dp.get(Tp);
+           if (void 0 === zp) {
+             const zp = {
+               key: Tp,
+               holders: new Set([Zp]),
+               loaded: kp(pp, op, gp, !0)
+             };
+             return dp.set(Tp, zp), zp.loaded.then((pp => {
+               Vp.set(pp.id, zp)
+             }), (() => {
+               dp.get(Tp) === zp && dp.delete(Tp)
+             })), zp.loaded
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/296.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/296.js#L4-L8)

```diff
-   40051: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => VT,
-       e: () => mT,
-       f: () => hT
+   40627: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       rasterNametag: () => Op
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L10-L13` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/296.js#L8-L34) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/296.js#L10-L13)

```diff
-     var dT = NT(4260);
- 
-     function yT(TT) {
-       return Number.isInteger(TT) && TT > 0 && TT <= dT.s
+     var Zp = gp(40636),
+       Tp = gp(40642),
+       zp = gp(40728);
+     async function Op(pp) {
+       var op;
+       await zp.j.load();
+       const gp = {
+           name: pp.name,
+           info: null,
+           colour: null !== (op = pp.nameColour) && void 0 !== op ? op : "default",
+           ranks: pp.ranks,
+           effects: [],
+           health: null,
+           Wa: null,
+           hideNameSeed: null,
+           player: !pp.isYou && void 0 === pp.relation
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L15-L23` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L36-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/296.js#L36-L41) · [Before (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/296.js#L15-L23)

```diff
- 
-     function rT(TT, wT, NT, rT) {
-       const GT = (0, dT.ob)(wT);
-       return void 0 === wT.reward || rT && yT(wT.reward) || GT.push(`reward must be an integer 1-${dT.s}, in a set with a reward`), (0, dT.ib)(TT) || GT.push(`id must match ${dT.h} and not be a prototype key`), wT.progress && (Object.hasOwn(NT, wT.progress.counter) || GT.push(`pr … [truncated]
-     }
-     const xT = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
- 
-     function YT(TT) {
-       return void 0 === TT || /(Z|[+-]\d\d:\d\d)$/.test(TT) && !Number.isNaN(Date.parse(TT))
+   },
+   40646: (pp, op, gp) => {
+     function Zp(pp, op, gp) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(pp, op).getContext("2d", gp);
+       const Zp = document.createElement("canvas");
+       return Zp.width = pp, Zp.height = op, Zp.getContext("2d", gp)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L27-L30` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/296.js#L45) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/296.js#L27-L30)

```diff
-       return void 0 === wT || void 0 !== TT.retiresAt && Date.parse(TT.retiresAt) <= Date.parse(wT) ? TT : {
-         ...TT,
-         retiresAt: wT
-       }
+       return pp.getContext("2d", op)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L706-L880` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/296.js#L49-L50) · [Before (L706-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/296.js#L706-L880)

```diff
-       d: () => BT,
-       h: () => hT
-     });
-     var dT = NT(37467);
-     const yT = !1,
-       rT = 12e3,
-       xT = 101,
-       YT = dT.d,
-       GT = (() => {
-         const TT = (rT / 1e3) ** (1 / (xT - 2)),
-           wT = 1e3 / YT,
-           NT = [0, 0];
-         for (let dT = 2; dT <= xT; dT++) NT.push(NT[dT - 1] + Math.round(wT * TT ** (dT - 2)) * YT);
-         return NT
-       })();
- 
- ... (159 more removed lines; see GitHub link above)
+       d: () => Zp
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L200` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L6) · [Before (L4-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L200)

```diff
-   40103: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => VT,
-       h: () => YT,
-       i: () => oT,
-       j: () => GT,
-       l: () => DT
-     });
-     var dT = NT(732),
-       yT = NT(2242),
-       rT = NT(7252);
-     class xT {
-       constructor(TT, wT) {
-         this.width = TT, this.capacity = wT, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(TT * wT)
-       }
-       push(TT) {
- ... (181 more removed lines; see GitHub link above)
+   40735: (pp, op, gp) => {
+     function Zp() {
+       return gp(40739)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L203-L210` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/297.js#L9-L10) · [Before (L203-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/297.js#L203-L210)

```diff
-     function GT(TT, wT) {
-       return `camera set by ${xT.get(TT[wT+1])}: heading ${`${YT(TT[wT+2])} -> ${YT(TT[wT+4])}`} deg, pitch ${`${YT(TT[wT+3])} -> ${YT(TT[wT+5])}`} deg, at ${TT[wT].toFixed(1)} ms`
-     }
-     var oT = NT(40103);
-     const VT = 2;
- 
-     function hT(TT) {
-       return Number.isFinite(TT) ? String(Math.round(10 * TT) / 10) : String(TT)
+     function Tp() {
+       return gp(40744)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L214` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/297.js#L14) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/297.js#L214)

```diff
-       return Number.isFinite(TT) ? TT.toFixed(1) : String(TT)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(pp)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L216-L383` → after: `L16-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L16-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/297.js#L16-L26) · [Before (L216-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/297.js#L216-L383)

```diff
-     class WT {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.uNT = 0, this.pastLimit = 0, this.lockSkips = 0, this.mW = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.uNT > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
-       }
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
-       }
-       hasEvent() {
-         return this.uNT > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
- ... (152 more removed lines; see GitHub link above)
+     gp.d(op, {
+       c: () => zp,
+       f: () => Zp,
+       g: () => Tp
+     })
+   },
+   40739: (pp, op, gp) => {
+     pp.exports = gp.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   40744: (pp, op, gp) => {
+     pp.exports = gp.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/298.js#L4-L327) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/298.js#L4)

```diff
-   40113: (TT, wT, NT) => {
+   43549: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       openMobLineupPreview: () => Qp,
+       openMobPreview: () => xp,
+       openPetPreview: () => Ep
+     });
+     var Zp = gp(42133),
+       Tp = gp(42425),
+       zp = gp(43555),
+       Op = gp(42738),
+       Dp = gp(42747),
+       ap = gp(42625),
+       Bp = gp(43565),
+       Ip = gp(44455),
+       lp = gp(44464),
+       bp = gp(41204),
+ ... (308 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L6` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/298.js#L329-L330) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/298.js#L6)

```diff
-       showInterestPopup: () => GT
+       c: () => zp,
+       f: () => Zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L8-L47` → after: `L332-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L332-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/298.js#L332-L356) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/298.js#L8-L47)

```diff
-     NT(6601);
-     var dT = NT(78),
-       yT = NT(1720),
-       rT = NT(6609),
-       xT = NT(6235),
-       YT = NT(1513);
- 
-     function GT() {
-       const TT = {
-         saved: !1
-       };
-       return yT.NotificationProvider.showCustomPopup({
-         body: wT => (0, YT.jsx)(oT, {
-           onSave: NT => {
-             TT.saved = !0, (0, xT.m)(NT), wT()
-           },
- ... (24 more removed lines; see GitHub link above)
+     const Tp = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+         Yellow: [254, 216, 61],
+         "Light Blue": [58, 179, 218],
+         Magenta: [199, 78, 189],
+         Orange: [249, 128, 29],
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4-L263` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/299.js#L4) · [Before (L4-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L263)

```diff
-   40150: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       PartyStripFigures: () => MT
-     });
-     var dT = NT(78),
-       yT = NT(6690),
-       rT = NT(37413),
-       xT = NT(40153),
-       YT = NT(40182),
-       GT = NT(6679),
-       oT = NT(39583),
-       VT = NT(39597),
-       hT = NT(6685);
- 
-     function mT(TT) {
-       return (0, oT.e)(TT)
- ... (244 more removed lines; see GitHub link above)
+   40831: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L266` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/299.js#L7-L12) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/299.js#L266)

```diff
-       e: () => rT
+       g: () => tp,
+       j: () => hp,
+       m: () => Ep,
+       p: () => Gp,
+       t: () => Qp,
+       v: () => Yp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L268` → after: `L14-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/299.js#L14-L36) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/299.js#L268)

```diff
-     const dT = new WeakMap;
+     var Zp = gp(937),
+       Tp = gp(106),
+       zp = gp(848),
+       Op = gp(1008),
+       Dp = gp(5778),
+       ap = gp(6543),
+       Bp = gp(1259),
+       Ip = gp(1697),
+       lp = gp(6546),
+       bp = gp(3084),
+       jp = gp(6558),
+       qp = gp(40835),
+       Cp = gp(40839),
+       ip = gp(40843);
+     const Up = 1048576,
+       rp = 1024 * Up,
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L271` → after: `L39-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L39-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/299.js#L39-L78) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/299.js#L271)

```diff
-       return dT.set(TT, wT), TT
+       const {
+         os: gp,
+         deviceMemory: Zp
+       } = pp;
+       if (pp.oldIosLowMem) return {
+         footprintBytes: Ap,
+         basis: "ios-old",
+         namesLimit: !0
+       };
+       if ("ios" === gp) switch ((0, Op.f)(pp)) {
+         case "ipad_m":
+           return {
+             footprintBytes: Jp(qp.e, op), basis: "ipad-m", namesLimit: !1
+           };
+         case "ipad":
+           return {
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L276` → after: `L83-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L83-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/299.js#L83-L296) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/299.js#L276)

```diff
-       return null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : null
+       return dp + (0, Cp.h)(null !== (op = pp.jsFloor) && void 0 !== op ? op : null) - Cp.d
+     }
+ 
+     function Jp(pp) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dp) + pp * Vp
+     }
+ 
+     function Lp() {
+       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wp(),
+         op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zp.siteUsed;
+       if ("android" !== pp.os || "mobileAndroid" === op) return !0;
+       const {
+         footprintBytes: gp,
+         basis: Zp
+       } = yp(pp, sp(pp));
+       return "android" === Zp || gp > 2 * rp
+ ... (198 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L4-L6)

```diff
-   53349: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       PostMatchWinners: () => WT
+   42956: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Zp,
+       d: () => Tp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L8-L18` → after: `L9-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L9-L27) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L8-L18)

```diff
-     var dT = NT(78),
-       yT = NT(1318),
-       rT = NT.n(yT),
-       xT = NT(37413),
-       YT = NT(40153),
-       GT = NT(40182),
-       oT = NT(2541),
-       VT = NT(40486),
-       hT = NT(40489),
-       mT = NT(1513);
-     const WT = (0, dT.memo)((function(TT) {
+     const Zp = "The world isn't loaded, so no blocks can be seen.",
+       Tp = "The world isn't loaded, so nothing in it can be seen."
+   },
+   42897: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Cp,
+       e: () => dp,
+       g: () => rp,
+       j: () => ip
+     });
+     var Zp = gp(20),
+       Tp = gp(42906),
+       zp = gp(40925),
+       Op = gp(42912),
+       Dp = gp(42892),
+       ap = gp(42921),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L20-L65` → after: `L29-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L29-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L29-L91) · [Before (L20-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L20-L65)

```diff
-       let {
-         view: yT
-       } = TT;
-       const WT = (0, oT.m)("players"),
-         BT = (0, dT.useRef)(null),
-         FT = yT.winners.slice(0, (0, VT.l)(yT)),
-         RT = yT.winners.length - FT.length,
-         ST = (0, dT.useMemo)((() => FT.map((TT => ({
-           cosmetics: (0, VT.b)(TT, WT.byId),
-           size: 1.15,
-           uE: null,
-           animation: YT.h
-         })))), [yT.Kh]),
-         AT = (0, dT.useMemo)((() => ({
-           figures: ST,
-           shown: ST.map((() => !0))
- ... (30 more removed lines; see GitHub link above)
+       const Zp = (0, zp.h)();
+       return Zp ? null === (op = (0, Tp.b)(Zp.api, pp[0], pp[1], pp[2])) || void 0 === op || null === (gp = op.persisted) || void 0 === gp ? void 0 : gp.shared : void 0
+     }
+ 
+     function lp(pp) {
+       return `${pp[0]},${pp[1]},${pp[2]}`
+     }
+     const bp = new Map;
+     let jp = null,
+       qp = 0;
+ 
+     function Cp() {
+       return qp
+     }
+ 
+     function ip(pp) {
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L67` → after: `L93-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L93-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L93-L169) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L67)

```diff
-     }))
+     })), (0, Bp.f)((() => {
+       bp.clear(), jp = null, qp++
+     })), (0, Bp.h)((() => {
+       Zp.e.Zl("gameConnectionResumed"), null !== jp && (jp = null, qp++, Zp.e.Zl("chestToggleFromServer", !1, !0))
+     }));
+     const rp = {
+         boardEditRequested: {
+           watch: pp => (0, Zp.f)("EditBoard", (op => {
+             let {
+               pos: gp
+             } = op;
+             if (null === gp) return void pp(null);
+             const Zp = (0, zp.h)(),
+               Tp = (0, zp.t)();
+             Zp && Tp && pp(Tp.readBoardToEdit(Zp.api, Zp.chunks, gp))
+           }))
+ ... (61 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L69` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L171) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L69)

```diff
-   40182: (TT, wT, NT) => {
+   42942: (pp, op, gp) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L71` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L173-L175) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L71)

```diff
-       b: () => rT
+       d: () => lp,
+       f: () => Op,
+       j: () => Ip
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L73-L85` → after: `L177-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L177-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L177-L197) · [Before (L73-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L73-L85)

```diff
-     var dT = NT(78),
-       yT = NT(5331);
- 
-     function rT(TT, wT, NT) {
-       const rT = (0, dT.useRef)(null),
-         {
-           width: xT,
-           height: YT
-         } = (0, yT.d)(TT);
-       (0, dT.useEffect)((() => {
-         const NT = wT(TT.current);
-         return rT.current = NT, () => {
-           NT.close(), rT.current = null
+     var Zp = gp(42882),
+       Tp = gp(7407),
+       zp = gp(40925);
+ 
+     function Op() {
+       var pp;
+       const op = null === (pp = (0, zp.h)()) || void 0 === pp ? void 0 : pp.api.localId;
+       return void 0 === op || op === Zp.Sc ? null : String(op)
+     }
+     const Dp = new Set;
+     let ap = null;
+ 
+     function Bp() {
+       const pp = (0, zp.h)();
+       if (null === pp) return;
+       let op = null;
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L87-L109` → after: `L199-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L199-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L199-L213) · [Before (L87-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L87-L109)

```diff
-       }), [TT, wT]), (0, dT.useEffect)((() => {
-         xT <= 0 || YT <= 0 || rT.current.resize(xT, YT)
-       }), [xT, YT]), (0, dT.useEffect)((() => {
-         rT.current.show(NT)
-       }), [NT])
-     }
-   },
-   40153: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => mT,
-       e: () => hT,
-       h: () => GT
-     });
-     var dT = NT(40161),
-       yT = NT(40156);
- 
- ... (7 more removed lines; see GitHub link above)
+       }
+       if (null !== op) throw op.error
+     }
+ 
+     function Ip(pp) {
+       let op = null,
+         gp = null,
+         Zp = !1;
+       const Op = {
+         follow(Tp) {
+           if (Zp || Tp === op) return;
+           const zp = gp;
+           if (op = Tp, gp = null, null === zp || void 0 === zp || zp(), Zp) return;
+           const Op = pp(Tp);
+           Zp ? Op() : gp = Op
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L111` → after: `L215-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L215-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L215-L229) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L111)

```diff
-       })))
+       };
+       Dp.add(Op), ap ??= (0, Tp.v)(Bp);
+       const Ip = () => {
+           var pp;
+           (Zp = !0, Dp.delete(Op), 0 === Dp.size) && (null === (pp = ap) || void 0 === pp || pp(), ap = null);
+           const Tp = gp;
+           op = null, gp = null, null === Tp || void 0 === Tp || Tp()
+         },
+         lp = (0, zp.h)();
+       if (null !== lp) try {
+         Op.follow(lp)
+       } catch (bp) {
+         throw Ip(), bp
+       }
+       return Ip
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L116-L141` → after: `L234-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L234-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L234-L456) · [Before (L116-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L116-L141)

```diff
-         iy: 3200,
-         loop: !0,
-         jy: {
-           Root: {
-             timeline: [0, .5, 1].map((TT => ({
-               timeFraction: TT,
-               position: {
-                 zy: "catmull-rom-spline",
-                 point: [0, .5 === TT ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((TT => ({
-               timeFraction: TT,
-               rotation: {
- ... (10 more removed lines; see GitHub link above)
+         current: () => {
+           const gp = (0, zp.h)();
+           return null === gp ? op : pp(gp)()
+         },
+         watch: op => Ip((Zp => {
+           const Tp = pp(Zp);
+           let zp = Tp();
+           return op(zp), gp((() => {
+             const pp = Tp();
+             pp !== zp && (zp = pp, op(pp))
+           }))
+         }))
+       }
+     }
+   },
+   42940: (pp, op, gp) => {
+ ... (207 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L153` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L560) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L153)

```diff
-   40156: (TT, wT, NT) => {
+   42887: (pp, op, gp) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L156` → after: `L563-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L563-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L563-L566) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L156)

```diff
-       e: () => rT
+       e: () => Fp,
+       f: () => yp,
+       i: () => Rp,
+       j: () => vp
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L158` → after: `L568-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L568-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L568-L766) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L158)

```diff
-     const dT = new WeakMap;
+     var Zp = gp(42964),
+       Tp = gp(421),
+       zp = gp(2637),
+       Op = gp(2652),
+       Dp = gp(6047),
+       ap = gp(41613),
+       Bp = gp(1817),
+       Ip = gp(40925),
+       lp = gp(7443),
+       bp = gp(4213),
+       jp = gp(42892),
+       qp = gp(42897),
+       Cp = gp(42940);
+     let ip = null;
+ 
+     function Up(pp) {
+ ... (183 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L161-L166` → after: `L769-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L769-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/300.js#L769-L867) · [Before (L161-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/300.js#L161-L166)

```diff
-       return dT.set(TT, wT), TT
-     }
- 
-     function rT(TT) {
-       var wT;
-       return null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : null
+       if (Op(pp)) throw pp;
+       console.error(op, pp)
+     }
+ 
+     function ap(pp, op, gp, Tp, zp) {
+       if (op % Tp !== 0 || op + gp > pp.byteLength) throw new Zp(`${zp}: ${gp} bytes at ${op}, ${Tp}-aligned, outside ${pp.byteLength} bytes of memory`)
+     }
+ 
+     function Bp(pp, op, gp, Zp, Tp) {
+       return 0 === gp ? null : (ap(op, gp, Zp * pp.BYTES_PER_ELEMENT, pp.BYTES_PER_ELEMENT, Tp), new pp(op, gp, Zp))
+     }
+ 
+     function Ip(pp, op, gp, Zp, Tp) {
+       return 0 === op ? null : (ap(pp, op, gp, Zp, Tp), new DataView(pp, op, gp))
+     }
+   },
+ ... (83 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L233) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/301.js#L4)

```diff
-   40169: (TT, wT, NT) => {
+   41031: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => sp
+     });
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(64),
+       Op = gp(2030),
+       Dp = gp(1381),
+       ap = gp(129),
+       Bp = gp(1521),
+       Ip = gp(2629),
+       lp = gp(1954),
+       bp = gp(2023),
+       jp = gp(6317),
+       qp = gp(1875),
+ ... (214 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L6-L8` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/301.js#L235) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/301.js#L6-L8)

```diff
-       d: () => YT,
-       f: () => xT,
-       i: () => yT
+       d: () => Vp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L10-L24` → after: `L237-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L237-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/301.js#L237-L296) · [Before (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/301.js#L10-L24)

```diff
-     const dT = 1024,
-       yT = 16,
-       rT = 36e4;
-     class xT {
-       constructor(TT) {
-         this.boneCount = TT, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * TT), this.position = new Float64Array(3 * TT), this.scale = new Float64Array(3 * TT).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let TT = 0; TT < this.boneCount; TT++)
-           if (0 !== this.touched[TT])
-             for (let wT = 3 * TT; wT < 3 * TT + 3; wT++) {
-               const TT = this.rotation[wT],
-                 NT = this.position[wT],
-                 xT = this.scale[wT];
-               TT >= -36e4 && TT <= rT || (this.rotation[wT] = GT(TT, rT)), NT >= -1024 && NT <= dT || (this.position[wT] = GT(NT, dT)), xT >= -yT && xT <= yT || (this.scale[wT] = GT(xT, yT, 1))
+     var Zp = gp(1607),
+       Tp = gp(1390),
+       zp = gp(1396),
+       Op = gp.n(zp),
+       Dp = gp(64),
+       ap = gp(2011),
+       Bp = gp(4861),
+       Ip = gp(1521),
+       lp = gp(4036),
+       bp = gp(1962),
+       jp = gp(4782),
+       qp = gp(4537),
+       Cp = gp(4904),
+       ip = gp(1437),
+       Up = gp(1620);
+     const rp = 15e3,
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L26-L31` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L298-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/301.js#L298-L301) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/301.js#L26-L31)

```diff
-       }
-       reset() {
-         for (let TT = 0; TT < this.boneCount; TT++)
-           if (0 !== this.touched[TT]) {
-             this.touched[TT] = 0;
-             for (let wT = 3 * TT; wT < 3 * TT + 3; wT++) this.rotation[wT] = 0, this.position[wT] = 0, this.scale[wT] = 1
+             Dp || (zp = setTimeout(Bp, rp))
+           };
+           return Bp(), () => {
+             Dp = !0, clearTimeout(zp)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L33-L54` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/301.js#L303-L304) · [Before (L33-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/301.js#L33-L54)

```diff
-       }
-     }
-     class YT {
-       constructor(TT) {
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * TT), this.position = new Float64Arra … [truncated]
-       }
-       touch(TT, wT, NT) {
-         0 === this.touched[TT] && (this.touched[TT] = 1, this.touchedBones[this.touchedCount++] = TT), this.boneWeight[TT] += wT, NT && (this.overrides[TT] = 1)
-       }
-       applyTo(TT, wT, NT) {
-         let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let yT = 0; yT < this.touchedCount; yT++) {
-           const rT = this.touchedBones[yT],
-             xT = this.boneWeight[rT];
-           if (NT || 1 === this.overrides[rT]) {
-             const NT = wT * Math.min(1, xT);
- ... (6 more removed lines; see GitHub link above)
+         }), [pp, op, Tp, gp, Zp]), zp.requestKey === Tp ? zp.leaderboard : {
+           status: "loading"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L56-L249` → after: `L306-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L306-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/301.js#L306-L322) · [Before (L56-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/301.js#L56-L249)

```diff
-       }
-       clear() {
-         for (let TT = 0; TT < this.touchedCount; TT++) {
-           const wT = this.touchedBones[TT];
-           this.touched[wT] = 0, this.overrides[wT] = 0, this.boneWeight[wT] = 0;
-           for (let TT = 3 * wT; TT < 3 * wT + 3; TT++) this.rotation[TT] = 0, this.position[TT] = 0, this.scaleDelta[TT] = 0
-         }
-         this.touchedCount = 0
-       }
-     }
- 
-     function GT(TT, wT) {
-       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(TT) ? NT : Math.min(wT, Math.max(-wT, TT))
-     }
-   },
- ... (178 more removed lines; see GitHub link above)
+       }(gp, yp), Lp = function(pp) {
+         const op = (0, Dp.useRef)(null),
+           gp = (0, Dp.useRef)(0),
+           Zp = (0, Dp.useRef)(),
+           [Tp, zp] = (0, Dp.useState)({});
+         return (0, Dp.useEffect)((() => {
+           const Tp = null === pp || void 0 === pp ? void 0 : pp.entries;
+           if (!Tp) return;
+           const Op = new Map(Tp.map((pp => [pp.player.name, pp.value]))),
+             Dp = op.current;
+           if (op.current = Op, null === Dp) return;
+           const ap = {};
+           for (const [pp, op] of Op) {
+             const Zp = Dp.get(pp);
+             void 0 !== Zp && op > Zp && (ap[pp] = {
+               amount: op - Zp,
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L252-L285` → after: `L325-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L325-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/301.js#L325-L471) · [Before (L252-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/301.js#L252-L285)

```diff
-         }(yT);
-         const rT = [];
-         for (let oT = 0; oT < yT.length; oT++) {
-           var xT, YT, GT;
-           const TT = yT[oT],
-             wT = null !== (xT = yT[oT - 1]) && void 0 !== xT ? xT : TT,
-             dT = null !== (YT = yT[oT + 1]) && void 0 !== YT ? YT : TT,
-             VT = null !== (GT = yT[oT + 2]) && void 0 !== GT ? GT : dT;
-           rT.push({
-             ...TT,
-             ...NT(wT.post, wT.timeFraction, TT.post, TT.timeFraction, dT.pre, dT.timeFraction, VT.pre, VT.timeFraction)
-           })
-         }
-         return rT
-       }
-       createAnimationFrameWithoutPrecomputes(TT, wT, NT) {
- ... (18 more removed lines; see GitHub link above)
+           0 !== Object.keys(ap).length && (zp(ap), clearTimeout(Zp.current), Zp.current = setTimeout((() => {
+             zp({})
+           }), dp))
+         }), [pp]), (0, Dp.useEffect)((() => () => {
+           clearTimeout(Zp.current)
+         }), []), Tp
+       }("loaded" === Jp.status ? Jp.leaderboard : null), kp = function(pp) {
+         const [op, gp] = (0, Dp.useState)(null), Zp = "loaded" === pp.status ? pp.leaderboard.goalProgress : void 0;
+         return (0, Dp.useEffect)((() => {
+           Zp && gp(Zp)
+         }), [Zp]), op
+       }(Jp), Mp = lp.d[`profileEffect_${Rp.prizePack}`], np = Mp ? null : (0, Bp.e)(Rp.prizePack);
+       if (Fp) return null;
+       const Xp = "loaded" === Jp.status ? Jp.leaderboard : null,
+         mp = null !== (op = null === Xp || void 0 === Xp ? void 0 : Xp.entries) && void 0 !== op ? op : null,
+         Wp = null !== Xp && void 0 !== Xp && Xp.own && null !== mp && !mp.some((pp => pp.isOwn)) ? Xp.own : null;
+ ... (131 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L289-L390` → after: `L475-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L475-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/301.js#L475-L520) · [Before (L289-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/301.js#L289-L390)

```diff
-       return Number.isFinite(TT.timeFraction) && mT(TT.pre) && mT(TT.post)
-     }
- 
-     function mT(TT) {
-       return Number.isFinite(TT[0]) && Number.isFinite(TT[1]) && Number.isFinite(TT[2])
-     }
- 
-     function WT(TT, wT, NT, dT, yT, rT, xT, YT) {
-       const GT = rT - wT,
-         oT = rT - dT,
-         VT = YT - dT,
-         hT = [null, null, null];
-       for (let mT = 0; mT < hT.length; mT++) hT[mT] = BT(TT[mT], NT[mT], yT[mT], xT[mT], GT, VT);
-       return {
-         py: oT,
-         ny: hT
- ... (86 more removed lines; see GitHub link above)
+       let {
+         event: op,
+         progress: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, Ip.D)(), Tp = null !== gp && op.prizeGoals.some(((pp, op) => gp[op] >= pp.target));
+       let zp = 1 === op.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return Tp && (zp = "gameEvents:prizeEarned"), (0, Up.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, Up.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: Zp(zp)
+         }), (0, Up.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: op.prizeGoals.map(((pp, op) => {
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/302.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/302.js#L4)

```diff
-   40192: (TT, wT, NT) => {
+   41056: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/302.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/302.js#L6)

```diff
-       settleGuestBackupConflict: () => WT
+       b: () => Up
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L8-L25` → after: `L8-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L8-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/302.js#L8-L360) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/302.js#L8-L25)

```diff
-     var dT = NT(1180),
-       yT = NT(2422),
-       rT = NT(1561),
-       xT = NT(2372),
-       YT = NT(26),
-       GT = NT(2793),
-       oT = NT(1424),
-       VT = NT(1103),
-       hT = NT(1345),
-       mT = NT(2809);
-     async function WT() {
-       try {
-         await xT.c;
-         const wT = await hT.userContextManager.getCurrentUserContext(),
-           NT = VT.b.heldConflict();
-         if (null === NT) return;
- ... (2 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(41060),
+       Dp = gp(4400),
+       ap = gp(4406);
+     const Bp = new Map([
+       [ap.kb, () => gp.e(348).then((() => gp(54241))).then((pp => pp.default))]
+     ]);
+     var Ip = gp(1875),
+       lp = gp(1620);
+     const bp = new Map;
+ 
+     function jp(pp) {
+       var op;
+       const [gp, Tp] = (0, Zp.useState)(null);
+ ... (337 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L27-L32` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/302.js#L362) · [Before (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/302.js#L27-L32)

```diff
-           dT = await (0, hT.postJsonWithMetricsCookiesAndJsonResponse)(`${oT.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
-             token: NT.backup.token,
-             unread: NT.unread
-           }, {
-             retries: 2
-           }, wT.getMetricsCookies())
+           return await pp()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L34-L39` → after: `L364-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L364-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/302.js#L364-L424) · [Before (L34-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/302.js#L34-L39)

```diff
-           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", TT), void FT("held", NT)
-         }
-         await async function(TT, wT) {
-           if ("reason" in wT) {
-             var NT;
-             return "hasProgress" === wT.reason && (null === (NT = VT.b.heldConflict()) || void 0 === NT ? void 0 : NT.pageAccountId) !== TT.pageAccountId ? void FT("held", TT) : (await VT.b.settle(), void FT("hasProgress" === wT.reason ? "gh" : wT.reason, TT))
+           var gp;
+           if (!(Zp instanceof Op.b) || 429 !== Zp.httpCode) throw Zp;
+           if (await (0, Dp.J)((0, Ip.h)(Math.max(dp, null !== (gp = Zp.retryAfterMs) && void 0 !== gp ? gp : 0))), !op()) throw rp.add(Zp), Zp;
+           return pp()
+         }
+       }((() => Bp.d.makeSocialApiRequest("/social/get-player-achievements", pp, op)), (() => {
+         var pp;
+         return (null === (pp = jp.get(gp)) || void 0 === pp ? void 0 : pp.response) === Tp
+       })).then((pp => function(pp) {
+         var op, gp;
+         return null === pp.achView ? pp : {
+           ...pp,
+           achReleasedScopes: null !== (op = pp.achReleasedScopes) && void 0 !== op ? op : [],
+           achOwnAll: null !== (gp = pp.achOwnAll) && void 0 !== gp ? gp : null
+         }
+       }(pp)));
+ ... (45 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L41-L56` → after: `L426-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L426-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/302.js#L426-L452) · [Before (L41-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/302.js#L41-L56)

```diff
-           if (!BT(await hT.userContextManager.getCurrentUserContext(), TT)) return void FT("held", TT);
-           const {
-             backup: dT
-           } = TT;
-           FT("yielded", TT);
-           const {
-             gameAccountReleased: yT
-           } = wT, rT = await (0, mT.j)(dT, {
-             leftKeepsGameAccount: !yT,
-             gameAccountReleased: yT
-           });
-           if (rT !== dT.accountId) return void console.error(`The app's guest backup gave the device ${dT.accountId}, but it signed in as ${rT}`);
-           (0, GT.f)(await hT.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(NT, dT)
-       } catch (TT) {
-         console.error("Failed to settle the app's guest backup's conflict:", TT)
+         })), Vp(op, {
+           playerUrlId: Tp,
+           playerLowerCaseName: zp,
+           achScope: Op,
+           achAll: Dp
+         }).then((gp => {
+           pp && Ip({
+             key: ap,
+             userContext: op,
+             state: {
+               status: "loaded",
+               response: gp
+             }
+           })
+         })).catch((gp => {
+           console.error("Failed to load player achievements", gp), pp && Ip({
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L48` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/303.js#L4) · [Before (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L48)

```diff
-   41998: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       reportShaderPackCouldntRun: () => hT,
-       reportShaderPackFailedInGame: () => mT,
-       reportShaderPackSession: () => WT
-     });
-     var dT = NT(714),
-       yT = NT(869),
-       rT = NT(1865),
-       xT = NT(2279),
-       YT = NT(1876),
-       GT = NT(40218),
-       oT = NT(1205),
-       VT = NT(5364);
- 
-     function hT(TT) {
- ... (29 more removed lines; see GitHub link above)
+   41069: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L51-L53` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/303.js#L7-L8) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/303.js#L51-L53)

```diff
-       g: () => VT,
-       k: () => WT,
-       l: () => hT
+       f: () => bp,
+       i: () => lp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L55-L65` → after: `L10-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L10-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/303.js#L10-L789) · [Before (L55-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/303.js#L55-L65)

```diff
-     var dT = NT(433),
-       yT = NT(1111),
-       rT = NT(1211),
-       xT = NT(46);
-     const YT = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       GT = "playSessionGameNameWithVariation",
-       oT = "wasMatchmakePlayer";
+     var Zp = gp(4406);
+ 
+     function Tp(pp) {
+       return Number.isInteger(pp) && pp > 0 && pp <= Zp.r
+     }
+ 
+     function zp(pp, op, gp, zp) {
+       const ap = (0, Zp.vb)(op);
+       return void 0 === op.reward || zp && Tp(op.reward) || ap.push(`reward must be an integer 1-${Zp.r}, in a set with a reward`), (0, Zp.ob)(pp) || ap.push(`id must match ${Zp.f} and not be a prototype key`), op.progress && (Object.hasOwn(gp, op.progress.counter) || ap.push(`pr … [truncated]
+     }
+     const Op = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function Dp(pp) {
+       return void 0 === pp || /(Z|[+-]\d\d:\d\d)$/.test(pp) && !Number.isNaN(Date.parse(pp))
+     }
+ 
+ ... (764 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L68-L78` → after: `L792-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L792-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/303.js#L792-L805) · [Before (L68-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/303.js#L68-L78)

```diff
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k;
-       (0, rT.j)(TT, YT)
-     }
- 
-     function hT() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).setItem(oT, !0)
-     }
- 
-     function mT() {
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k;
-       return (0, rT.d)(TT, YT)
+       return {
+         unlocks: (0, Zp.i)(),
+         claims: (0, Zp.i)(),
+         counters: (0, Zp.i)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, Zp.i)(),
+         companions: (0, Zp.i)(),
+         announcedOutOfGame: [],
+         schema: lp,
+         unknownFields: (0, Zp.i)()
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L82-L102` → after: `L809-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L809-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/303.js#L809-L880) · [Before (L82-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/303.js#L82-L102)

```diff
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xT.k;
-       const NT = (0, rT.d)(wT, YT),
-         VT = function(TT) {
-           const wT = TT.getItem(GT);
-           return "string" !== typeof wT ? null : wT
-         }(wT),
-         hT = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).getItem(oT)
-         }(wT);
-       let mT;
-       return mT = null !== NT && null !== VT && (0, rT.f)(wT, YT) && function(TT, wT, NT) {
-           const yT = (0, dT._b)(TT),
-             rT = (0, dT._b)(wT),
-             xT = (0, dT.Ub)(TT),
-             YT = (0, dT.Ub)(wT);
-           return !(yT !== rT || !NT) || yT === rT && xT === YT
- ... (5 more removed lines; see GitHub link above)
+       const op = new Set(pp.filter((pp => {
+           var op;
+           return "string" === typeof pp && (null === (op = (0, Tp.o)(pp)) || void 0 === op ? void 0 : op.scope) === zp.kb
+         }))),
+         gp = Op.g.filter((pp => op.has(pp)));
+       return [...new Set([...gp, ...op])].slice(0, Ip)
+     }
+   },
+   41060: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Op,
+       f: () => Dp
+     });
+     var Zp = gp(4400),
+       Tp = gp(4406),
+       zp = gp(41069);
+ ... (56 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L584` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/304.js#L4) · [Before (L4-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L584)

```diff
-   42223: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => rT,
-       f: () => xT
-     });
-     var dT = NT(2502);
-     let yT = !1;
- 
-     function rT() {
-       yT = !0
-     }
- 
-     function xT() {
-       yT && (yT = !1, (0, dT.e)())
-     }
-   },
- ... (565 more removed lines; see GitHub link above)
+   41118: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L591-L711` → after: `L12-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L12-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/304.js#L12-L41) · [Before (L591-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/304.js#L591-L711)

```diff
-     var dT = NT(1492),
-       yT = NT(716),
-       rT = NT(120),
-       xT = NT(7252),
-       YT = NT(41830),
-       GT = NT(41852),
-       oT = NT(39907),
-       VT = NT(42189),
-       hT = NT(42177),
-       mT = NT(41867),
-       WT = NT(41879);
- 
-     function BT(TT) {
-       let {
-         deadEId: wT,
-         killerEId: NT,
- ... (105 more removed lines; see GitHub link above)
+     var Zp = gp(784),
+       Tp = gp(2360),
+       zp = gp(7419);
+     class Op {
+       constructor(pp, op) {
+         this.width = pp, this.capacity = op, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(pp * op)
+       }
+       push(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const gp = this.data,
+           Zp = this.next * this.width;
+         for (let Tp = 0; Tp < this.width; Tp++) gp[Zp + Tp] = pp[op + Tp];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L713-L731` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/304.js#L43-L47) · [Before (L713-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/304.js#L713-L731)

```diff
-         kill: {
-           watch(TT) {
-             if (XT = !0, 0 === fT.length) return kT = TT, () => {
-               XT = !1, kT = null
-             };
-             const wT = setTimeout((() => {
-               const wT = fT;
-               fT = [], kT = TT;
-               for (const dT of wT) try {
-                 TT(dT())
-               } catch (NT) {
-                 console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", NT)
-               }
-             }), 0);
-             return () => {
-               clearTimeout(wT), XT = !1, kT = null
- ... (3 more removed lines; see GitHub link above)
+         idle: 0,
+         Ol: 1,
+         jop: 2,
+         qop: 3,
+         wb: 4
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L734-L747` → after: `L50-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L50-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/304.js#L50-L181) · [Before (L734-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/304.js#L734-L747)

```diff
-         localPos() {
-           const TT = (0, oT.k)();
-           if (null === TT) return gT;
-           const wT = TT.api.apiView;
-           for (let NT = 0; NT < 3; NT++) eT[NT] = YT.r.localPos(wT, 0, NT);
-           return eT
-         },
-         targetedBlockPos() {
-           const TT = (0, oT.k)();
-           if (null === TT || YT.r.targetBlockId(TT.api.apiView, 0) === YT.Xc) return null;
-           for (let wT = 0; wT < 3; wT++) LT[wT] = YT.r.targetBlock(TT.api.apiView, 0, wT);
-           return LT
-         }
-       }
+         none: 0,
+         skipped: 1,
+         paced: 2,
+         drawn: 3
+       },
+       Ip = {
+         lockGained: 1,
+         lockLost: 2,
+         lockError: 3,
+         visible: 4,
+         hidden: 5,
+         focus: 6,
+         blur: 7,
+         jsClient: 8,
+         wasmClient: 9,
+         droppedCopies: 10,
+ ... (116 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L749-L753` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/304.js#L183-L189) · [Before (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/304.js#L749-L753)

```diff
-   41852: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => oT,
-       f: () => GT,
-       j: () => YT
+   41113: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       LOOK_DEBUG_HEADER: () => Ip,
+       endLookDebugTake: () => Up,
+       noteLookDroppedCopy: () => rp,
+       saveLookCapture: () => dp,
+       startLookDebug: () => ip
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L755-L758` → after: `L191-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L191-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/304.js#L191-L201) · [Before (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/304.js#L755-L758)

```diff
-     var dT = NT(1492),
-       yT = NT(41830);
-     const rT = new TextDecoder,
-       xT = new TextEncoder;
+     var Zp = gp(7419),
+       Tp = gp(1735),
+       zp = gp(2550);
+     const Op = new Map(Object.entries(Zp.k).map((pp => {
+       let [op, gp] = pp;
+       return [gp, op]
+     })));
+ 
+     function Dp(pp) {
+       return (0, zp.p)(pp).toFixed(1)
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L761-L994` → after: `L204-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L204-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/304.js#L204-L382) · [Before (L761-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/304.js#L761-L994)

```diff
-       const NT = TT.queries.entityName(wT);
-       if (NT === yT.xc) return;
-       const xT = TT.memoryData(TT.scratch(), 4 + NT, 4, "entity_name's answer");
-       if (!xT) return;
-       const YT = xT.getUint32(0, !0),
-         GT = rT.decode(new Uint8Array(xT.buffer, xT.byteOffset + 4, NT));
-       return (0, dT.e)(GT, !1, YT === yT.Wd ? null : YT)
-     }
- 
-     function GT(TT, wT, NT) {
-       const dT = xT.encode(NT);
-       if (dT.length > yT.Ab) return !1;
-       const rT = TT.memoryView(Uint8Array, TT.scratch(), dT.length, "has_effect's name");
-       return !!rT && (rT.set(dT), 1 === TT.queries.hasEffect(wT, dT.length))
-     }
- 
- ... (218 more removed lines; see GitHub link above)
+       return `camera set by ${Op.get(pp[op+1])}: heading ${`${Dp(pp[op+2])} -> ${Dp(pp[op+4])}`} deg, pitch ${`${Dp(pp[op+3])} -> ${Dp(pp[op+5])}`} deg, at ${pp[op].toFixed(1)} ms`
+     }
+     var Bp = gp(41118);
+     const Ip = 2;
+ 
+     function lp(pp) {
+       return Number.isFinite(pp) ? String(Math.round(10 * pp) / 10) : String(pp)
+     }
+ 
+     function bp(pp) {
+       return Number.isFinite(pp) ? pp.toFixed(1) : String(pp)
+     }
+     class jp {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.jop = 0, this.pastLimit = 0, this.lockSkips = 0, this.wb = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
+       }
+ ... (163 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/305.js#L4)

```diff
-   40305: (TT, wT, NT) => {
+   41129: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/305.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/305.js#L6-L7)

```diff
-       e: () => VT,
-       f: () => GT
+       showInterestPopup: () => ap
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L9-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/305.js#L8-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/305.js#L9-L13)

```diff
-     var dT = NT(1860),
-       yT = NT(2517),
-       rT = NT(2496);
-     const xT = 1e4;
-     let YT = 0;
+     gp(6762);
+     var Zp = gp(64),
+       Tp = gp(1840),
+       zp = gp(6766),
+       Op = gp(6443),
+       Dp = gp(1620);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L15-L22` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/305.js#L15-L22) · [Before (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/305.js#L15-L22)

```diff
-     function GT(TT) {
-       const wT = ++YT;
-       return new Promise((NT => {
-         const YT = wT => {
-             GT(), clearTimeout(oT), !1 === (null === wT || void 0 === wT ? void 0 : wT.ok) && (0, dT.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: TT.type
-             }), NT(wT)
+     function ap() {
+       const pp = {
+         saved: !1
+       };
+       return Tp.NotificationProvider.showCustomPopup({
+         body: op => (0, Dp.jsx)(Bp, {
+           onSave: gp => {
+             pp.saved = !0, (0, Op.j)(gp), op()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L24-L80` → after: `L24-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L24-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/305.js#L24-L30) · [Before (L24-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/305.js#L24-L80)

```diff
-           GT = yT.b.subscribe("lobbyManage", (TT => {
-             const NT = function(TT, wT) {
-               var NT;
-               return null !== (NT = null === TT || void 0 === TT ? void 0 : TT.results.find((TT => TT.requestId === wT))) && void 0 !== NT ? NT : null
-             }(TT, wT);
-             null !== NT && YT(NT)
-           })),
-           oT = setTimeout((() => {
-             YT(null)
-           }), xT);
-         rT.gameBridge.send("lobbyManage", {
-           ...TT,
-           requestId: wT
-         })
-       }))
-     }
- ... (41 more removed lines; see GitHub link above)
+           onSkip: op
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           pp.saved || (0, Op.n)("popup")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L557-L562` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/305.js#L37-L38) · [Before (L557-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/305.js#L557-L562)

```diff
-         row: wT,
-         wm: NT,
-         canInvite: dT,
-         invited: rT,
-         onInvite: xT,
-         zIndex: YT
+         onSave: op,
+         onSkip: gp
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L564-L580` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/305.js#L40-L45) · [Before (L564-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/305.js#L564-L580)

```diff
-       const {
-         t: oT
-       } = (0, yT.G)(), hT = "online" === wT.place ? GT.f : GT.j;
-       return (0, VT.jsx)(mT, {
-         player: wT.friend,
-         isFriend: !0,
-         status: "here" === wT.place ? oT("worldSocial:inThisWorld") : void 0,
-         showLocation: !0,
-         wm: NT,
-         zIndex: YT,
-         actions: dT && (0, VT.jsx)(hT, {
-           className: "WorldSocialInvite SmallTextLight",
-           disabled: rT,
-           onClick: xT,
-           ariaLabel: `${oT("worldSocial:invite")} ${wT.friend.name}`,
-           children: oT(rT ? "worldSocial:invited" : "worldSocial:invite")
- ... (1 more removed lines; see GitHub link above)
+       return (0, Zp.useEffect)((() => {
+         (0, Op.i)()
+       }), []), (0, Dp.jsx)(zp.b, {
+         onSave: op,
+         onSkip: gp,
+         padDefaultFocus: !0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L4)

```diff
-   41127: (TT, wT, NT) => {
+   41181: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L6)

```diff
-       default: () => ow
+       PartyStripFigures: () => Vp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L21` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L16) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L21)

```diff
-     NT(8803);
-     var dT = NT(78),
-       yT = NT(41129),
-       rT = NT(41395),
-       xT = NT(41528),
-       YT = NT(41576),
-       GT = NT(41588),
-       oT = NT(41695),
-       VT = NT(41699),
-       hT = NT(41278),
-       mT = NT(41349),
-       WT = NT(41708),
-       BT = NT(41720),
-       FT = NT(41736);
+     var Zp = gp(64),
+       Tp = gp(6860),
+       zp = gp(38382),
+       Op = gp(41184),
+       Dp = gp(41209),
+       ap = gp(6840),
+       Bp = gp(40600),
+       Ip = gp(40615),
+       lp = gp(6855);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L24-L81` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L19) · [Before (L24-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L24-L81)

```diff
-       let wT = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const NT = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         dT = [],
-         yT = TT.width || TT.size || 1,
-         rT = TT.height || TT.size || 1,
-         xT = TT.depth || TT.size || 1,
-         YT = TT.wrap || !1;
-       let GT = void 0 === TT.topBaseAt ? 1 : TT.topBaseAt,
-         oT = void 0 === TT.bottomBaseAt ? 0 : TT.bottomBaseAt;
-       GT = (GT + 4) % 4, oT = (oT + 4) % 4;
-       let VT = [2, 0, 3, 1][GT],
-         WT = [2, 0, 1, 3][oT],
-         RT = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (YT) {
-         wT = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], RT = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let TT = [
- ... (42 more removed lines; see GitHub link above)
+       return (0, Bp.c)(pp)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L83-L121` → after: `L21-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L21-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L21-L65) · [Before (L83-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L83-L121)

```diff
-     let AT = !1;
-     AT || (AT = !0, BT.c.CreateBox = RT, WT.e.CreateBox = function(TT, wT) {
-       return ST(TT, {
-         size: wT,
-         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
-         updatable: arguments.length > 3 ? arguments[3] : void 0
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     });
-     var DT = NT(41745),
-       MT = NT(41460),
-       uT = NT(41165);
- 
-     function fT(TT) {
-       const wT = [],
-         NT = [],
-         dT = TT.lines,
- ... (23 more removed lines; see GitHub link above)
+     class jp {
+       constructor(pp, op, gp) {
+         this.container = pp, this.onDone = gp, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Ll = () => {
+           this.frame++;
+           let pp = !1,
+             op = 0;
+           if (this.keys.forEach(((gp, Zp) => {
+               var Tp;
+               if (void 0 !== lp.h.current().still(gp)) return;
+               op++;
+               const zp = function(pp, op, gp) {
+                 const Zp = pp.getBoundingClientRect(),
+                   Tp = Zp.left + op * Zp.width / gp,
+                   zp = Zp.left + (op + 1) * Zp.width / gp,
+                   Op = (Tp + zp) / 2;
+                 let Dp = null;
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L123-L142` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L67-L68) · [Before (L123-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L123-L142)

```diff
-       const YT = new BT.c;
-       return YT.indices = wT, YT.positions = NT, yT && (YT.colors = rT), YT
-     }
- 
-     function kT(TT) {
-       const wT = TT.dashSize || 3,
-         NT = TT.gapSize || 1,
-         dT = TT.dashNb || 200,
-         yT = TT.points,
-         rT = [],
-         xT = [],
-         YT = hT.p.Zero();
-       let GT, oT, VT, mT = 0,
-         WT = 0;
-       for (VT = 0; VT < yT.length - 1; VT++) yT[VT + 1].subtractToRef(yT[VT], YT), mT += YT.length();
-       const FT = mT / dT,
- ... (4 more removed lines; see GitHub link above)
+       drawn() {
+         this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L144-L163` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L70-L71) · [Before (L144-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L144-L163)

```diff
-       const ST = new BT.c;
-       return ST.positions = rT, ST.indices = xT, ST
-     }
- 
-     function XT(TT, wT) {
-       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const dT = wT.instance,
-         yT = wT.lines,
-         rT = wT.colors;
-       if (dT) {
-         const TT = dT.getVerticesData(MT.j.PositionKind);
-         let wT, NT;
-         rT && (wT = dT.getVerticesData(MT.j.ColorKind));
-         let xT = 0,
-           YT = 0;
-         for (let dT = 0; dT < yT.length; dT++) {
- ... (4 more removed lines; see GitHub link above)
+       stop() {
+         this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L165-L203` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L73-L76) · [Before (L165-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L165-L203)

```diff
-       const xT = !!rT,
-         YT = new DT.e(TT, NT, null, void 0, void 0, xT, wT.useVertexAlpha, wT.material);
-       return fT(wT).applyToMesh(YT, wT.updatable), YT
-     }
- 
-     function UT(TT, wT) {
-       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const dT = wT.colors ? [wT.colors] : null;
-       return XT(TT, {
-         lines: [wT.points],
-         updatable: wT.updatable,
-         instance: wT.instance,
-         colors: dT,
-         useVertexAlpha: wT.useVertexAlpha,
-         material: wT.material
-       }, NT)
- ... (23 more removed lines; see GitHub link above)
+       endAfter(pp) {
+         this.timeoutIds.push(setTimeout((() => {
+           this.stop(), this.onDone()
+         }), pp))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L208-L273` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L79-L82) · [Before (L208-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L208-L273)

```diff
-     let bT = !1;
-     bT || (bT = !0, BT.c.CreateLineSystem = fT, BT.c.CreateDashedLines = kT, WT.e.CreateLines = function(TT, wT) {
-       return UT(TT, {
-         points: wT,
-         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }, WT.e.CreateDashedLines = function(TT, wT, NT, dT, yT) {
-       return lT(TT, {
-         points: wT,
-         dashSize: NT,
-         gapSize: dT,
-         dashNb: yT,
-         updatable: arguments.length > 6 ? arguments[6] : void 0,
-         instance: arguments.length > 7 ? arguments[7] : void 0
-       }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
- ... (50 more removed lines; see GitHub link above)
+     var qp = gp(4494),
+       Cp = gp(3264),
+       ip = gp(441),
+       Up = gp(4825);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L275-L471` → after: `L84-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L84-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L84-L96) · [Before (L275-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L275-L471)

```diff
-     function ow(TT) {
-       let {
-         heatmap: wT,
-         scale: NT,
-         fullyOpaqueFrom: hT,
-         bounds: mT,
-         fitBounds: WT,
-         schematic: BT,
-         controls: FT,
-         onStepTime: RT,
-         onShowAllTime: AT,
-         onTogglePlaying: DT,
-         getReadout: MT = null
-       } = TT;
-       const {
-         t: uT
- ... (181 more removed lines; see GitHub link above)
+     function rp(pp, op) {
+       const [gp, Tp] = (0, Zp.useState)(new Map), zp = (0, Zp.useRef)(pp);
+       zp.current = pp;
+       const Op = JSON.stringify(pp.map((pp => pp.name)));
+       return (0, Zp.useEffect)((() => {
+         const pp = zp.current.map((pp => pp.name)).filter((pp => "" !== pp));
+         if (!op || 0 === pp.length) return;
+         const gp = new Set,
+           Zp = (pp, op) => {
+             const Zp = setTimeout((() => {
+               gp.delete(Zp), op()
+             }), pp);
+             gp.add(Zp)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L474-L484` → after: `L99-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L99-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L99-L113) · [Before (L474-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L474-L484)

```diff
-             const NT = !sw.current.canLock && document.activeElement === TT && 0 !== (1 & wT.buttons);
-             if (document.pointerLockElement !== TT && !NT) return;
-             const dT = sw.current.mouseSensitivity * zT.g;
-             bw((TT => function(TT, wT, NT) {
-               const dT = 2 * Math.PI;
-               return {
-                 ...TT,
-                 heading: ((TT.heading + wT) % dT + dT) % dT,
-                 pitch: Math.max(-HT, Math.min(HT, TT.pitch + NT))
-               }
-             }(null !== TT && void 0 !== TT ? TT : sw.current.fittedView, wT.movementX * dT, wT.movementY * dT)))
+             Zp(2e4 + 2e4 * Math.random(), (() => {
+               const op = zp.current.find((op => op.name === pp));
+               if (void 0 === op) return;
+               if (document.hidden) return void Op(pp);
+               const gp = (0, ip.ec)(function(pp) {
+                 const op = (0, qp.h)(pp.cosmetics.emote);
+                 return op.length > 0 ? op : Cp.h
+               }(op));
+               Tp((op => new Map(op).set(pp, gp))), Zp((0, Up.d)(gp) + 250, (() => {
+                 Tp((op => {
+                   const gp = new Map(op);
+                   return gp.delete(pp), gp
+                 })), Op(pp)
+               }))
+             }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L486-L487` → after: `L115-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L115-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L115-L118) · [Before (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L486-L487)

```diff
-         return document.addEventListener("pointerlockchange", wT), document.addEventListener("pointerlockerror", NT), document.addEventListener("pointermove", dT), () => {
-           document.removeEventListener("pointerlockchange", wT), document.removeEventListener("pointerlockerror", NT), document.removeEventListener("pointermove", dT), document.pointerLockElement === TT && (0, qT.e)()
+         for (const op of pp) Op(op);
+         return () => {
+           for (const pp of gp) clearTimeout(pp);
+           Tp(new Map)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L489-L657` → after: `L120-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L120-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L120-L128) · [Before (L489-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L489-L657)

```diff
-       }), []), (0, dT.useEffect)((() => {
-         const TT = lT.current;
-         null !== TT && 0 !== bT.width && 0 !== bT.height && (TT.engine.resize(), TT.needsRender = !0)
-       }), [bT.width, bT.height]), (0, dT.useEffect)((() => {
-         const TT = lT.current;
-         null !== TT && (TT.targetFieldOfView = Kw * (Mw ? pT : 1))
-       }), [Kw, Mw]), (0, dT.useEffect)((() => {
-         const TT = lT.current;
-         null !== TT && function(TT, wT, NT, dT) {
-           const yT = [],
-             rT = [],
-             xT = [],
-             YT = [];
-           for (let GT = 0; GT < wT.count; GT++) {
-             const TT = wT.values[GT],
-               oT = (0, jT.A)(TT, NT, dT);
- ... (153 more removed lines; see GitHub link above)
+       }), [op, Op]), (0, Zp.useMemo)((() => {
+         if (0 !== gp.size) return pp.map((pp => {
+           var op;
+           return null !== (op = gp.get(pp.name)) && void 0 !== op ? op : null
+         }))
+       }), [pp, gp])
+     }
+     var dp = gp(1620);
+     const Vp = (0, Zp.memo)((function(pp) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L659-L663` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L130-L132) · [Before (L659-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L659-L663)

```diff
-         heading: wT,
-         pitch: NT,
-         onViewFrom: yT,
-         onTurn: rT,
-         onFlip: xT
+         people: op,
+         onShown: gp,
+         onStills: Bp
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L665-L672` → after: `L134-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L134-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L134-L160) · [Before (L665-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L665-L672)

```diff
-       const {
-         t: YT
-       } = (0, LT.G)(), GT = (0, dT.useRef)(null), oT = Fw({
-         heading: wT,
-         pitch: NT
-       }), VT = Rw(wT), hT = Xw(oT, VT), mT = yw + rw + 2, WT = dw.flatMap((TT => [1, -1].map((wT => {
-         const NT = fw(TT.direction, wT);
-         return {
+       const Ip = (0, Zp.useRef)(null),
+         lp = (0, Zp.useRef)(gp);
+       lp.current = gp;
+       const bp = (0, Zp.useRef)(!1),
+         qp = (0, Zp.useRef)(null),
+         Cp = op.map((pp => Object.entries((0, Tp.l)(pp.cosmetics)))),
+         ip = JSON.stringify(Cp),
+         Up = (0, Zp.useMemo)((() => {
+           const pp = Cp.map(((pp, op) => ({
+             cosmetics: pp,
+             size: 0 === op ? ap.e : ap.i,
+             Fy: null,
+             animation: Op.i,
+             lift: ap.c
+           })));
+           return {
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L674-L678` → after: `L162-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L162-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L162-L171) · [Before (L674-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L674-L678)

```diff
-           sign: wT,
-           direction: NT,
-           endX: mT + kw(NT, VT) * yw,
-           endY: mT - kw(NT, hT) * yw,
-           depth: kw(NT, oT)
+           emotes: vp
+         }), [Up, vp]);
+       return (0, Dp.e)(Ip, zp.f, Sp), (0, Zp.useEffect)((() => {
+         var pp;
+         bp.current = !1, null === (pp = lp.current) || void 0 === pp || pp.call(lp, !1)
+       }), [Up]), (0, Zp.useEffect)((() => {
+         if (!Vp) return;
+         const pp = new jp(Ip.current, op, Bp);
+         return bp.current && pp.drawn(), qp.current = pp, () => {
+           pp.stop(), qp.current = null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L680-L762` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L173-L175) · [Before (L680-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L680-L762)

```diff
-       })))).sort(((TT, wT) => wT.depth - TT.depth));
-       return (0, sT.jsxs)("svg", {
-         className: "StudioHeatmap3DGizmo",
-         width: 2 * mT,
-         height: 2 * mT,
-         "aria-hidden": !0,
-         onPointerDown: TT => {
-           var wT, NT;
-           TT.currentTarget.setPointerCapture(TT.pointerId);
-           const dT = TT.target,
-             yT = dT.getAttribute("data-end");
-           GT.current = {
-             pointerId: TT.pointerId,
-             x: TT.clientX,
-             y: TT.clientY,
-             travel: 0,
- ... (67 more removed lines; see GitHub link above)
+       }), [Vp, ip]), (0, dp.jsx)("div", {
+         className: "PartyStripFigures",
+         ref: Ip
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L764-L790` → after: `L177-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L177-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L177-L184) · [Before (L764-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L764-L790)

```diff
-     }
- 
-     function hw(TT) {
-       var wT, NT, dT;
-       const {
-         chunkGridOrigin: yT,
-         camera: rT
-       } = TT;
-       if (null === yT) return;
-       const xT = [rT.position.x, rT.position.y, rT.position.z],
-         YT = [0, 2].map((TT => Math.floor((xT[TT] + yT[TT]) / eT.e.ph))),
-         GT = TT.chunkGridCentre;
-       if (null !== GT && GT.every(((TT, wT) => TT === YT[wT]))) return;
-       const hT = null === (wT = null === (NT = TT.chunkGrid) || void 0 === NT ? void 0 : NT.isVisible) || void 0 === wT || wT;
-       null === (dT = TT.chunkGrid) || void 0 === dT || dT.dispose();
-       const [mT, WT] = [0, 2].map(((TT, wT) => {
- ... (11 more removed lines; see GitHub link above)
+     }))
+   },
+   41209: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => zp
+     });
+     var Zp = gp(64),
+       Tp = gp(5545);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L792-L797` → after: `L186-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L186-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L186-L195) · [Before (L792-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L792-L797)

```diff
-     function mw(TT, wT, NT, dT) {
-       TT.DH("matrix", function(TT, wT) {
-         const NT = new Float32Array(16 * wT);
-         for (let dT = 0; dT < wT; dT++) {
-           const wT = 16 * dT;
-           NT[wT] = 1, NT[wT + 5] = 1, NT[wT + 10] = 1, NT[wT + 12] = TT[3 * dT], NT[wT + 13] = TT[3 * dT + 1], NT[wT + 14] = TT[3 * dT + 2], NT[wT + 15] = 1
+     function zp(pp, op, gp) {
+       const zp = (0, Zp.useRef)(null),
+         {
+           width: Op,
+           height: Dp
+         } = (0, Tp.c)(pp);
+       (0, Zp.useEffect)((() => {
+         const gp = op(pp.current);
+         return zp.current = gp, () => {
+           gp.close(), zp.current = null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L799-L823` → after: `L197-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L197-L201) · [Before (L799-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L799-L823)

```diff
-         return NT
-       }(wT, dT), 16, !0), TT.DH("color", NT, 4, !0), TT.isVisible = dT > 0
-     }
- 
-     function Ww(TT) {
-       const {
-         camera: wT,
-         translucent: NT
-       } = TT, dT = [wT.position.x, wT.position.y, wT.position.z], yT = TT.translucentSortedFrom;
-       if (null !== yT && Math.hypot(dT[0] - yT[0], dT[1] - yT[1], dT[2] - yT[2]) < ZT) return;
-       TT.translucentSortedFrom = dT;
-       const rT = new Float64Array(NT.count),
-         xT = new Uint32Array(NT.count);
-       for (let oT = 0; oT < NT.count; oT++) {
-         const TT = NT.gW[3 * oT] - dT[0],
-           wT = NT.gW[3 * oT + 1] - dT[1],
- ... (9 more removed lines; see GitHub link above)
+       }), [pp, op]), (0, Zp.useEffect)((() => {
+         Op <= 0 || Dp <= 0 || zp.current.resize(Op, Dp)
+       }), [Op, Dp]), (0, Zp.useEffect)((() => {
+         zp.current.show(gp)
+       }), [gp])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L827-L865` → after: `L214-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L214-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L214-L221) · [Before (L827-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L827-L865)

```diff
-       const NT = (NT, dT, yT) => new VT.m(0 === NT ? TT[0] : wT[0], 0 === dT ? TT[1] : wT[1], 0 === yT ? TT[2] : wT[2]),
-         dT = [];
-       for (const yT of [0, 1])
-         for (const TT of [0, 1]) dT.push([NT(0, yT, TT), NT(1, yT, TT)], [NT(yT, 0, TT), NT(yT, 1, TT)], [NT(yT, TT, 0), NT(yT, TT, 1)]);
-       return dT
-     }
- 
-     function Fw(TT) {
-       return [Math.sin(TT.heading) * Math.cos(TT.pitch), -Math.sin(TT.pitch), Math.cos(TT.heading) * Math.cos(TT.pitch)]
-     }
- 
-     function Rw(TT) {
-       return [Math.cos(TT), 0, -Math.sin(TT)]
-     }
- 
-     function Sw(TT, wT, NT) {
- ... (23 more removed lines; see GitHub link above)
+       let [gp, Zp, Tp] = pp;
+       return [0, .5, 1].map((pp => ({
+         timeFraction: pp,
+         rotation: {
+           oO: "catmull-rom-spline",
+           point: [gp, Zp, Tp + (.5 === pp ? op : 0)]
+         }
+       })))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L874-L876` → after: `L226-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L226-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L226-L253) · [Before (L874-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L874-L876)

```diff
-         position: uw(wT, xT),
-         heading: NT.heading,
-         pitch: NT.pitch
+         ez: 3200,
+         loop: !0,
+         Kz: {
+           Root: {
+             timeline: [0, .5, 1].map((pp => ({
+               timeFraction: pp,
+               position: {
+                 oO: "catmull-rom-spline",
+                 point: [0, .5 === pp ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((pp => ({
+               timeFraction: pp,
+               rotation: {
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L879-L904` → after: `L256-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L256-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L256-L261) · [Before (L879-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L879-L904)

```diff
- 
-     function Dw(TT) {
-       return fw(uw(TT.min, TT.max), .5)
-     }
- 
-     function Mw(TT) {
-       const wT = Fw(TT),
-         NT = Rw(TT.heading);
-       return [wT, NT, Xw(wT, NT)]
-     }
- 
-     function uw(TT, wT) {
-       return [TT[0] + wT[0], TT[1] + wT[1], TT[2] + wT[2]]
-     }
- 
-     function fw(TT, wT) {
- ... (10 more removed lines; see GitHub link above)
+     const Dp = Op([0, 0, 0], [0, 0, 0], .07),
+       ap = (0, Tp.d)((0, Zp.h)(Dp), "mobIdle"),
+       Bp = Op([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       Ip = Op([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       lp = (0, Tp.d)((0, Zp.h)(Bp), "gunReady"),
+       bp = (0, Tp.d)((0, Zp.h)(Ip), "gunAimed")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L906` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L263) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L906)

```diff
-   40524: (TT, wT, NT) => {
+   41189: (pp, op, gp) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L911-L917` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L266) · [Before (L911-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L911-L917)

```diff
-       g: () => yT,
-       j: () => mT,
-       n: () => hT,
-       r: () => YT,
-       u: () => BT,
-       x: () => FT,
-       y: () => oT
+       h: () => zp
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L919-L926` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L268) · [Before (L919-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L919-L926)

```diff
-     const dT = Math.PI / 2 - .001,
-       yT = .0066 * Math.PI / 180,
-       rT = 2 * Math.PI,
-       xT = 1e-9;
- 
-     function YT(TT, wT) {
-       wT.heading = TT.heading, wT.pitch = TT.pitch
-     }
+     const Zp = new WeakMap;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L929-L930` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L271) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L929-L930)

```diff
-       const NT = wT - TT;
-       return NT - rT * Math.floor((NT + Math.PI) / rT)
+       return Zp.set(pp, op), pp
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L934-L978` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/306.js#L275-L276) · [Before (L934-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/306.js#L934-L978)

```diff
-       if (!Number.isFinite(TT)) return TT;
-       const wT = TT - rT * Math.floor(TT / rT);
-       return wT < rT ? wT : 0
-     }
- 
-     function VT(TT, wT) {
-       return TT + GT(TT, wT)
-     }
- 
-     function hT(TT) {
-       return Math.max(-dT, Math.min(dT, TT))
-     }
- 
-     function mT(TT, wT, NT) {
-       const dT = Math.cos(wT);
-       return NT[0] = dT * Math.sin(TT), NT[1] = -Math.sin(wT), NT[2] = dT * Math.cos(TT), NT
- ... (29 more removed lines; see GitHub link above)
+       var op;
+       return null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L69) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/307.js#L4)

```diff
-   42315: (TT, wT, NT) => {
+   54594: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       PostMatchWinners: () => jp
+     });
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(38382),
+       Dp = gp(41184),
+       ap = gp(41209),
+       Bp = gp(2670),
+       Ip = gp(41499),
+       lp = gp(41504),
+       bp = gp(1620);
+     const jp = (0, Zp.memo)((function(pp) {
+       var op, gp;
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L9-L12` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/307.js#L158) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/307.js#L9-L12)

```diff
-     var dT = NT(4260),
-       yT = NT(1414),
-       rT = NT(40056),
-       xT = NT(1513);
+     const Zp = new WeakMap;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L14-L15` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/307.js#L160-L161) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/307.js#L14-L15)

```diff
-     function YT(TT) {
-       return `AchievementDifficulty-${TT}`
+     function Tp(pp, op) {
+       return Zp.set(pp, op), pp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L19-L38` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/307.js#L165-L166) · [Before (L19-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/307.js#L19-L38)

```diff
-       let {
-         difficulty: wT,
-         labelShown: NT = !0
-       } = TT;
-       const {
-         t: GT
-       } = (0, yT.G)(), oT = dT.f.indexOf(wT) + 1;
-       return (0, xT.jsxs)("span", {
-         className: `AchievementDifficultyPips ${YT(wT)}`,
-         children: [(0, xT.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: dT.f.map(((TT, wT) => (0, xT.jsx)("span", {
-             className: wT < oT ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, TT)))
-         }), (0, xT.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       var op;
+       return null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L40-L699` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/307.js#L168) · [Before (L40-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/307.js#L40-L699)

```diff
-   },
-   42333: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => YT
-     });
-     var dT = NT(1318),
-       yT = NT.n(dT),
-       rT = NT(1414),
-       xT = NT(1513);
- 
-     function YT(TT) {
-       let {
-         value: wT,
-         target: NT,
-         compact: dT = !1
-       } = TT;
- ... (644 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L4)

```diff
-   40896: (TT, wT, NT) => {
+   41200: (pp, op, gp) => {
```
