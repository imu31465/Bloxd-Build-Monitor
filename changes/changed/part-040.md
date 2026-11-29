# Changed — Bundle Modifications Report (Part 040 / 156)

- **Updated at**: `2026-11-29T13:25 JST`
- **Part**: `40 / 156` (**378** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 039](part-039.md) · [Part 041 →](part-041.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (75ii39.2d2d305d → rsoc6a.fa9d956b · continued)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (701 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 269. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1368` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1368) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1368)

```diff
-         this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.mS = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = vo … [truncated]
+         this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.Hh = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = vo … [truncated]
```

#### 270. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1371-L1373` → after: `L1371-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1371-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1371-L1373) · [Before (L1371-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1371-L1373)

```diff
-         qJ.b.reset(), JJ.fY = {
-           [JJ.Yk]: {}
-         }, JJ.Vk = void 0, (0, BJ.q)(), (0, xJ.c)().removeAllEntityNames(), (0, xJ.c)().setEntityName(JJ.Yk, this.userContext.getPlayerName()), (0, MZ.p)({
+         QX.d.reset(), XX.Wk = {
+           [XX.kF]: {}
+         }, XX.JF = void 0, (0, wX.n)(), (0, iX.c)().removeAllEntityNames(), (0, iX.c)().setEntityName(XX.kF, this.userContext.getPlayerName()), (0, kR.n)({
```

#### 271. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1375` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1375) · [Before (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1375)

```diff
-         }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, fZ.h)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
+         }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, OR.e)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
```

#### 272. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1377-L1378` → after: `L1377-L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1377-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1377-L1378) · [Before (L1377-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1377-L1378)

```diff
-         cJ.aborted || (0, YZ.w)("wasm_core_ready", WJ);
-         const PJ = (0, DZ.e)(this.userContext, (() => {
+         CX.aborted || (0, mR.u)("wasm_core_ready", AX);
+         const oX = (0, IR.d)(this.userContext, (() => {
```

#### 273. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1382-L1383` → after: `L1382-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1382-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1382-L1383) · [Before (L1382-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1382-L1383)

```diff
-           } = (0, IJ.e)(this.userContext, this.gameNameWithVariation, this.lobbyName, ZJ, (JJ => OZ.e.isUsingCustomGameTexturePack(JJ)));
-           return sJ.joinAdHold = this.joinAdHold, sJ.renderBackend = (0, XZ.e)(JJ.Dh), (0, NZ.c)((() => this.colyClient.joinOrCreateUntil(cJ, eJ, sJ)), cJ)
+           } = (0, uX.f)(this.userContext, this.gameNameWithVariation, this.lobbyName, RX, (XX => KR.d.isUsingCustomGameTexturePack(XX)));
+           return aX.joinAdHold = this.joinAdHold, aX.renderBackend = (0, gR.c)(XX.Yd), (0, YR.f)((() => this.colyClient.joinOrCreateUntil(CX, fX, aX)), CX)
```

#### 274. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1385-L1388` → after: `L1385-L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1385-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1385-L1388) · [Before (L1385-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1385-L1388)

```diff
-         return pJ.j.ph("loadingScreenState", "loadingPage:joiningLobby"), await PJ.then((ZJ => {
-           if (this.joinedAt = performance.now(), (0, YZ.w)("wasm_joined", this.joinedAt), this.mS = JJ, this.joinAdHold) {
-             const JJ = (0, fZ.q)((() => {
-               ZJ.send(sJ.c), (0, YZ.q)(), gZ.c.markJoinAdEnded()
+         return bX.j.ed("loadingScreenState", "loadingPage:joiningLobby"), await oX.then((RX => {
+           if (this.joinedAt = performance.now(), (0, mR.u)("wasm_joined", this.joinedAt), this.Hh = XX, this.joinAdHold) {
+             const XX = (0, OR.k)((() => {
+               RX.send(aX.i), (0, mR.p)(), eR.c.markJoinAdEnded()
```

#### 275. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1390` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1390) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1390)

```diff
-             ZJ.Jw(JJ), (0, eJ.onGameResetOnce)(JJ)
+             RX.jW(XX), (0, fX.onGameResetOnce)(XX)
```

#### 276. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1394` → after: `L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1394) · [Before (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1394)

```diff
-             JJ.oV(ZJ)
+             XX.tV(RX)
```

#### 277. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1398` → after: `L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1398) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1398)

```diff
-               (0, dZ.f)(JJ) || this.logUnrecognisedConnectionLoss(JJ, void 0, {
+               (0, yR.g)(XX) || this.logUnrecognisedConnectionLoss(XX, void 0, {
```

#### 278. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1400` → after: `L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1400) · [Before (L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1400)

```diff
-                 closeReason: null !== ZJ && void 0 !== ZJ ? ZJ : "",
+                 closeReason: null !== RX && void 0 !== RX ? RX : "",
```

#### 279. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1408` → after: `L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1408) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1408)

```diff
-               this.incomingMsgInitialisor.hiJ(JJ), this.checkSendPath = (0, lZ.g)(cJ, JJ, tJ.o)
+               this.incomingMsgInitialisor.icX(XX), this.checkSendPath = (0, lR.d)(CX, XX, NX.n)
```

#### 280. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1417-L1421` → after: `L1417-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1417-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1417-L1421) · [Before (L1417-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1417-L1421)

```diff
-             WJ = cJ.mI,
-             PJ = cJ.seJ.send,
-             FJ = cJ.seJ.mI,
-             iJ = cJ.FiJ;
-           this.checkSendPath = (0, lZ.g)(cJ, ZJ, tJ.o);
+             AX = CX.dW,
+             oX = CX.vCX.send,
+             LX = CX.vCX.dW,
+             cX = CX.AcX;
+           this.checkSendPath = (0, lR.d)(CX, RX, NX.n);
```

#### 281. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1423` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1423) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1423)

```diff
-             nJ === cJ.send && WJ === cJ.mI && PJ === cJ.seJ.send && FJ === cJ.seJ.mI && iJ === cJ.FiJ || Zc(), this.checkSendPath()
+             nX === CX.send && AX === CX.dW && oX === CX.vCX.send && LX === CX.vCX.dW && cX === CX.AcX || RC(), this.checkSendPath()
```

#### 282. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1432` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1432) · [Before (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1432)

```diff
-           if (cJ.aborted && ZJ === (0, BZ.e)(cJ)) return {
+           if (CX.aborted && RX === (0, wR.h)(CX)) return {
```

#### 283. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1440` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1440) · [Before (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1440)

```diff
-           if (ZJ instanceof rZ.d) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
+           if (RX instanceof HR.g) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
```

#### 284. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1447` → after: `L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1447) · [Before (L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1447)

```diff
-               joinFailure: (0, mZ.e)(ZJ, ZJ.leg)
+               joinFailure: (0, sR.c)(RX, RX.leg)
```

#### 285. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1450` → after: `L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1450) · [Before (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1450)

```diff
-           JJ.rt(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${ZJ.code}\n`, ZJ);
+           XX.vN(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${RX.code}\n`, RX);
```

#### 286. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1452)

```diff
-           return eJ === nJ.e.serverUpdating.code ? (this.goToUpdateWaiting(), {
+           return fX === nX.c.serverUpdating.code ? (this.goToUpdateWaiting(), {
```

#### 287. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1455` → after: `L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1455) · [Before (L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1455)

```diff
-               reason: nJ.e.serverUpdating.text,
+               reason: nX.c.serverUpdating.text,
```

#### 288. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1465) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1465)

```diff
-                 sinceJoinStart: (0, dZ.d)(performance.now() - WJ),
+                 sinceJoinStart: (0, yR.c)(performance.now() - AX),
```

#### 289. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1468-L1470` → after: `L1468-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1468-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1468-L1470) · [Before (L1468-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1468-L1470)

```diff
-               rematch: (0, NZ.b)(ZJ),
-               gameRefused: (0, yZ.b)(ZJ),
-               joinFailure: (0, mZ.e)(ZJ, this.colyClient.legReached())
+               rematch: (0, YR.c)(RX),
+               gameRefused: (0, DR.c)(RX),
+               joinFailure: (0, sR.c)(RX, this.colyClient.legReached())
```

#### 290. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1476-L1477` → after: `L1476-L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1476-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1476-L1477) · [Before (L1476-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1476-L1477)

```diff
-         pJ.j.ph("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new aZ(this.gameNameWithVariation, ZJ.seJ, JJ, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
-         const sJ = ZJ.tiJ();
+         bX.j.ed("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new pR(this.gameNameWithVariation, RX.vCX, XX, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
+         const aX = RX.hcX();
```

#### 291. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1484` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1484) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1484)

```diff
-         (0, KZ.ft)(new Error("Reconnect failed"), {
+         (0, qR.KN)(new Error("Reconnect failed"), {
```

#### 292. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1498` → after: `L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1498) · [Before (L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1498)

```diff
-         return null === this.joinedAt ? "" : (0, dZ.d)(performance.now() - this.joinedAt)
+         return null === this.joinedAt ? "" : (0, yR.c)(performance.now() - this.joinedAt)
```

#### 293. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1502-L1506` → after: `L1502-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1502-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1502-L1506) · [Before (L1502-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1502-L1506)

```diff
-         if (JJ === nJ.e.gameOrPluginKick.code) return;
-         if (console.log(`Left room with code ${JJ}`), JJ === nJ.e.serverUpdating.code) return (0, VZ.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, xJ.c)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
-         this.mS.rt(`Kicked from server with code ${JJ}`, new Error);
-         const eJ = Object.keys(nJ.e).find((ZJ => nJ.e[ZJ].code === JJ));
-         (0, VZ.reportClientError)("disconnect", "Left room", null !== eJ && void 0 !== eJ ? eJ : String(JJ)), UZ.b.leftGame(this.gameNameWithVariation, JJ);
+         if (XX === nX.c.gameOrPluginKick.code) return;
+         if (console.log(`Left room with code ${XX}`), XX === nX.c.serverUpdating.code) return (0, UR.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, iX.c)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
+         this.Hh.vN(`Kicked from server with code ${XX}`, new Error);
+         const fX = Object.keys(nX.c).find((RX => nX.c[RX].code === XX));
+         (0, UR.reportClientError)("disconnect", "Left room", null !== fX && void 0 !== fX ? fX : String(XX)), ER.b.leftGame(this.gameNameWithVariation, XX);
```

#### 294. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1509` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1509) · [Before (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1509)

```diff
-           closeReason: null !== ZJ && void 0 !== ZJ ? ZJ : "",
+           closeReason: null !== RX && void 0 !== RX ? RX : "",
```

#### 295. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1513` → after: `L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1513) · [Before (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1513)

```diff
-           reason: `You have disconnected from the server.\n${sJ.reason}`,
+           reason: `You have disconnected from the server.\n${aX.reason}`,
```

#### 296. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1528` → after: `L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1528) · [Before (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1528)

```diff
-         if (null !== (eJ = ZJ) && void 0 !== eJ && eJ.endsWith(nJ.m) && (this.userContext.invalidateTrafficCode(), ZJ = ZJ.replace(nJ.m, "")), JJ === nJ.e.outdatedVersion.code) return console.error("Outdated client with version ", WJ.d, ", refreshing page"), (0, jJ.reloadBloxd)() … [truncated]
+         if (null !== (fX = RX) && void 0 !== fX && fX.endsWith(nX.j) && (this.userContext.invalidateTrafficCode(), RX = RX.replace(nX.j, "")), XX === nX.c.outdatedVersion.code) return console.error("Outdated client with version ", AX.c, ", refreshing page"), (0, TX.reloadBloxd)() … [truncated]
```

#### 297. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1533` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1533) · [Before (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1533)

```diff
-         if (JJ === nJ.e.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, jJ.reloadBloxd)(), {
+         if (XX === nX.c.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, TX.reloadBloxd)(), {
```

#### 298. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1538` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1538) · [Before (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1538)

```diff
-         for (const WJ in nJ.e) {
+         for (const AX in nX.c) {
```

#### 299. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1543` → after: `L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1543) · [Before (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1543)

```diff
-           } = nJ.e[WJ];
+           } = nX.c[AX];
```

#### 300. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1547` → after: `L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1547) · [Before (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1547)

```diff
-               reason: "" !== eJ ? eJ : ZJ || `Code: ${JJ}`,
+               reason: "" !== fX ? fX : RX || `Code: ${XX}`,
```

#### 301. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1550` → after: `L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1550) · [Before (L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1550)

```diff
-               automaticallyReconnect: cJ === nJ.e.customGameUpdated.code || cJ === nJ.e.duplicateLobbyNameError.code
+               automaticallyReconnect: CX === nX.c.customGameUpdated.code || CX === nX.c.duplicateLobbyNameError.code
```

#### 302. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1555` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1555) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1555)

```diff
-           reason: `Either your internet isn't working or this is a bug.\nCode: ${JJ}`,
+           reason: `Either your internet isn't working or this is a bug.\nCode: ${XX}`,
```

#### 303. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1562` → after: `L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1562) · [Before (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1562)

```diff
-         (0, KZ.ft)(new Error("Unrecognised connection loss"), {
+         (0, qR.KN)(new Error("Unrecognised connection loss"), {
```

#### 304. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1564` → after: `L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1564) · [Before (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1564)

```diff
-           cause: null !== ZJ && void 0 !== ZJ ? ZJ : "",
+           cause: null !== RX && void 0 !== RX ? RX : "",
```

#### 305. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1567` → after: `L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1567) · [Before (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1567)

```diff
-           ...(0, dZ.i)()
+           ...(0, yR.k)()
```

#### 306. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1572` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1572) · [Before (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1572)

```diff
-   40545: (JJ, ZJ, cJ) => {
+   40575: (XX, RX, CX) => {
```

#### 307. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1574-L1575` → after: `L1574-L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1574-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1574-L1575) · [Before (L1574-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1574-L1575)

```diff
-       e: () => rc,
-       g: () => oc
+       c: () => HC,
+       f: () => rC
```

#### 308. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1577-L1584` → after: `L1577-L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1577-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1577-L1584) · [Before (L1577-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1577-L1584)

```diff
-     var eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ, qJ, jJ, IJ, wJ, LJ, AJ, bJ, EJ, HJ, aJ, vJ, zJ, QJ, VJ, GJ, kJ, dJ, MJ, YJ, uJ, OJ, KJ, lJ, NJ, yJ, DJ, BJ, rJ, mJ, fJ, XJ, UJ, TJ, oJ, JZ, ZZ, cZ, eZ, sZ, nZ, WZ, PZ, xZ, FZ, iZ, hZ, SZ, RZ, CZ, tZ, gZ, pZ, qZ,  … [truncated]
-       oZ = cJ(38647),
-       Jc = cJ(40552),
-       Zc = cJ(40561),
-       cc = cJ(10464),
-       ec = cJ(638),
-       sc = cJ(636),
-       nc = cJ(37946);
+     var fX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX, bX, QX, TX, uX, jX, SX, zX, WX, ZX, JX, pX, BX, VX, MX, UX, FX, xX, yX, kX, mX, vX, KX, qX, lX, YX, DX, IX, wX, HX, sX, OX, gX, EX, tX, rX, XR, RR, CR, fR, aR, nR, AR, oR, iR, LR, cR, dR, hR, PR, GR, NR, eR, bR, QR,  … [truncated]
+       rR = CX(38617),
+       XC = CX(40586),
+       RC = CX(40589),
+       CC = CX(10347),
+       fC = CX(677),
+       aC = CX(671),
+       nC = CX(37890);
```

#### 309. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1889-L1890` → after: `L1889-L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1889-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1889-L1890) · [Before (L1889-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1889-L1890)

```diff
-     for (const Je of ec.t)
-       if (!Sc.includes(Je)) throw new Error(`Mob Schema is missing a networked property: "${Je}"`);
+     for (const Xf of fC.r)
+       if (!hC.includes(Xf)) throw new Error(`Mob Schema is missing a networked property: "${Xf}"`);
```

#### 310. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1914` → after: `L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1914) · [Before (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1914)

```diff
-         return nc.f
+         return nC.g
```

#### 311. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1931-L1945` → after: `L1931-L1945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1931-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1931-L1945) · [Before (L1931-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1931-L1945)

```diff
-     for (const Je of sc.g)
-       if (!Rc.includes(Je)) throw new Error(`AudioEntity Schema is missing a replicated property: "${Je}"`);
-     var Cc = cJ(39933),
-       tc = cJ(1266),
-       gc = cJ(640),
-       pc = cJ(39712),
-       qc = cJ(3034),
-       jc = cJ(378),
-       Ic = cJ(38699),
-       wc = cJ(39591),
-       Lc = cJ(3198),
-       Ac = cJ(38680),
-       bc = cJ(39954),
-       Ec = cJ(39099),
-       Hc = cJ(387),
+     for (const Xf of aC.i)
+       if (!PC.includes(Xf)) throw new Error(`AudioEntity Schema is missing a replicated property: "${Xf}"`);
+     var GC = CX(39939),
+       NC = CX(1329),
+       eC = CX(685),
+       bC = CX(39741),
+       QC = CX(3047),
+       TC = CX(395),
+       uC = CX(38657),
+       jC = CX(39622),
+       SC = CX(3191),
+       zC = CX(38640),
+       WC = CX(39973),
+       ZC = CX(39091),
+       JC = CX(408),
```

#### 312. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1947-L1950` → after: `L1947-L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1947-L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1947-L1950) · [Before (L1947-L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1947-L1950)

```diff
-       vc = cJ(39439),
-       zc = cJ(38564),
-       Qc = cJ(39564),
-       Vc = cJ(39608);
+       BC = CX(39461),
+       VC = CX(38524),
+       MC = CX(39601),
+       UC = CX(39641);
```

#### 313. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1953` → after: `L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1953) · [Before (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1953)

```diff
-         this.bloxd = JJ, this.eId = ZJ, this.mS = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub  … [truncated]
+         this.bloxd = XX, this.eId = RX, this.Hh = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub  … [truncated]
```

#### 314. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1957` → after: `L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1957) · [Before (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1957)

```diff
-         this.colyseusEntity = JJ, this.meshKind = JJ.meshKind, this.meshOpts = JJ.meshOpts, this.leaderboardTop = JJ.leaderboardTop, this.mS.aE.add([JJ.x, JJ.y, JJ.z], 1, 1, null, null, !1, !1, this.eId), this.mS.aE.aY(this.eId, "smoothToServerPos");
+         this.colyseusEntity = XX, this.meshKind = XX.meshKind, this.meshOpts = XX.meshOpts, this.leaderboardTop = XX.leaderboardTop, this.Hh.PJ.add([XX.x, XX.y, XX.z], 1, 1, null, null, !1, !1, this.eId), this.Hh.PJ.Uy(this.eId, "smoothToServerPos");
```

#### 315. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1959` → after: `L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1959) · [Before (L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1959)

```diff
-         this.mS.aE.aY(this.eId, "meshRotation", {
+         this.Hh.PJ.Uy(this.eId, "meshRotation", {
```

#### 316. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1966` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1966) · [Before (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1966)

```diff
-             softTolerance: bc.k,
+             softTolerance: WC.m,
```

#### 317. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1973` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1973) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1973)

```diff
-           const JJ = this.mS.aE.UZJ(this.eId);
+           const XX = this.Hh.PJ.MRX(this.eId);
```

#### 318. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1975-L1976` → after: `L1975-L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1975-L1976) · [Before (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1975-L1976)

```diff
-           const ZJ = (0, Ec.j)(this.eId);
-           if ("number" === typeof JJ.FY) {
+           const RX = (0, ZC.i)(this.eId);
+           if ("number" === typeof XX.Ay) {
```

#### 319. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1978-L1979` → after: `L1978-L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1978-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1978-L1979) · [Before (L1978-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1978-L1979)

```diff
-             const WJ = null === (cJ = (0, Lc.k)("head", null === (sJ = this.getSpec()) || void 0 === sJ || null === (nJ = sJ.opts.textures) || void 0 === nJ ? void 0 : nJ.head)) || void 0 === cJ || null === (eJ = cJ.personModel) || void 0 === eJ ? void 0 : eJ.fullBody;
-             return this.mS.Dh.ZY.setPickable(JJ.FY, ZJ && !WJ), void(0, zc.updatePersonAttachmentPickability)(this.mS, this.eId, ZJ)
+             const AX = null === (CX = (0, SC.j)("head", null === (aX = this.getSpec()) || void 0 === aX || null === (nX = aX.opts.textures) || void 0 === nX ? void 0 : nX.head)) || void 0 === CX || null === (fX = CX.personModel) || void 0 === fX ? void 0 : fX.fullBody;
+             return this.Hh.Yd.Hx.setPickable(XX.Ay, RX && !AX), void(0, VC.updatePersonAttachmentPickability)(this.Hh, this.eId, RX)
```

#### 320. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1983` → after: `L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1983) · [Before (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1983)

```diff
-             for (const PJ of [WJ, ...WJ.getChildMeshes(!1)]) "Rg" in PJ && !PJ.name.startsWith("Cape|") && (PJ.Rg = ZJ)
+             for (const oX of [AX, ...AX.getChildMeshes(!1)]) "ne" in oX && !oX.name.startsWith("Cape|") && (oX.ne = RX)
```

#### 321. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1992-L1993` → after: `L1992-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1992-L1993) · [Before (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1992-L1993)

```diff
-         const WJ = this.mS.fY[this.mS.Yk][this.eId];
-         this.updateOverlayColour(null !== (ZJ = null === WJ || void 0 === WJ ? void 0 : WJ.overlayColour) && void 0 !== ZJ ? ZJ : null), this.updateOpacity(null !== (cJ = null === WJ || void 0 === WJ ? void 0 : WJ.opacity) && void 0 !== cJ ? cJ : 1), this.updateZIndex(null !== (e … [truncated]
+         const AX = this.Hh.Wk[this.Hh.kF][this.eId];
+         this.updateOverlayColour(null !== (RX = null === AX || void 0 === AX ? void 0 : AX.overlayColour) && void 0 !== RX ? RX : null), this.updateOpacity(null !== (CX = null === AX || void 0 === AX ? void 0 : AX.opacity) && void 0 !== CX ? CX : 1), this.updateZIndex(null !== (f … [truncated]
```

#### 322. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1996` → after: `L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1996) · [Before (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1996)

```diff
-         if ("xRotation" === JJ || "yRotation" === JJ || "zRotation" === JJ)(0, Ac.x)(this.mS, this.eId, JJ, ZJ);
+         if ("xRotation" === XX || "yRotation" === XX || "zRotation" === XX)(0, zC.v)(this.Hh, this.eId, XX, RX);
```

#### 323. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L1998` → after: `L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L1998) · [Before (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L1998)

```diff
-           const JJ = this.mS.aE.ecJ(this.eId);
+           const XX = this.Hh.PJ.mRX(this.eId);
```

#### 324. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2000` → after: `L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2000) · [Before (L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2000)

```diff
-         } else "meshKind" === JJ || "meshOpts" === JJ ? (this[JJ] = ZJ, this.queueMeshRebuild()) : "name" === JJ && "" !== ZJ ? this.updateHidingMeshMgr() : "leaderboardTop" === JJ && (this.leaderboardTop = ZJ, TZ.j.ph(`leaderboardTop|${this.eId}`, ZJ))
+         } else "meshKind" === XX || "meshOpts" === XX ? (this[XX] = RX, this.queueMeshRebuild()) : "name" === XX && "" !== RX ? this.updateHidingMeshMgr() : "leaderboardTop" === XX && (this.leaderboardTop = RX, tR.j.ed(`leaderboardTop|${this.eId}`, RX))
```

#### 325. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2003` → after: `L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2003) · [Before (L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2003)

```diff
-         this.KC = !0, this.mS.aE.deleteEntity(this.eId), TZ.j.unsubscribe(this.canSeeSub), TZ.j.unsubscribe(this.canAttackSub), TZ.j.unsubscribe(this.interactableSub), TZ.j.unsubscribe(this.overlayColourSub), TZ.j.unsubscribe(this.opacitySub), TZ.j.unsubscribe(this.zIndexSub), TZ … [truncated]
+         this.vG = !0, this.Hh.PJ.deleteEntity(this.eId), tR.j.unsubscribe(this.canSeeSub), tR.j.unsubscribe(this.canAttackSub), tR.j.unsubscribe(this.interactableSub), tR.j.unsubscribe(this.overlayColourSub), tR.j.unsubscribe(this.opacitySub), tR.j.unsubscribe(this.zIndexSub), tR … [truncated]
```

#### 326. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2008)

```diff
-           canSee: null !== (JJ = null === (ZJ = this.mS.fY[this.mS.Yk][this.eId]) || void 0 === ZJ ? void 0 : ZJ.canSee) && void 0 !== JJ && JJ,
+           canSee: null !== (XX = null === (RX = this.Hh.Wk[this.Hh.kF][this.eId]) || void 0 === RX ? void 0 : RX.canSee) && void 0 !== XX && XX,
```

#### 327. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2017` → after: `L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2017) · [Before (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2017)

```diff
-           mS: eJ
+           Hh: fX
```

#### 328. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2019` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2019) · [Before (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2019)

```diff
-           aE: sJ
+           PJ: aX
```

#### 329. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2021-L2022` → after: `L2021-L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2021-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2021-L2022) · [Before (L2021-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2021-L2022)

```diff
-         if ((0, jc.ue)(this.previousHidingMeshManagerState, nJ)) return;
-         if (this.previousHidingMeshManagerState = nJ, sJ.vY(this.eId, "hidingMeshManager"), null === (JJ = eJ.fY[eJ.Yk][this.eId]) || void 0 === JJ || !JJ.canSee) return;
+         if ((0, TC.Me)(this.previousHidingMeshManagerState, nX)) return;
+         if (this.previousHidingMeshManagerState = nX, aX.Fy(this.eId, "hidingMeshManager"), null === (XX = fX.Wk[fX.kF][this.eId]) || void 0 === XX || !XX.canSee) return;
```

#### 330. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2029` → after: `L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2029) · [Before (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2029)

```diff
-         "Person" === PJ && (xJ.textures = (0, Lc.o)(xJ.textures)), xJ.eId = this.eId, sJ.aY(this.eId, "hidingMeshManager", {
+         "Person" === oX && (iX.textures = (0, SC.o)(iX.textures)), iX.eId = this.eId, aX.Uy(this.eId, "hidingMeshManager", {
```

#### 331. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2037) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2037)

```diff
-                 const ZJ = eJ.Dh.ZY;
+                 const RX = fX.Yd.Hx;
```

#### 332. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2039-L2040` → after: `L2039-L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2039-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2039-L2040) · [Before (L2039-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2039-L2040)

```diff
-                 const cJ = "Person" === PJ && (null === (sJ = (0, Lc.k)("head", null === (WJ = xJ.textures) || void 0 === WJ ? void 0 : WJ.head)) || void 0 === sJ || null === (nJ = sJ.personModel) || void 0 === nJ ? void 0 : nJ.fullBody);
-                 return void ZJ.setPickable(JJ, (0, Ec.j)(this.eId) && !cJ)
+                 const CX = "Person" === oX && (null === (aX = (0, SC.j)("head", null === (AX = iX.textures) || void 0 === AX ? void 0 : AX.head)) || void 0 === aX || null === (nX = aX.personModel) || void 0 === nX ? void 0 : nX.fullBody);
+                 return void RX.setPickable(XX, (0, ZC.i)(this.eId) && !CX)
```

#### 333. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2043-L2044` → after: `L2043-L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2043-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2043-L2044) · [Before (L2043-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2043-L2044)

```diff
-               for (const PJ of [FJ, ...FJ.getChildMeshes(!1)]) void 0 === PJ.Rg || PJ.name.startsWith("Cape|") || (PJ.Rg = (0, Ec.j)(this.eId), PJ.metadata ??= new eJ.Dh.Cg, PJ.metadata.eId = this.eId);
-               this.updateOpacity(null !== (ZJ = null === (cJ = eJ.fY[eJ.Yk][this.eId]) || void 0 === cJ ? void 0 : cJ.opacity) && void 0 !== ZJ ? ZJ : 1)
+               for (const oX of [LX, ...LX.getChildMeshes(!1)]) void 0 === oX.ne || oX.name.startsWith("Cape|") || (oX.ne = (0, ZC.i)(this.eId), oX.metadata ??= new fX.Yd.Ae, oX.metadata.eId = this.eId);
+               this.updateOpacity(null !== (RX = null === (CX = fX.Wk[fX.kF][this.eId]) || void 0 === CX ? void 0 : CX.opacity) && void 0 !== RX ? RX : 1)
```

#### 334. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2048` → after: `L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2048) · [Before (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2048)

```diff
-               FY: WJ,
+               Ay: AX,
```

#### 335. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2056` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2056) · [Before (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2056)

```diff
-               (null === (JJ = sJ.UZJ(this.eId)) || void 0 === JJ ? void 0 : JJ.mesh) === FJ && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
+               (null === (XX = aX.MRX(this.eId)) || void 0 === XX ? void 0 : XX.mesh) === LX && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
```

#### 336. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2058-L2061` → after: `L2058-L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2058-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2058-L2061) · [Before (L2058-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2058-L2061)

```diff
-             const RJ = null === WJ ? null : eJ.Dh.ZY.weJ(WJ, 0);
-             if (sJ.aY(this.eId, sJ.names.mesh, {
-                 FY: WJ,
-                 FeJ: RJ,
+             const PX = null === AX ? null : fX.Yd.Hx.CfX(AX, 0);
+             if (aX.Uy(this.eId, aX.names.mesh, {
+                 Ay: AX,
+                 DCX: PX,
```

#### 337. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2063-L2064` → after: `L2063-L2064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2063-L2064) · [Before (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2063-L2064)

```diff
-                 OPJ: !1,
-                 KPJ: "Leaderboard" !== PJ,
+                 poX: !1,
+                 BoX: "Leaderboard" !== oX,
```

#### 338. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2066) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2066)

```diff
-                 uPJ: "ParticleEmitter" === PJ && xJ.followTargetMeshOffset ? JJ => {
+                 JoX: "ParticleEmitter" === oX && iX.followTargetMeshOffset ? XX => {
```

#### 339. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2069-L2070` → after: `L2069-L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2069-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2069-L2070) · [Before (L2069-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2069-L2070)

```diff
-                   const cJ = null === (ZJ = sJ.ucJ(this.eId)) || void 0 === ZJ ? void 0 : ZJ.kC,
-                     eJ = void 0 === cJ ? null : sJ.ecJ(cJ);
+                   const CX = null === (RX = aX.QCX(this.eId)) || void 0 === RX ? void 0 : RX.UG,
+                     fX = void 0 === CX ? null : aX.mRX(CX);
```

#### 340. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2073` → after: `L2073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2073) · [Before (L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2073)

```diff
-                     const ZJ = this.bloxd.getEntityHeading(null !== (nJ = eJ.ridingVehicleEId) && void 0 !== nJ ? nJ : cJ, !0),
+                     const RX = this.bloxd.getEntityHeading(null !== (nX = fX.ridingVehicleEId) && void 0 !== nX ? nX : CX, !0),
```

#### 341. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2077-L2078` → after: `L2077-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2077-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2077-L2078) · [Before (L2077-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2077-L2078)

```diff
-                     const xJ = null !== (WJ = eJ.ridingVehicleEId) && void 0 !== WJ ? WJ : null;
-                     null !== xJ && (0, Vc.e)(this.mS, xJ, JJ)
+                     const iX = null !== (AX = fX.ridingVehicleEId) && void 0 !== AX ? AX : null;
+                     null !== iX && (0, UC.d)(this.Hh, iX, XX)
```

#### 342. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2083-L2084` → after: `L2083-L2084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2083-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2083-L2084) · [Before (L2083-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2083-L2084)

```diff
-               sJ.aY(this.eId, sJ.names.meshAttachments, {
-                 personFullBody: null !== (CJ = null === (tJ = (0, Lc.k)("head", null === (pJ = xJ.textures) || void 0 === pJ ? void 0 : pJ.head)) || void 0 === tJ || null === (gJ = tJ.personModel) || void 0 === gJ ? void 0 : gJ.fullBody) && void 0 !== CJ && CJ
+               aX.Uy(this.eId, aX.names.meshAttachments, {
+                 personFullBody: null !== (GX = null === (NX = (0, SC.j)("head", null === (bX = iX.textures) || void 0 === bX ? void 0 : bX.head)) || void 0 === NX || null === (eX = NX.personModel) || void 0 === eX ? void 0 : eX.fullBody) && void 0 !== GX && GX
```

#### 343. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2086` → after: `L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2086) · [Before (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2086)

```diff
-               for (const JJ of tc.p) {
+               for (const XX of NC.w) {
```

#### 344. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2089` → after: `L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2089) · [Before (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2089)

```diff
-                 ZJ && null !== (jJ = (0, Lc.k)(JJ, ZJ)) && void 0 !== jJ && null !== (IJ = jJ.attachments) && void 0 !== IJ && IJ.length && wc.b.Player.meshApi.updatePlayerCosmetic(this.eId, WJ, JJ, ZJ)
+                 RX && null !== (TX = (0, SC.j)(XX, RX)) && void 0 !== TX && null !== (uX = TX.attachments) && void 0 !== uX && uX.length && jC.c.Player.meshApi.updatePlayerCosmetic(this.eId, AX, XX, RX)
```

#### 345. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2091-L2097` → after: `L2091-L2097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2091-L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2091-L2097) · [Before (L2091-L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2091-L2097)

```diff
-               sJ.aY(this.eId, sJ.names.moveState), sJ.aY(this.eId, "updateWalkingState", {
-                 FY: WJ,
-                 FeJ: RJ,
-                 walkingLegSwingDuration: bc.s
-               }), sJ.aY(this.eId, "humanoidMesh", {
-                 FY: WJ,
-                 FeJ: RJ,
+               aX.Uy(this.eId, aX.names.moveState), aX.Uy(this.eId, "updateWalkingState", {
+                 Ay: AX,
+                 DCX: PX,
+                 walkingLegSwingDuration: WC.u
+               }), aX.Uy(this.eId, "humanoidMesh", {
+                 Ay: AX,
+                 DCX: PX,
```

#### 346. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2100-L2102` → after: `L2100-L2102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2100-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2100-L2102) · [Before (L2100-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2100-L2102)

```diff
-               }), sJ.aY(this.eId, "animator", {
-                 FY: WJ,
-                 FeJ: RJ,
+               }), aX.Uy(this.eId, "animator", {
+                 Ay: AX,
+                 DCX: PX,
```

#### 347. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2104` → after: `L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2104) · [Before (L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2104)

```diff
-               }), Qc.f.hasAnimation("Person") && sJ.aY(this.eId, "rigAnimation", {
+               }), MC.e.hasAnimation("Person") && aX.Uy(this.eId, "rigAnimation", {
```

#### 348. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2106-L2107` → after: `L2106-L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2106-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2106-L2107) · [Before (L2106-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2106-L2107)

```diff
-                 FY: WJ
-               }), sJ.ecJ(this.eId).pose = this.colyseusEntity.pose || "standing"
+                 Ay: AX
+               }), aX.mRX(this.eId).pose = this.colyseusEntity.pose || "standing"
```

#### 349. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2109-L2111` → after: `L2109-L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2109-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2109-L2111) · [Before (L2109-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2109-L2111)

```diff
-               sJ.aY(this.eId, "animator", {
-                 FY: WJ,
-                 FeJ: RJ,
+               aX.Uy(this.eId, "animator", {
+                 Ay: AX,
+                 DCX: PX,
```

#### 350. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2114-L2115` → after: `L2114-L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2114-L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2114-L2115) · [Before (L2114-L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2114-L2115)

```diff
-               const JJ = (0, pc.r)(xJ.blockName);
-               null !== JJ && sJ.aY(this.eId, "rigAnimation", {
+               const XX = (0, bC.o)(iX.blockName);
+               null !== XX && aX.Uy(this.eId, "rigAnimation", {
```

#### 351. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2117)

```diff
-                 FY: WJ
+                 Ay: AX
```

#### 352. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2120` → after: `L2120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2120) · [Before (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2120)

```diff
-             sJ.xxJ(this.eId, "entityName", {
+             aX.RiX(this.eId, "entityName", {
```

#### 353. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2123` → after: `L2123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2123) · [Before (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2123)

```diff
-             }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === xJ.autoRotate && (sJ.vY(this.eId, "meshRotation"), sJ.aY(this.eId, "autoRotate"));
+             }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === iX.autoRotate && (aX.Fy(this.eId, "meshRotation"), aX.Uy(this.eId, "autoRotate"));
```

#### 354. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2127` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2127) · [Before (L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2127)

```diff
-             (0, gc.G)(wJ) || sJ.aY(this.eId, "lineToEntity", {
+             (0, eC.E)(jX) || aX.Uy(this.eId, "lineToEntity", {
```

#### 355. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2130-L2131` → after: `L2130-L2131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2130-L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2130-L2131) · [Before (L2130-L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2130-L2131)

```diff
-             const LJ = eJ.fY[eJ.Yk][this.eId];
-             this.updateOverlayColour(null !== (JJ = null === LJ || void 0 === LJ ? void 0 : LJ.overlayColour) && void 0 !== JJ ? JJ : null), this.updateOpacity(null !== (ZJ = null === LJ || void 0 === LJ ? void 0 : LJ.opacity) && void 0 !== ZJ ? ZJ : 1), this.updateZIndex(null != … [truncated]
+             const SX = fX.Wk[fX.kF][this.eId];
+             this.updateOverlayColour(null !== (XX = null === SX || void 0 === SX ? void 0 : SX.overlayColour) && void 0 !== XX ? XX : null), this.updateOpacity(null !== (RX = null === SX || void 0 === SX ? void 0 : SX.opacity) && void 0 !== RX ? RX : 1), this.updateZIndex(null != … [truncated]
```

#### 356. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2134` → after: `L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2134) · [Before (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2134)

```diff
-             "Person" !== PJ && "BloxdBlock" !== PJ || sJ.vY(this.eId, "rigAnimation"), sJ.vY(this.eId, sJ.names.mesh), sJ.wZJ(this.eId, sJ.names.meshAttachments) && sJ.vY(this.eId, sJ.names.meshAttachments), sJ.vY(this.eId, "entityName"), sJ.vY(this.eId, "autoRotate"), sJ.vY(this … [truncated]
+             "Person" !== oX && "BloxdBlock" !== oX || aX.Fy(this.eId, "rigAnimation"), aX.Fy(this.eId, aX.names.mesh), aX.RRX(this.eId, aX.names.meshAttachments) && aX.Fy(this.eId, aX.names.meshAttachments), aX.Fy(this.eId, "entityName"), aX.Fy(this.eId, "autoRotate"), aX.Fy(this … [truncated]
```

#### 357. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2136-L2137` → after: `L2136-L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2136-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2136-L2137) · [Before (L2136-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2136-L2137)

```diff
-           hideDist: null !== (ZJ = xJ.hideDist) && void 0 !== ZJ ? ZJ : 80,
-           movingHideDist: null !== (cJ = xJ.hideDist) && void 0 !== cJ ? cJ : 120,
+           hideDist: null !== (RX = iX.hideDist) && void 0 !== RX ? RX : 80,
+           movingHideDist: null !== (CX = iX.hideDist) && void 0 !== CX ? CX : 120,
```

#### 358. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2140` → after: `L2140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2140) · [Before (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2140)

```diff
-           Ch: "BloxdBlock" === PJ ? xJ.blockName : PJ
+           Gd: "BloxdBlock" === oX ? iX.blockName : oX
```

#### 359. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2145` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2145) · [Before (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2145)

```diff
-           this.meshRebuildQueued = !1, this.KC || this.updateHidingMeshMgr()
+           this.meshRebuildQueued = !1, this.vG || this.updateHidingMeshMgr()
```

#### 360. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2149` → after: `L2149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2149) · [Before (L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2149)

```diff
-         return (0, qc.j)({
+         return (0, QC.i)({
```

#### 361. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2157` → after: `L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2157) · [Before (L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2157)

```diff
-         let eJ = new Ic.b(0, 0, 0, 0);
+         let fX = new uC.d(0, 0, 0, 0);
```

#### 362. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2159-L2160` → after: `L2159-L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2159-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2159-L2160) · [Before (L2159-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2159-L2160)

```diff
-           const ZJ = (0, jc.X)(JJ);
-           eJ = new Ic.b(ZJ[0] / 255, ZJ[1] / 255, ZJ[2] / 255, .5)
+           const RX = (0, TC.hb)(XX);
+           fX = new uC.d(RX[0] / 255, RX[1] / 255, RX[2] / 255, .5)
```

#### 363. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2162-L2163` → after: `L2162-L2163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2162-L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2162-L2163) · [Before (L2162-L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2162-L2163)

```diff
-         const sJ = null !== (ZJ = null === (cJ = this.mS.aE.UZJ(this.eId)) || void 0 === cJ ? void 0 : cJ.FY) && void 0 !== ZJ ? ZJ : null;
-         null !== sJ && wc.b.Player.meshApi.updateMeshOverlayColour(sJ, eJ)
+         const aX = null !== (RX = null === (CX = this.Hh.PJ.MRX(this.eId)) || void 0 === CX ? void 0 : CX.Ay) && void 0 !== RX ? RX : null;
+         null !== aX && jC.c.Player.meshApi.updateMeshOverlayColour(aX, fX)
```

#### 364. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2168-L2169` → after: `L2168-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2168-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2168-L2169) · [Before (L2168-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2168-L2169)

```diff
-         const cJ = null === (ZJ = this.mS.aE.UZJ(this.eId)) || void 0 === ZJ ? void 0 : ZJ.FY;
-         "number" === typeof cJ && this.mS.Dh.ZY.setRenderingGroupId(cJ, JJ)
+         const CX = null === (RX = this.Hh.PJ.MRX(this.eId)) || void 0 === RX ? void 0 : RX.Ay;
+         "number" === typeof CX && this.Hh.Yd.Hx.setRenderingGroupId(CX, XX)
```

#### 365. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2172-L2173` → after: `L2172-L2173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2172-L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2172-L2173) · [Before (L2172-L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2172-L2173)

```diff
-         const ZJ = this.mS.aE.UZJ(this.eId);
-         ZJ && ("number" !== typeof ZJ.FY ? ZJ.mesh && "ParticleEmitter" !== this.meshKind && (0, vc.h)(ZJ.mesh, JJ) : wc.b.Player.meshApi.updateMeshOpacity(ZJ.FY, JJ))
+         const RX = this.Hh.PJ.MRX(this.eId);
+         RX && ("number" !== typeof RX.Ay ? RX.mesh && "ParticleEmitter" !== this.meshKind && (0, BC.g)(RX.mesh, XX) : jC.c.Player.meshApi.updateMeshOpacity(RX.Ay, XX))
```

#### 366. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2176` → after: `L2176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2176) · [Before (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2176)

```diff
-     var kc = cJ(40548);
+     var xC = CX(40580);
```

#### 367. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2179` → after: `L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2179) · [Before (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2179)

```diff
-         this.eId = ZJ, this.mS = void 0, this.schema = void 0, this.mS = JJ.mS
+         this.eId = RX, this.Hh = void 0, this.schema = void 0, this.Hh = XX.Hh
```

#### 368. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2182` → after: `L2182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2182) · [Before (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2182)

```diff
-         this.schema = JJ, this.mS.aE.add([JJ.x, JJ.y, JJ.z], .1, .1, null, null, !1, !1, this.eId), this.mS.aE.aY(this.eId, "smoothToServerPos"), kc.e.add(this.eId, this.copyOpts())
+         this.schema = XX, this.Hh.PJ.add([XX.x, XX.y, XX.z], .1, .1, null, null, !1, !1, this.eId), this.Hh.PJ.Uy(this.eId, "smoothToServerPos"), xC.e.add(this.eId, this.copyOpts())
```

#### 369. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2185` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2185) · [Before (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2185)

```diff
-         sc.g.includes(JJ) && kc.e.update(this.eId, this.copyOpts())
+         aC.i.includes(XX) && xC.e.update(this.eId, this.copyOpts())
```

#### 370. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2188` → after: `L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2188) · [Before (L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2188)

```diff
-         kc.e.remove(this.eId), this.mS.aE.deleteEntity(this.eId)
+         xC.e.remove(this.eId), this.Hh.PJ.deleteEntity(this.eId)
```

#### 371. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2207-L2216` → after: `L2207-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2207-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2207-L2216) · [Before (L2207-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2207-L2216)

```diff
-     var Mc = cJ(2376),
-       Yc = cJ(37909),
-       uc = cJ(7537),
-       Oc = cJ(39285),
-       Kc = cJ(2396),
-       lc = cJ(39639),
-       Nc = cJ(10422),
-       yc = cJ(39970),
-       Dc = cJ(39253),
-       Bc = cJ(1911);
+     var kC = CX(2443),
+       mC = CX(37854),
+       vC = CX(7402),
+       KC = CX(39294),
+       qC = CX(2458),
+       lC = CX(39680),
+       YC = CX(10307),
+       DC = CX(39988),
+       IC = CX(39257),
+       wC = CX(1961);
```

#### 372. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2221` → after: `L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2221) · [Before (L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2221)

```diff
-         this.seJ = JJ, this.mS = ZJ, this.setupBudgetMs = cJ, this.now = eJ, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new S … [truncated]
+         this.vCX = XX, this.Hh = RX, this.setupBudgetMs = CX, this.now = fX, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new S … [truncated]
```

#### 373. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2223` → after: `L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2223) · [Before (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2223)

```diff
-         }, this.xI = () => {
+         }, this.fW = () => {
```

#### 374. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2234` → after: `L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2234) · [Before (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2234)

```diff
-         this.setupEntityHandlers(), this.setupItemHandlers(), this.seJ.onStateChange(this.setUpPromoted), this.mS.on("beforeInputs", this.onFrame), this.mS.on("rh", this.xI)
+         this.setupEntityHandlers(), this.setupItemHandlers(), this.vCX.onStateChange(this.setUpPromoted), this.Hh.on("beforeInputs", this.onFrame), this.Hh.on("Id", this.fW)
```

#### 375. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2238` → after: `L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2238) · [Before (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2238)

```diff
-         if ((null === (ZJ = (0, Kc.c)().client.getMsgHandler()) || void 0 === ZJ ? void 0 : ZJ.seJ) !== this.seJ) return this.mS.off("beforeInputs", this.onFrame), this.mS.off("rh", this.xI), this.queuedSetups.clear(), void this.promotedSetups.clear();
+         if ((null === (RX = (0, qC.c)().client.getMsgHandler()) || void 0 === RX ? void 0 : RX.vCX) !== this.vCX) return this.Hh.off("beforeInputs", this.onFrame), this.Hh.off("Id", this.fW), this.queuedSetups.clear(), void this.promotedSetups.clear();
```

#### 376. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2240` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2240) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2240)

```diff
-           for (ac().copy(mc, this.mS.aE.vI(this.mS.Yk)); this.setupBudgetLeftMs > 0;) {
+           for (pC().copy(sC, this.Hh.PJ.iW(this.Hh.kF)); this.setupBudgetLeftMs > 0;) {
```

#### 377. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2260` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2260) · [Before (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2260)

```diff
-         const cJ = this.mS.Vk;
+         const CX = this.Hh.JF;
```

#### 378. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2263` → after: `L2263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2263) · [Before (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2263)

```diff
-         return !(!eJ || eJ.ridingVehicleEId !== ZJ && eJ.followingEId !== ZJ) || (fc(JJ.type) === Cc.d || (0, Kc.c)().getFollowingEntities(ZJ).length > 0)
+         return !(!fX || fX.ridingVehicleEId !== RX && fX.followingEId !== RX) || (OC(XX.type) === GC.b || (0, qC.c)().getFollowingEntities(RX).length > 0)
```

#### 379. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2277-L2279` → after: `L2277-L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2277-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2277-L2279) · [Before (L2277-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2277-L2279)

```diff
-         this.roomStateCallbacks.entities.qE(((JJ, ZJ) => {
-           this.mS.Vk ? this.setUpOrQueue(JJ, ZJ) : this.deferEntitySetupUntilInitInfo(JJ, ZJ)
-         })), this.roomStateCallbacks.entities.wG(((JJ, ZJ) => {
+         this.roomStateCallbacks.entities.dJ(((XX, RX) => {
+           this.Hh.JF ? this.setUpOrQueue(XX, RX) : this.deferEntitySetupUntilInitInfo(XX, RX)
+         })), this.roomStateCallbacks.entities.hU(((XX, RX) => {
```

#### 380. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2285` → after: `L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2285) · [Before (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2285)

```diff
-         const cJ = TZ.j.Fq("initInfoReceived", (() => {
+         const CX = tR.j.eT("initInfoReceived", (() => {
```

#### 381. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2289-L2290` → after: `L2289-L2290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2289-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2289-L2290) · [Before (L2289-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2289-L2290)

```diff
-           this.deferredSetups.get(ZJ) === cJ && (TZ.j.unsubscribe(cJ), this.deferredSetups.delete(ZJ)), (0, Kc.c)().updatePositionAndPhysics(this.mS.Yk, {
-             type: uc.o.DEFAULT,
+           this.deferredSetups.get(RX) === CX && (tR.j.unsubscribe(CX), this.deferredSetups.delete(RX)), (0, qC.c)().updatePositionAndPhysics(this.Hh.kF, {
+             type: vC.p.DEFAULT,
```

#### 382. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2292-L2294` → after: `L2292-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2292-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2292-L2294) · [Before (L2292-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2292-L2294)

```diff
-           }, !0), (0, Kc.c)().takeHeldPlayerBodySize(this.mS.Yk);
-           const JJ = this.mS.aE.YZJ(this.mS.Yk);
-           JJ && (JJ.movementType = uc.k.NORMAL)
+           }, !0), (0, qC.c)().takeHeldPlayerBodySize(this.Hh.kF);
+           const XX = this.Hh.PJ.bRX(this.Hh.kF);
+           XX && (XX.movementType = vC.o.NORMAL)
```

#### 383. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2298-L2299` → after: `L2298-L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2298-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2298-L2299) · [Before (L2298-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2298-L2299)

```diff
-         const cJ = ZJ === this.mS.Vk;
-         if (cJ)(0, Kc.c)().client.BX(this.mS.Yk, null, null);
+         const CX = RX === this.Hh.JF;
+         if (CX)(0, qC.c)().client.pI(this.Hh.kF, null, null);
```

#### 384. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2309-L2310` → after: `L2309-L2310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2309-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2309-L2310) · [Before (L2309-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2309-L2310)

```diff
-             const eJ = cJ.length > 80 ? `${cJ.slice(0,80)}...` : cJ,
-               sJ = `No client handler for entity type ${JSON.stringify(eJ)}, so entity ${ZJ} is not set up`;
+             const fX = CX.length > 80 ? `${CX.slice(0,80)}...` : CX,
+               aX = `No client handler for entity type ${JSON.stringify(fX)}, so entity ${RX} is not set up`;
```

#### 385. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2313` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2313) · [Before (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2313)

```diff
-           (0, Kc.c)().client.BX(ZJ, JJ, new eJ((0, Kc.c)(), ZJ, cJ))
+           (0, qC.c)().client.pI(RX, XX, new fX((0, qC.c)(), RX, CX))
```

#### 386. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2322` → after: `L2322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2322) · [Before (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2322)

```diff
-         sJ.qE(((cJ, sJ) => {
+         aX.dJ(((CX, aX) => {
```

#### 387. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2338` → after: `L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2338) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2338)

```diff
-         })), sJ.wG(((cJ, sJ) => {
+         })), aX.hU(((CX, aX) => {
```

#### 388. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2361` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2361) · [Before (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2361)

```diff
-         for (const cJ of null !== (ZJ = this.detachers.get(JJ)) && void 0 !== ZJ ? ZJ : []) {
+         for (const CX of null !== (RX = this.detachers.get(XX)) && void 0 !== RX ? RX : []) {
```

#### 389. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2374` → after: `L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2374) · [Before (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2374)

```diff
-             const ZJ = this.mS.aE.ecJ((0, Yc.d)(JJ));
+             const RX = this.Hh.PJ.mRX((0, mC.e)(XX));
```

#### 390. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2413` → after: `L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2413) · [Before (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2413)

```diff
-         (0, wc.t)(JJ, sJ, null !== (cJ = null === nJ || void 0 === nJ ? void 0 : nJ.itemName) && void 0 !== cJ ? cJ : null, null !== (eJ = null === nJ || void 0 === nJ ? void 0 : nJ.enchantmentTier) && void 0 !== eJ ? eJ : null)
+         (0, jC.y)(XX, aX, null !== (CX = null === nX || void 0 === nX ? void 0 : nX.itemName) && void 0 !== CX ? CX : null, null !== (fX = null === nX || void 0 === nX ? void 0 : nX.enchantmentTier) && void 0 !== fX ? fX : null)
```

#### 391. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2416-L2419` → after: `L2416-L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2416-L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2416-L2419) · [Before (L2416-L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2416-L2419)

```diff
-         const eJ = (0, Yc.d)(JJ),
-           sJ = eJ === this.mS.Yk;
-         if (this.mS.aE.vY(eJ, this.mS.aE.names.pE), cJ) this.mS.aE.vY(eJ, "smoothToServerPos"), this.mS.aE.aY(eJ, this.mS.aE.names.pE, {
-           kC: (0, Yc.d)(cJ),
+         const fX = (0, mC.e)(XX),
+           aX = fX === this.Hh.kF;
+         if (this.Hh.PJ.Fy(fX, this.Hh.PJ.names.LJ), CX) this.Hh.PJ.Fy(fX, "smoothToServerPos"), this.Hh.PJ.Uy(fX, this.Hh.PJ.names.LJ, {
+           UG: (0, mC.e)(CX),
```

#### 392. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2421-L2423` → after: `L2421-L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2421-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2421-L2423) · [Before (L2421-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2421-L2423)

```diff
-           OcJ: ZJ.shouldMatchFollowingEntityRotation,
-           ycJ: !0,
-           DcJ: (JJ, eJ) => {
+           TCX: RX.shouldMatchFollowingEntityRotation,
+           zCX: !0,
+           WCX: (XX, fX) => {
```

#### 393. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2425` → after: `L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2425) · [Before (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2425)

```diff
-               const ZJ = (0, Yc.d)(cJ),
+               const RX = (0, mC.e)(CX),
```

#### 394. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2427` → after: `L2427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2427) · [Before (L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2427)

```diff
-               ac().Hg(JJ, JJ, ac().ZERO, sJ)
+               pC().ee(XX, XX, pC().ZERO, aX)
```

#### 395. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2432-L2434` → after: `L2432-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2432-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2432-L2434) · [Before (L2432-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2432-L2434)

```diff
-           this.mS.aE.wZJ(eJ, "smoothToServerPos") || this.mS.aE.aY(eJ, "smoothToServerPos");
-           const JJ = this.mS.aE.getState(eJ, "smoothToServerPos"),
-             ZJ = this.mS.aE.WU(eJ).position;
+           this.Hh.PJ.RRX(fX, "smoothToServerPos") || this.Hh.PJ.Uy(fX, "smoothToServerPos");
+           const XX = this.Hh.PJ.getState(fX, "smoothToServerPos"),
+             RX = this.Hh.PJ.xI(fX).position;
```

#### 396. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2441-L2443` → after: `L2441-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2441-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2441-L2443) · [Before (L2441-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2441-L2443)

```diff
-           const JJ = this.mS.aE.getState(sJ, "meshRotation"),
-             ZJ = this.mS.aE.ucJ(sJ);
-           JJ && ZJ.OcJ && (JJ.serverSetRotation[eJ] = cJ)
+           const XX = this.Hh.PJ.getState(aX, "meshRotation"),
+             RX = this.Hh.PJ.QCX(aX);
+           XX && RX.TCX && (XX.serverSetRotation[fX] = CX)
```

#### 397. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2447-L2448` → after: `L2447-L2448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2447-L2448) · [Before (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2447-L2448)

```diff
-         const cJ = (0, Yc.d)(JJ);
-         if (TZ.j.ph(`entityScale|${cJ}`, ZJ), cJ === this.mS.Yk) {
+         const CX = (0, mC.e)(XX);
+         if (tR.j.ed(`entityScale|${CX}`, RX), CX === this.Hh.kF) {
```

#### 398. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2451-L2453` → after: `L2451-L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2451-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2451-L2453) · [Before (L2451-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2451-L2453)

```diff
-           const JJ = this.mS.aE.YZJ(this.mS.Yk),
-             ZJ = null !== (eJ = null === JJ || void 0 === JJ ? void 0 : JJ.physicsState) && void 0 !== eJ ? eJ : {
-               type: uc.o.DEFAULT,
+           const XX = this.Hh.PJ.bRX(this.Hh.kF),
+             RX = null !== (fX = null === XX || void 0 === XX ? void 0 : XX.physicsState) && void 0 !== fX ? fX : {
+               type: vC.p.DEFAULT,
```

#### 399. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2456` → after: `L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2456) · [Before (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2456)

```diff
-           return void(0, Kc.c)().updatePositionAndPhysics(this.mS.Yk, ZJ, !1)
+           return void(0, qC.c)().updatePositionAndPhysics(this.Hh.kF, RX, !1)
```

#### 400. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2464` → after: `L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2464) · [Before (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2464)

```diff
-         this.mS.aE.McJ(cJ, nJ, WJ, nJ)
+         this.Hh.PJ.eCX(CX, nX, AX, nX)
```

#### 401. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2467` → after: `L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2467) · [Before (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2467)

```diff
-         const cJ = this.mS.aE.getState(JJ, "meshRotation");
+         const CX = this.Hh.PJ.getState(XX, "meshRotation");
```

#### 402. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2470-L2472` → after: `L2470-L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2470-L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2470-L2472) · [Before (L2470-L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2470-L2472)

```diff
-           const JJ = this.mS.aE.getState(eJ, "meshRotation"),
-             cJ = this.mS.aE.ucJ(eJ);
-           JJ && cJ.OcJ && (JJ.baseRenderRotation[1] = ZJ)
+           const XX = this.Hh.PJ.getState(fX, "meshRotation"),
+             CX = this.Hh.PJ.QCX(fX);
+           XX && CX.TCX && (XX.baseRenderRotation[1] = RX)
```

#### 403. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2476` → after: `L2476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2476) · [Before (L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2476)

```diff
-         const cJ = this.mS.aE.ucJ((0, Yc.d)(JJ));
+         const CX = this.Hh.PJ.QCX((0, mC.e)(XX));
```

#### 404. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2483-L2484` → after: `L2483-L2484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2483-L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2483-L2484) · [Before (L2483-L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2483-L2484)

```diff
-         const cJ = this.mS.aE.ucJ((0, Yc.d)(JJ));
-         cJ && (cJ.OcJ = null === ZJ || void 0 === ZJ || ZJ)
+         const CX = this.Hh.PJ.QCX((0, mC.e)(XX));
+         CX && (CX.TCX = null === RX || void 0 === RX || RX)
```

#### 405. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2487-L2488` → after: `L2487-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2487-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2487-L2488) · [Before (L2487-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2487-L2488)

```diff
-         if (this.mS.aE.wZJ(JJ, "smoothToServerPos")) {
-           const eJ = this.mS.aE.getState(JJ, "smoothToServerPos");
+         if (this.Hh.PJ.RRX(XX, "smoothToServerPos")) {
+           const fX = this.Hh.PJ.getState(XX, "smoothToServerPos");
```

#### 406. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2493-L2494` → after: `L2493-L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2493-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2493-L2494) · [Before (L2493-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2493-L2494)

```diff
-         this.roomStateCallbacks.items.qE(((JJ, ZJ) => {
-           this.allItems[ZJ] = JJ, (0, Oc.k)(this.mS, ZJ, [JJ.x, JJ.y, JJ.z], JJ.id, {
+         this.roomStateCallbacks.items.dJ(((XX, RX) => {
+           this.allItems[RX] = XX, (0, KC.k)(this.Hh, RX, [XX.x, XX.y, XX.z], XX.id, {
```

#### 407. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2497` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2497) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2497)

```diff
-             bs: (0, oZ.d)(this.mS).cantPickUpItem(ZJ),
+             Qa: (0, rR.c)(this.Hh).cantPickUpItem(RX),
```

#### 408. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2505-L2506` → after: `L2505-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2505-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2505-L2506) · [Before (L2505-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2505-L2506)

```diff
-         })), this.roomStateCallbacks.items.wG(((JJ, ZJ) => {
-           delete this.allItems[ZJ], this.detach(ZJ), (0, Kc.c)().client.itemDropPrediction.onServerItemRemoved(ZJ), this.mS.aE.wZJ(ZJ, this.mS.aE.names.itemState) && this.mS.aE.deleteEntity(ZJ), (0, oZ.d)(this.mS).disposeEntity(ZJ)
+         })), this.roomStateCallbacks.items.hU(((XX, RX) => {
+           delete this.allItems[RX], this.detach(RX), (0, qC.c)().client.itemDropPrediction.onServerItemRemoved(RX), this.Hh.PJ.RRX(RX, this.Hh.PJ.names.itemState) && this.Hh.PJ.deleteEntity(RX), (0, rR.c)(this.Hh).disposeEntity(RX)
```

#### 409. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2511-L2512` → after: `L2511-L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2511-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2511-L2512) · [Before (L2511-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2511-L2512)

```diff
-           if (this.mS.aE.wZJ(JJ, "itemState")) {
-             const eJ = this.mS.aE.getState(JJ, "smoothToServerPos");
+           if (this.Hh.PJ.RRX(XX, "itemState")) {
+             const fX = this.Hh.PJ.getState(XX, "smoothToServerPos");
```

#### 410. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2517-L2518` → after: `L2517-L2518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2517-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2517-L2518) · [Before (L2517-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2517-L2518)

```diff
-         if (!this.mS.aE.wZJ(JJ, "itemState")) return;
-         const eJ = this.mS.aE.getState(JJ, "itemState");
+         if (!this.Hh.PJ.RRX(XX, "itemState")) return;
+         const fX = this.Hh.PJ.getState(XX, "itemState");
```

#### 411. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2522-L2523` → after: `L2522-L2523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2522-L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2522-L2523) · [Before (L2522-L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2522-L2523)

```diff
-         if (!this.KC) {
-           this.KC = !0, this.mS.off("beforeInputs", this.onFrame), this.mS.off("rh", this.xI), this.queuedSetups.clear(), this.promotedSetups.clear();
+         if (!this.vG) {
+           this.vG = !0, this.Hh.off("beforeInputs", this.onFrame), this.Hh.off("Id", this.fW), this.queuedSetups.clear(), this.promotedSetups.clear();
```

#### 412. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2525-L2526` → after: `L2525-L2526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2525-L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2525-L2526) · [Before (L2525-L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2525-L2526)

```diff
-           this.deferredSetups.clear(), this.mS.aE.vY(this.mS.Yk, this.mS.aE.names.pE);
-           for (const JJ in this.allItems) this.mS.aE.deleteEntity(JJ), delete this.allItems[JJ];
+           this.deferredSetups.clear(), this.Hh.PJ.Fy(this.Hh.kF, this.Hh.PJ.names.LJ);
+           for (const XX in this.allItems) this.Hh.PJ.deleteEntity(XX), delete this.allItems[XX];
```

#### 413. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2528` → after: `L2528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2528) · [Before (L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2528)

```diff
-           (0, oZ.d)(this.mS).clear();
+           (0, rR.c)(this.Hh).clear();
```

#### 414. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2538` → after: `L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2538) · [Before (L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2538)

```diff
-         cJ = -1 === ZJ ? JJ : JJ.slice(0, ZJ),
+         CX = -1 === RX ? XX : XX.slice(0, RX),
```

#### 415. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2552) · [Before (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2552)

```diff
-         ...Object.fromEntries(sc.i.map((JJ => {
+         ...Object.fromEntries(aC.l.map((XX => {
```

#### 416. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2554-L2555` → after: `L2554-L2555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2554-L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2554-L2555) · [Before (L2554-L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2554-L2555)

```diff
-             Ch: ZJ
-           } = (0, lc.c)(JJ);
+             Gd: RX
+           } = (0, lC.e)(XX);
```

#### 417. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2558-L2721` → after: `L2558-L2721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2558-L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2558-L2721) · [Before (L2558-L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2558-L2721)

```diff
-         Pebble: Cc.d,
-         Snowball: Cc.d,
-         "Snowball Launcher": Cc.d,
-         "Reinforced Pebble": Cc.d,
-         Bullet: Cc.d,
-         "Reinforced Ball": Cc.d,
-         Ball: Cc.d,
-         Mango: Cc.d,
-         "Moonstone Orb": Cc.d,
-         ...Object.fromEntries(ec.x.map((JJ => [(0, jc.lc)(JJ), Cc.d]))),
-         Arrow: Cc.d,
-         "Arrow of Speed": Cc.d,
-         "Arrow of Poison": Cc.d,
-         "Arrow of Slowness": Cc.d,
-         "Arrow of Weakness": Cc.d,
-         "Arrow of Knockback": Cc.d,
- ... (148 more removed lines; see GitHub link above)
+         Pebble: GC.b,
+         Snowball: GC.b,
+         "Snowball Launcher": GC.b,
+         "Reinforced Pebble": GC.b,
+         Bullet: GC.b,
+         "Reinforced Ball": GC.b,
+         Ball: GC.b,
+         Mango: GC.b,
+         "Moonstone Orb": GC.b,
+         ...Object.fromEntries(fC.s.map((XX => [(0, TC.pc)(XX), GC.b]))),
+         Arrow: GC.b,
+         "Arrow of Speed": GC.b,
+         "Arrow of Poison": GC.b,
+         "Arrow of Slowness": GC.b,
+         "Arrow of Weakness": GC.b,
+         "Arrow of Knockback": GC.b,
+ ... (148 more added lines; see GitHub link above)
```

#### 418. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2727` → after: `L2727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2727) · [Before (L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2727)

```diff
-   40590: (JJ, ZJ, cJ) => {
+   40621: (XX, RX, CX) => {
```

#### 419. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2729-L2730` → after: `L2729-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2729-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2729-L2730) · [Before (L2729-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2729-L2730)

```diff
-       e: () => nJ,
-       i: () => WJ
+       d: () => nX,
+       f: () => AX
```

#### 420. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2732-L2733` → after: `L2732-L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2732-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2732-L2733) · [Before (L2732-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2732-L2733)

```diff
-     var eJ = cJ(640),
-       sJ = cJ(39228);
+     var fX = CX(685),
+       aX = CX(39221);
```

#### 421. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2741-L2743` → after: `L2741-L2743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2741-L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2741-L2743) · [Before (L2741-L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2741-L2743)

```diff
-         const nJ = (0, eJ.Q)(JJ),
-           WJ = (0, eJ.Q)(ZJ),
-           PJ = (0, eJ.Q)(cJ),
+         const nX = (0, fX.N)(XX),
+           AX = (0, fX.N)(RX),
+           oX = (0, fX.N)(CX),
```

#### 422. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2746` → after: `L2746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2746) · [Before (L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2746)

```diff
-           this.lastChunkX = nJ, this.lastChunkY = WJ, this.lastChunkZ = PJ, this.lastChunkId = (0, sJ.c)(nJ, WJ, PJ), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, xJ);
+           this.lastChunkX = nX, this.lastChunkY = AX, this.lastChunkZ = oX, this.lastChunkId = (0, aX.e)(nX, AX, oX), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, iX);
```

#### 423. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2760` → after: `L2760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2760) · [Before (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2760)

```diff
-   40651: (JJ, ZJ, cJ) => {
+   40681: (XX, RX, CX) => {
```

#### 424. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2763-L2765` → after: `L2764-L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2764-L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2764-L2765) · [Before (L2763-L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2763-L2765)

```diff
-       i: () => yZ,
-       k: () => kZ,
-       l: () => DZ
+       f: () => FR,
+       h: () => DR
```

#### 425. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2767-L2786` → after: `L2767-L2786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2767-L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2767-L2786) · [Before (L2767-L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2767-L2786)

```diff
-     var eJ = cJ(2376),
-       sJ = cJ(10069),
-       nJ = cJ(38213),
-       WJ = cJ(38219),
-       PJ = cJ(1515),
-       xJ = cJ(37883),
-       FJ = cJ(40548),
-       iJ = cJ(40537),
-       hJ = cJ(2498),
-       SJ = cJ(39378),
-       RJ = cJ(40659),
-       CJ = cJ(1266),
-       tJ = cJ(365),
-       gJ = cJ(18),
-       pJ = cJ(2113),
-       qJ = cJ(80),
- ... (4 more removed lines; see GitHub link above)
+     var fX = CX(2443),
+       aX = CX(9951),
+       nX = CX(38172),
+       AX = CX(38176),
+       oX = CX(1573),
+       iX = CX(37837),
+       LX = CX(40580),
+       cX = CX(40567),
+       dX = CX(2554),
+       hX = CX(39373),
+       PX = CX(40689),
+       GX = CX(1329),
+       NX = CX(381),
+       eX = CX(27),
+       bX = CX(2165),
+       QX = CX(104),
+ ... (4 more added lines; see GitHub link above)
```

#### 426. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2789` → after: `L2789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2789) · [Before (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2789)

```diff
-         this.storeForMs = JJ, this.clicks = new LJ.d
+         this.storeForMs = XX, this.clicks = new SX.b
```

#### 427. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2815` → after: `L2815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2815) · [Before (L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2815)

```diff
-         this.storeForMs = JJ, this.clickDownDurations = new LJ.d
+         this.storeForMs = XX, this.clickDownDurations = new SX.b
```

#### 428. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2831` → after: `L2831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2831) · [Before (L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2831)

```diff
-         })), `${ZJ}:${cJ}`
+         })), `${RX}:${CX}`
```

#### 429. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2834-L2863` → after: `L2834-L2863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2834-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2834-L2863) · [Before (L2834-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2834-L2863)

```diff
-     var EJ = cJ(38062),
-       HJ = cJ(40661),
-       aJ = cJ(16),
-       vJ = cJ(2396),
-       zJ = cJ(1385),
-       QJ = cJ(3471),
-       VJ = cJ(5231),
-       GJ = cJ(119),
-       kJ = cJ(39644),
-       dJ = cJ(39874),
-       MJ = cJ(640),
-       YJ = cJ(38053),
-       uJ = cJ(7),
-       OJ = cJ(5835),
-       KJ = cJ(1247),
-       lJ = cJ(186),
- ... (14 more removed lines; see GitHub link above)
+     var ZX = CX(38018),
+       JX = CX(40694),
+       pX = CX(23),
+       BX = CX(2458),
+       VX = CX(1459),
+       MX = CX(3453),
+       UX = CX(5126),
+       FX = CX(148),
+       xX = CX(39688),
+       yX = CX(39894),
+       kX = CX(685),
+       mX = CX(38012),
+       vX = CX(15),
+       KX = CX(5691),
+       qX = CX(1314),
+       lX = CX(210),
+ ... (14 more added lines; see GitHub link above)
```

#### 430. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2881` → after: `L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2881) · [Before (L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2881)

```diff
-         IJ.C.has(JJ) ? ZJ(JJ, cJ) : ZJ(JJ, (ZJ => {
+         uX.F.has(XX) ? RX(XX, CX) : RX(XX, (RX => {
```

#### 431. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2895` → after: `L2895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2895) · [Before (L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2895)

```diff
-     pJ.b.subscribe("_ignoreBasicBoards", (JJ => {
+     bX.d.subscribe("_ignoreBasicBoards", (XX => {
```

#### 432. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2904` → after: `L2904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2904) · [Before (L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2904)

```diff
-     const aZ = ["b", 0, 1, "h", "c", "a", 9, 101, "e", 106, 4, 8, 255, "length", "d", "undefined", void 0, 208, 221, 28, 63, 6, "fromCodePoint", 7, 12, "push", 245, 3, 84, 55, 91, 35, 8191, 88, 13, 14, "g", "f", 79, 151, 174, 83, 159, 169, 2, 168, 157, 244, 173, "i", 48, 5, 132,  … [truncated]
+     const pR = [1, 146, 0, "h", 20, "i", 7, "e", "f", 128, 8, 255, "length", 2, 3, "a", 26, "undefined", void 0, 4, "c", 65, 92, 63, 6, "fromCodePoint", 12, "push", "b", 100, 209, 91, 8191, 88, 13, 14, 1023, 107, 65536, "d", 10, 55296, 56320, 207, 9, 77, 105, 31, 15, 18, 225, 163 … [truncated]
```

#### 433. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2907-L2910` → after: `L2907-L2910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2907-L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2907-L2910) · [Before (L2907-L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2907-L2910)

```diff
-       return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = function(...JJ) {
-         for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[5]] = 'm48]uZrRo!$Xvl[q/%OID#&1y=.h<A9es0B2PQ+c;Ci?gG`3~7ndN>@(|{a5MWHVkU}^*zxF_",YLjpSw)fE:TKtJb6', JJ[aZ[0]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[4]] = JJ[aZ[0]].length, JJ[aZ[10]] = [], JJ[aZ[8]] = aZ[1], JJ[-aZ[9]] = aZ[1], JJ[-aZ[7]] = -a … [truncated]
-           if (JJ[aZ[6]] = JJ[aZ[5]].indexOf(JJ[aZ[0]][JJ[aZ[3]]]), JJ[aZ[6]] !== -aZ[2])
-             if (JJ[-aZ[7]] < aZ[1]) JJ[-aZ[7]] = JJ[aZ[6]];
+       return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = function(...XX) {
+         for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = 'ACh.17DL!l`0Xf_?5~@"i3pzteymn<V,Pa&IQ6%H9K]:#2gG*ENb}x=8^J(O>wSWqYc|RBd4$U+To)/FkMv[r{uZsj;', XX[pR[1]] = "" + (XX[pR[2]] || ""), XX[pR[4]] = XX[pR[1]].length, XX[-pR[9]] = [], XX[pR[7]] = pR[2], XX[pR[8]] = pR[2], XX[pR[6]] = -pR[ … [truncated]
+           if (XX[pR[5]] = XX[pR[0]].indexOf(XX[pR[1]][XX[pR[3]]]), XX[pR[5]] !== -pR[0])
+             if (XX[pR[6]] < pR[2]) XX[pR[6]] = XX[pR[5]];
```

#### 434. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2912` → after: `L2912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2912) · [Before (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2912)

```diff
-               GZ(JJ[-aZ[7]] += JJ[aZ[6]] * aZ[30], JJ[aZ[8]] |= JJ[-aZ[7]] << JJ[-aZ[9]], JJ[-aZ[9]] += (JJ[-aZ[7]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
+               UR(XX[pR[6]] += XX[pR[5]] * pR[31], XX[pR[7]] |= XX[pR[6]] << XX[pR[8]], XX[pR[8]] += (XX[pR[6]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
```

#### 435. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2914-L2922` → after: `L2914-L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2914-L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2914-L2918) · [Before (L2914-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2914-L2922)

```diff
-                 GZ(JJ[aZ[10]].push(JJ[aZ[8]] & aZ[12]), JJ[aZ[8]] >>= aZ[11], JJ[-aZ[9]] -= aZ[11])
-               } while (JJ[-aZ[9]] > aZ[23]);
-               JJ[-aZ[7]] = -aZ[2]
-             } return JJ[-aZ[7]] > -aZ[2] && JJ[aZ[10]].push((JJ[aZ[8]] | JJ[-aZ[7]] << JJ[-aZ[9]]) & aZ[12]), zZ(JJ[aZ[10]])
-       }(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
-     }
- 
-     function zZ(...JJ) {
-       return JJ[aZ[13]] = aZ[2], typeof wZ !== aZ[15] && wZ ? (new wZ).decode(new LZ(JJ[aZ[1]])) : typeof AZ !== aZ[15] && AZ ? AZ.from(JJ[aZ[1]]).toString("utf-8") : HZ(JJ[aZ[1]])
+                 UR(XX[-pR[9]].push(XX[pR[7]] & pR[11]), XX[pR[7]] >>= pR[10], XX[pR[8]] -= pR[10])
+               } while (XX[pR[8]] > pR[6]);
+               XX[pR[6]] = -pR[0]
+             } return XX[pR[6]] > -pR[0] && XX[-pR[9]].push((XX[pR[7]] | XX[pR[6]] << XX[pR[8]]) & pR[11]), VR(XX[-pR[9]])
+       }(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
```

#### 436. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2926-L2939` → after: `L2922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2922) · [Before (L2926-L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2926-L2939)

```diff
-       if (JJ[aZ[13]] = aZ[27], JJ[aZ[1]] === function(...JJ) {
-           return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = function(...JJ) {
-             for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = '$POHkDtKdZYWAejT;]BI.n7*i{f6yN`=/>#gx&z|V1h<~cq)+%a5!?E4SobXv8l:w,@"J2L^MrG_3pCs9F0m(RuU[}Q', JJ[aZ[28]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[4]] = JJ[aZ[28]].length, JJ[aZ[14]] = [], JJ[aZ[8]] = aZ[1], JJ[aZ[31]] = aZ[1], JJ[aZ[29] … [truncated]
-               if (JJ[aZ[6]] = JJ[aZ[2]].indexOf(JJ[aZ[28]][JJ[aZ[11]]]), JJ[aZ[6]] !== -aZ[2])
-                 if (JJ[aZ[29]] < aZ[1]) JJ[aZ[29]] = JJ[aZ[6]];
-                 else {
-                   GZ(JJ[aZ[29]] += JJ[aZ[6]] * aZ[30], JJ[aZ[8]] |= JJ[aZ[29]] << JJ[aZ[31]], JJ[aZ[31]] += (JJ[aZ[29]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
-                   do {
-                     GZ(JJ[aZ[14]].push(JJ[aZ[8]] & aZ[12]), JJ[aZ[8]] >>= aZ[11], JJ[aZ[31]] -= aZ[11])
-                   } while (JJ[aZ[31]] > aZ[23]);
-                   JJ[aZ[29]] = -aZ[2]
-                 } return JJ[aZ[29]] > -aZ[2] && JJ[aZ[14]].push((JJ[aZ[8]] | JJ[aZ[29]] << JJ[aZ[31]]) & aZ[12]), zZ(JJ[aZ[14]])
-           }(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
-         }(aZ[58]) + aZ[69]) return JJ[aZ[2]] + JJ[aZ[44]]
+       return XX[pR[12]] = pR[0], typeof jR !== pR[17] && jR ? (new jR).decode(new SR(XX[pR[2]])) : typeof zR !== pR[17] && zR ? zR.from(XX[pR[2]]).toString("utf-8") : JR(XX[pR[2]])
```

#### 437. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2950` → after: `L2933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2933) · [Before (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2950)

```diff
-         return JJ.aE.EcJ(JJ.Yk)
+         return XX.PJ.ACX(XX.kF)
```

#### 438. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2961` → after: `L2944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2944) · [Before (L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2961)

```diff
-             return void(cJ || null !== (WJ = (0, vJ.c)().client) && void 0 !== WJ && WJ.isReplayMode() || (JJ.aE.QcJ()[eJ] = !1))
+             return void(CX || null !== (AX = (0, BX.c)().client) && void 0 !== AX && AX.isReplayMode() || (XX.PJ.dCX()[fX] = !1))
```

#### 439. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2964` → after: `L2947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2947) · [Before (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2964)

```diff
-           JJ.aE.QcJ()[eJ] = cJ
+           XX.PJ.dCX()[fX] = CX
```

#### 440. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2970-L2971` → after: `L2953-L2954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2953-L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2953-L2954) · [Before (L2970-L2971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2970-L2971)

```diff
-         if (!JJ.Iw.canCrouch) return;
-         const ZJ = JJ.aE.QcJ();
+         if (!XX.UW.canCrouch) return;
+         const RX = XX.PJ.dCX();
```

#### 441. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2981` → after: `L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2964) · [Before (L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2981)

```diff
-       for (const eJ of IJ.m) JJ.inputs.down.on(eJ, (JJ => {
+       for (const fX of uX.o) XX.inputs.down.on(fX, (XX => {
```

#### 442. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2993` → after: `L2976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2976) · [Before (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2993)

```diff
-         (0, EJ.c)() || null === (JJ = (0, vJ.c)().client) || void 0 === JJ || null === (ZJ = JJ.gameRecorder) || void 0 === ZJ || ZJ.saveClip()
+         (0, ZX.d)() || null === (XX = (0, BX.c)().client) || void 0 === XX || null === (RX = XX.gameRecorder) || void 0 === RX || RX.saveClip()
```

#### 443. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2995` → after: `L2978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2978) · [Before (L2995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2995)

```diff
-       for (const eJ of IJ.C) JJ.inputs.down.on(eJ, (() => {
+       for (const fX of uX.F) XX.inputs.down.on(fX, (() => {
```

#### 444. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2997-L2998` → after: `L2980-L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2980-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2980-L2981) · [Before (L2997-L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L2997-L2998)

```diff
-         if ((0, HJ.c)()) return;
-         if ("replayViewerOpen" === eJ) return void gJ.j.ph("replayViewer|requested", "toggle");
+         if ((0, JX.d)()) return;
+         if ("replayViewerOpen" === fX) return void eX.j.ed("replayViewer|requested", "toggle");
```

#### 445. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3000` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2983) · [Before (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3000)

```diff
-         ((0, EJ.c)() || null !== ZJ && void 0 !== ZJ && ZJ.isReplayMode()) && (null === ZJ || void 0 === ZJ || ZJ.handleAction(eJ))
+         ((0, ZX.d)() || null !== RX && void 0 !== RX && RX.isReplayMode()) && (null === RX || void 0 === RX || RX.handleAction(fX))
```

#### 446. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3016` → after: `L2999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L2999) · [Before (L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3016)

```diff
-           cJ && DZ(CJ.b.TouchDownFirePrimary), JJ ? OJ() : ((0, dJ.i)(), ZJ().qeJ()), cJ || DZ(CJ.b.DownFirePrimary), yZ(!0), PJ.click();
+           CX && DR(GX.c.TouchDownFirePrimary), XX ? KX() : ((0, yX.g)(), RX().rCX()), CX || DR(GX.c.DownFirePrimary), YR(!0), oX.click();
```

#### 447. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3027` → after: `L3010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3010) · [Before (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3027)

```diff
-             }(0, eJ.sendColyMessage)(hJ.Fk, JJ)
+             }(0, fX.sendColyMessage)(dX.Mj, XX)
```

#### 448. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3030` → after: `L3013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3013) · [Before (L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3030)

```diff
-         VJ = new yJ.b,
+         UX = new DX.d,
```

#### 449. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3032` → after: `L3015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3015) · [Before (L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3032)

```diff
-           yJ.b.stopRunning();
+           DX.d.stopRunning();
```

#### 450. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3034` → after: `L3017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3017) · [Before (L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3034)

```diff
-           SJ.registerClickDownDuration(JJ), ZJ().teJ(), DZ(CJ.b.UpFirePrimary), yZ(!1);
+           hX.registerClickDownDuration(XX), RX().gCX(), DR(GX.c.UpFirePrimary), YR(!1);
```

#### 451. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3036` → after: `L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3019) · [Before (L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3036)

```diff
-           (0, eJ.sendColyMessage)(hJ.eh, cJ)
+           (0, fX.sendColyMessage)(dX.mg, CX)
```

#### 452. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3045` → after: `L3028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3028) · [Before (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3045)

```diff
-           ZJ().ZiJ(), DZ(CJ.b.DownFireSecondary), yZ(!0), JJ.PZJ && !JJ.PZJ.position && (0, iJ.h)()
+           RX().gLX(), DR(GX.c.DownFireSecondary), YR(!0), XX.qXX && !XX.qXX.position && (0, cX.k)()
```

#### 453. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3048` → after: `L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3031) · [Before (L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3048)

```diff
-           ZJ().CeJ(), DZ(CJ.b.UpFireSecondary), yZ(!1)
+           RX().OCX(), DR(GX.c.UpFireSecondary), YR(!1)
```

#### 454. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3056` → after: `L3039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3039) · [Before (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3056)

```diff
-       const OJ = () => ZJ().siJ();
+       const KX = () => RX().rLX();
```

#### 455. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3061` → after: `L3044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3044) · [Before (L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3061)

```diff
-           (0, eJ.sendColyMessage)(hJ.ci, JJ, !0)
+           (0, fX.sendColyMessage)(dX.rh, XX, !0)
```

#### 456. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3064-L3066` → after: `L3047-L3049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3047-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3047-L3049) · [Before (L3064-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3064-L3066)

```diff
-           (0, eJ.sendColyMessage)(hJ.di, {
-             Px: JJ,
-             xx: hZ()
+           (0, fX.sendColyMessage)(dX.uh, {
+             oi: XX,
+             ii: dR()
```

#### 457. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3081` → after: `L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3064) · [Before (L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3081)

```diff
-         return JJ.physics.testSolid.toString().includes("RR") || (ZJ = "b"), ZJ
+         return XX.physics.testSolid.toString().includes("hP") || (RX = "b"), RX
```

#### 458. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3084` → after: `L3067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3067) · [Before (L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3084)

```diff
-         JJ.preventDefault(), (0, XJ.s)(JJ, "inventory", (0, DJ.c)((0, vJ.e)()))
+         XX.preventDefault(), (0, gX.A)(XX, "inventory", (0, IX.b)((0, BX.f)()))
```

#### 459. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3087` → after: `L3070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3070) · [Before (L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3087)

```diff
-         gJ.j.ph("DropItemKeyPressed", JJ)
+         eX.j.ed("DropItemKeyPressed", XX)
```

#### 460. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3090` → after: `L3073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3073) · [Before (L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3090)

```diff
-         SZ(JJ.aE.QcJ().crouch)
+         hR(XX.PJ.dCX().crouch)
```

#### 461. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3092` → after: `L3075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3075) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3092)

```diff
-         (0, EJ.c)() || "inGame" === aJ.d.get("gameState") && (0, XJ.p)(ZJ, tJ.o.SHOP, !(0, sJ.d)(JJ.Iw.shopInfo))
+         (0, ZX.d)() || "inGame" === pX.d.get("gameState") && (0, gX.y)(RX, NX.p.SHOP, !(0, aX.e)(XX.UW.shopInfo))
```

#### 462. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3094` → after: `L3077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3077) · [Before (L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3094)

```diff
-         (0, EJ.c)() || "inGame" === aJ.d.get("gameState") && (0, XJ.t)(ZJ, (0, ZZ.c)(JJ.Iw), (0, UJ.u)())
+         (0, ZX.d)() || "inGame" === pX.d.get("gameState") && (0, gX.D)(RX, (0, RR.b)(XX.UW), (0, EX.l)())
```

#### 463. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3096` → after: `L3079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3079) · [Before (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3096)

```diff
-         gJ.j.ph("showUi", !1)
+         eX.j.ed("showUi", !1)
```

#### 464. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3098` → after: `L3081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3081) · [Before (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3098)

```diff
-         gJ.j.ph("showUi", !0)
+         eX.j.ed("showUi", !0)
```

#### 465. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3101` → after: `L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3084) · [Before (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3101)

```diff
-         0 === JJ && (JJ = 10), gJ.j.ph("setSelectedInventorySlotI", JJ - 1), gJ.j.ph("numkeyPressed", JJ)
+         0 === XX && (XX = 10), eX.j.ed("setSelectedInventorySlotI", XX - 1), eX.j.ed("numkeyPressed", XX)
```

#### 466. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3107-L3108` → after: `L3090-L3091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3090-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3090-L3091) · [Before (L3107-L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3107-L3108)

```diff
-         const cJ = (0, UJ.v)();
-         cJ ? (0, XJ.u)(ZJ, !0, cJ) : (0, XJ.s)(ZJ, "retentionFeatures", !(!JJ.Iw._tasks && !JJ.Iw._availableLeaderboards))
+         const CX = (0, EX.p)();
+         CX ? (0, gX.F)(RX, !0, CX) : (0, gX.A)(RX, "retentionFeatures", !(!XX.UW._tasks && !XX.UW._availableLeaderboards))
```

#### 467. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3110-L3111` → after: `L3093-L3094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3093-L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3093-L3094) · [Before (L3110-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3110-L3111)

```diff
-         (0, XJ.u)(ZJ, (0, QJ.c)((0, zJ.b)()), (() => {
-           (0, QJ.j)(JJ.aE.vI(JJ.Yk))
+         (0, gX.F)(RX, (0, MX.e)((0, VX.b)()), (() => {
+           (0, MX.m)(XX.PJ.iW(XX.kF))
```

#### 468. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3114` → after: `L3097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3097) · [Before (L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3114)

```diff
-         gJ.j.ph("toggleFullCoordinateOverlay")
+         eX.j.ed("toggleFullCoordinateOverlay")
```

#### 469. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3120` → after: `L3103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3103) · [Before (L3120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3120)

```diff
-         (0, XJ.s)(JJ, "inviteLink", qJ.featureFlags.canUseInviteLinks)
+         (0, gX.A)(XX, "inviteLink", QX.featureFlags.canUseInviteLinks)
```

#### 470. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3122` → after: `L3105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3105) · [Before (L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3122)

```diff
-         (0, EJ.c)() || gJ.j.ph("YKeyPressed")
+         (0, ZX.d)() || eX.j.ed("YKeyPressed")
```

#### 471. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3124` → after: `L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3107) · [Before (L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3124)

```diff
-         (0, EJ.c)() || gJ.j.ph("XKeyPressed")
+         (0, ZX.d)() || eX.j.ed("XKeyPressed")
```

#### 472. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3126` → after: `L3109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3109) · [Before (L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3126)

```diff
-         gJ.j.ph("requestEmoteWheelHoldOpen")
+         eX.j.ed("requestEmoteWheelHoldOpen")
```

#### 473. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3128` → after: `L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3111) · [Before (L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3128)

```diff
-         gJ.j.ph("requestEmoteWheelHoldRelease")
+         eX.j.ed("requestEmoteWheelHoldRelease")
```

#### 474. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3139` → after: `L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3122) · [Before (L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3139)

```diff
-         "inGame" !== aJ.d.get("gameState") || (0, XJ.m)() || (gJ.j.ph("ctrlCrouchWithoutFullscreen"), JJ.preventDefault())
+         "inGame" !== pX.d.get("gameState") || (0, gX.s)() || (eX.j.ed("ctrlCrouchWithoutFullscreen"), XX.preventDefault())
```

#### 475. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3168` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3151) · [Before (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3168)

```diff
-         "inGame" === aJ.d.get("gameState") && JJ.ctrlKey && !(0, XJ.m)() && JJ.preventDefault()
+         "inGame" === pX.d.get("gameState") && XX.ctrlKey && !(0, gX.s)() && XX.preventDefault()
```

#### 476. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3173-L3174` → after: `L3156-L3157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3156-L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3156-L3157) · [Before (L3173-L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3173-L3174)

```diff
-       const wZ = ZJ => (0, mJ.j)(JJ, ZJ),
-         LZ = ZJ => (0, mJ.l)(JJ, ZJ),
+       const jR = RX => (0, sX.g)(XX, RX),
+         SR = RX => (0, sX.i)(XX, RX),
```

#### 477. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3178` → after: `L3161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3161) · [Before (L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3178)

```diff
-         JZ.p.frame(ZJ, JJ.camera.heading, JJ.camera.pitch, JZ.i.drawn), (0, nJ.e)(JJ.camera.heading), (0, WJ.d)(JJ.camera.heading), (0, mJ.n)(JJ, AZ, bZ), (0, vJ.c)().client.triggerGameCallback("onAfterRender", ZJ, {
+         XR.k.frame(RX, XX.camera.heading, XX.camera.pitch, XR.i.drawn), (0, nX.f)(XX.camera.heading), (0, AX.h)(XX.camera.heading), (0, sX.l)(XX, zR, WR), (0, BX.c)().client.triggerGameCallback("onAfterRender", RX, {
```

#### 478. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3183-L3184` → after: `L3166-L3167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3166-L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3166-L3167) · [Before (L3183-L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3183-L3184)

```diff
-           tanHalfFovX: (0, mJ.b)(JJ),
-           tanHalfFovY: Math.tan(JJ.Dh.I3().fov / 2),
+           tanHalfFovX: (0, sX.d)(XX),
+           tanHalfFovY: Math.tan(XX.Yd.ZE().fov / 2),
```

#### 479. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3187` → after: `L3170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3170) · [Before (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3187)

```diff
-             y: (0, fJ.j)()
+             y: (0, OX.n)()
```

#### 480. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3192-L3195` → after: `L3175-L3178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3175-L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3175-L3178) · [Before (L3192-L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3192-L3195)

```diff
-       })), JJ.camera.Wk = (0, oJ.startLookDebug)("js"), JJ.inputs.Dk = oJ.noteLookDroppedCopy, (0, TJ.r)("remesh") && (0, cZ.l)(JJ), JJ.on("beforeInputs", (() => {
-         if ((0, HJ.c)()) return JJ.inputs.lB.dx = 0, void(JJ.inputs.lB.dy = 0);
-         if (JJ.camera.lB.dx += JJ.inputs.lB.dx, JJ.camera.lB.dy += JJ.inputs.lB.dy, 0 !== JJ.inputs.lB.dx || 0 !== JJ.inputs.lB.dy) {
-           JJ.aE.getState(JJ.Yk, "playerCameraAdjustment").lastPointerMove = Date.now()
+       })), XX.camera.XF = (0, rX.startLookDebug)("js"), XX.inputs.lF = rX.noteLookDroppedCopy, (0, tX.r)("remesh") && (0, CR.h)(XX), XX.on("beforeInputs", (() => {
+         if ((0, JX.d)()) return XX.inputs.nD.dx = 0, void(XX.inputs.nD.dy = 0);
+         if (XX.camera.nD.dx += XX.inputs.nD.dx, XX.camera.nD.dy += XX.inputs.nD.dy, 0 !== XX.inputs.nD.dx || 0 !== XX.inputs.nD.dy) {
+           XX.PJ.getState(XX.kF, "playerCameraAdjustment").lastPointerMove = Date.now()
```

#### 481. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3197` → after: `L3180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3180) · [Before (L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3197)

```diff
-         JJ.inputs.lB.dx = 0, JJ.inputs.lB.dy = 0
+         XX.inputs.nD.dx = 0, XX.inputs.nD.dy = 0
```

#### 482. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3207` → after: `L3190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3190) · [Before (L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3207)

```diff
-           const ZJ = lJ.h.droppedBlockSize / 2;
+           const RX = lX.d.droppedBlockSize / 2;
```

#### 483. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3210-L3211` → after: `L3193-L3194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3193-L3194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3193-L3194) · [Before (L3210-L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3210-L3211)

```diff
-       JJ.on("rh", (function(ZJ) {
-         gJ.j.ph("noaTick", ZJ);
+       XX.on("Id", (function(RX) {
+         eX.j.ed("noaTick", RX);
```

#### 484. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3213-L3214` → after: `L3196-L3197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3196-L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3196-L3197) · [Before (L3213-L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3213-L3214)

```diff
-         if (cJ.triggerGameCallback("rh", ZJ), cJ.isClientGameSessionActive()) try {
-           FJ.e.rh(ZJ)
+         if (CX.triggerGameCallback("Id", RX), CX.isClientGameSessionActive()) try {
+           LX.e.Id(RX)
```

#### 485. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3218` → after: `L3201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3201) · [Before (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3218)

```diff
-         if (!JJ.aE.AcJ(JJ.Yk).isAlive) return;
+         if (!XX.PJ.aCX(XX.kF).isAlive) return;
```

#### 486. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3220-L3231` → after: `L3203-L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3203-L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3203-L3214) · [Before (L3220-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3220-L3231)

```diff
-           const JJ = (0, vJ.e)();
-           "number" === typeof JJ.Iw.speedMultiplier && "number" === typeof JJ.Iw.jumpAmount && (0, eJ.sendColyMessage)(hJ.Fi, {
-             sP: (0, KJ.e)(JJ.Iw.speedMultiplier),
-             nP: (0, KJ.c)(JJ.Iw.jumpAmount),
-             WP: (0, KJ.e)(JJ.Iw.crouchingSpeed),
-             PP: (0, KJ.e)(JJ.Iw.walkingSpeed),
-             xP: (0, KJ.e)(JJ.Iw.runningSpeed),
-             FP: (0, KJ.c)(JJ.JZJ),
-             iP: JJ.aE.YZJ(JJ.Yk).jumpForce,
-             hP: JJ.aE.WU(1).width,
-             SP: JJ.aE.WU(1).height,
-             RP: JJ.aE.PD(1).RP
+           const XX = (0, BX.f)();
+           "number" === typeof XX.UW.speedMultiplier && "number" === typeof XX.UW.jumpAmount && (0, fX.sendColyMessage)(dX.Ph, {
+             OA: (0, qX.c)(XX.UW.speedMultiplier),
+             gA: (0, qX.b)(XX.UW.jumpAmount),
+             EA: (0, qX.c)(XX.UW.crouchingSpeed),
+             tA: (0, qX.c)(XX.UW.walkingSpeed),
+             rA: (0, qX.c)(XX.UW.runningSpeed),
+             Xo: (0, qX.b)(XX.UXX),
+             Ro: XX.PJ.bRX(XX.kF).jumpForce,
+             Co: XX.PJ.xI(1).width,
+             fo: XX.PJ.xI(1).height,
+             ao: XX.PJ.Iq(1).ao
```

#### 487. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3234-L3240` → after: `L3217-L3223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3217-L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3217-L3223) · [Before (L3234-L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3234-L3240)

```diff
-         const sJ = JJ.aE.QcJ();
-         if ((sJ.jump || sJ.forward || sJ.backward || sJ.left || sJ.right || sJ.sprint) && gJ.j.ph("usedKeyboard"), JJ.aE.PcJ(JJ.Yk) && !0 === JJ.Iw.canPickUpItems) {
-           const ZJ = JJ.aE.vI(JJ.Yk),
-             cJ = (0, wJ.n)(FZ),
-             sJ = (0, wJ.p)(FZ);
-           HZ[0] = ZJ[0] - cJ, HZ[1] = ZJ[1] - .6 * sJ, HZ[2] = ZJ[2] - cJ, aZ[0] = ZJ[0] + cJ, aZ[1] = ZJ[1] + lJ.h.Ip + .6 * sJ, aZ[2] = ZJ[2] + cJ;
-           const nJ = JJ.aE.FxJ(vZ, JJ.aE.names.autoRotate),
+         const aX = XX.PJ.dCX();
+         if ((aX.jump || aX.forward || aX.backward || aX.left || aX.right || aX.sprint) && eX.j.ed("usedKeyboard"), XX.PJ.lRX(XX.kF) && !0 === XX.UW.canPickUpItems) {
+           const RX = XX.PJ.iW(XX.kF),
+             CX = (0, jX.s)(LR),
+             aX = (0, jX.u)(LR);
+           JR[0] = RX[0] - CX, JR[1] = RX[1] - .6 * aX, JR[2] = RX[2] - CX, pR[0] = RX[0] + CX, pR[1] = RX[1] + lX.d.Nb + .6 * aX, pR[2] = RX[2] + CX;
+           const nX = XX.PJ.CiX(BR, XX.PJ.names.autoRotate),
```

#### 488. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3247` → after: `L3230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3230) · [Before (L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3247)

```diff
-               const ZJ = JJ.aE.getState(FJ, "itemState");
+               const RX = XX.PJ.getState(LX, "itemState");
```

#### 489. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3251` → after: `L3234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3234) · [Before (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3251)

```diff
-               if (ZJ.bs) {
+               if (RX.Qa) {
```

#### 490. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3255-L3256` → after: `L3238-L3239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3238-L3239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3238-L3239) · [Before (L3255-L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3255-L3256)

```diff
-                   nh: cJ,
-                   xh: sJ
+                   Cd: CX,
+                   Ad: aX
```

#### 491. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3259-L3260` → after: `L3242-L3243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3242-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3242-L3243) · [Before (L3259-L3260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3259-L3260)

```diff
-               const nJ = JJ.aE.getState(cJ, "itemState");
-               if (nJ.bs && null === sJ) continue;
+               const nX = XX.PJ.getState(CX, "itemState");
+               if (nX.Qa && null === aX) continue;
```

#### 492. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3268` → after: `L3251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3251) · [Before (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3268)

```diff
-                 } = JJ.aE.ncJ(JJ.Yk).pickUpItem({
+                 } = XX.PJ.KRX(XX.kF).pickUpItem({
```

#### 493. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3275` → after: `L3258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3258) · [Before (L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3275)

```diff
-                 RJ = BJ.b.pickUp(nJ, SJ), nJ.amount -= SJ, nJ.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === nJ.amount ? CJ = !0 : nJ.creationTime = Date.now() + WZ
+                 PX = wX.e.pickUp(nX, hX), nX.amount -= hX, nX.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === nX.amount ? GX = !0 : nX.creationTime = Date.now() + AR
```

#### 494. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3278-L3285` → after: `L3261-L3268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3261-L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3261-L3268) · [Before (L3278-L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3278-L3285)

```diff
-               (0, eJ.sendColyMessage)(hJ.Xh, {
-                 nh: null === sJ ? cJ : "",
-                 Wh: SJ,
-                 Ph: iJ.g,
-                 wW: tJ,
-                 xh: sJ
-               }, !0), CJ && (PJ && WJ.onPickedUpOffline(cJ, tJ, sJ), null === sJ && JJ.aE.deleteEntity(cJ));
-               xJ.c.play("pickUp", lJ.h.pickupSoundVol).rate(1 + Math.random() * lJ.h.pickupSoundRateVariation)
+               (0, fX.sendColyMessage)(dX.mh, {
+                 Cd: null === aX ? CX : "",
+                 fd: hX,
+                 nd: cX.g,
+                 hA: NX,
+                 Ad: aX
+               }, !0), GX && (oX && AX.onPickedUpOffline(CX, NX, aX), null === aX && XX.PJ.deleteEntity(CX));
+               iX.d.play("pickUp", lX.d.pickupSoundVol).rate(1 + Math.random() * lX.d.pickupSoundRateVariation)
```

#### 495. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3288-L3289` → after: `L3271-L3272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3271-L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3271-L3272) · [Before (L3288-L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3288-L3289)

```diff
-         if (!JJ.aE.UZJ(JJ.Yk)) return;
-         const nJ = JJ.inputs.lB.NZJ;
+         if (!XX.PJ.MRX(XX.kF)) return;
+         const nX = XX.inputs.nD.SRX;
```

#### 496. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3292` → after: `L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3275) · [Before (L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3292)

```diff
-           JJ.inputs.state["mid-fire"] || JJ.inputs.state.Alt || !JJ.Iw.useInventory ? (JJ.inputs.state["mid-fire"] && gJ.j.ph("requestEmoteWheelClose"), (0, vJ.c)().client.cameraController.handleScrollZoom(ZJ)) : gJ.j.ph("ScrollInventorySlot", ZJ)
+           XX.inputs.state["mid-fire"] || XX.inputs.state.Alt || !XX.UW.useInventory ? (XX.inputs.state["mid-fire"] && eX.j.ed("requestEmoteWheelClose"), (0, BX.c)().client.cameraController.handleScrollZoom(RX)) : eX.j.ed("ScrollInventorySlot", RX)
```

#### 497. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3294-L3295` → after: `L3277-L3278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3277-L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3277-L3278) · [Before (L3294-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3294-L3295)

```diff
-       })), pJ.b.subscribe("droppedItemScale", (JJ => {
-         FZ = "number" === typeof JJ && isFinite(JJ) ? JJ : PZ
+       })), bX.d.subscribe("droppedItemScale", (XX => {
+         LR = "number" === typeof XX && isFinite(XX) ? XX : oR
```

#### 498. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3300` → after: `L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3283) · [Before (L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3300)

```diff
-       const JJ = (0, vJ.e)();
+       const XX = (0, BX.f)();
```

#### 499. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3302` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3285) · [Before (L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3302)

```diff
-         for (const ZJ in IJ.u) {
+         for (const RX in uX.A) {
```

#### 500. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3304` → after: `L3287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3287) · [Before (L3304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3304)

```diff
-           for (const cJ of IJ.u[ZJ]) JJ.inputs.bind(ZJ, cJ)
+           for (const CX of uX.A[RX]) XX.inputs.bind(RX, CX)
```

#### 501. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3307-L3308` → after: `L3290-L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3290-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3290-L3291) · [Before (L3307-L3308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3307-L3308)

```diff
-     GZ(qZ = {}, jZ = ['v;u$fG4)#IN2+W$.]AzeY+q>J%>}BQ;+Ji~"@at2}I{x{PNBeA5AiQFdJa{', "8q~7MjwB95c", "nD4YmK42Ja:,:]WPhB?sT{voulM|ocxQG*Fut+73A[Tsg3ki?BCds2cR=%", ":=@ucW72/O)ML]", "zil(3*Cls#f`[Q}Q+{6Z4(.w%{}XOZ4ebUhs<3V1h%a[RnHP_@QR", 'F*C@Y(YzG#Aekhl+J"y7QTWz6DuS*hsP1!Ke.LoOKlw … [truncated]
-       GZ(JJ[aZ[13]] = aZ[1], JJ[aZ[5]] = [function() {
+     UR(QR = {}, TR = ['PRx8ZBL"<3BdQ1', ",9R+6U1t&>_`b_2y=b8=3[#9@?Seq?s&5g7}$o?e?3`*4%H%rO!a;JA", "q,Kb_oHBk>*ko$S~s*J!uoYzoS8daEEmM,?arNKG#_vP+MmI)b])Kw*h", 'M,!a+*ouuq*E]6H,:,_,)Q2L~>x,wtezOyDLp9iq}=h/i57Vx*,EVwXt"X', 's_PlJHVkNXH}<*<zb&cPI{N9D`W1Dw8<QR[)1Q3L@Xc)S6jI_?PU#k"<o0 … [truncated]
+       UR(XX[pR[12]] = pR[2], XX[pR[15]] = [function() {
```

#### 502. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3316` → after: `L3299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3299) · [Before (L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3316)

```diff
-       }], JJ[aZ[0]] = aZ[16], JJ[aZ[4]] = []);
+       }], XX[pR[0]] = pR[18], XX[pR[13]] = []);
```

#### 503. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3318` → after: `L3301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3301) · [Before (L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3318)

```diff
-         GZ(JJ[aZ[0]] = Object, JJ[aZ[4]][aZ[25]]("".__proto__.constructor.name))
+         UR(XX[pR[0]] = Object, XX[pR[13]][pR[27]]("".__proto__.constructor.name))
```

#### 504. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3320-L3322` → after: `L3303-L3305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3303-L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3303-L3305) · [Before (L3320-L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3320-L3322)

```diff
-       JJ: for (JJ[aZ[14]] = aZ[1]; JJ[aZ[14]] < JJ[aZ[5]][aZ[13]]; JJ[aZ[14]]++) try {
-         for (JJ[aZ[0]] = JJ[aZ[5]][JJ[aZ[14]]](), JJ[aZ[8]] = aZ[1]; JJ[aZ[8]] < JJ[aZ[4]][aZ[13]]; JJ[aZ[8]]++)
-           if (typeof JJ[aZ[0]][JJ[aZ[4]][JJ[aZ[8]]]] === aZ[15]) continue JJ;
+       XX: for (XX[pR[14]] = pR[2]; XX[pR[14]] < XX[pR[15]][pR[12]]; XX[pR[14]]++) try {
+         for (XX[pR[0]] = XX[pR[15]][XX[pR[14]]](), XX[pR[16]] = pR[2]; XX[pR[16]] < XX[pR[13]][pR[12]]; XX[pR[16]]++)
+           if (typeof XX[pR[0]][XX[pR[13]][XX[pR[16]]]] === pR[17]) continue XX;
```

#### 505. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3326-L3327` → after: `L3309-L3310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3309-L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3309-L3310) · [Before (L3326-L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3326-L3327)

```diff
-     }() || {}, wZ = IZ.TextDecoder, LZ = IZ.Uint8Array, AZ = IZ.qh, bZ = IZ.String || String, EZ = IZ.Array || Array, HZ = function(...JJ) {
-       return GZ(JJ[aZ[13]] = aZ[1], JJ[aZ[5]] = new EZ(aZ[57]), JJ[-aZ[26]] = bZ[aZ[22]] || bZ.fromCharCode, JJ[aZ[4]] = []),
+     }() || {}, jR = uR.TextDecoder, SR = uR.Uint8Array, zR = uR.bd, WR = uR.String || String, ZR = uR.Array || Array, JR = function(...XX) {
+       return UR(XX[pR[12]] = pR[2], XX[pR[15]] = new ZR(pR[9]), XX[pR[28]] = WR[pR[25]] || WR.fromCharCode, XX[pR[13]] = []),
```

#### 506. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3329-L3336` → after: `L3312-L3313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3312-L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3312-L3313) · [Before (L3329-L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3329-L3336)

```diff
-           for (GZ(ZJ[aZ[13]] = aZ[2], ZJ[aZ[2]] = aZ[16], ZJ[aZ[19]] = aZ[16], ZJ[-aZ[18]] = ZJ[aZ[1]][aZ[13]], JJ[aZ[4]][aZ[13]] = aZ[1]), ZJ[aZ[17]] = aZ[1]; ZJ[aZ[17]] < ZJ[-aZ[18]];) GZ(ZJ[aZ[19]] = ZJ[aZ[1]][ZJ[aZ[17]]++], ZJ[aZ[19]] <= aZ[54] ? ZJ[aZ[2]] = ZJ[aZ[19]] : ZJ[a … [truncated]
-           return JJ[aZ[4]].join("")
-         }
-     }()), vZ(120) in VZ && function(...JJ) {
-       GZ(JJ[aZ[13]] = aZ[1], JJ[-aZ[40]] = function(...JJ) {
-         for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = aZ[1], JJ[-aZ[38]] = {}, JJ[aZ[4]] = aZ[1], JJ[aZ[10]] = aZ[1], JJ[aZ[8]] = aZ[1], JJ[aZ[37]] = JJ[aZ[1]].length), JJ[aZ[36]] = aZ[1]; JJ[aZ[36]] < JJ[aZ[37]]; JJ[aZ[36]]++) {
-           for (GZ(JJ[-aZ[38]] = {}, JJ[aZ[4]] = aZ[1], JJ[aZ[10]] = aZ[2]), JJ[aZ[39]] = JJ[aZ[36]] + aZ[2]; JJ[aZ[39]] < JJ[aZ[37]]; JJ[aZ[39]]++) JJ[aZ[1]][JJ[aZ[36]]].x !== JJ[aZ[1]][JJ[aZ[39]]].x || JJ[aZ[1]][JJ[aZ[36]]].y !== JJ[aZ[1]][JJ[aZ[39]]].y ? (JJ[aZ[1]][JJ[aZ[36]]]. … [truncated]
-           GZ(JJ[aZ[4]] += JJ[aZ[10]], JJ[aZ[2]] = Math.max(JJ[aZ[2]], JJ[aZ[4]]))
+           for (UR(RX[pR[12]] = pR[0], RX[-pR[22]] = pR[18], RX[pR[21]] = pR[18], RX[pR[20]] = RX[pR[2]][pR[12]], XX[pR[13]][pR[12]] = pR[2]), RX[pR[19]] = pR[2]; RX[pR[19]] < RX[pR[20]];) UR(RX[pR[21]] = RX[pR[2]][RX[pR[19]]++], RX[pR[21]] <= pR[99] ? RX[-pR[22]] = RX[pR[21]] : R … [truncated]
+           return XX[pR[13]].join("")
```

#### 507. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3338-L3355` → after: `L3315-L3316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3315-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3315-L3316) · [Before (L3338-L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3338-L3355)

```diff
-         return JJ[aZ[2]]
-       }, console.log(JJ[-aZ[40]]))
-     }(), GZ(pZ = JJ => {
-       function ZJ(...JJ) {
-         return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = function(...JJ) {
-           for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = 'TIrFOnWeqGimPMldQ*9"f~bR}{x^%$]V:.Hu?86Sj!_,@>)47`/31cah&<Xs+;0ko#C=yw|L5vZzgBDNEUKApYtJ2([', JJ[aZ[0]] = "" + (JJ[aZ[1]] || ""), JJ[-aZ[48]] = JJ[aZ[0]].length, JJ[aZ[10]] = [], JJ[aZ[51]] = aZ[1], JJ[aZ[37]] = aZ[1], JJ[-aZ[50] … [truncated]
-             if (JJ[aZ[49]] = JJ[aZ[2]].indexOf(JJ[aZ[0]][JJ[-aZ[47]]]), JJ[aZ[49]] !== -aZ[2])
-               if (JJ[-aZ[50]] < aZ[1]) JJ[-aZ[50]] = JJ[aZ[49]];
-               else {
-                 GZ(JJ[-aZ[50]] += JJ[aZ[49]] * aZ[30], JJ[aZ[51]] |= JJ[-aZ[50]] << JJ[aZ[37]], JJ[aZ[37]] += (JJ[-aZ[50]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
-                 do {
-                   GZ(JJ[aZ[10]].push(JJ[aZ[51]] & aZ[12]), JJ[aZ[51]] >>= aZ[11], JJ[aZ[37]] -= aZ[11])
-                 } while (JJ[aZ[37]] > aZ[23]);
-                 JJ[-aZ[50]] = -aZ[2]
-               } return JJ[-aZ[50]] > -aZ[2] && JJ[aZ[10]].push((JJ[aZ[51]] | JJ[-aZ[50]] << JJ[aZ[37]]) & aZ[12]), zZ(JJ[aZ[10]])
-         }(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
- ... (2 more removed lines; see GitHub link above)
+     }()), BR(93) in MR && function() {
+       ! function(...XX) {
```

#### 508. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3357-L3359` → after: `L3318-L3320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3318-L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3318-L3320) · [Before (L3357-L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3357-L3359)

```diff
-           for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = 'OyER2NlmL:fC3*aZG%0Yx1c?TV~eJ|6wvkKj_7^5+PF[QH8gD.tS,&M(h}bB!i"$4`qn{r>)uU9dzpIAs<W;o#=@/X]', JJ[aZ[44]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[52]] = JJ[aZ[44]].length, JJ[aZ[10]] = [], JJ[aZ[51]] = aZ[1], JJ[aZ[21]] = aZ[1], JJ[aZ[23] … [truncated]
-             if (JJ[aZ[49]] = JJ[aZ[2]].indexOf(JJ[aZ[44]][JJ[aZ[47]]]), JJ[aZ[49]] !== -aZ[2])
-               if (JJ[aZ[23]] < aZ[1]) JJ[aZ[23]] = JJ[aZ[49]];
+           for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = '!sAZaBSbrfu"N`~=c}<z1R2]MiYkv#ohCVP$5+l.n{JF?[:@9U/,Q^pweL;|_KmyIEx6DWqG%td&Xj8T)(OH0g3>47*', XX[-pR[29]] = "" + (XX[pR[2]] || ""), XX[pR[14]] = XX[-pR[29]].length, XX[pR[19]] = [], XX[pR[7]] = pR[2], XX[pR[24]] = pR[2], XX[pR[6] … [truncated]
+             if (XX[-pR[30]] = XX[pR[0]].indexOf(XX[-pR[29]][XX[-pR[22]]]), XX[-pR[30]] !== -pR[0])
+               if (XX[pR[6]] < pR[2]) XX[pR[6]] = XX[-pR[30]];
```

#### 509. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3361` → after: `L3322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3322) · [Before (L3361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3361)

```diff
-                 GZ(JJ[aZ[23]] += JJ[aZ[49]] * aZ[30], JJ[aZ[51]] |= JJ[aZ[23]] << JJ[aZ[21]], JJ[aZ[21]] += (JJ[aZ[23]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
+                 UR(XX[pR[6]] += XX[-pR[30]] * pR[31], XX[pR[7]] |= XX[pR[6]] << XX[pR[24]], XX[pR[24]] += (XX[pR[6]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
```

#### 510. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3363-L3366` → after: `L3324-L3327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3324-L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3324-L3327) · [Before (L3363-L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3363-L3366)

```diff
-                   GZ(JJ[aZ[10]].push(JJ[aZ[51]] & aZ[12]), JJ[aZ[51]] >>= aZ[11], JJ[aZ[21]] -= aZ[11])
-                 } while (JJ[aZ[21]] > aZ[23]);
-                 JJ[aZ[23]] = -aZ[2]
-               } return JJ[aZ[23]] > -aZ[2] && JJ[aZ[10]].push((JJ[aZ[51]] | JJ[aZ[23]] << JJ[aZ[21]]) & aZ[12]), zZ(JJ[aZ[10]])
+                   UR(XX[pR[19]].push(XX[pR[7]] & pR[11]), XX[pR[7]] >>= pR[10], XX[pR[24]] -= pR[10])
+                 } while (XX[pR[24]] > pR[6]);
+                 XX[pR[6]] = -pR[0]
+               } return XX[pR[6]] > -pR[0] && XX[pR[19]].push((XX[pR[7]] | XX[pR[6]] << XX[pR[24]]) & pR[11]), VR(XX[pR[19]])
```

#### 511. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3370` → after: `L3331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3331) · [Before (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3370)

```diff
-           return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = ZJ(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
+           return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = RX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
```

#### 512. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3372-L3377` → after: `L3333-L3337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3333-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3333-L3337) · [Before (L3372-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3372-L3377)

```diff
-         throw JJ[aZ[13]] = aZ[1], new Error(cJ(123))
-       }) => {
-         const cJ = new Set(process.argv.slice(aZ[44]));
-         if (!cJ.has(ZJ(124))) {
-           if (cJ.size !== aZ[2]) return aZ[53];
-           if (!cJ.has(aZ[101])) return aZ[53]
+ 
+         function fX(XX) {
+           var RX, CX, fX, aX, nX = [];
+           for (UR(RX = pR[2], CX = XX.length, fX = void 0, aX = void 0); RX < CX;) UR(fX = XX.charCodeAt(RX++), fX >= pR[41] && fX <= 56319 && RX < CX ? (64512 & (aX = XX.charCodeAt(RX++))) == pR[42] ? nX.push(((fX & pR[36]) << pR[40]) + (aX & pR[36]) + pR[38]) : (nX.push(fX), RX … [truncated]
+           return nX
```

#### 513. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3379-L3392` → after: `L3339-L3357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3339-L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3339-L3357) · [Before (L3379-L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3379-L3392)

```diff
-         return await (async (ZJ, cJ) => {
-           function eJ(JJ) {
-             var ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ = 'GXRfEP{Lx/pK%0n[<.:BOA)32q+MD94lW|!d18T~Q;^kmw=6}zo@v]#`$Vgbuy&HJe5a?s>U(F_*"7,CIZthcrjNSiY';
-             for (GZ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = aZ[1], nJ = aZ[1], WJ = -aZ[2]), PJ = aZ[1]; PJ < cJ; PJ++) {
-               var FJ = xJ.indexOf(ZJ[PJ]);
-               if (FJ !== -aZ[2])
-                 if (WJ < aZ[1]) WJ = FJ;
-                 else {
-                   GZ(WJ += FJ * aZ[30], sJ |= WJ << nJ, nJ += (WJ & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
-                   do {
-                     GZ(eJ.push(sJ & aZ[12]), sJ >>= aZ[11], nJ -= aZ[11])
-                   } while (nJ > aZ[23]);
-                   WJ = -aZ[2]
-                 }
+ 
+         function aX(...RX) {
+           for (UR(RX[pR[12]] = pR[0], RX[pR[15]] = RX[pR[2]].length, RX[pR[28]] = -pR[0], RX[-pR[37]] = pR[18], RX[pR[39]] = ""); ++RX[pR[28]] < RX[pR[15]];) RX[-pR[37]] = RX[pR[2]][RX[pR[28]]], RX[-pR[37]] > 65535 && UR(RX[-pR[37]] -= pR[38], RX[pR[39]] += XX[pR[0]](RX[-pR[37]]  … [truncated]
+           return RX[pR[39]]
+         }
+ 
+         function nX(...XX) {
+           if (XX[pR[12]] = pR[0], XX[pR[2]] >= pR[41] && XX[pR[2]] <= 57343) {
+             function RX(...XX) {
+               for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = 'uaMI`XAH4v3~U=b;"dq/hZBP7*wL!WGT^x|R_yn#z+g25(Cr9D0fsp{t&6,)<@ejE]1NJoS$OV}Yk.?:il%FcKQm8>[', XX[-pR[43]] = "" + (XX[pR[2]] || ""), XX[pR[20]] = XX[-pR[43]].length, XX[pR[39]] = [], XX[pR[7]] = pR[2], XX[pR[8]] = pR[2], XX[-p … [truncated]
+                 if (XX[pR[44]] = XX[pR[0]].indexOf(XX[-pR[43]][XX[pR[10]]]), XX[pR[44]] !== -pR[0])
+                   if (XX[-pR[45]] < pR[2]) XX[-pR[45]] = XX[pR[44]];
+                   else {
+                     UR(XX[-pR[45]] += XX[pR[44]] * pR[31], XX[pR[7]] |= XX[-pR[45]] << XX[pR[8]], XX[pR[8]] += (XX[-pR[45]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
+                     do {
+                       UR(XX[pR[39]].push(XX[pR[7]] & pR[11]), XX[pR[7]] >>= pR[10], XX[pR[8]] -= pR[10])
+ ... (3 more added lines; see GitHub link above)
```

#### 514. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3397-L3398` → after: `L3360-L3363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3360-L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3360-L3363) · [Before (L3397-L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3397-L3398)

```diff
-           function sJ(...JJ) {
-             return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = eJ(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
+             function CX(...XX) {
+               return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = RX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
+             }
+             throw Error(CX(pR[85]) + CX(95) + CX(96) + XX[pR[2]].toString(16).toUpperCase() + (CX(97) + CX(98) + CX(99) + CX(pR[29])))
```

#### 515. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3429-L3432` → after: `L3366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3366) · [Before (L3429-L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3429-L3432)

```diff
-         return void(ZJ(aZ[87]) + aZ[37] in VZ && eJ())
-       }
-       const cJ = window[ZJ(aZ[109])];
-       if (typeof cJ !== ZJ(134) + "on" || JJ instanceof cJ || (0, uJ.L)(JJ)) {
+ 
```

#### 516. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3434-L3443` → after: `L3368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3368) · [Before (L3434-L3443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3434-L3443)

```diff
-           for (GZ(JJ[aZ[13]] = aZ[2], JJ[-aZ[34]] = '3MhPKy{$UdG:5riQx#|Z1zw(.?R]&aCkv;mV,0/epu!%HA<DglNOBSI`nJfEW6>L)qF=Yo+c}7*^29ts_4~[@jX"8bT', JJ[aZ[0]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[27]] = JJ[aZ[0]].length, JJ[aZ[14]] = [], JJ[aZ[97]] = aZ[1], JJ[aZ[21]] = aZ[1], JJ[aZ[23] … [truncated]
-             if (JJ[aZ[6]] = JJ[-aZ[34]].indexOf(JJ[aZ[0]][JJ[aZ[96]]]), JJ[aZ[6]] !== -aZ[2])
-               if (JJ[aZ[23]] < aZ[1]) JJ[aZ[23]] = JJ[aZ[6]];
-               else {
-                 GZ(JJ[aZ[23]] += JJ[aZ[6]] * aZ[30], JJ[aZ[97]] |= JJ[aZ[23]] << JJ[aZ[21]], JJ[aZ[21]] += (JJ[aZ[23]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
-                 do {
-                   GZ(JJ[aZ[14]].push(JJ[aZ[97]] & aZ[12]), JJ[aZ[97]] >>= aZ[11], JJ[aZ[21]] -= aZ[11])
-                 } while (JJ[aZ[21]] > aZ[23]);
-                 JJ[aZ[23]] = -aZ[2]
-               } return JJ[aZ[23]] > -aZ[2] && JJ[aZ[14]].push((JJ[aZ[97]] | JJ[aZ[23]] << JJ[aZ[21]]) & aZ[12]), zZ(JJ[aZ[14]])
+           return RX[pR[12]] = pR[13], XX[pR[0]](RX[pR[2]] >> RX[pR[0]] & pR[23] | pR[9])
```

#### 517. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3446-L3447` → after: `L3371-L3372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3371-L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3371-L3372) · [Before (L3446-L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3446-L3447)

```diff
-         function nJ(JJ) {
-           return typeof qZ[JJ] === aZ[15] ? qZ[JJ] = sJ(jZ[JJ]) : qZ[JJ]
+         function oX(...RX) {
+           return RX[pR[12]] = pR[0], (4294967168 & RX[pR[2]]) == pR[2] ? XX[pR[0]](RX[pR[2]]) : (RX[pR[46]] = "", (4294965248 & RX[pR[2]]) == pR[2] ? RX[pR[46]] = XX[pR[0]](RX[pR[2]] >> pR[24] & pR[47] | pR[57]) : (4294901760 & RX[pR[2]]) == pR[2] ? UR(nX(RX[pR[2]]), RX[pR[46]] = … [truncated]
```

#### 518. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3450-L3489` → after: `L3375-L3377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3375-L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3375-L3377) · [Before (L3450-L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3450-L3489)

```diff
-         function WJ() {
-           module.exports = async (JJ = (...JJ) => {
-             throw JJ[aZ[13]] = aZ[1], new Error(function(JJ) {
-               return typeof qZ[JJ] === aZ[15] ? qZ[JJ] = function(...JJ) {
-                 for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = 'OAaBmiX1}Zu@vWb_(DYE<:wo+f[Jhxyl0=>3]M&9$q6rF#P%;)kgSV~,/Hc2d{e*QLNGCjp^KstT`IUn.54z7?!|8R"', JJ[aZ[44]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[98]] = JJ[aZ[44]].length, JJ[aZ[14]] = [], JJ[-aZ[100]] = aZ[1], JJ[aZ[21]] = aZ[1], J … [truncated]
-                   if (JJ[aZ[49]] = JJ[aZ[2]].indexOf(JJ[aZ[44]][JJ[aZ[11]]]), JJ[aZ[49]] !== -aZ[2])
-                     if (JJ[aZ[99]] < aZ[1]) JJ[aZ[99]] = JJ[aZ[49]];
-                     else {
-                       GZ(JJ[aZ[99]] += JJ[aZ[49]] * aZ[30], JJ[-aZ[100]] |= JJ[aZ[99]] << JJ[aZ[21]], JJ[aZ[21]] += (JJ[aZ[99]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
-                       do {
-                         GZ(JJ[aZ[14]].push(JJ[-aZ[100]] & aZ[12]), JJ[-aZ[100]] >>= aZ[11], JJ[aZ[21]] -= aZ[11])
-                       } while (JJ[aZ[21]] > aZ[23]);
-                       JJ[aZ[99]] = -aZ[2]
-                     } return JJ[aZ[99]] > -aZ[2] && JJ[aZ[14]].push((JJ[-aZ[100]] | JJ[aZ[99]] << JJ[aZ[21]]) & aZ[12]), zZ(JJ[aZ[14]])
-               }(jZ[JJ]) : qZ[JJ]
-             }(154))
- ... (24 more removed lines; see GitHub link above)
+         function iX(...XX) {
+           for (UR(XX[pR[12]] = pR[0], XX[pR[50]] = fX(XX[pR[2]]), XX[pR[28]] = XX[pR[50]].length, XX[pR[14]] = -pR[0], XX[-pR[51]] = pR[18], XX[pR[52]] = ""); ++XX[pR[14]] < XX[pR[28]];) UR(XX[-pR[51]] = XX[pR[50]][XX[pR[14]]], XX[pR[52]] += oX(XX[-pR[51]]));
+           return XX[pR[52]]
```

#### 519. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3491` → after: `L3379-L3380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3379-L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3379-L3380) · [Before (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3491)

```diff
-         if (nJ(153) in VZ && WJ(), JJ[nJ(aZ[42]) + nJ(160)] === aZ[53]) {
+ 
+         function LX(...RX) {
```

#### 520. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3493-L3495` → after: `L3382-L3384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3382-L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3382-L3384) · [Before (L3493-L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3493-L3495)

```diff
-             for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[5]] = 'J80_&#v:;$7]1=9/AgO?*KI3V`%Nhb)rskG}La<4BncSRZ5iQC>Yo^DE!q@[PXT6+.~zm,{lwxMtpHfuW(|U"Fdj2ey', JJ[aZ[108]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[27]] = JJ[aZ[108]].length, JJ[aZ[10]] = [], JJ[aZ[8]] = aZ[1], JJ[-aZ[109]] = aZ[1], JJ[a … [truncated]
-               if (JJ[aZ[6]] = JJ[aZ[5]].indexOf(JJ[aZ[108]][JJ[aZ[11]]]), JJ[aZ[6]] !== -aZ[2])
-                 if (JJ[aZ[36]] < aZ[1]) JJ[aZ[36]] = JJ[aZ[6]];
+             for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = '<$0{/|Am8z5VH]KWN)Z,O6}X1#97L"&iS*pPIT.=!xq(>+dD~^E2@rBuC`fQg;Ys3Ry?vwUtk4l_:jMncaFehoJb[G%', XX[pR[13]] = "" + (XX[pR[2]] || ""), XX[pR[20]] = XX[pR[13]].length, XX[pR[19]] = [], XX[pR[54]] = pR[2], XX[pR[55]] = pR[2], XX[pR[5 … [truncated]
+               if (XX[pR[5]] = XX[pR[0]].indexOf(XX[pR[13]][XX[pR[10]]]), XX[pR[5]] !== -pR[0])
+                 if (XX[pR[53]] < pR[2]) XX[pR[53]] = XX[pR[5]];
```

#### 521. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3497` → after: `L3386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3386) · [Before (L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3497)

```diff
-                   GZ(JJ[aZ[36]] += JJ[aZ[6]] * aZ[30], JJ[aZ[8]] |= JJ[aZ[36]] << JJ[-aZ[109]], JJ[-aZ[109]] += (JJ[aZ[36]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
+                   UR(XX[pR[53]] += XX[pR[5]] * pR[31], XX[pR[54]] |= XX[pR[53]] << XX[pR[55]], XX[pR[55]] += (XX[pR[53]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
```

#### 522. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3499-L3502` → after: `L3388-L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3388-L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3388-L3391) · [Before (L3499-L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3499-L3502)

```diff
-                     GZ(JJ[aZ[10]].push(JJ[aZ[8]] & aZ[12]), JJ[aZ[8]] >>= aZ[11], JJ[-aZ[109]] -= aZ[11])
-                   } while (JJ[-aZ[109]] > aZ[23]);
-                   JJ[aZ[36]] = -aZ[2]
-                 } return JJ[aZ[36]] > -aZ[2] && JJ[aZ[10]].push((JJ[aZ[8]] | JJ[aZ[36]] << JJ[-aZ[109]]) & aZ[12]), zZ(JJ[aZ[10]])
+                     UR(XX[pR[19]].push(XX[pR[54]] & pR[11]), XX[pR[54]] >>= pR[10], XX[pR[55]] -= pR[10])
+                   } while (XX[pR[55]] > pR[6]);
+                   XX[pR[53]] = -pR[0]
+                 } return XX[pR[53]] > -pR[0] && XX[pR[19]].push((XX[pR[54]] | XX[pR[53]] << XX[pR[55]]) & pR[11]), VR(XX[pR[19]])
```

#### 523. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3506` → after: `L3395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3395) · [Before (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3506)

```diff
-             return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = PJ(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
+             return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = CX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
```

#### 524. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3509-L3525` → after: `L3402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3402) · [Before (L3509-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3509-L3525)

```diff
-           function FJ() {
-             var JJ = function(...JJ) {
-               GZ(JJ[aZ[13]] = aZ[2], this.tS = JJ[aZ[1]], this.length = aZ[1], this.map = {}, this.head = aZ[110], this.tail = aZ[110])
-             };
-             GZ(JJ.prototype.get = function(JJ) {
-               var ZJ = this.map[JJ];
-               return ZJ ? (this.remove(ZJ), this.insert(ZJ.key, ZJ.val), ZJ.val) : -aZ[2]
-             }, JJ.prototype.put = function(JJ, ZJ) {
-               this.map[JJ] ? (this.remove(this.map[JJ]), this.insert(JJ, ZJ)) : this.length === this.tS ? (this.remove(this.head), this.insert(JJ, ZJ)) : (this.insert(JJ, ZJ), this.length++)
-             }, JJ.prototype.remove = function(...JJ) {
-               GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = JJ[aZ[1]].prev, JJ[aZ[44]] = JJ[aZ[1]].next), JJ[aZ[44]] && (JJ[aZ[44]].prev = JJ[aZ[2]]), JJ[aZ[2]] && (JJ[aZ[2]].next = JJ[aZ[44]]), this.head === JJ[aZ[1]] && (this.head = JJ[aZ[44]]), this.tail === JJ[aZ[1]] && (this.tail = JJ[ … [truncated]
-             }, JJ.prototype.insert = function(...JJ) {
-               GZ(JJ[aZ[13]] = aZ[44], JJ[aZ[44]] = new List(JJ[aZ[1]], JJ[aZ[2]]), this.tail ? (this.tail.next = JJ[aZ[44]], JJ[aZ[44]].prev = this.tail, this.tail = JJ[aZ[44]]) : (this.tail = JJ[aZ[44]], this.head = JJ[aZ[44]]), this.map[JJ[aZ[1]]] = JJ[aZ[44]])
-             }, console.log(JJ))
-           }
-           xJ(161) in VZ && FJ(), (0, SJ[aZ[14]])("2 " + (0, RJ[aZ[4]])(JJ))
- ... (1 more removed lines; see GitHub link above)
+         function cX(...RX) {
```

#### 525. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3527-L3539` → after: `L3404-L3413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3404-L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3404-L3413) · [Before (L3527-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3527-L3539)

```diff
-             var ZJ;
-             GZ(JJ[aZ[13]] = aZ[1], ZJ = function(...JJ) {
-               GZ(JJ[aZ[13]] = aZ[2], this.tS = JJ[aZ[1]], this.length = aZ[1], this.map = {}, this.head = aZ[110], this.tail = aZ[110])
-             }, ZJ.prototype.get = function(...JJ) {
-               var ZJ;
-               return GZ(JJ[aZ[13]] = aZ[2], ZJ = this.map[JJ[aZ[1]]]), ZJ ? (this.remove(ZJ), this.insert(ZJ.key, ZJ.val), ZJ.val) : -aZ[2]
-             }, ZJ.prototype.put = function(...JJ) {
-               GZ(JJ[aZ[13]] = aZ[44], this.map[JJ[aZ[1]]] ? (this.remove(this.map[JJ[aZ[1]]]), this.insert(JJ[aZ[1]], JJ[aZ[2]])) : this.length === this.tS ? (this.remove(this.head), this.insert(JJ[aZ[1]], JJ[aZ[2]])) : (this.insert(JJ[aZ[1]], JJ[aZ[2]]), this.length++))
-             }, ZJ.prototype.remove = function(...JJ) {
-               GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = JJ[aZ[1]].prev, JJ[aZ[0]] = JJ[aZ[1]].next), JJ[aZ[0]] && (JJ[aZ[0]].prev = JJ[aZ[2]]), JJ[aZ[2]] && (JJ[aZ[2]].next = JJ[aZ[0]]), this.head === JJ[aZ[1]] && (this.head = JJ[aZ[0]]), this.tail === JJ[aZ[1]] && (this.tail = JJ[aZ[2] … [truncated]
-             }, ZJ.prototype.insert = function(...JJ) {
-               GZ(JJ[aZ[13]] = aZ[44], JJ[aZ[44]] = new List(JJ[aZ[1]], JJ[aZ[2]]), this.tail ? (this.tail.next = JJ[aZ[44]], JJ[aZ[44]].prev = this.tail, this.tail = JJ[aZ[44]]) : (this.tail = JJ[aZ[44]], this.head = JJ[aZ[44]]), this.map[JJ[aZ[1]]] = JJ[aZ[44]])
-             }, console.log(ZJ))
+             for (UR(XX[pR[12]] = pR[0], XX[pR[15]] = '=PSskMQmeNaWVEOTAXcqKbU*,_gJIB>iCLD+wdrv"HZ1!hF8z(/j9<YnG[3%5uf70R;p@:)?2y.{~|&4ot`l]#$}x6^', XX[pR[13]] = "" + (XX[pR[2]] || ""), XX[pR[58]] = XX[pR[13]].length, XX[pR[19]] = [], XX[pR[7]] = pR[2], XX[pR[8]] = pR[2], XX[pR[6] … [truncated]
+               if (XX[pR[5]] = XX[pR[15]].indexOf(XX[pR[13]][XX[pR[3]]]), XX[pR[5]] !== -pR[0])
+                 if (XX[pR[6]] < pR[2]) XX[pR[6]] = XX[pR[5]];
+                 else {
+                   UR(XX[pR[6]] += XX[pR[5]] * pR[31], XX[pR[7]] |= XX[pR[6]] << XX[pR[8]], XX[pR[8]] += (XX[pR[6]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
+                   do {
+                     UR(XX[pR[19]].push(XX[pR[7]] & pR[11]), XX[pR[7]] >>= pR[10], XX[pR[8]] -= pR[10])
+                   } while (XX[pR[8]] > pR[6]);
+                   XX[pR[6]] = -pR[0]
+                 } return XX[pR[6]] > -pR[0] && XX[pR[19]].push((XX[pR[7]] | XX[pR[6]] << XX[pR[8]]) & pR[11]), VR(XX[pR[19]])
```

#### 526. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3541-L3552` → after: `L3415-L3417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3415-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3415-L3417) · [Before (L3541-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3541-L3552)

```diff
-           if (nJ(162) + aZ[37] in VZ && iJ(), pZ(JJ) < aZ[91])(0, SJ[aZ[14]])("3 ");
-           else {
-             function hJ(...JJ) {
-               GZ(JJ[aZ[13]] = aZ[1], JJ[aZ[5]] = function(...JJ) {
-                 if (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[5]] = JJ[aZ[1]].length), JJ[aZ[5]] < aZ[44]) return aZ[1];
-                 if (GZ(JJ[-aZ[111]] = Math.max(...JJ[aZ[1]]), JJ[aZ[4]] = Math.min(...JJ[aZ[1]])), JJ[-aZ[111]] === JJ[aZ[4]]) return aZ[1];
-                 for (GZ(JJ[-aZ[112]] = Array(JJ[aZ[5]] - aZ[2]).fill(Number.MAX_SAFE_INTEGER), JJ[-aZ[113]] = Array(JJ[aZ[5]] - aZ[2]).fill(Number.MIN_SAFE_INTEGER), JJ[aZ[37]] = Math.ceil((JJ[-aZ[111]] - JJ[aZ[4]]) / (JJ[aZ[5]] - aZ[2])), JJ[aZ[23]] = aZ[1]), JJ[aZ[11]] = aZ[1]; … [truncated]
-                 for (GZ(JJ[aZ[49]] = Number.MIN_SAFE_INTEGER, JJ[aZ[91]] = JJ[aZ[4]]), JJ[aZ[114]] = aZ[1]; JJ[aZ[114]] < JJ[aZ[5]] - aZ[2]; JJ[aZ[114]]++) JJ[-aZ[112]][JJ[aZ[114]]] === Number.MAX_SAFE_INTEGER && JJ[-aZ[113]][JJ[aZ[114]]] === Number.MIN_SAFE_INTEGER || GZ(JJ[aZ[4 … [truncated]
-                 return JJ[aZ[49]] = Math.max(JJ[aZ[49]], JJ[-aZ[111]] - JJ[aZ[91]]), JJ[aZ[49]]
-               }, console.log(JJ[aZ[5]]))
-             }
-             nJ(163) + "U" in VZ && hJ(), gZ()
+ 
+           function fX(...XX) {
+             return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = CX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
```

#### 527. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3554-L3557` → after: `L3419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3419) · [Before (L3554-L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3554-L3557)

```diff
-         }
-       } else {
-         function CJ(...JJ) {
-           GZ(JJ[aZ[13]] = aZ[1], JJ[aZ[4]] = function(...JJ) {
+           if (RX[pR[12]] = pR[2], UR(RX[-pR[59]] = pR[18], RX[pR[28]] = pR[18], RX[pR[20]] = pR[18], RX[pR[39]] = pR[18], RX[pR[63]] = pR[18]), XX[-pR[56]] > XX[pR[29]]) {
```

#### 528. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3559-L3573` → after: `L3421-L3430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3421-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3421-L3430) · [Before (L3559-L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3559-L3573)

```diff
-               return JJ[aZ[13]] = aZ[44], WJ(sJ(PJ(JJ[aZ[1]]), PJ(JJ[aZ[2]])))
-             }
- 
-             function eJ(JJ, ZJ, cJ) {
-               return function(...JJ) {
-                 var ZJ, cJ, eJ, sJ;
-                 for (GZ(JJ[aZ[13]] = aZ[44], JJ[aZ[5]] = JJ[aZ[2]].length, JJ[-aZ[52]] = Array()), JJ[aZ[4]] = Array(Math.ceil(JJ[aZ[1]].length / aZ[44])), ZJ = aZ[1]; ZJ < JJ[aZ[4]].length; ZJ++) JJ[aZ[4]][ZJ] = JJ[aZ[1]].charCodeAt(ZJ * aZ[44]) << aZ[11] | JJ[aZ[1]].charCodeAt( … [truncated]
-                 for (; JJ[aZ[4]].length > aZ[1];) {
-                   for (GZ(sJ = Array(), eJ = aZ[1]), ZJ = aZ[1]; ZJ < JJ[aZ[4]].length; ZJ++) GZ(eJ = (eJ << aZ[67]) + JJ[aZ[4]][ZJ], cJ = Math.floor(eJ / JJ[aZ[5]]), eJ -= cJ * JJ[aZ[5]]), (sJ.length > aZ[1] || cJ > aZ[1]) && (sJ[sJ.length] = cJ);
-                   GZ(JJ[-aZ[52]][JJ[-aZ[52]].length] = eJ, JJ[aZ[4]] = sJ)
-                 }
-                 for (JJ[-aZ[81]] = "", ZJ = JJ[-aZ[52]].length - aZ[2]; ZJ >= aZ[1]; ZJ--) JJ[-aZ[81]] += JJ[aZ[2]].charAt(JJ[-aZ[52]][ZJ]);
-                 for (JJ[aZ[21]] = Math.ceil(JJ[aZ[1]].length * aZ[11] / (Math.log(JJ[aZ[2]].length) / Math.log(aZ[44]))), ZJ = JJ[-aZ[81]].length; ZJ < JJ[aZ[21]]; ZJ++) JJ[-aZ[81]] = JJ[aZ[2]][aZ[1]] + JJ[-aZ[81]];
-                 return JJ[-aZ[81]]
-               }(sJ(PJ(JJ), PJ(ZJ)), cJ)
+               for (UR(XX[pR[12]] = pR[0], XX[pR[15]] = 'uoYitAWBOFXes<|N]ZrgvJhmw>ITxC5.l^$Q=3&74nDcLd(!,EyH1RG8"Kf_[z;@/#p}*9?`2)bP+:0kjU{V~6qSa%M', XX[pR[28]] = "" + (XX[pR[2]] || ""), XX[pR[20]] = XX[pR[28]].length, XX[-pR[61]] = [], XX[-pR[59]] = pR[2], XX[pR[8]] = pR[2], XX[ … [truncated]
+                 if (XX[pR[5]] = XX[pR[15]].indexOf(XX[pR[28]][XX[pR[10]]]), XX[pR[5]] !== -pR[0])
+                   if (XX[-pR[60]] < pR[2]) XX[-pR[60]] = XX[pR[5]];
+                   else {
+                     UR(XX[-pR[60]] += XX[pR[5]] * pR[31], XX[-pR[59]] |= XX[-pR[60]] << XX[pR[8]], XX[pR[8]] += (XX[-pR[60]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
+                     do {
+                       UR(XX[-pR[61]].push(XX[-pR[59]] & pR[11]), XX[-pR[59]] >>= pR[10], XX[pR[8]] -= pR[10])
+                     } while (XX[pR[8]] > pR[6]);
+                     XX[-pR[60]] = -pR[0]
+                   } return XX[-pR[60]] > -pR[0] && XX[-pR[61]].push((XX[-pR[59]] | XX[-pR[60]] << XX[pR[8]]) & pR[11]), VR(XX[-pR[61]])
```

#### 529. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3577-L3581` → after: `L3434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3434) · [Before (L3577-L3581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3577-L3581)

```diff
-               GZ(JJ[aZ[13]] = aZ[44], JJ[aZ[66]] = xJ(JJ[aZ[1]])), JJ[aZ[66]].length > aZ[67] && (JJ[aZ[66]] = qJ(JJ[aZ[66]], JJ[aZ[1]].length * aZ[11]));
-               var cJ = Array(aZ[67]),
-                 eJ = Array(aZ[67]);
-               for (JJ[-aZ[20]] = aZ[1]; JJ[-aZ[20]] < aZ[67]; JJ[-aZ[20]]++) GZ(cJ[JJ[-aZ[20]]] = 909522486 ^ JJ[aZ[66]][JJ[-aZ[20]]], eJ[JJ[-aZ[20]]] = 1549556828 ^ JJ[aZ[66]][JJ[-aZ[20]]]);
-               return JJ[-aZ[68]] = qJ(cJ.concat(xJ(JJ[aZ[2]])), aZ[70] + JJ[aZ[2]].length * aZ[11]), FJ(qJ(eJ.concat(JJ[-aZ[68]]), QZ(ZJ(144) + aZ[69], aZ[70], 256)))
+               return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = aX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
```

#### 530. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3583-L3584` → after: `L3436-L3442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3436-L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3436-L3442) · [Before (L3583-L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3583-L3584)

```diff
- 
-             function nJ(...cJ) {
+             throw Error(AX(103))
+           }
+           if (XX[-pR[56]] == XX[pR[29]]) return pR[73];
+           if (UR(RX[-pR[59]] = XX[pR[39]][XX[-pR[56]]] & pR[11], XX[-pR[56]]++), (RX[-pR[59]] & pR[9]) == pR[2]) return RX[-pR[59]];
+           if ((RX[-pR[59]] & pR[62]) == pR[57]) {
+             if (UR(RX[pR[28]] = LX(), RX[pR[63]] = (RX[-pR[59]] & pR[47]) << pR[24] | RX[pR[28]]), RX[pR[63]] >= pR[9]) return RX[pR[63]];
+             {
```

#### 531. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3586-L3603` → after: `L3444-L3453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3444-L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3444-L3453) · [Before (L3586-L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3586-L3603)

```diff
-                 return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = function(...JJ) {
-                   for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[5]] = 'wsnBSmyAvK2^1%J.WR{rMF]0NX"`)87G@j3d|&xY+_paOC=bVi9Q5EueL}HU!:I4Z~[P<zg,k?*>t(q6cDl#;/$fToh', JJ[-aZ[71]] = "" + (JJ[aZ[1]] || ""), JJ[-aZ[72]] = JJ[-aZ[71]].length, JJ[-aZ[75]] = [], JJ[aZ[8]] = aZ[1], JJ[aZ[74]] = aZ[1] … [truncated]
-                     if (JJ[-aZ[73]] = JJ[aZ[5]].indexOf(JJ[-aZ[71]][JJ[aZ[3]]]), JJ[-aZ[73]] !== -aZ[2])
-                       if (JJ[aZ[36]] < aZ[1]) JJ[aZ[36]] = JJ[-aZ[73]];
-                       else {
-                         GZ(JJ[aZ[36]] += JJ[-aZ[73]] * aZ[30], JJ[aZ[8]] |= JJ[aZ[36]] << JJ[aZ[74]], JJ[aZ[74]] += (JJ[aZ[36]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
-                         do {
-                           GZ(JJ[-aZ[75]].push(JJ[aZ[8]] & aZ[12]), JJ[aZ[8]] >>= aZ[11], JJ[aZ[74]] -= aZ[11])
-                         } while (JJ[aZ[74]] > aZ[23]);
-                         JJ[aZ[36]] = -aZ[2]
-                       } return JJ[aZ[36]] > -aZ[2] && JJ[-aZ[75]].push((JJ[aZ[8]] | JJ[aZ[36]] << JJ[aZ[74]]) & aZ[12]), zZ(JJ[-aZ[75]])
-                 }(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
-               }
-               cJ[aZ[13]] = aZ[2];
-               try {
-                 JJ[aZ[0]]
- ... (2 more removed lines; see GitHub link above)
+                 for (UR(XX[pR[12]] = pR[0], XX[-pR[66]] = 'F>uSEmC)Ue*?k~|,vDjzKRQY%X"oW8y{&c9q!+^/f3<Jx;G7B}pr[I@1n0i.w]sM:aHlZ`tg#h4bVTA5Ld2NO=(6$_P', XX[pR[28]] = "" + (XX[pR[2]] || ""), XX[pR[65]] = XX[pR[28]].length, XX[pR[19]] = [], XX[-pR[16]] = pR[2], XX[-pR[67]] = pR[2], … [truncated]
+                   if (XX[pR[5]] = XX[-pR[66]].indexOf(XX[pR[28]][XX[-pR[64]]]), XX[pR[5]] !== -pR[0])
+                     if (XX[pR[6]] < pR[2]) XX[pR[6]] = XX[pR[5]];
+                     else {
+                       UR(XX[pR[6]] += XX[pR[5]] * pR[31], XX[-pR[16]] |= XX[pR[6]] << XX[-pR[67]], XX[-pR[67]] += (XX[pR[6]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
+                       do {
+                         UR(XX[pR[19]].push(XX[-pR[16]] & pR[11]), XX[-pR[16]] >>= pR[10], XX[-pR[67]] -= pR[10])
+                       } while (XX[-pR[67]] > pR[6]);
+                       XX[pR[6]] = -pR[0]
+                     } return XX[pR[6]] > -pR[0] && XX[pR[19]].push((XX[-pR[16]] | XX[pR[6]] << XX[-pR[67]]) & pR[11]), VR(XX[pR[19]])
```

#### 532. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3613-L3624` → after: `L3457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3457) · [Before (L3613-L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3613-L3624)

```diff
-                 return JJ[aZ[13]] = aZ[2], typeof qZ[JJ[aZ[1]]] === aZ[15] ? qZ[JJ[aZ[1]]] = function(...JJ) {
-                   for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[5]] = 'P!ANcFeiBQWsa(}~I,JVy#x0[lvGg^@Ywf+3Xp/UEo%D>qR]r2<$.*u&)9b`H=SkZz1:TCmK?j54hO_LMtd|"n687;{', JJ[aZ[0]] = "" + (JJ[aZ[1]] || ""), JJ[aZ[4]] = JJ[aZ[0]].length, JJ[aZ[10]] = [], JJ[aZ[51]] = aZ[1], JJ[aZ[21]] = aZ[1], JJ[a … [truncated]
-                     if (JJ[aZ[49]] = JJ[aZ[5]].indexOf(JJ[aZ[0]][JJ[aZ[11]]]), JJ[aZ[49]] !== -aZ[2])
-                       if (JJ[aZ[23]] < aZ[1]) JJ[aZ[23]] = JJ[aZ[49]];
-                       else {
-                         GZ(JJ[aZ[23]] += JJ[aZ[49]] * aZ[30], JJ[aZ[51]] |= JJ[aZ[23]] << JJ[aZ[21]], JJ[aZ[21]] += (JJ[aZ[23]] & aZ[32]) > aZ[33] ? aZ[34] : aZ[35]);
-                         do {
-                           GZ(JJ[aZ[10]].push(JJ[aZ[51]] & aZ[12]), JJ[aZ[51]] >>= aZ[11], JJ[aZ[21]] -= aZ[11])
-                         } while (JJ[aZ[21]] > aZ[23]);
-                         JJ[aZ[23]] = -aZ[2]
-                       } return JJ[aZ[23]] > -aZ[2] && JJ[aZ[10]].push((JJ[aZ[51]] | JJ[aZ[23]] << JJ[aZ[21]]) & aZ[12]), zZ(JJ[aZ[10]])
-                 }(jZ[JJ[aZ[1]]]) : qZ[JJ[aZ[1]]]
+                 return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = oX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
```

#### 533. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3626-L3629` → after: `L3459-L3475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3459-L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3459-L3475) · [Before (L3626-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3626-L3629)

```diff
-               try {
-                 JJ[-aZ[79]]
-               } catch (WJ) {
-                 JJ[-aZ[79]] = ""
+               throw Error(iX(104))
+             }
+           }
+           if ((RX[-pR[59]] & pR[68]) == pR[62]) {
+             if (UR(RX[pR[28]] = LX(), RX[pR[20]] = LX(), RX[pR[63]] = (RX[-pR[59]] & pR[48]) << pR[26] | RX[pR[28]] << pR[24] | RX[pR[20]]), RX[pR[63]] >= 2048) return nX(RX[pR[63]]), RX[pR[63]];
+             {
+               function cX(...XX) {
+                 for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = 'Z}sNF+A[{LgD/j7v^R*<~!=3wB0"tQ8WT#5bfMxeqVpc.]H,kGISYhi21O`?:yr_UJP&)E|6CKzol9uX@(d>m;4a%n$', XX[pR[69]] = "" + (XX[pR[2]] || ""), XX[pR[14]] = XX[pR[69]].length, XX[pR[72]] = [], XX[pR[7]] = pR[2], XX[pR[71]] = pR[2], XX[p … [truncated]
+                   if (XX[-pR[70]] = XX[pR[0]].indexOf(XX[pR[69]][XX[pR[3]]]), XX[-pR[70]] !== -pR[0])
+                     if (XX[pR[48]] < pR[2]) XX[pR[48]] = XX[-pR[70]];
+                     else {
+                       UR(XX[pR[48]] += XX[-pR[70]] * pR[31], XX[pR[7]] |= XX[pR[48]] << XX[pR[71]], XX[pR[71]] += (XX[pR[48]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
+                       do {
+                         UR(XX[pR[72]].push(XX[pR[7]] & pR[11]), XX[pR[7]] >>= pR[10], XX[pR[71]] -= pR[10])
+                       } while (XX[pR[71]] > pR[6]);
+                       XX[pR[48]] = -pR[0]
+ ... (1 more added lines; see GitHub link above)
```

#### 534. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3631-L3633` → after: `L3477-L3479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3477-L3479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3477-L3479) · [Before (L3631-L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3631-L3633)

```diff
-               for (GZ(eJ = ZJ(aZ[56]) + xJ(aZ[39]) + xJ(152) + aZ[80], sJ = "", nJ = cJ.length), PJ = aZ[1]; PJ < nJ; PJ += aZ[27]) {
-                 var FJ, iJ = cJ.charCodeAt(PJ) << aZ[67] | (PJ + aZ[2] < nJ ? cJ.charCodeAt(PJ + aZ[2]) << aZ[11] : aZ[1]) | (PJ + aZ[44] < nJ ? cJ.charCodeAt(PJ + aZ[44]) : aZ[1]);
-                 for (FJ = aZ[1]; FJ < aZ[10]; FJ++) PJ * aZ[11] + FJ * aZ[21] > cJ.length * aZ[11] ? sJ += JJ[-aZ[79]] : sJ += eJ.charAt(iJ >>> aZ[21] * (aZ[27] - FJ) & aZ[20])
+ 
+               function dX(...XX) {
+                 return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = cX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
```

#### 535. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3635` → after: `L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3481) · [Before (L3635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3635)

```diff
-               return sJ
+               throw Error(dX(pR[46]))
```

#### 536. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3638-L3642` → after: `L3488-L3509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3488-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3488-L3509) · [Before (L3638-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3638-L3642)

```diff
-             function PJ(...JJ) {
-               var ZJ, cJ;
-               for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = "", JJ[aZ[82]] = -aZ[2]); ++JJ[aZ[82]] < JJ[aZ[1]].length;) GZ(ZJ = JJ[aZ[1]].charCodeAt(JJ[aZ[82]]), cJ = JJ[aZ[82]] + aZ[2] < JJ[aZ[1]].length ? JJ[aZ[1]].charCodeAt(JJ[aZ[82]] + aZ[2]) : aZ[1]), 55296 <= ZJ && ZJ <= 56319 & … [truncated]
-               return JJ[aZ[2]]
-             }
+         function dX(...RX) {
+           for (UR(RX[pR[12]] = pR[0], XX[pR[39]] = fX(RX[pR[2]]), XX[pR[29]] = XX[pR[39]].length, XX[-pR[56]] = pR[2], RX[pR[74]] = [], RX[pR[14]] = pR[18]);
+             (RX[pR[14]] = cX()) !== pR[73];) RX[pR[74]].push(RX[pR[14]]);
+           return aX(RX[pR[74]])
+         }
+         XX[pR[12]] = pR[0], XX[pR[0]] = String.fromCharCode, UR(XX[pR[39]] = pR[18], XX[pR[29]] = pR[18], XX[-pR[56]] = pR[18]), UR(XX[pR[2]].version = CX(pR[37]), XX[pR[2]].encode = iX, XX[pR[2]].decode = dX)
+       }(typeof exports === BR(108) + BR(109) ? this.utf8 = {} : exports)
+     }(), UR(bR = (...XX) => {
+       UR(XX[pR[12]] = pR[0], XX[pR[15]] = pR[2]);
+       for (const RX in XX[pR[2]]) {
+         function CX(...XX) {
+           for (UR(XX[pR[12]] = pR[0], XX[pR[0]] = '}LAODmRNfSVJCpHqKbjke09w;B_@7!TPY%yzh#)d<v[x,s^gMr/n]GlIE~`cQ26X&{+ia*31"t4|FU(=.u$W5>Zo?8:', XX[pR[13]] = "" + (XX[pR[2]] || ""), XX[pR[20]] = XX[pR[13]].length, XX[pR[19]] = [], XX[pR[52]] = pR[2], XX[pR[24]] = pR[2], XX[pR[76] … [truncated]
+             if (XX[-pR[75]] = XX[pR[0]].indexOf(XX[pR[13]][XX[pR[10]]]), XX[-pR[75]] !== -pR[0])
+               if (XX[pR[76]] < pR[2]) XX[pR[76]] = XX[-pR[75]];
+               else {
+                 UR(XX[pR[76]] += XX[-pR[75]] * pR[31], XX[pR[52]] |= XX[pR[76]] << XX[pR[24]], XX[pR[24]] += (XX[pR[76]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
+ ... (6 more added lines; see GitHub link above)
```

#### 537. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3644-L3648` → after: `L3511-L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3511-L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3511-L3513) · [Before (L3644-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3644-L3648)

```diff
-             function xJ(...JJ) {
-               for (GZ(JJ[aZ[13]] = aZ[2], JJ[aZ[2]] = Array(JJ[aZ[1]].length >> aZ[44])), JJ[aZ[44]] = aZ[1]; JJ[aZ[44]] < JJ[aZ[2]].length; JJ[aZ[44]]++) JJ[aZ[2]][JJ[aZ[44]]] = aZ[1];
-               for (JJ[aZ[44]] = aZ[1]; JJ[aZ[44]] < JJ[aZ[1]].length * aZ[11]; JJ[aZ[44]] += aZ[11]) JJ[aZ[2]][JJ[aZ[44]] >> aZ[51]] |= (JJ[aZ[1]].charCodeAt(JJ[aZ[44]] / aZ[11]) & aZ[12]) << aZ[88] - JJ[aZ[44]] % aZ[90];
-               return JJ[aZ[2]]
-             }
+         function fX(...XX) {
+           return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = CX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
+         }
```

#### 538. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3650-L3653` → after: `L3515-L3516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3515-L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3515-L3516) · [Before (L3650-L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3650-L3653)

```diff
-             function FJ(...JJ) {
-               for (GZ(JJ[aZ[13]] = aZ[2], JJ[-aZ[89]] = ""), JJ[aZ[28]] = aZ[1]; JJ[aZ[28]] < JJ[aZ[1]].length * aZ[90]; JJ[aZ[28]] += aZ[11]) JJ[-aZ[89]] += String.fromCharCode(JJ[aZ[1]][JJ[aZ[28]] >> aZ[51]] >>> aZ[88] - JJ[aZ[28]] % aZ[90] & aZ[12]);
-               return JJ[-aZ[89]]
-             }
+         function aX() {
+           var XX;
```

#### 539. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3656` → after: `L3552-L3563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3552-L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3552-L3563) · [Before (L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3656)

```diff
-               return JJ[aZ[13]] = aZ[44], JJ[aZ[1]] >>> JJ[aZ[2]] | JJ[aZ[1]] << aZ[90] - JJ[aZ[2]]
+               return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = function(...XX) {
+                 for (UR(XX[pR[12]] = pR[0], XX[-pR[63]] = 'yNTfZ{(!#WA=~cOm5hnBP0d}+)jl4kF7X?9xart.:i@;|e>o<YG$[3VwL*vR]IDHu^1/E8"MqCp&6b%gKz_J2`UQ,sS', XX[pR[28]] = "" + (XX[pR[2]] || ""), XX[pR[88]] = XX[pR[28]].length, XX[pR[39]] = [], XX[pR[52]] = pR[2], XX[pR[8]] = pR[2], XX … [truncated]
+                   if (XX[pR[5]] = XX[-pR[63]].indexOf(XX[pR[28]][XX[-pR[87]]]), XX[pR[5]] !== -pR[0])
+                     if (XX[pR[6]] < pR[2]) XX[pR[6]] = XX[pR[5]];
+                     else {
+                       UR(XX[pR[6]] += XX[pR[5]] * pR[31], XX[pR[52]] |= XX[pR[6]] << XX[pR[8]], XX[pR[8]] += (XX[pR[6]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
+                       do {
+                         UR(XX[pR[39]].push(XX[pR[52]] & pR[11]), XX[pR[52]] >>= pR[10], XX[pR[8]] -= pR[10])
+                       } while (XX[pR[8]] > pR[6]);
+                       XX[pR[6]] = -pR[0]
+                     } return XX[pR[6]] > -pR[0] && XX[pR[39]].push((XX[pR[52]] | XX[pR[6]] << XX[pR[8]]) & pR[11]), VR(XX[pR[39]])
+               }(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
```

#### 540. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3660` → after: `L3567-L3572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3567-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3567-L3572) · [Before (L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3660)

```diff
-               return JJ[aZ[13]] = aZ[44], JJ[aZ[1]] >>> JJ[aZ[2]]
+               if (XX[pR[12]] = pR[0], !XX[pR[2]]) return -pR[0];
+               const RX = CX(XX[pR[2]].left),
+                 fX = CX(XX[pR[2]].right),
+                 aX = Math.abs(RX - fX);
+               if (RX === 1 / 0 || fX === 1 / 0 || aX > pR[0]) return 1 / 0;
+               return Math.max(RX, fX) + pR[0]
```

#### 541. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3662-L3664` → after: `L3574-L3591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3574-L3591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3574-L3591) · [Before (L3662-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3662-L3664)

```diff
- 
-             function SJ(...JJ) {
-               return JJ[aZ[13]] = aZ[27], JJ[aZ[1]] & JJ[aZ[2]] ^ ~JJ[aZ[1]] & JJ[aZ[44]]
+             XX[pR[12]] = pR[2], window[RX(120) + RX(121) + RX(122) + "_"] = {
+               buildCharacterMap: function(XX) {
+                 const RX = {};
+                 for (let CX of XX.replace(/[^w]/g, "").toLowerCase()) RX[CX] = RX[CX] + pR[0] || pR[0];
+                 return RX
+               },
+               isAnagrams: function(...XX) {
+                 XX[pR[12]] = pR[13];
+                 const RX = buildCharMap(XX[pR[2]]),
+                   CX = buildCharMap(XX[pR[0]]);
+                 for (let fX in RX)
+                   if (RX[fX] !== CX[fX]) return pR[73];
+                 return Object.keys(RX).length !== Object.keys(CX).length ? pR[73] : pR[96]
+               },
+               isBalanced: function(...XX) {
+                 return XX[pR[12]] = pR[0], CX(XX[pR[2]]) !== 1 / 0
+ ... (2 more added lines; see GitHub link above)
```

#### 542. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3667-L3669` → after: `L3627-L3629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3627-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3627-L3629) · [Before (L3667-L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3667-L3669)

```diff
-             function RJ(...JJ) {
-               return JJ[aZ[13]] = aZ[27], JJ[aZ[1]] & JJ[aZ[2]] ^ JJ[aZ[1]] & JJ[aZ[44]] ^ JJ[aZ[2]] & JJ[aZ[44]]
-             }
+         function aX(...XX) {
+           return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = fX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
+         }
```

#### 543. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3671-L3672` → after: `L3631-L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3631-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3631-L3642) · [Before (L3671-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3671-L3672)

```diff
-             function CJ(...JJ) {
-               return JJ[aZ[13]] = aZ[2], iJ(JJ[aZ[1]], aZ[44]) ^ iJ(JJ[aZ[1]], aZ[34]) ^ iJ(JJ[aZ[1]], 22)
+         function nX(...XX) {
+           XX[pR[12]] = pR[2];
+           const RX = require("big-integer");
+           UR(XX[pR[15]] = class {
+             static randomPrime(...XX) {
+               XX[pR[12]] = pR[0];
+               const CX = RX.one.shiftLeft(XX[pR[2]] - pR[0]),
+                 fX = RX.one.shiftLeft(XX[pR[2]]).prev();
+               for (; pR[96];) {
+                 let XX = RX.randBetween(CX, fX);
+                 if (XX.isProbablePrime(256)) return XX
+               }
```

#### 544. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3674-L3676` → after: `L3644-L3656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3644-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3644-L3656) · [Before (L3674-L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3674-L3676)

```diff
- 
-             function tJ(...JJ) {
-               return JJ[aZ[13]] = aZ[2], iJ(JJ[aZ[1]], aZ[21]) ^ iJ(JJ[aZ[1]], aZ[114]) ^ iJ(JJ[aZ[1]], 25)
+             static generate(...XX) {
+               XX[pR[12]] = pR[0];
+               const CX = RX(65537);
+               let fX, aX;
+               XX[-pR[97]] = pR[18];
+               do {
+                 UR(fX = this.randomPrime(XX[pR[2]] / pR[13]), aX = this.randomPrime(XX[pR[2]] / pR[13]), XX[-pR[97]] = RX.lcm(fX.prev(), aX.prev()))
+               } while (RX.gcd(CX, XX[-pR[97]]).notEquals(pR[0]) || fX.minus(aX).abs().shiftRight(XX[pR[2]] / pR[13] - pR[29]).isZero());
+               return {
+                 e: CX,
+                 n: fX.multiply(aX),
+                 d: CX.modInv(XX[-pR[97]])
+               }
```

#### 545. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3678-L3680` → after: `L3658-L3677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3658-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3658-L3677) · [Before (L3678-L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3678-L3680)

```diff
- 
-             function gJ(...JJ) {
-               return JJ[aZ[13]] = aZ[2], iJ(JJ[aZ[1]], aZ[23]) ^ iJ(JJ[aZ[1]], aZ[85]) ^ hJ(JJ[aZ[1]], aZ[27])
+             static encrypt(...XX) {
+               return XX[pR[12]] = pR[14], RX(XX[pR[2]]).modPow(XX[pR[13]], XX[pR[0]])
+             }
+             static decrypt(XX, CX, fX) {
+               return RX(XX).modPow(CX, fX)
+             }
+             static encode(...XX) {
+               XX[pR[12]] = pR[0];
+               const CX = XX[pR[2]].split("").map((XX => XX.charCodeAt())).join("");
+               return RX(CX)
+             }
+             static decode(...XX) {
+               XX[pR[12]] = pR[0];
+               const RX = XX[pR[2]].toString();
+               XX[pR[15]] = "";
+               for (let CX = pR[2]; CX < RX.length; CX += pR[13]) {
+ ... (4 more added lines; see GitHub link above)
```

#### 546. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3684` → after: `L3747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3747) · [Before (L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3684)

```diff
-               return JJ[aZ[13]] = aZ[2], iJ(JJ[aZ[1]], 17) ^ iJ(JJ[aZ[1]], aZ[92]) ^ hJ(JJ[aZ[1]], aZ[91])
+               return XX[pR[12]] = pR[0], XX[pR[2]][pR[0]] * pR[110] + (XX[pR[2]][pR[2]] < pR[2] ? pR[109] | XX[pR[2]][pR[2]] : XX[pR[2]][pR[2]])
```

#### 547. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3688-L3691` → after: `L3751-L3759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3751-L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3751-L3759) · [Before (L3688-L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3688-L3691)

```diff
-               var cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, qJ, IJ;
-               for (GZ(ZJ[aZ[13]] = aZ[44], ZJ[aZ[5]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ZJ[-aZ[93]] = new Array(aZ[94])), GZ(ZJ[aZ[1]][ZJ[aZ[2]] >> aZ[51]] |= aZ[57] << aZ[88] - ZJ[aZ[2]] % aZ[90], ZJ[aZ[ … [truncated]
-                 for (GZ(cJ = ZJ[aZ[5]][aZ[1]], eJ = ZJ[aZ[5]][aZ[2]], sJ = ZJ[aZ[5]][aZ[44]], nJ = ZJ[aZ[5]][aZ[27]], WJ = ZJ[aZ[5]][aZ[10]], PJ = ZJ[aZ[5]][aZ[51]], xJ = ZJ[aZ[5]][aZ[21]], FJ = ZJ[aZ[5]][aZ[23]]), hJ = aZ[1]; hJ < aZ[94]; hJ++) GZ(ZJ[-aZ[93]][hJ] = hJ < aZ[67] ? … [truncated]
-                 GZ(ZJ[aZ[5]][aZ[1]] = jJ(cJ, ZJ[aZ[5]][aZ[1]]), ZJ[aZ[5]][aZ[2]] = jJ(eJ, ZJ[aZ[5]][aZ[2]]), ZJ[aZ[5]][aZ[44]] = jJ(sJ, ZJ[aZ[5]][aZ[44]]), ZJ[aZ[5]][aZ[27]] = jJ(nJ, ZJ[aZ[5]][aZ[27]]), ZJ[aZ[5]][aZ[10]] = jJ(WJ, ZJ[aZ[5]][aZ[10]]), ZJ[aZ[5]][aZ[51]] = jJ(PJ, ZJ[ … [truncated]
+               switch (XX[pR[12]] = pR[0], ((XX[pR[2]] & pR[109]) !== pR[2]) * pR[0] + (XX[pR[2]] < pR[2]) * pR[13]) {
+                 case pR[2]:
+                   return [XX[pR[2]] % pR[109], Math.trunc(XX[pR[2]] / pR[110])];
+                 case pR[0]:
+                   return [XX[pR[2]] % pR[109] - pR[109], Math.trunc(XX[pR[2]] / pR[110]) + pR[0]];
+                 case pR[13]:
+                   return [((XX[pR[2]] + pR[109]) % pR[109] + pR[109]) % pR[109], Math.round(XX[pR[2]] / pR[110])];
+                 case pR[14]:
+                   return [XX[pR[2]] % pR[109], Math.trunc(XX[pR[2]] / pR[110])]
```

#### 548. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3695` → after: `L3762-L3766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3762-L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3762-L3766) · [Before (L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3695)

```diff
- 
+             XX[pR[12]] = pR[2], UR(XX[-pR[77]] = RX([pR[13], pR[19]]), XX[pR[77]] = RX([pR[0], pR[13]]), XX[pR[7]] = XX[-pR[77]] + XX[pR[77]], XX[pR[8]] = XX[pR[7]] - XX[pR[77]], XX[pR[53]] = XX[pR[8]] * pR[13], XX[pR[3]] = XX[pR[53]] / pR[13], console.log(CX(XX[pR[7]])), console … [truncated]
+           }
+           NX(132) in MR && eX(), (0, hX[pR[7]])("3 ")
+         } else {
+           function bX(...XX) {
```

#### 549. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3697-L3711` → after: `L3768-L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3768-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3768-L3783) · [Before (L3697-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3697-L3711)

```diff
-               return GZ(JJ[aZ[13]] = aZ[44], JJ[aZ[5]] = (JJ[aZ[1]] & aZ[95]) + (JJ[aZ[2]] & aZ[95]), JJ[aZ[0]] = (JJ[aZ[1]] >> aZ[67]) + (JJ[aZ[2]] >> aZ[67]) + (JJ[aZ[5]] >> aZ[67])), JJ[aZ[0]] << aZ[67] | JJ[aZ[5]] & aZ[95]
-             }
-             return GZ(JJ[aZ[13]] = aZ[1], JJ[aZ[0]] = aZ[1], JJ[-aZ[79]] = ""), JJ[aZ[44]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079 … [truncated]
-               hex: function(...JJ) {
-                 return JJ[aZ[13]] = aZ[2], nJ(function(...JJ) {
-                   return JJ[aZ[13]] = aZ[2], FJ(qJ(xJ(JJ[aZ[1]]), JJ[aZ[1]].length * aZ[11]))
-                 }(PJ(JJ[aZ[1]])))
-               },
-               b64: cJ,
-               any: eJ,
-               hex_hmac: function(JJ, ZJ) {
-                 return nJ(sJ(PJ(JJ), PJ(ZJ)))
-               },
-               b64_hmac: cJ,
-               any_hmac: eJ
+               return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = function(XX) {
+                 var RX, CX, fX, aX, nX, AX, oX;
+                 for (UR(RX = "" + (XX || ""), CX = RX.length, fX = [], aX = pR[2], nX = pR[2], AX = -pR[0]), oX = pR[2]; oX < CX; oX++) {
+                   var iX = 'uPQWcy`NrHEA?q:/;^&Ox%m#1T}F[f{L=.*a5bSis"ln>p]<M,Z9+GjvhVK_4783d~XeUz!6$B(@DgtkCw20IRo)JY|'.indexOf(RX[oX]);
+                   if (iX !== -pR[0])
+                     if (AX < pR[2]) AX = iX;
+                     else {
+                       UR(AX += iX * pR[31], aX |= AX << nX, nX += (AX & pR[32]) > pR[33] ? pR[34] : pR[35]);
+                       do {
+                         UR(fX.push(aX & pR[11]), aX >>= pR[10], nX -= pR[10])
+                       } while (nX > pR[6]);
+                       AX = -pR[0]
+                     }
+                 }
+                 return AX > -pR[0] && fX.push((aX | AX << nX) & pR[11]), VR(fX)
+               }(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
```

#### 550. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3713` → after: `L3785-L3787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3785-L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3785-L3787) · [Before (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3713)

```diff
-           }(), console.log(JJ[aZ[4]]))
+             XX[pR[12]] = pR[2], UR(XX[-pR[111]] = RX(134) + RX(135) + RX(136) + RX(137) + RX(138) + RX(pR[63]) + "om", XX[pR[112]] = RX(140) + RX(pR[59]) + RX(pR[76]) + RX(143) + "?", XX[pR[20]] = RX(144) + RX(145) + RX(pR[1]) + ")", XX[-pR[111]].match(XX[pR[112]] + XX[pR[20]]))
+           }
+           oX(133) in MR && bX(), eR()
```

#### 551. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3715` → after: `L3789-L3814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3789-L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3789-L3814) · [Before (L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3715)

```diff
-         ZJ(135) + "t" in VZ && CJ(), (0, SJ[aZ[14]])("5 ")
+       } else {
+         function QX(...XX) {
+           for (UR(XX[pR[12]] = pR[0], XX[pR[67]] = 'O4S~a6+3tKu}CTBlP%fJ[M>eX9"{vRV)Nh*m#q=bkY!zF0^&:U(`@wsiI5|2xZ,noDAL<dg?QH_E8r/.Wcpy$17G];j', XX[pR[13]] = "" + (XX[pR[2]] || ""), XX[pR[20]] = XX[pR[13]].length, XX[pR[39]] = [], XX[pR[52]] = pR[2], XX[pR[24]] = pR[2], XX[pR[53 … [truncated]
+             if (XX[pR[44]] = XX[pR[67]].indexOf(XX[pR[13]][XX[pR[98]]]), XX[pR[44]] !== -pR[0])
+               if (XX[pR[53]] < pR[2]) XX[pR[53]] = XX[pR[44]];
+               else {
+                 UR(XX[pR[53]] += XX[pR[44]] * pR[31], XX[pR[52]] |= XX[pR[53]] << XX[pR[24]], XX[pR[24]] += (XX[pR[53]] & pR[32]) > pR[33] ? pR[34] : pR[35]);
+                 do {
+                   UR(XX[pR[39]].push(XX[pR[52]] & pR[11]), XX[pR[52]] >>= pR[10], XX[pR[24]] -= pR[10])
+                 } while (XX[pR[24]] > pR[6]);
+                 XX[pR[53]] = -pR[0]
+               } return XX[pR[53]] > -pR[0] && XX[pR[39]].push((XX[pR[52]] | XX[pR[53]] << XX[pR[24]]) & pR[11]), VR(XX[pR[39]])
+         }
+ 
+         function TX(...XX) {
+           return XX[pR[12]] = pR[0], typeof QR[XX[pR[2]]] === pR[17] ? QR[XX[pR[2]]] = QX(TR[XX[pR[2]]]) : QR[XX[pR[2]]]
+ ... (10 more added lines; see GitHub link above)
```

#### 552. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3722` → after: `L3821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3821) · [Before (L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3722)

```diff
-     const uZ = () => MZ || YZ && VJ.d.isInGame(),
+     const mR = () => yR || kR && UX.e.isInGame(),
```

#### 553. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3734` → after: `L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3833) · [Before (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3734)

```diff
-         window.removeEventListener("wheel", OZ), GJ.isIframed && !(0, PJ.q)() && (MZ || YZ) && window.addEventListener("wheel", OZ, {
+         window.removeEventListener("wheel", vR), FX.isIframed && !(0, oX.r)() && (yR || kR) && window.addEventListener("wheel", vR, {
```

#### 554. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3748` → after: `L3847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3847) · [Before (L3748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3748)

```diff
-       gJ.j.ph("QTEMouseState", {
+       eX.j.ed("QTEMouseState", {
```

#### 555. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3755-L3756` → after: `L3854-L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3854-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3854-L3855) · [Before (L3755-L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3755-L3756)

```diff
-       const iJ = (0, vJ.e)();
-       iJ.PZJ = null !== (ZJ = function(JJ, ZJ) {
+       const cX = (0, BX.f)();
+       cX.qXX = null !== (RX = function(XX, RX) {
```

#### 556. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3761` → after: `L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3860) · [Before (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3761)

```diff
-         const nJ = null !== (cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.J9) && void 0 !== cJ ? cJ : null;
+         const nX = null !== (CX = null === RX || void 0 === RX ? void 0 : RX.R7) && void 0 !== CX ? CX : null;
```

#### 557. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3763-L3764` → after: `L3862-L3863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3862-L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3862-L3863) · [Before (L3763-L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3763-L3764)

```diff
-         const WJ = null !== (eJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.position) && void 0 !== eJ ? eJ : null;
-         if (sJ.playerCanChangePos(JJ.Yk, WJ[0], WJ[1], WJ[2])) return null;
+         const AX = null !== (fX = null === RX || void 0 === RX ? void 0 : RX.position) && void 0 !== fX ? fX : null;
+         if (aX.playerCanChangePos(XX.kF, AX[0], AX[1], AX[2])) return null;
```

#### 558. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3772-L3780` → after: `L3871-L3879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3871-L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3871-L3879) · [Before (L3772-L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3772-L3780)

```diff
-         JJ.AZJ && (xJ = [...JJ.AZJ], JJ.Z5(xJ, xJ));
-         const FJ = (xJ ? JJ.camera.PU : 0) + sJ.getBlockReach(JJ.Yk);
-         return JJ.pickBlock(xJ, JJ.bZJ, FJ, ((ZJ, cJ, eJ, nJ) => 0 !== ZJ && ("Board" !== sJ.getMetaInfo(ZJ).rootName || sJ.playerCanChangePos(JJ.Yk, cJ, eJ, nJ) || PJ(cJ, eJ, nJ))))
-       }(iJ, iJ.PZJ)) && void 0 !== ZJ ? ZJ : iJ.PZJ;
-       const SJ = null !== (cJ = null === (sJ = iJ.PZJ) || void 0 === sJ ? void 0 : sJ.position) && void 0 !== cJ ? cJ : null,
-         RJ = null !== (nJ = iJ.bZJ) && void 0 !== nJ ? nJ : iJ.camera.B5(),
-         tJ = vJ.g.localPlayerPickActionHelper.getPickEntityResult(RJ),
-         pJ = null !== (WJ = iJ.PZJ) && void 0 !== WJ && WJ.J9 ? (0, OJ.g)(iJ.PZJ.J9) : "Air",
-         qJ = JJ === CJ.b.UpFirePrimary || JJ === CJ.b.UpFireSecondary,
+         XX.fRX && (iX = [...XX.fRX], XX.lH(iX, iX));
+         const LX = (iX ? XX.camera.yI : 0) + aX.getBlockReach(XX.kF);
+         return XX.pickBlock(iX, XX.aRX, LX, ((RX, CX, fX, nX) => 0 !== RX && ("Board" !== aX.getMetaInfo(RX).rootName || aX.playerCanChangePos(XX.kF, CX, fX, nX) || oX(CX, fX, nX))))
+       }(cX, cX.qXX)) && void 0 !== RX ? RX : cX.qXX;
+       const hX = null !== (CX = null === (aX = cX.qXX) || void 0 === aX ? void 0 : aX.position) && void 0 !== CX ? CX : null,
+         PX = null !== (nX = cX.aRX) && void 0 !== nX ? nX : cX.camera.sH(),
+         NX = BX.h.localPlayerPickActionHelper.getPickEntityResult(PX),
+         bX = null !== (AX = cX.qXX) && void 0 !== AX && AX.R7 ? (0, KX.g)(cX.qXX.R7) : "Air",
+         QX = XX === GX.c.UpFirePrimary || XX === GX.c.UpFireSecondary,
```

#### 559. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3782` → after: `L3881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3881) · [Before (L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3782)

```diff
-         IJ = qJ ? JJ === CJ.b.UpFireSecondary : JJ === CJ.b.DownFireSecondary,
+         uX = QX ? XX === GX.c.UpFireSecondary : XX === GX.c.DownFireSecondary,
```

#### 560. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3784-L3785` → after: `L3883-L3884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3883-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3883-L3884) · [Before (L3784-L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3784-L3785)

```diff
-       gJ.j.ph("mouseState", {
-         Sx: JJ,
+       eX.j.ed("mouseState", {
+         Pi: XX,
```

#### 561. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3787-L3792` → after: `L3886-L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3886-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3886-L3891) · [Before (L3787-L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3787-L3792)

```diff
-       }), (0, eJ.sendColyMessage)(hJ.Rh, {
-         Sx: JJ,
-         Rx: wJ,
-         DW: SJ,
-         BW: tJ
-       }, !0), (0, vJ.c)().client.triggerGameCallback(jJ, iJ.Yk, IJ, null !== (PJ = null === SJ || void 0 === SJ ? void 0 : SJ[0]) && void 0 !== PJ ? PJ : null, null !== (xJ = null === SJ || void 0 === SJ ? void 0 : SJ[1]) && void 0 !== xJ ? xJ : null, null !== (FJ = null === SJ | … [truncated]
+       }), (0, fX.sendColyMessage)(dX.gh, {
+         Pi: XX,
+         Gi: jX,
+         yA: hX,
+         kA: NX
+       }, !0), (0, BX.c)().client.triggerGameCallback(TX, cX.kF, uX, null !== (oX = null === hX || void 0 === hX ? void 0 : hX[0]) && void 0 !== oX ? oX : null, null !== (iX = null === hX || void 0 === hX ? void 0 : hX[1]) && void 0 !== iX ? iX : null, null !== (LX = null === hX | … [truncated]
```

#### 562. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3798-L3799` → after: `L3897-L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3897-L3898) · [Before (L3798-L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3798-L3799)

```diff
-         const JJ = (0, vJ.e)();
-         return (0, MJ.G)(JJ) || !1 !== JJ.Iw.canCustomiseChar
+         const XX = (0, BX.f)();
+         return (0, kX.E)(XX) || !1 !== XX.UW.canCustomiseChar
```

#### 563. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3803` → after: `L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3902) · [Before (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3803)

```diff
-   40670: (JJ, ZJ, cJ) => {
+   40702: (XX, RX, CX) => {
```

#### 564. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3808` → after: `L3907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3907) · [Before (L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3808)

```diff
-     var eJ = cJ(39924);
+     var fX = CX(39934);
```

#### 565. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3816` → after: `L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3915) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3816)

```diff
-       sJ = JJ, JJ ? eJ.g.setMultiplierType("emoteWheel", 0) : eJ.g.removeMultiplier("emoteWheel")
+       aX = XX, XX ? fX.e.setMultiplierType("emoteWheel", 0) : fX.e.removeMultiplier("emoteWheel")
```

#### 566. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3819` → after: `L3918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3918) · [Before (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3819)

```diff
-   40686: (JJ, ZJ, cJ) => {
+   40711: (XX, RX, CX) => {
```

#### 567. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3821` → after: `L3920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3920) · [Before (L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3821)

```diff
-       return Boolean(JJ.Iw.useInventory && JJ.Iw.useFullInventory && JJ.aE.PcJ(JJ.Yk))
+       return Boolean(XX.UW.useInventory && XX.UW.useFullInventory && XX.PJ.lRX(XX.kF))
```

#### 568. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3824` → after: `L3923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3923) · [Before (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3824)

```diff
-       c: () => eJ
+       b: () => fX
```

#### 569. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3827` → after: `L3926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3926) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3827)

```diff
-   40563: (JJ, ZJ, cJ) => {
+   40596: (XX, RX, CX) => {
```

#### 570. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3829-L3830` → after: `L3928-L3929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3928-L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3928-L3929) · [Before (L3829-L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3829-L3830)

```diff
-       c: () => nJ,
-       d: () => sJ
+       e: () => nX,
+       g: () => aX
```

#### 571. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3832` → after: `L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3931) · [Before (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3832)

```diff
-     var eJ = cJ(38643);
+     var fX = CX(38608);
```

#### 572. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3849-L3850` → after: `L3948-L3949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3948-L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3948-L3949) · [Before (L3849-L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3849-L3850)

```diff
-             Sc: ZJ,
-             Rc: cJ
+             NC: RX,
+             eC: CX
```

#### 573. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3853` → after: `L3952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3952) · [Before (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3853)

```diff
-         PJ = null === WJ ? cJ : null,
+         oX = null === AX ? CX : null,
```

#### 574. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3855-L3858` → after: `L3954-L3957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3954-L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3954-L3957) · [Before (L3855-L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3855-L3858)

```diff
-           Sc: xJ = null,
-           Rc: FJ = 0
-         } = null !== WJ && void 0 !== WJ ? WJ : {};
-       JJ.animateEntity(ZJ, eJ.c.Custom, PJ, sJ, nJ, xJ, FJ)
+           NC: iX = null,
+           eC: LX = 0
+         } = null !== AX && void 0 !== AX ? AX : {};
+       XX.animateEntity(RX, fX.h.Custom, oX, aX, nX, iX, LX)
```

#### 575. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3861` → after: `L3960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3960) · [Before (L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3861)

```diff
-   40678: (JJ, ZJ, cJ) => {
+   40706: (XX, RX, CX) => {
```

#### 576. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3863` → after: `L3962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3962) · [Before (L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3863)

```diff
-       b: () => iJ
+       d: () => cX
```

#### 577. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3865-L3867` → after: `L3964-L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3964-L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3964-L3966) · [Before (L3865-L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3865-L3867)

```diff
-     var eJ = cJ(39874),
-       sJ = cJ(378),
-       nJ = cJ(2396);
+     var fX = CX(39894),
+       aX = CX(395),
+       nX = CX(2458);
```

#### 578. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3871-L3874` → after: `L3970-L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3970-L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3970-L3973) · [Before (L3871-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3871-L3874)

```diff
-       const WJ = (0, nJ.e)(),
-         PJ = null !== (JJ = null === (ZJ = WJ.aE.scJ(WJ.Yk)) || void 0 === ZJ ? void 0 : ZJ.selectedItem) && void 0 !== JJ ? JJ : null,
-         xJ = PJ ? (0, nJ.c)().getItemStat(WJ.Yk, PJ.name, "attackCooldownMs") : null,
-         FJ = (0, sJ.ud)(xJ, null === PJ || void 0 === PJ || null === (cJ = PJ.attributes.customAttributes) || void 0 === cJ || null === (eJ = cJ.enchantments) || void 0 === eJ ? void 0 : eJ["Attack Speed"]);
+       const AX = (0, nX.f)(),
+         oX = null !== (XX = null === (RX = AX.PJ.vRX(AX.kF)) || void 0 === RX ? void 0 : RX.selectedItem) && void 0 !== XX ? XX : null,
+         iX = oX ? (0, nX.c)().getItemStat(AX.kF, oX.name, "attackCooldownMs") : null,
+         LX = (0, aX.Jd)(iX, null === oX || void 0 === oX || null === (CX = oX.attributes.customAttributes) || void 0 === CX || null === (fX = CX.enchantments) || void 0 === fX ? void 0 : fX["Attack Speed"]);
```

#### 579. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3895-L3896` → after: `L3994-L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R3994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L3994-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L3994-L3995) · [Before (L3895-L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3895-L3896)

```diff
-     var xJ = cJ(40670),
-       FJ = cJ(1325);
+     var iX = CX(40702),
+       LX = CX(1385);
```

#### 580. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3905` → after: `L4004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4004) · [Before (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3905)

```diff
-             if (ZJ.noteTry(JJ, cJ), this.tries = ZJ, (0, FJ.w)() && !(0, xJ.c)()) {
+             if (RX.noteTry(XX, CX), this.tries = RX, (0, LX.r)() && !(0, iX.c)()) {
```

#### 581. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3907-L3909` → after: `L4006-L4008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4006-L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4006-L4008) · [Before (L3907-L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3907-L3909)

```diff
-               (0, eJ.i)();
-               const JJ = (0, nJ.e)();
-               null === (sJ = JJ.aE.bcJ(JJ.Yk)) || void 0 === sJ || null === (PJ = sJ.WE) || void 0 === PJ || PJ.repeatAttack()
+               (0, fX.g)();
+               const XX = (0, nX.f)();
+               null === (aX = XX.PJ.nCX(XX.kF)) || void 0 === aX || null === (oX = aX.iJ) || void 0 === oX || oX.repeatAttack()
```

#### 582. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3934` → after: `L4033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4033) · [Before (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3934)

```diff
-   40570: (JJ, ZJ, cJ) => {
+   40600: (XX, RX, CX) => {
```

#### 583. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3937-L3941` → after: `L4036-L4040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4036-L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4036-L4040) · [Before (L3937-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3937-L3941)

```diff
-       f: () => iJ,
-       h: () => RJ,
-       k: () => SJ,
-       m: () => tJ,
-       q: () => hJ
+       d: () => cX,
+       g: () => PX,
+       i: () => hX,
+       l: () => NX,
+       n: () => dX
```

#### 584. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3943-L3948` → after: `L4042-L4047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4042-L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4042-L4047) · [Before (L3943-L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3943-L3948)

```diff
-     var eJ = cJ(40576),
-       sJ = cJ(38680),
-       nJ = cJ(2376),
-       WJ = cJ(2092),
-       PJ = cJ(18),
-       xJ = cJ(2396);
+     var fX = CX(40605),
+       aX = CX(38640),
+       nX = CX(2443),
+       AX = CX(2148),
+       oX = CX(27),
+       iX = CX(2458);
```

#### 585. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3964` → after: `L4063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4063) · [Before (L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3964)

```diff
-       hJ(), PJ.j.ph("playerRosterChanged", FJ.ids())
+       dX(), oX.j.ed("playerRosterChanged", LX.ids())
```

#### 586. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3970-L3971` → after: `L4069-L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4069-L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4069-L4070) · [Before (L3970-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3970-L3971)

```diff
-       const sJ = (0, xJ.e)();
-       return null === (cJ = sJ.fY[sJ.Yk]) || void 0 === cJ || null === (eJ = cJ[JJ]) || void 0 === eJ ? void 0 : eJ[ZJ]
+       const aX = (0, iX.f)();
+       return null === (CX = aX.Wk[aX.kF]) || void 0 === CX || null === (fX = CX[XX]) || void 0 === fX ? void 0 : fX[RX]
```

#### 587. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3992-L3993` → after: `L4091-L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4091-L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4091-L4092) · [Before (L3992-L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3992-L3993)

```diff
-           for (const JJ in WJ)(0, sJ.o)(nJ, JJ, WJ[JJ]);
-       (ZJ.length > 0 || cJ.length > 0) && PJ.j.ph("playerRosterChanged", FJ.ids())
+           for (const XX in AX)(0, aX.m)(nX, XX, AX[XX]);
+       (RX.length > 0 || CX.length > 0) && oX.j.ed("playerRosterChanged", LX.ids())
```

#### 588. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L3999-L4000` → after: `L4098-L4099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4098-L4099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4098-L4099) · [Before (L3999-L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L3999-L4000)

```diff
-         (0, sJ.h)(JJ);
-         for (const cJ in ZJ)(0, sJ.d)(JJ, cJ, ZJ[cJ])
+         (0, aX.e)(XX);
+         for (const CX in RX)(0, aX.b)(XX, CX, RX[CX])
```

#### 589. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4005` → after: `L4104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4104) · [Before (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4005)

```diff
-       return JJ === (0, xJ.e)().Vk || (0, xJ.c)().client.hasEntity(JJ)
+       return XX === (0, iX.f)().JF || (0, iX.c)().client.hasEntity(XX)
```

#### 590. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4008` → after: `L4107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4107) · [Before (L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4008)

```diff
-   39576: (JJ, ZJ, cJ) => {
+   39611: (XX, RX, CX) => {
```

#### 591. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4010-L4014` → after: `L4109-L4113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4109-L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4109-L4113) · [Before (L4010-L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4010-L4014)

```diff
-       b: () => HJ,
-       f: () => LJ,
-       j: () => bJ,
-       l: () => EJ,
-       n: () => aJ
+       d: () => JX,
+       e: () => SX,
+       g: () => WX,
+       i: () => ZX,
+       l: () => pX
```

#### 592. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4016-L4018` → after: `L4115-L4117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4115-L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4115-L4117) · [Before (L4016-L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4016-L4018)

```diff
-     var eJ = cJ(38576),
-       sJ = cJ(39584),
-       nJ = cJ(387),
+     var fX = CX(38542),
+       aX = CX(39618),
+       nX = CX(408),
```

#### 593. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4020-L4025` → after: `L4119-L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4119-L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4119-L4124) · [Before (L4020-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4020-L4025)

```diff
-       PJ = cJ(4725);
-     const xJ = new eJ.Jt,
-       FJ = new eJ.Jt,
-       iJ = new eJ.Jt,
-       hJ = new eJ.Jt,
-       SJ = new eJ.Jt,
+       oX = CX(4635);
+     const iX = new fX.tG,
+       LX = new fX.tG,
+       cX = new fX.tG,
+       dX = new fX.tG,
+       hX = new fX.tG,
```

#### 594. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4031-L4032` → after: `L4130-L4131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4130-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4130-L4131) · [Before (L4031-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4031-L4032)

```diff
-       tJ = new eJ.Jt(1, 0, 0),
-       gJ = new eJ.Jt(0, 1, 0),
+       NX = new fX.tG(1, 0, 0),
+       eX = new fX.tG(0, 1, 0),
```

#### 595. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4036-L4037` → after: `L4135-L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4135-L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4135-L4136) · [Before (L4036-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4036-L4037)

```diff
-       IJ = new eJ.Jt,
-       wJ = new sJ.b(0, 0, 0, 0);
+       uX = new fX.tG,
+       jX = new aX.d(0, 0, 0, 0);
```

#### 596. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4047` → after: `L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4146) · [Before (L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4047)

```diff
-         return Math.abs(cJ) <= PJ.e && Math.abs(eJ) <= (0, PJ.j)() ? {
+         return Math.abs(CX) <= oX.e && Math.abs(fX) <= (0, oX.n)() ? {
```

#### 597. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4052` → after: `L4151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4151) · [Before (L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4052)

```diff
-       iJ.VJJ(ZJ[0], ZJ[1], ZJ[2]),
+       cX.LXX(RX[0], RX[1], RX[2]),
```

#### 598. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4054-L4056` → after: `L4153-L4155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4153-L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4153-L4155) · [Before (L4054-L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4054-L4056)

```diff
-           const ZJ = JJ.Dh.SeJ(),
-             cJ = ZJ ? eJ.Matrix.FromArrayToRef(ZJ.worldMatrix, 0, jJ) : JJ.Dh.rM().activeCamera.getWorldMatrix();
-           eJ.Jt.TransformNormalToRef(tJ, cJ, hJ), hJ.normalize(), eJ.Jt.TransformNormalToRef(gJ, cJ, SJ), SJ.normalize()
+           const RX = XX.Yd.HCX(),
+             CX = RX ? fX.Matrix.FromArrayToRef(RX.worldMatrix, 0, TX) : XX.Yd.Bx().activeCamera.getWorldMatrix();
+           fX.tG.TransformNormalToRef(NX, CX, dX), dX.normalize(), fX.tG.TransformNormalToRef(eX, CX, hX), hX.normalize()
```

#### 599. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4058-L4059` → after: `L4157-L4158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4157-L4158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4157-L4158) · [Before (L4058-L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4058-L4059)

```diff
-       const WJ = eJ.Jt.Dot(iJ, hJ);
-       let xJ = -eJ.Jt.Dot(iJ, SJ);
+       const AX = fX.tG.Dot(cX, dX);
+       let iX = -fX.tG.Dot(cX, hX);
```

#### 600. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4061` → after: `L4160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4160) · [Before (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4061)

```diff
-       const FJ = null !== (cJ = null === (sJ = JJ.Dh.SeJ()) || void 0 === sJ ? void 0 : sJ.projectionMatrix) && void 0 !== cJ ? cJ : JJ.Dh.rM().activeCamera.getProjectionMatrix().m;
+       const LX = null !== (CX = null === (aX = XX.Yd.HCX()) || void 0 === aX ? void 0 : aX.projectionMatrix) && void 0 !== CX ? CX : XX.Yd.Bx().activeCamera.getProjectionMatrix().m;
```

#### 601. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4066-L4067` → after: `L4165-L4166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4165-L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4165-L4166) · [Before (L4066-L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4066-L4067)

```diff
-       const cJ = JJ.Dh.rM(),
-         sJ = cJ.TC(),
+       const CX = XX.Yd.Bx(),
+         aX = CX.gG(),
```

#### 602. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4071-L4073` → after: `L4170-L4172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4170-L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4170-L4172) · [Before (L4071-L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4071-L4073)

```diff
-       const PJ = JJ.Dh.SeJ(),
-         iJ = PJ ? IJ.VJJ(PJ.eye[0], PJ.eye[1], PJ.eye[2]) : JJ.Dh.camera.globalPosition;
-       xJ.VJJ(iJ.x + 10 * ZJ[0], iJ.y + 10 * ZJ[1], iJ.z + 10 * ZJ[2]);
+       const oX = XX.Yd.HCX(),
+         cX = oX ? uX.LXX(oX.eye[0], oX.eye[1], oX.eye[2]) : XX.Yd.camera.globalPosition;
+       iX.LXX(cX.x + 10 * RX[0], cX.y + 10 * RX[1], cX.z + 10 * RX[2]);
```

#### 603. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4075` → after: `L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4174) · [Before (L4075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4075)

```diff
-       return eJ.Jt.ProjectToRef(xJ, pJ, hJ, wJ, FJ), FJ.z < 0 || FJ.z > 1 ? null : (CJ.x = FJ.x / nJ * 100, CJ.y = FJ.y / WJ * 100, CJ)
+       return fX.tG.ProjectToRef(iX, bX, dX, jX, LX), LX.z < 0 || LX.z > 1 ? null : (GX.x = LX.x / nX * 100, GX.y = LX.y / AX * 100, GX)
```

#### 604. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4092` → after: `L4191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4191) · [Before (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4092)

```diff
-       return 1 / (null !== (ZJ = null === (cJ = JJ.Dh.SeJ()) || void 0 === cJ ? void 0 : cJ.projectionMatrix[0]) && void 0 !== ZJ ? ZJ : JJ.Dh.rM().activeCamera.getProjectionMatrix().m[0])
+       return 1 / (null !== (RX = null === (CX = XX.Yd.HCX()) || void 0 === CX ? void 0 : CX.projectionMatrix[0]) && void 0 !== RX ? RX : XX.Yd.Bx().activeCamera.getProjectionMatrix().m[0])
```

#### 605. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4096-L4098` → after: `L4195-L4197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4195-L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4195-L4197) · [Before (L4096-L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4096-L4098)

```diff
-       const eJ = JJ.Dh.SeJ(),
-         sJ = eJ ? eJ.worldMatrix : JJ.Dh.rM().activeCamera.getWorldMatrix().m,
-         nJ = JJ.hR;
+       const fX = XX.Yd.HCX(),
+         aX = fX ? fX.worldMatrix : XX.Yd.Bx().activeCamera.getWorldMatrix().m,
+         nX = XX.cP;
```

#### 606. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4104-L4106` → after: `L4203-L4205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4203-L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4203-L4205) · [Before (L4104-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4104-L4106)

```diff
-       const cJ = JJ.hR,
-         eJ = JJ.Dh.SeJ(),
-         sJ = eJ ? IJ.VJJ(eJ.eye[0], eJ.eye[1], eJ.eye[2]) : JJ.Dh.camera.globalPosition;
+       const CX = XX.cP,
+         fX = XX.Yd.HCX(),
+         aX = fX ? uX.LXX(fX.eye[0], fX.eye[1], fX.eye[2]) : XX.Yd.camera.globalPosition;
```

#### 607. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4111` → after: `L4210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4210) · [Before (L4111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4111)

```diff
-       return (0, PJ.g)(JJ, ZJ, PJ.e, (0, PJ.j)())
+       return (0, oX.g)(XX, RX, oX.e, (0, oX.n)())
```

#### 608. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4114` → after: `L4213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4213) · [Before (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4114)

```diff
-   40612: (JJ, ZJ, cJ) => {
+   40639: (XX, RX, CX) => {
```

#### 609. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4116` → after: `L4215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4215) · [Before (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4116)

```diff
-       e: () => PJ
+       b: () => oX
```

#### 610. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4118-L4120` → after: `L4217-L4219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4217-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4217-L4219) · [Before (L4118-L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4118-L4120)

```diff
-     var eJ = cJ(18),
-       sJ = cJ(1325),
-       nJ = cJ(2479);
+     var fX = CX(27),
+       aX = CX(1385),
+       nX = CX(2536);
```

#### 611. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4128` → after: `L4227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4227) · [Before (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4128)

```diff
-         }, this.controller = new nJ.j((ZJ => JJ.reconnect(ZJ)), {
+         }, this.controller = new nX.h((RX => XX.reconnect(RX)), {
```

#### 612. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4168` → after: `L4267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4267) · [Before (L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4168)

```diff
-         const ZJ = (0, nJ.x)(JJ);
+         const RX = (0, nX.y)(XX);
```

#### 613. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4171` → after: `L4270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4270) · [Before (L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4171)

```diff
-         cJ && !this.frozen ? (0, sJ.v)(WJ, {
+         CX && !this.frozen ? (0, aX.q)(AX, {
```

#### 614. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4173` → after: `L4272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4272) · [Before (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4173)

```diff
-         }) : !cJ && this.frozen && (0, sJ.t)(WJ), this.frozen = cJ, this.setListening("connected" !== JJ), eJ.j.ph(nJ.u, cJ ? "frozen" : JJ)
+         }) : !CX && this.frozen && (0, aX.o)(AX), this.frozen = CX, this.setListening("connected" !== XX), fX.j.ed(nX.v, CX ? "frozen" : XX)
```

#### 615. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4180` → after: `L4279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4279) · [Before (L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4180)

```diff
-   40620: (JJ, ZJ, cJ) => {
+   40647: (XX, RX, CX) => {
```

#### 616. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4182` → after: `L4281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4281) · [Before (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4182)

```diff
-       e: () => eJ
+       b: () => fX
```

#### 617. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4203` → after: `L4302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4302) · [Before (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4203)

```diff
-   40548: (JJ, ZJ, cJ) => {
+   40580: (XX, RX, CX) => {
```

#### 618. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4207-L4208` → after: `L4306-L4307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4306-L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4306-L4307) · [Before (L4207-L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4207-L4208)

```diff
-     var eJ = cJ(186),
-       sJ = cJ(387),
+     var fX = CX(210),
+       aX = CX(408),
```

#### 619. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4210-L4213` → after: `L4309-L4312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4309-L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4309-L4312) · [Before (L4210-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4210-L4213)

```diff
-       WJ = cJ(37883),
-       PJ = cJ(37888),
-       xJ = cJ(2396);
-     const FJ = eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
+       AX = CX(37837),
+       oX = CX(37839),
+       iX = CX(2458);
+     const LX = fX.d.Nb * fX.d.playerEyeToHeightRatio,
```

#### 620. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4242-L4244` → after: `L4341-L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4341-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4341-L4343) · [Before (L4242-L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4242-L4244)

```diff
-           const eJ = (0, PJ.c)(ZJ.soundName);
-           if (!eJ) return console.error(`AudioEntityManager: no sound found for "${ZJ.soundName}", dropping audio entity ${JJ}`), void this.remove(JJ);
-           const sJ = WJ.c.play(eJ, ZJ.volume, cJ, ZJ.maxHearDist, ZJ.refDistance, !0);
+           const fX = (0, oX.f)(RX.soundName);
+           if (!fX) return console.error(`AudioEntityManager: no sound found for "${RX.soundName}", dropping audio entity ${XX}`), void this.remove(XX);
+           const aX = AX.d.play(fX, RX.volume, CX, RX.maxHearDist, RX.refDistance, !0);
```

#### 621. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4251` → after: `L4350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4350) · [Before (L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4251)

```diff
-           const JJ = (0, xJ.e)();
+           const XX = (0, iX.f)();
```

#### 622. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4253` → after: `L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4352) · [Before (L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4253)

```diff
-           const ZJ = JJ.aE.vI(JJ.Yk);
+           const RX = XX.PJ.iW(XX.kF);
```

#### 623. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4256-L4257` → after: `L4355-L4356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4355-L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4355-L4356) · [Before (L4256-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4256-L4257)

```diff
-               if (!JJ.aE.wZJ(cJ, "position")) continue;
-               const sJ = JJ.aE.vI(cJ),
+               if (!XX.PJ.RRX(CX, "position")) continue;
+               const aX = XX.PJ.iW(CX),
```

#### 624. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4268` → after: `L4367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4367) · [Before (L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4268)

```diff
-   40635: (JJ, ZJ, cJ) => {
+   40659: (XX, RX, CX) => {
```

#### 625. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4270-L4271` → after: `L4369-L4370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4369-L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4369-L4370) · [Before (L4270-L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4270-L4271)

```diff
-       c: () => FJ,
-       e: () => iJ
+       b: () => LX,
+       d: () => cX
```

#### 626. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4273-L4278` → after: `L4372-L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4372-L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4372-L4377) · [Before (L4273-L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4273-L4278)

```diff
-     var eJ = cJ(1849),
-       sJ = cJ(186),
-       nJ = cJ(1813),
-       WJ = cJ(1940),
-       PJ = cJ(1215),
-       xJ = cJ(1140);
+     var fX = CX(1897),
+       aX = CX(210),
+       nX = CX(1864),
+       AX = CX(1989),
+       oX = CX(1288),
+       iX = CX(1216);
```

#### 627. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4281` → after: `L4380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4380) · [Before (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4281)

```diff
-         return "object" === typeof JJ && null !== JJ && JJ.code === sJ.e.VpnIp.code
+         return "object" === typeof XX && null !== XX && XX.code === aX.c.VpnIp.code
```

#### 628. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4290` → after: `L4389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4389) · [Before (L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4290)

```diff
-           } = await (0, xJ.postJsonWithMetricsCookiesAndJsonResponse)(`${PJ.clientSideServerUrls.indexUrl}/index/app-attestation`, {
+           } = await (0, iX.postJsonWithMetricsCookiesAndJsonResponse)(`${oX.clientSideServerUrls.indexUrl}/index/app-attestation`, {
```

#### 629. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4297` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4396) · [Before (L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4297)

```diff
-           return ZJ instanceof eJ.d && "failed" === ZJ.code ? (console.warn("The app couldn't get an App Check token:", ZJ), JJ.markAppAttestationTried()) : console.error("Failed to attest the app:", ZJ), !1
+           return RX instanceof fX.c && "failed" === RX.code ? (console.warn("The app couldn't get an App Check token:", RX), XX.markAppAttestationTried()) : console.error("Failed to attest the app:", RX), !1
```

#### 630. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4310` → after: `L4409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4409) · [Before (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4310)

```diff
-   40627: (JJ, ZJ, cJ) => {
+   40654: (XX, RX, CX) => {
```

#### 631. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4312-L4313` → after: `L4411-L4412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4411-L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4411-L4412) · [Before (L4312-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4312-L4313)

```diff
-       b: () => SJ,
-       c: () => iJ
+       c: () => hX,
+       f: () => cX
```

#### 632. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4315-L4318` → after: `L4414-L4417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4414-L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4414-L4417) · [Before (L4315-L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4315-L4318)

```diff
-     var eJ = cJ(186),
-       sJ = cJ(1962),
-       nJ = cJ(1229),
-       WJ = cJ(10250);
+     var fX = CX(210),
+       aX = CX(2024),
+       nX = CX(1298),
+       AX = CX(10144);
```

#### 633. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4327-L4328` → after: `L4426-L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4426-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4426-L4427) · [Before (L4327-L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4327-L4328)

```diff
-       } = JJ, sJ = eJ.e.duplicateLobbyNameError;
-       return (ZJ === sJ.code || ZJ === xJ) && (cJ === sJ.text || cJ === sJ.text + eJ.m)
+       } = XX, aX = fX.c.duplicateLobbyNameError;
+       return (RX === aX.code || RX === iX) && (CX === aX.text || CX === aX.text + fX.j)
```

#### 634. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4331` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4430) · [Before (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4331)

```diff
-       let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sJ.c;
+       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aX.e;
```

#### 635. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4334` → after: `L4433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4433) · [Before (L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4334)

```diff
-         (0, nJ.k)(ZJ);
+         (0, nX.s)(RX);
```

#### 636. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4343` → after: `L4442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4442) · [Before (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4343)

```diff
-     const hJ = new Set([eJ.e.duplicateLobbyNameError.code, eJ.e.lobbyCantBeCreated.code, eJ.e.roomDisposedEarlyError.code, eJ.e.roomDisposedLateError.code, eJ.e.serverRoomLimitReached.code]);
+     const dX = new Set([fX.c.duplicateLobbyNameError.code, fX.c.lobbyCantBeCreated.code, fX.c.roomDisposedEarlyError.code, fX.c.roomDisposedLateError.code, fX.c.serverRoomLimitReached.code]);
```

#### 637. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4347` → after: `L4446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4446) · [Before (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4347)

```diff
-       const ZJ = (0, WJ.c)(JJ);
+       const RX = (0, AX.f)(XX);
```

#### 638. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4351` → after: `L4450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4450) · [Before (L4351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4351)

```diff
-   40598: (JJ, ZJ, cJ) => {
+   40634: (XX, RX, CX) => {
```

#### 639. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4353-L4354` → after: `L4452-L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4452-L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4452-L4453) · [Before (L4353-L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4353-L4354)

```diff
-       d: () => nJ,
-       g: () => sJ
+       b: () => nX,
+       d: () => aX
```

#### 640. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4356` → after: `L4455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4455) · [Before (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4356)

```diff
-     var eJ = cJ(18);
+     var fX = CX(27);
```

#### 641. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4363` → after: `L4462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4462) · [Before (L4363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4363)

```diff
-       "refetchCode" !== JJ ? "Plugin|MobAiPlugin|ShowPetUi" !== JJ ? Promise.all([cJ.e(128), cJ.e(129), cJ.e(118), cJ.e(120), cJ.e(248)]).then((() => cJ(54323))).then((cJ => {
+       "refetchCode" !== XX ? "Plugin|MobAiPlugin|ShowPetUi" !== XX ? Promise.all([CX.e(128), CX.e(129), CX.e(118), CX.e(120), CX.e(248)]).then((() => CX(54128))).then((CX => {
```

#### 642. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4369-L4370` → after: `L4468-L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4468-L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4468-L4469) · [Before (L4369-L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4369-L4370)

```diff
-         console.error(`Game message ${JJ} failed`, ZJ)
-       })) : eJ.j.ph("showPetUi", ZJ) : eJ.j.ph("refetchCode")
+         console.error(`Game message ${XX} failed`, RX)
+       })) : fX.j.ed("showPetUi", RX) : fX.j.ed("refetchCode")
```

#### 643. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4373` → after: `L4472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4472) · [Before (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4373)

```diff
-   40642: (JJ, ZJ, cJ) => {
+   40664: (XX, RX, CX) => {
```

#### 644. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4375` → after: `L4474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4474) · [Before (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4375)

```diff
-       e: () => xJ
+       c: () => iX
```

#### 645. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4377-L4379` → after: `L4476-L4478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4476-L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4476-L4478) · [Before (L4377-L4379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4377-L4379)

```diff
-     var eJ = cJ(10250),
-       sJ = cJ(38044),
-       nJ = cJ(40648);
+     var fX = CX(10144),
+       aX = CX(38010),
+       nX = CX(40673);
```

#### 646. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4392` → after: `L4491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/185.js#L4491) · [Before (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/185.js#L4392)

```diff
-       if (JJ instanceof sJ.d) return {
+       if (XX instanceof aX.g) return {
```
