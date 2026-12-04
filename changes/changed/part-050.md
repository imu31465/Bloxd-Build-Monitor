# Changed — Bundle Modifications Report (Part 050 / 175)

- **Updated at**: `2026-12-05T00:12 JST`
- **Part**: `50 / 175` (**376** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 049](part-049.md) · [Part 051 →](part-051.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/189.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/189.js` (706 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3)

#### 291. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1481` → after: `L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1481) · [Before (L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1481)

```diff
-         return null === this.joinedAt ? "" : (0, FR.e)(performance.now() - this.joinedAt)
+         return null === this.joinedAt ? "" : (0, Cj.d)(performance.now() - this.joinedAt)
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1485-L1489` → after: `L1485-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1485-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1485-L1489) · [Before (L1485-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1485-L1489)

```diff
-         if (II === TI.e.gameOrPluginKick.code) return;
-         if (console.log(`Left room with code ${II}`), II === TI.e.serverUpdating.code) return (0, ZR.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, MI.d)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
-         this.dc.Kq(`Kicked from server with code ${II}`, new Error);
-         const WI = Object.keys(TI.e).find((RI => TI.e[RI].code === II));
-         (0, ZR.reportClientError)("disconnect", "Left room", null !== WI && void 0 !== WI ? WI : String(II)), yR.c.leftGame(this.gameNameWithVariation, II);
+         if (ss === Gs.d.gameOrPluginKick.code) return;
+         if (console.log(`Left room with code ${ss}`), ss === Gs.d.serverUpdating.code && !(0, Aj.j)()) return (0, Tj.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, rs.d)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
+         this.lq.yw(`Kicked from server with code ${ss}`, new Error);
+         const fs = Object.keys(Gs.d).find((ds => Gs.d[ds].code === ss));
+         (0, Tj.reportClientError)("disconnect", "Left room", null !== fs && void 0 !== fs ? fs : String(ss)), sd.b.leftGame(this.gameNameWithVariation, ss);
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1492) · [Before (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1492)

```diff
-           closeReason: null !== RI && void 0 !== RI ? RI : "",
+           closeReason: null !== ds && void 0 !== ds ? ds : "",
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1496` → after: `L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1496) · [Before (L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1496)

```diff
-           reason: `You have disconnected from the server.\n${QI.reason}`,
+           reason: `You have disconnected from the server.\n${Bs.reason}`,
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1503` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1503) · [Before (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1503)

```diff
-         return (0, VR.t)(this.gameNameWithVariation, this.lobbyName)
+         return (0, aj.w)(this.gameNameWithVariation, this.lobbyName)
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1511` → after: `L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1511) · [Before (L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1511)

```diff
-         if (null !== (WI = RI) && void 0 !== WI && WI.endsWith(TI.q) && (this.userContext.invalidateTrafficCode(), RI = RI.replace(TI.q, "")), II === TI.e.outdatedVersion.code) return console.error("Outdated client with version ", eI.e, ", refreshing page"), (0, kI.reloadBloxd)() … [truncated]
+         if (null !== (fs = ds) && void 0 !== fs && fs.endsWith(Gs.l) && (this.userContext.invalidateTrafficCode(), ds = ds.replace(Gs.l, "")), ss === Gs.d.outdatedVersion.code) return console.error("Outdated client with version ", Ys.b, ", refreshing page"), (0, ps.reloadBloxd)() … [truncated]
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1516` → after: `L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1516) · [Before (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1516)

```diff
-         if (II === TI.e.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, kI.reloadBloxd)(), {
+         if (ss === Gs.d.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, ps.reloadBloxd)(), {
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1521` → after: `L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1521) · [Before (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1521)

```diff
-         for (const eI in TI.e) {
+         for (const Ys in Gs.d) {
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1526` → after: `L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1526) · [Before (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1526)

```diff
-           } = TI.e[eI];
+           } = Gs.d[Ys];
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1530` → after: `L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1530) · [Before (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1530)

```diff
-               reason: "" !== WI ? WI : RI || `Code: ${II}`,
+               reason: "" !== fs ? fs : ds || `Code: ${ss}`,
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1533` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1533) · [Before (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1533)

```diff
-               automaticallyReconnect: sI === TI.e.customGameUpdated.code || sI === TI.e.duplicateLobbyNameError.code
+               automaticallyReconnect: xs === Gs.d.customGameUpdated.code || xs === Gs.d.duplicateLobbyNameError.code
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1537-L1538` → after: `L1537-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1537-L1538) · [Before (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1537-L1538)

```diff
-         return console.log("Didn't match known error, leaving game"), (0, FR.h)(II) || QI ? console.warn("Connection lost", II, RI) : this.logUnrecognisedConnectionLoss(II, RI, sI), {
-           reason: `Either your internet isn't working or this is a bug.\nCode: ${II}`,
+         return console.log("Didn't match known error, leaving game"), (0, Cj.g)(ss) || Bs ? console.warn("Connection lost", ss, ds) : this.logUnrecognisedConnectionLoss(ss, ds, xs), {
+           reason: `Either your internet isn't working or this is a bug.\nCode: ${ss}`,
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1545` → after: `L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1545) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1545)

```diff
-         (0, BR.rq)(new Error("Unrecognised connection loss"), {
+         (0, oj.Zw)(new Error("Unrecognised connection loss"), {
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1547` → after: `L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1547) · [Before (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1547)

```diff
-           cause: null !== RI && void 0 !== RI ? RI : "",
+           cause: null !== ds && void 0 !== ds ? ds : "",
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1555` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1555) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1555)

```diff
-   42200: (II, RI, sI) => {
+   42297: (ss, ds, xs) => {
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1557` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1557) · [Before (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1557)

```diff
-       e: () => as,
+       e: () => td,
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1560-L1564` → after: `L1560-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1560-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1560-L1564) · [Before (L1560-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1560-L1564)

```diff
-     var WI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI, EI, kI, bI, xI, SI, HI, pI, vI, KI, rI, dI, jI, nI, ZI, LI, CI, FI, iI, mI, VI, DI, BI, tI, fI, YI, UI, GI, uI, NI, aI, oI, PI, yI, hI, IR, RR, sR, WR, QR, TR, eR, gR, MR, OR, lR, AR, cR, zR, JR, qR, XR, wR, ER,  … [truncated]
-       hR = sI(40296),
-       Is = sI(42209),
-       Rs = sI(42213),
-       ss = sI(11185),
+     var fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, Ss, bs, Ws, cs, Hs, vs, Us, Ts, ys, Zs, Cs, As, zs, as, ls, os, ms, Is, Qs, ks, Ps, ns, Ms, ts, hs, Ds, sj, jj, dj, xj, fj, Jj, Bj, Gj, Yj, Xj, rj, Ej, qj, Nj, Kj, wj, Lj, Vj, Fj, ij, Oj,  … [truncated]
+       jd = xs(40334),
+       dd = xs(42312),
+       xd = xs(42316),
+       fd = xs(11229),
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1566-L1567` → after: `L1566-L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1566-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1566-L1567) · [Before (L1566-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1566-L1567)

```diff
-       Qs = sI(727),
-       Ts = sI(39498);
+       Bd = xs(726),
+       Gd = xs(39542);
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1570` → after: `L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1570) · [Before (L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1570)

```diff
-           super(...arguments), (0, Is.b)(this, "id", AI, this), (0, Is.b)(this, "amount", cI, this), (0, Is.b)(this, "x", zI, this), (0, Is.b)(this, "y", JI, this), (0, Is.b)(this, "z", qI, this), (0, Is.b)(this, "size", XI, this), (0, Is.b)(this, "attributes", wI, this)
+           super(...arguments), (0, dd.e)(this, "id", Ns, this), (0, dd.e)(this, "amount", Ks, this), (0, dd.e)(this, "x", ws, this), (0, dd.e)(this, "y", Ls, this), (0, dd.e)(this, "z", Vs, this), (0, dd.e)(this, "size", Fs, this), (0, dd.e)(this, "attributes", is, this)
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1572` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1572) · [Before (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1572)

```diff
-       }, AI = (0, Rs.b)(lI.prototype, "id", [WI], {
+       }, Ns = (0, xd.d)(qs.prototype, "id", [fs], {
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1579` → after: `L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1579) · [Before (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1579)

```diff
-       }), cI = (0, Rs.b)(lI.prototype, "amount", [QI], {
+       }), Ks = (0, xd.d)(qs.prototype, "amount", [Bs], {
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1586)

```diff
-       }), zI = (0, Rs.b)(lI.prototype, "x", [TI], {
+       }), ws = (0, xd.d)(qs.prototype, "x", [Gs], {
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1593` → after: `L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1593) · [Before (L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1593)

```diff
-       }), JI = (0, Rs.b)(lI.prototype, "y", [eI], {
+       }), Ls = (0, xd.d)(qs.prototype, "y", [Ys], {
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1600` → after: `L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1600) · [Before (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1600)

```diff
-       }), qI = (0, Rs.b)(lI.prototype, "z", [gI], {
+       }), Vs = (0, xd.d)(qs.prototype, "z", [Xs], {
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1607` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1607) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1607)

```diff
-       }), XI = (0, Rs.b)(lI.prototype, "size", [MI], {
+       }), Fs = (0, xd.d)(qs.prototype, "size", [rs], {
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1614` → after: `L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1614) · [Before (L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1614)

```diff
-       }), wI = (0, Rs.b)(lI.prototype, "attributes", [OI], {
+       }), is = (0, xd.d)(qs.prototype, "attributes", [Es], {
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1624` → after: `L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1624) · [Before (L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1624)

```diff
-           super(...arguments), (0, Is.b)(this, "itemName", xI, this), (0, Is.b)(this, "enchantmentTier", SI, this)
+           super(...arguments), (0, dd.e)(this, "itemName", gs, this), (0, dd.e)(this, "enchantmentTier", es, this)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1626` → after: `L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1626) · [Before (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1626)

```diff
-       }, xI = (0, Rs.b)(bI.prototype, "itemName", [EI], {
+       }, gs = (0, xd.d)(us.prototype, "itemName", [Os], {
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1631) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1631)

```diff
-       }), SI = (0, Rs.b)(bI.prototype, "enchantmentTier", [kI], {
+       }), es = (0, xd.d)(us.prototype, "enchantmentTier", [ps], {
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1639` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1639) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1639)

```diff
-           super(...arguments), (0, Is.b)(this, "type", iI, this), (0, Is.b)(this, "name", mI, this), (0, Is.b)(this, "x", VI, this), (0, Is.b)(this, "y", DI, this), (0, Is.b)(this, "z", BI, this), (0, Is.b)(this, "xRotation", tI, this), (0, Is.b)(this, "yRotation", fI, this), (0, … [truncated]
+           super(...arguments), (0, dd.e)(this, "type", As, this), (0, dd.e)(this, "name", zs, this), (0, dd.e)(this, "x", as, this), (0, dd.e)(this, "y", ls, this), (0, dd.e)(this, "z", os, this), (0, dd.e)(this, "xRotation", ms, this), (0, dd.e)(this, "yRotation", Is, this), (0, … [truncated]
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1641` → after: `L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1641) · [Before (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1641)

```diff
-       }, iI = (0, Rs.b)(FI.prototype, "type", [HI], {
+       }, As = (0, xd.d)(Cs.prototype, "type", [Rs], {
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1646` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1646) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1646)

```diff
-       }), mI = (0, Rs.b)(FI.prototype, "name", [pI], {
+       }), zs = (0, xd.d)(Cs.prototype, "name", [Ss], {
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1653` → after: `L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1653) · [Before (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1653)

```diff
-       }), VI = (0, Rs.b)(FI.prototype, "x", [vI], {
+       }), as = (0, xd.d)(Cs.prototype, "x", [bs], {
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1660` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1660) · [Before (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1660)

```diff
-       }), DI = (0, Rs.b)(FI.prototype, "y", [KI], {
+       }), ls = (0, xd.d)(Cs.prototype, "y", [Ws], {
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1667` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1667) · [Before (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1667)

```diff
-       }), BI = (0, Rs.b)(FI.prototype, "z", [rI], {
+       }), os = (0, xd.d)(Cs.prototype, "z", [cs], {
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1674` → after: `L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1674) · [Before (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1674)

```diff
-       }), tI = (0, Rs.b)(FI.prototype, "xRotation", [dI], {
+       }), ms = (0, xd.d)(Cs.prototype, "xRotation", [Hs], {
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1681` → after: `L1681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1681) · [Before (L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1681)

```diff
-       }), fI = (0, Rs.b)(FI.prototype, "yRotation", [jI], {
+       }), Is = (0, xd.d)(Cs.prototype, "yRotation", [vs], {
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1688` → after: `L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1688) · [Before (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1688)

```diff
-       }), YI = (0, Rs.b)(FI.prototype, "zRotation", [nI], {
+       }), Qs = (0, xd.d)(Cs.prototype, "zRotation", [Us], {
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1695` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1695) · [Before (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1695)

```diff
-       }), UI = (0, Rs.b)(FI.prototype, "followingEId", [ZI], {
+       }), ks = (0, xd.d)(Cs.prototype, "followingEId", [Ts], {
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1700) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1700)

```diff
-       }), GI = (0, Rs.b)(FI.prototype, "followingOffset", [LI], {
+       }), Ps = (0, xd.d)(Cs.prototype, "followingOffset", [ys], {
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1707` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1707) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1707)

```diff
-       }), uI = (0, Rs.b)(FI.prototype, "shouldMatchFollowingEntityRotation", [CI], {
+       }), ns = (0, xd.d)(Cs.prototype, "shouldMatchFollowingEntityRotation", [Zs], {
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1719` → after: `L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1719) · [Before (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1719)

```diff
-           super(...arguments), (0, Is.b)(this, "scale", MR, this), (0, Is.b)(this, "speed", OR, this), (0, Is.b)(this, "jumping", lR, this), (0, Is.b)(this, "crouching", AR, this), (0, Is.b)(this, "cameraPitch", cR, this), (0, Is.b)(this, "armSwinging", zR, this), (0, Is.b)(this, … [truncated]
+           super(...arguments), (0, dd.e)(this, "scale", rj, this), (0, dd.e)(this, "speed", Ej, this), (0, dd.e)(this, "jumping", qj, this), (0, dd.e)(this, "crouching", Nj, this), (0, dd.e)(this, "cameraPitch", Kj, this), (0, dd.e)(this, "armSwinging", wj, this), (0, dd.e)(this, … [truncated]
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1721` → after: `L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1721) · [Before (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1721)

```diff
-       }, MR = (0, Rs.b)(gR.prototype, "scale", [NI], {
+       }, rj = (0, xd.d)(Xj.prototype, "scale", [Ms], {
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1728` → after: `L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1728) · [Before (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1728)

```diff
-       }), OR = (0, Rs.b)(gR.prototype, "speed", [aI], {
+       }), Ej = (0, xd.d)(Xj.prototype, "speed", [ts], {
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1735` → after: `L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1735) · [Before (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1735)

```diff
-       }), lR = (0, Rs.b)(gR.prototype, "jumping", [oI], {
+       }), qj = (0, xd.d)(Xj.prototype, "jumping", [hs], {
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1742` → after: `L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1742) · [Before (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1742)

```diff
-       }), AR = (0, Rs.b)(gR.prototype, "crouching", [PI], {
+       }), Nj = (0, xd.d)(Xj.prototype, "crouching", [Ds], {
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1749` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1749) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1749)

```diff
-       }), cR = (0, Rs.b)(gR.prototype, "cameraPitch", [yI], {
+       }), Kj = (0, xd.d)(Xj.prototype, "cameraPitch", [sj], {
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1756` → after: `L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1756) · [Before (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1756)

```diff
-       }), zR = (0, Rs.b)(gR.prototype, "armSwinging", [hI], {
+       }), wj = (0, xd.d)(Xj.prototype, "armSwinging", [jj], {
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1763` → after: `L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1763) · [Before (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1763)

```diff
-       }), JR = (0, Rs.b)(gR.prototype, "heldItemName", [IR], {
+       }), Lj = (0, xd.d)(Xj.prototype, "heldItemName", [dj], {
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1768` → after: `L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1768) · [Before (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1768)

```diff
-       }), qR = (0, Rs.b)(gR.prototype, "heldItemEnchantmentTier", [RR], {
+       }), Vj = (0, xd.d)(Xj.prototype, "heldItemEnchantmentTier", [xj], {
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1773` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1773) · [Before (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1773)

```diff
-       }), XR = (0, Rs.b)(gR.prototype, "pose", [sR], {
+       }), Fj = (0, xd.d)(Xj.prototype, "pose", [fj], {
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1780` → after: `L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1780) · [Before (L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1780)

```diff
-       }), wR = (0, Rs.b)(gR.prototype, "ridingVehicleEId", [WR], {
+       }), ij = (0, xd.d)(Xj.prototype, "ridingVehicleEId", [Jj], {
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1787` → after: `L1787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1787) · [Before (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1787)

```diff
-       }), ER = (0, Rs.b)(gR.prototype, "meshOffset", [QR], {
+       }), Oj = (0, xd.d)(Xj.prototype, "meshOffset", [Bj], {
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1794` → after: `L1794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1794) · [Before (L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1794)

```diff
-       }), kR = (0, Rs.b)(gR.prototype, "baseRenderHeading", [TR], {
+       }), pj = (0, xd.d)(Xj.prototype, "baseRenderHeading", [Gj], {
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1801` → after: `L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1801) · [Before (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1801)

```diff
-       }), bR = (0, Rs.b)(gR.prototype, "armour", [eR], {
+       }), uj = (0, xd.d)(Xj.prototype, "armour", [Yj], {
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1811` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1811) · [Before (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1811)

```diff
-           super(...arguments), (0, Is.b)(this, "variation", KR, this), (0, Is.b)(this, "ownerDbId", rR, this), (0, Is.b)(this, "metaInfo", dR, this), (0, Is.b)(this, "aiState", jR, this)
+           super(...arguments), (0, dd.e)(this, "variation", Wj, this), (0, dd.e)(this, "ownerDbId", cj, this), (0, dd.e)(this, "metaInfo", Hj, this), (0, dd.e)(this, "aiState", vj, this)
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1813` → after: `L1813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1813) · [Before (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1813)

```diff
-       }, KR = (0, Rs.b)(vR.prototype, "variation", [xR], {
+       }, Wj = (0, xd.d)(bj.prototype, "variation", [gj], {
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1820` → after: `L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1820) · [Before (L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1820)

```diff
-       }), rR = (0, Rs.b)(vR.prototype, "ownerDbId", [SR], {
+       }), cj = (0, xd.d)(bj.prototype, "ownerDbId", [ej], {
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1827` → after: `L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1827) · [Before (L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1827)

```diff
-       }), dR = (0, Rs.b)(vR.prototype, "metaInfo", [HR], {
+       }), Hj = (0, xd.d)(bj.prototype, "metaInfo", [Rj], {
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1834` → after: `L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1834) · [Before (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1834)

```diff
-       }), jR = (0, Rs.b)(vR.prototype, "aiState", [pR], {
+       }), vj = (0, xd.d)(bj.prototype, "aiState", [Sj], {
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1844` → after: `L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1844) · [Before (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1844)

```diff
-         super(...arguments), (0, Is.b)(this, "meshKind", iR, this), (0, Is.b)(this, "meshOpts", mR, this), (0, Is.b)(this, "pose", VR, this), (0, Is.b)(this, "leaderboardTop", DR, this)
+         super(...arguments), (0, dd.e)(this, "meshKind", Aj, this), (0, dd.e)(this, "meshOpts", zj, this), (0, dd.e)(this, "pose", aj, this), (0, dd.e)(this, "leaderboardTop", lj, this)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1846` → after: `L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1846) · [Before (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1846)

```diff
-     }, iR = (0, Rs.b)(FR.prototype, "meshKind", [nR], {
+     }, Aj = (0, xd.d)(Cj.prototype, "meshKind", [Uj], {
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1851` → after: `L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1851) · [Before (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1851)

```diff
-     }), mR = (0, Rs.b)(FR.prototype, "meshOpts", [ZR], {
+     }), zj = (0, xd.d)(Cj.prototype, "meshOpts", [Tj], {
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1856` → after: `L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1856) · [Before (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1856)

```diff
-     }), VR = (0, Rs.b)(FR.prototype, "pose", [LR], {
+     }), aj = (0, xd.d)(Cj.prototype, "pose", [yj], {
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1861` → after: `L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1861) · [Before (L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1861)

```diff
-     }), DR = (0, Rs.b)(FR.prototype, "leaderboardTop", [CR], {
+     }), lj = (0, xd.d)(Cj.prototype, "leaderboardTop", [Zj], {
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1872-L1873` → after: `L1872-L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1872-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1872-L1873) · [Before (L1872-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1872-L1873)

```diff
-     for (const sW of Ws.n)
-       if (!cs.includes(sW)) throw new Error(`Mob Schema is missing a networked property: "${sW}"`);
+     for (const fx of Jd.s)
+       if (!Kd.includes(fx)) throw new Error(`Mob Schema is missing a networked property: "${fx}"`);
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1876` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1876) · [Before (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1876)

```diff
-         super(...arguments), (0, Is.b)(this, "soundName", uR, this), (0, Is.b)(this, "volume", NR, this), (0, Is.b)(this, "refDistance", aR, this), (0, Is.b)(this, "maxHearDist", oR, this), (0, Is.b)(this, "rate", PR, this)
+         super(...arguments), (0, dd.e)(this, "soundName", nj, this), (0, dd.e)(this, "volume", Mj, this), (0, dd.e)(this, "refDistance", tj, this), (0, dd.e)(this, "maxHearDist", hj, this), (0, dd.e)(this, "rate", Dj, this)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1878` → after: `L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1878) · [Before (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1878)

```diff
-     }, uR = (0, Rs.b)(GR.prototype, "soundName", [BR], {
+     }, nj = (0, xd.d)(Pj.prototype, "soundName", [oj], {
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1885` → after: `L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1885) · [Before (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1885)

```diff
-     }), NR = (0, Rs.b)(GR.prototype, "volume", [tR], {
+     }), Mj = (0, xd.d)(Pj.prototype, "volume", [mj], {
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1892` → after: `L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1892) · [Before (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1892)

```diff
-     }), aR = (0, Rs.b)(GR.prototype, "refDistance", [fR], {
+     }), tj = (0, xd.d)(Pj.prototype, "refDistance", [Ij], {
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1899` → after: `L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1899) · [Before (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1899)

```diff
-     }), oR = (0, Rs.b)(GR.prototype, "maxHearDist", [YR], {
+     }), hj = (0, xd.d)(Pj.prototype, "maxHearDist", [Qj], {
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1904` → after: `L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1904) · [Before (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1904)

```diff
-         return Ts.b
+         return Gd.d
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1906` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1906) · [Before (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1906)

```diff
-     }), PR = (0, Rs.b)(GR.prototype, "rate", [UR], {
+     }), Dj = (0, xd.d)(Pj.prototype, "rate", [kj], {
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1914-L1917` → after: `L1914-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1914-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1914-L1917) · [Before (L1914-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1914-L1917)

```diff
-     for (const sW of Qs.j)
-       if (!zs.includes(sW)) throw new Error(`AudioEntity Schema is missing a replicated property: "${sW}"`);
-     var qs = sI(41620),
-       Xs = sI(1511),
+     for (const fx of Bd.i)
+       if (!wd.includes(fx)) throw new Error(`AudioEntity Schema is missing a replicated property: "${fx}"`);
+     var Ld = xs(41683),
+       Vd = xs(776),
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1919-L1928` → after: `L1919-L1928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1919-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1919-L1928) · [Before (L1919-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1919-L1928)

```diff
-       Es = sI(41391),
-       ks = sI(3432),
-       bs = sI(421),
-       xs = sI(40346),
-       Ss = sI(41276),
-       Hs = sI(3506),
-       ps = sI(40321),
-       vs = sI(41653),
-       Ks = sI(40764),
-       rs = sI(437),
+       Od = xs(41462),
+       pd = xs(3409),
+       ud = xs(456),
+       gd = xs(40387),
+       ed = xs(41338),
+       Rd = xs(3499),
+       Sd = xs(40354),
+       bd = xs(41714),
+       Wd = xs(40812),
+       cd = xs(467),
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1930-L1933` → after: `L1930-L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1930-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1930-L1933) · [Before (L1930-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1930-L1933)

```diff
-       ns = sI(41111),
-       Zs = sI(40233),
-       Ls = sI(41258),
-       Cs = sI(41292);
+       vd = xs(41185),
+       Ud = xs(40256),
+       Td = xs(41320),
+       yd = xs(41356);
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1936` → after: `L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1936) · [Before (L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1936)

```diff
-         this.bloxd = II, this.eId = RI, this.dc = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub  … [truncated]
+         this.bloxd = ss, this.eId = ds, this.lq = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub  … [truncated]
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1940` → after: `L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1940) · [Before (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1940)

```diff
-         this.colyseusEntity = II, this.meshKind = II.meshKind, this.meshOpts = II.meshOpts, this.leaderboardTop = II.leaderboardTop, this.dc.zK.add([II.x, II.y, II.z], 1, 1, null, null, !1, !1, this.eId), this.dc.zK.vG(this.eId, "smoothToServerPos");
+         this.colyseusEntity = ss, this.meshKind = ss.meshKind, this.meshOpts = ss.meshOpts, this.leaderboardTop = ss.leaderboardTop, this.lq.uH.add([ss.x, ss.y, ss.z], 1, 1, null, null, !1, !1, this.eId), this.lq.uH.R_(this.eId, "smoothToServerPos");
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1942` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1942) · [Before (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1942)

```diff
-         this.dc.zK.vG(this.eId, "meshRotation", {
+         this.lq.uH.R_(this.eId, "meshRotation", {
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1949` → after: `L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1949) · [Before (L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1949)

```diff
-             softTolerance: vs.n,
+             softTolerance: bd.m,
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1952` → after: `L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1952) · [Before (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1952)

```diff
-         }), this.updateHidingMeshMgr(), this.canSeeSub = yR.m.subscribe(`otherEntitySettings|${this.eId}|canSee`, (II => {
+         }), this.updateHidingMeshMgr(), this.canSeeSub = sd.k.subscribe(`otherEntitySettings|${this.eId}|canSee`, (ss => {
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1956` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1956) · [Before (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1956)

```diff
-           const II = this.dc.zK.MQI(this.eId);
+           const ss = this.lq.uH.RJs(this.eId);
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1958-L1959` → after: `L1958-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1958-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1958-L1959) · [Before (L1958-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1958-L1959)

```diff
-           const RI = (0, Ks.j)(this.eId);
-           if ("number" === typeof II.sG) {
+           const ds = (0, Wd.k)(this.eId);
+           if ("number" === typeof ss.Y_) {
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1961-L1962` → after: `L1961-L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1961-L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1961-L1962) · [Before (L1961-L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1961-L1962)

```diff
-             const eI = null === (sI = (0, Hs.m)("head", null === (QI = this.getSpec()) || void 0 === QI || null === (TI = QI.opts.textures) || void 0 === TI ? void 0 : TI.head)) || void 0 === sI || null === (WI = sI.personModel) || void 0 === WI ? void 0 : WI.fullBody;
-             return this.dc.dA.hU.setPickable(II.sG, RI && !eI), void(0, Zs.updatePersonAttachmentPickability)(this.dc, this.eId, RI)
+             const Ys = null === (xs = (0, Rd.l)("head", null === (Bs = this.getSpec()) || void 0 === Bs || null === (Gs = Bs.opts.textures) || void 0 === Gs ? void 0 : Gs.head)) || void 0 === xs || null === (fs = xs.personModel) || void 0 === fs ? void 0 : fs.fullBody;
+             return this.lq.CE.B_.setPickable(ss.Y_, ds && !Ys), void(0, Ud.updatePersonAttachmentPickability)(this.lq, this.eId, ds)
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1966` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1966) · [Before (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1966)

```diff
-             for (const gI of [eI, ...eI.getChildMeshes(!1)]) "uq" in gI && !gI.name.startsWith("Cape|") && (gI.uq = RI)
+             for (const Xs of [Ys, ...Ys.getChildMeshes(!1)]) "jL" in Xs && !Xs.name.startsWith("Cape|") && (Xs.jL = ds)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1968` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1968) · [Before (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1968)

```diff
-         this.canAttackSub = yR.m.subscribe(`otherEntitySettings|${this.eId}|canAttack`, TI), this.interactableSub = yR.m.subscribe(`otherEntitySettings|${this.eId}|interactable`, TI), this.overlayColourSub = yR.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayCol … [truncated]
+         this.canAttackSub = sd.k.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Gs), this.interactableSub = sd.k.subscribe(`otherEntitySettings|${this.eId}|interactable`, Gs), this.overlayColourSub = sd.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayCol … [truncated]
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1970` → after: `L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1970) · [Before (L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1970)

```diff
-         })), this.opacitySub = yR.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (II => {
+         })), this.opacitySub = sd.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (ss => {
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1972` → after: `L1972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1972) · [Before (L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1972)

```diff
-         })), this.zIndexSub = yR.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (II => {
+         })), this.zIndexSub = sd.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (ss => {
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1975-L1976` → after: `L1975-L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1975-L1976) · [Before (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1975-L1976)

```diff
-         const eI = this.dc.DX[this.dc.pU][this.eId];
-         this.updateOverlayColour(null !== (RI = null === eI || void 0 === eI ? void 0 : eI.overlayColour) && void 0 !== RI ? RI : null), this.updateOpacity(null !== (sI = null === eI || void 0 === eI ? void 0 : eI.opacity) && void 0 !== sI ? sI : 1), this.updateZIndex(null !== (W … [truncated]
+         const Ys = this.lq.sV[this.lq.I5][this.eId];
+         this.updateOverlayColour(null !== (ds = null === Ys || void 0 === Ys ? void 0 : Ys.overlayColour) && void 0 !== ds ? ds : null), this.updateOpacity(null !== (xs = null === Ys || void 0 === Ys ? void 0 : Ys.opacity) && void 0 !== xs ? xs : 1), this.updateZIndex(null !== (f … [truncated]
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1979` → after: `L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1979) · [Before (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1979)

```diff
-         if ("xRotation" === II || "yRotation" === II || "zRotation" === II)(0, ps.y)(this.dc, this.eId, II, RI);
+         if ("xRotation" === ss || "yRotation" === ss || "zRotation" === ss)(0, Sd.w)(this.lq, this.eId, ss, ds);
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1981` → after: `L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1981) · [Before (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1981)

```diff
-           const II = this.dc.zK.JQI(this.eId);
+           const ss = this.lq.uH.vJs(this.eId);
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1983` → after: `L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1983) · [Before (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1983)

```diff
-         } else "meshKind" === II || "meshOpts" === II ? (this[II] = RI, this.queueMeshRebuild()) : "name" === II && "" !== RI ? this.updateHidingMeshMgr() : "leaderboardTop" === II && (this.leaderboardTop = RI, yR.m.QA(`leaderboardTop|${this.eId}`, RI))
+         } else "meshKind" === ss || "meshOpts" === ss ? (this[ss] = ds, this.queueMeshRebuild()) : "name" === ss && "" !== ds ? this.updateHidingMeshMgr() : "leaderboardTop" === ss && (this.leaderboardTop = ds, sd.k.EE(`leaderboardTop|${this.eId}`, ds))
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1986` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1986) · [Before (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1986)

```diff
-         this.pJ = !0, this.dc.zK.deleteEntity(this.eId), yR.m.unsubscribe(this.canSeeSub), yR.m.unsubscribe(this.canAttackSub), yR.m.unsubscribe(this.interactableSub), yR.m.unsubscribe(this.overlayColourSub), yR.m.unsubscribe(this.opacitySub), yR.m.unsubscribe(this.zIndexSub), yR … [truncated]
+         this.UK = !0, this.lq.uH.deleteEntity(this.eId), sd.k.unsubscribe(this.canSeeSub), sd.k.unsubscribe(this.canAttackSub), sd.k.unsubscribe(this.interactableSub), sd.k.unsubscribe(this.overlayColourSub), sd.k.unsubscribe(this.opacitySub), sd.k.unsubscribe(this.zIndexSub), sd … [truncated]
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L1991` → after: `L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L1991) · [Before (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L1991)

```diff
-           canSee: null !== (II = null === (RI = this.dc.DX[this.dc.pU][this.eId]) || void 0 === RI ? void 0 : RI.canSee) && void 0 !== II && II,
+           canSee: null !== (ss = null === (ds = this.lq.sV[this.lq.I5][this.eId]) || void 0 === ds ? void 0 : ds.canSee) && void 0 !== ss && ss,
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2000` → after: `L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2000) · [Before (L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2000)

```diff
-           dc: WI
+           lq: fs
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2002` → after: `L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2002) · [Before (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2002)

```diff
-           zK: QI
+           uH: Bs
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2004-L2005` → after: `L2004-L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2004-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2004-L2005) · [Before (L2004-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2004-L2005)

```diff
-         if ((0, bs.Be)(this.previousHidingMeshManagerState, TI)) return;
-         if (this.previousHidingMeshManagerState = TI, QI.rG(this.eId, "hidingMeshManager"), null === (II = WI.DX[WI.pU][this.eId]) || void 0 === II || !II.canSee) return;
+         if ((0, ud.ye)(this.previousHidingMeshManagerState, Gs)) return;
+         if (this.previousHidingMeshManagerState = Gs, Bs.S_(this.eId, "hidingMeshManager"), null === (ss = fs.sV[fs.I5][this.eId]) || void 0 === ss || !ss.canSee) return;
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2012` → after: `L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2012) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2012)

```diff
-         "Person" === gI && (MI.textures = (0, Hs.q)(MI.textures)), MI.eId = this.eId, QI.vG(this.eId, "hidingMeshManager", {
+         "Person" === Xs && (rs.textures = (0, Rd.v)(rs.textures)), rs.eId = this.eId, Bs.R_(this.eId, "hidingMeshManager", {
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2020` → after: `L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2020) · [Before (L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2020)

```diff
-                 const RI = WI.dA.hU;
+                 const ds = fs.CE.B_;
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2022-L2023` → after: `L2022-L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2022-L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2022-L2023) · [Before (L2022-L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2022-L2023)

```diff
-                 const sI = "Person" === gI && (null === (QI = (0, Hs.m)("head", null === (eI = MI.textures) || void 0 === eI ? void 0 : eI.head)) || void 0 === QI || null === (TI = QI.personModel) || void 0 === TI ? void 0 : TI.fullBody);
-                 return void RI.setPickable(II, (0, Ks.j)(this.eId) && !sI)
+                 const xs = "Person" === Xs && (null === (Bs = (0, Rd.l)("head", null === (Ys = rs.textures) || void 0 === Ys ? void 0 : Ys.head)) || void 0 === Bs || null === (Gs = Bs.personModel) || void 0 === Gs ? void 0 : Gs.fullBody);
+                 return void ds.setPickable(ss, (0, Wd.k)(this.eId) && !xs)
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2026-L2027` → after: `L2026-L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2026-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2026-L2027) · [Before (L2026-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2026-L2027)

```diff
-               for (const gI of [OI, ...OI.getChildMeshes(!1)]) void 0 === gI.uq || gI.name.startsWith("Cape|") || (gI.uq = (0, Ks.j)(this.eId), gI.metadata ??= new WI.dA.Nq, gI.metadata.eId = this.eId);
-               this.updateOpacity(null !== (RI = null === (sI = WI.DX[WI.pU][this.eId]) || void 0 === sI ? void 0 : sI.opacity) && void 0 !== RI ? RI : 1)
+               for (const Xs of [Es, ...Es.getChildMeshes(!1)]) void 0 === Xs.jL || Xs.name.startsWith("Cape|") || (Xs.jL = (0, Wd.k)(this.eId), Xs.metadata ??= new fs.CE.dL, Xs.metadata.eId = this.eId);
+               this.updateOpacity(null !== (ds = null === (xs = fs.sV[fs.I5][this.eId]) || void 0 === xs ? void 0 : xs.opacity) && void 0 !== ds ? ds : 1)
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2031` → after: `L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2031) · [Before (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2031)

```diff
-               sG: eI,
+               Y_: Ys,
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2039` → after: `L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2039) · [Before (L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2039)

```diff
-               (null === (II = QI.MQI(this.eId)) || void 0 === II ? void 0 : II.mesh) === OI && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
+               (null === (ss = Bs.RJs(this.eId)) || void 0 === ss ? void 0 : ss.mesh) === Es && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2041-L2044` → after: `L2041-L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2041-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2041-L2044) · [Before (L2041-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2041-L2044)

```diff
-             const zI = null === eI ? null : WI.dA.hU.mTI(eI, 0);
-             if (QI.vG(this.eId, QI.names.mesh, {
-                 sG: eI,
-                 STI: zI,
+             const ws = null === Ys ? null : fs.CE.B_.dGs(Ys, 0);
+             if (Bs.R_(this.eId, Bs.names.mesh, {
+                 Y_: Ys,
+                 zBs: ws,
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2046-L2047` → after: `L2046-L2047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2046-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2046-L2047) · [Before (L2046-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2046-L2047)

```diff
-                 slI: !1,
-                 WlI: "Leaderboard" !== gI,
+                 AEs: !1,
+                 zEs: "Leaderboard" !== Xs,
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2049` → after: `L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2049) · [Before (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2049)

```diff
-                 RlI: "ParticleEmitter" === gI && MI.followTargetMeshOffset ? II => {
+                 CEs: "ParticleEmitter" === Xs && rs.followTargetMeshOffset ? ss => {
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2052-L2053` → after: `L2052-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2052-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2052-L2053) · [Before (L2052-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2052-L2053)

```diff
-                   const sI = null === (RI = QI.hQI(this.eId)) || void 0 === RI ? void 0 : RI.EJ,
-                     WI = void 0 === sI ? null : QI.JQI(sI);
+                   const xs = null === (ds = Bs.wBs(this.eId)) || void 0 === ds ? void 0 : ds.SK,
+                     fs = void 0 === xs ? null : Bs.vJs(xs);
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2056` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2056) · [Before (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2056)

```diff
-                     const RI = this.bloxd.getEntityHeading(null !== (TI = WI.ridingVehicleEId) && void 0 !== TI ? TI : sI, !0),
+                     const ds = this.bloxd.getEntityHeading(null !== (Gs = fs.ridingVehicleEId) && void 0 !== Gs ? Gs : xs, !0),
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2060-L2061` → after: `L2060-L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2060-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2060-L2061) · [Before (L2060-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2060-L2061)

```diff
-                     const MI = null !== (eI = WI.ridingVehicleEId) && void 0 !== eI ? eI : null;
-                     null !== MI && (0, Cs.e)(this.dc, MI, II)
+                     const rs = null !== (Ys = fs.ridingVehicleEId) && void 0 !== Ys ? Ys : null;
+                     null !== rs && (0, yd.c)(this.lq, rs, ss)
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2066-L2067` → after: `L2066-L2067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2066-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2066-L2067) · [Before (L2066-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2066-L2067)

```diff
-               QI.vG(this.eId, QI.names.meshAttachments, {
-                 personFullBody: null !== (JI = null === (qI = (0, Hs.m)("head", null === (wI = MI.textures) || void 0 === wI ? void 0 : wI.head)) || void 0 === qI || null === (XI = qI.personModel) || void 0 === XI ? void 0 : XI.fullBody) && void 0 !== JI && JI
+               Bs.R_(this.eId, Bs.names.meshAttachments, {
+                 personFullBody: null !== (Ls = null === (Vs = (0, Rd.l)("head", null === (is = rs.textures) || void 0 === is ? void 0 : is.head)) || void 0 === Vs || null === (Fs = Vs.personModel) || void 0 === Fs ? void 0 : Fs.fullBody) && void 0 !== Ls && Ls
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2069` → after: `L2069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2069) · [Before (L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2069)

```diff
-               for (const II of Xs.s) {
+               for (const ss of Vd.v) {
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2072` → after: `L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2072) · [Before (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2072)

```diff
-                 RI && null !== (kI = (0, Hs.m)(II, RI)) && void 0 !== kI && null !== (bI = kI.attachments) && void 0 !== bI && bI.length && Ss.c.Player.meshApi.updatePlayerCosmetic(this.eId, eI, II, RI)
+                 ds && null !== (ps = (0, Rd.l)(ss, ds)) && void 0 !== ps && null !== (us = ps.attachments) && void 0 !== us && us.length && ed.b.Player.meshApi.updatePlayerCosmetic(this.eId, Ys, ss, ds)
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2074-L2080` → after: `L2074-L2080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2074-L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2074-L2080) · [Before (L2074-L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2074-L2080)

```diff
-               QI.vG(this.eId, QI.names.moveState), QI.vG(this.eId, "updateWalkingState", {
-                 sG: eI,
-                 STI: zI,
-                 walkingLegSwingDuration: vs.w
-               }), QI.vG(this.eId, "humanoidMesh", {
-                 sG: eI,
-                 STI: zI,
+               Bs.R_(this.eId, Bs.names.moveState), Bs.R_(this.eId, "updateWalkingState", {
+                 Y_: Ys,
+                 zBs: ws,
+                 walkingLegSwingDuration: bd.t
+               }), Bs.R_(this.eId, "humanoidMesh", {
+                 Y_: Ys,
+                 zBs: ws,
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2083-L2085` → after: `L2083-L2085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2083-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2083-L2085) · [Before (L2083-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2083-L2085)

```diff
-               }), QI.vG(this.eId, "animator", {
-                 sG: eI,
-                 STI: zI,
+               }), Bs.R_(this.eId, "animator", {
+                 Y_: Ys,
+                 zBs: ws,
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2087` → after: `L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2087) · [Before (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2087)

```diff
-               }), Ls.h.hasAnimation("Person") && QI.vG(this.eId, "rigAnimation", {
+               }), Td.f.hasAnimation("Person") && Bs.R_(this.eId, "rigAnimation", {
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2089-L2090` → after: `L2089-L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2089-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2089-L2090) · [Before (L2089-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2089-L2090)

```diff
-                 sG: eI
-               }), QI.JQI(this.eId).pose = this.colyseusEntity.pose || "standing"
+                 Y_: Ys
+               }), Bs.vJs(this.eId).pose = this.colyseusEntity.pose || "standing"
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2092-L2094` → after: `L2092-L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2092-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2092-L2094) · [Before (L2092-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2092-L2094)

```diff
-               QI.vG(this.eId, "animator", {
-                 sG: eI,
-                 STI: zI,
+               Bs.R_(this.eId, "animator", {
+                 Y_: Ys,
+                 zBs: ws,
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2097-L2098` → after: `L2097-L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2097-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2097-L2098) · [Before (L2097-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2097-L2098)

```diff
-               const II = (0, Es.q)(MI.blockName);
-               null !== II && QI.vG(this.eId, "rigAnimation", {
+               const ss = (0, Od.x)(rs.blockName);
+               null !== ss && Bs.R_(this.eId, "rigAnimation", {
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2100` → after: `L2100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2100) · [Before (L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2100)

```diff
-                 sG: eI
+                 Y_: Ys
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2103` → after: `L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2103) · [Before (L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2103)

```diff
-             QI.plI(this.eId, "entityName", {
+             Bs.Yqs(this.eId, "entityName", {
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2106` → after: `L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2106) · [Before (L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2106)

```diff
-             }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === MI.autoRotate && (QI.rG(this.eId, "meshRotation"), QI.vG(this.eId, "autoRotate"));
+             }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === rs.autoRotate && (Bs.S_(this.eId, "meshRotation"), Bs.R_(this.eId, "autoRotate"));
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2110` → after: `L2110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2110) · [Before (L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2110)

```diff
-             (0, ws.L)(xI) || QI.vG(this.eId, "lineToEntity", {
+             (0, Fd.P)(gs) || Bs.R_(this.eId, "lineToEntity", {
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2113-L2114` → after: `L2113-L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2113-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2113-L2114) · [Before (L2113-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2113-L2114)

```diff
-             const SI = WI.DX[WI.pU][this.eId];
-             this.updateOverlayColour(null !== (II = null === SI || void 0 === SI ? void 0 : SI.overlayColour) && void 0 !== II ? II : null), this.updateOpacity(null !== (RI = null === SI || void 0 === SI ? void 0 : SI.opacity) && void 0 !== RI ? RI : 1), this.updateZIndex(null != … [truncated]
+             const es = fs.sV[fs.I5][this.eId];
+             this.updateOverlayColour(null !== (ss = null === es || void 0 === es ? void 0 : es.overlayColour) && void 0 !== ss ? ss : null), this.updateOpacity(null !== (ds = null === es || void 0 === es ? void 0 : es.opacity) && void 0 !== ds ? ds : 1), this.updateZIndex(null != … [truncated]
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2117)

```diff
-             "Person" !== gI && "BloxdBlock" !== gI || QI.rG(this.eId, "rigAnimation"), QI.rG(this.eId, QI.names.mesh), QI.LWI(this.eId, QI.names.meshAttachments) && QI.rG(this.eId, QI.names.meshAttachments), QI.rG(this.eId, "entityName"), QI.rG(this.eId, "autoRotate"), QI.rG(this … [truncated]
+             "Person" !== Xs && "BloxdBlock" !== Xs || Bs.S_(this.eId, "rigAnimation"), Bs.S_(this.eId, Bs.names.mesh), Bs.tfs(this.eId, Bs.names.meshAttachments) && Bs.S_(this.eId, Bs.names.meshAttachments), Bs.S_(this.eId, "entityName"), Bs.S_(this.eId, "autoRotate"), Bs.S_(this … [truncated]
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2119-L2120` → after: `L2119-L2120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2119-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2119-L2120) · [Before (L2119-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2119-L2120)

```diff
-           hideDist: null !== (RI = MI.hideDist) && void 0 !== RI ? RI : 80,
-           movingHideDist: null !== (sI = MI.hideDist) && void 0 !== sI ? sI : 120,
+           hideDist: null !== (ds = rs.hideDist) && void 0 !== ds ? ds : 80,
+           movingHideDist: null !== (xs = rs.hideDist) && void 0 !== xs ? xs : 120,
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2123` → after: `L2123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2123) · [Before (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2123)

```diff
-           vl: "BloxdBlock" === gI ? MI.blockName : gI
+           Rr: "BloxdBlock" === Xs ? rs.blockName : Xs
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2128` → after: `L2128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2128) · [Before (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2128)

```diff
-           this.meshRebuildQueued = !1, this.pJ || this.updateHidingMeshMgr()
+           this.meshRebuildQueued = !1, this.UK || this.updateHidingMeshMgr()
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2132` → after: `L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2132) · [Before (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2132)

```diff
-         return (0, ks.j)({
+         return (0, pd.g)({
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2140` → after: `L2140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2140) · [Before (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2140)

```diff
-         let WI = new xs.e(0, 0, 0, 0);
+         let fs = new gd.b(0, 0, 0, 0);
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2143` → after: `L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2143) · [Before (L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2143)

```diff
-           WI = new xs.e(RI[0] / 255, RI[1] / 255, RI[2] / 255, .5)
+           fs = new gd.b(ds[0] / 255, ds[1] / 255, ds[2] / 255, .5)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2145-L2146` → after: `L2145-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2145-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2145-L2146) · [Before (L2145-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2145-L2146)

```diff
-         const QI = null !== (RI = null === (sI = this.dc.zK.MQI(this.eId)) || void 0 === sI ? void 0 : sI.sG) && void 0 !== RI ? RI : null;
-         null !== QI && Ss.c.Player.meshApi.updateMeshOverlayColour(QI, WI)
+         const Bs = null !== (ds = null === (xs = this.lq.uH.RJs(this.eId)) || void 0 === xs ? void 0 : xs.Y_) && void 0 !== ds ? ds : null;
+         null !== Bs && ed.b.Player.meshApi.updateMeshOverlayColour(Bs, fs)
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2151-L2152` → after: `L2151-L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2151-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2151-L2152) · [Before (L2151-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2151-L2152)

```diff
-         const sI = null === (RI = this.dc.zK.MQI(this.eId)) || void 0 === RI ? void 0 : RI.sG;
-         "number" === typeof sI && this.dc.dA.hU.setRenderingGroupId(sI, II)
+         const xs = null === (ds = this.lq.uH.RJs(this.eId)) || void 0 === ds ? void 0 : ds.Y_;
+         "number" === typeof xs && this.lq.CE.B_.setRenderingGroupId(xs, ss)
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2155-L2156` → after: `L2155-L2156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2155-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2155-L2156) · [Before (L2155-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2155-L2156)

```diff
-         const RI = this.dc.zK.MQI(this.eId);
-         RI && ("number" !== typeof RI.sG ? RI.mesh && "ParticleEmitter" !== this.meshKind && (0, ns.h)(RI.mesh, II) : Ss.c.Player.meshApi.updateMeshOpacity(RI.sG, II))
+         const ds = this.lq.uH.RJs(this.eId);
+         ds && ("number" !== typeof ds.Y_ ? ds.mesh && "ParticleEmitter" !== this.meshKind && (0, vd.d)(ds.mesh, ss) : ed.b.Player.meshApi.updateMeshOpacity(ds.Y_, ss))
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2159` → after: `L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2159) · [Before (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2159)

```diff
-     var is = sI(42207);
+     var Cd = xs(42305);
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2162` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2162) · [Before (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2162)

```diff
-         this.eId = RI, this.dc = void 0, this.schema = void 0, this.dc = II.dc
+         this.eId = ds, this.lq = void 0, this.schema = void 0, this.lq = ss.lq
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2165` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2165) · [Before (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2165)

```diff
-         this.schema = II, this.dc.zK.add([II.x, II.y, II.z], .1, .1, null, null, !1, !1, this.eId), this.dc.zK.vG(this.eId, "smoothToServerPos"), is.e.add(this.eId, this.copyOpts())
+         this.schema = ss, this.lq.uH.add([ss.x, ss.y, ss.z], .1, .1, null, null, !1, !1, this.eId), this.lq.uH.R_(this.eId, "smoothToServerPos"), Cd.c.add(this.eId, this.copyOpts())
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2168` → after: `L2168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2168) · [Before (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2168)

```diff
-         Qs.j.includes(II) && is.e.update(this.eId, this.copyOpts())
+         Bd.i.includes(ss) && Cd.c.update(this.eId, this.copyOpts())
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2171` → after: `L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2171) · [Before (L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2171)

```diff
-         is.e.remove(this.eId), this.dc.zK.deleteEntity(this.eId)
+         Cd.c.remove(this.eId), this.lq.uH.deleteEntity(this.eId)
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2190-L2200` → after: `L2190-L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2190-L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2190-L2200) · [Before (L2190-L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2190-L2200)

```diff
-     var Vs = sI(2835),
-       Ds = sI(39459),
-       Bs = sI(8205),
-       ts = sI(40955),
-       fs = sI(2854),
-       Ys = sI(41324),
-       Us = sI(11150),
-       Gs = sI(41659),
-       us = sI(40927),
-       Ns = sI(2254);
-     class as {
+     var zd = xs(2793),
+       ld = xs(39501),
+       od = xs(8215),
+       md = xs(41027),
+       Id = xs(2807),
+       Qd = xs(41393),
+       kd = xs(11193),
+       Pd = xs(41731),
+       nd = xs(40981),
+       Md = xs(2156);
+     class td {
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2204` → after: `L2204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2204) · [Before (L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2204)

```diff
-         this.wTI = II, this.dc = RI, this.setupBudgetMs = sI, this.now = WI, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new S … [truncated]
+         this.TBs = ss, this.lq = ds, this.setupBudgetMs = xs, this.now = fs, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new S … [truncated]
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2206` → after: `L2206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2206) · [Before (L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2206)

```diff
-         }, this.zk = () => {
+         }, this.jR = () => {
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2217` → after: `L2217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2217) · [Before (L2217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2217)

```diff
-         this.setupEntityHandlers(), this.setupItemHandlers(), this.wTI.onStateChange(this.setUpPromoted), this.dc.on("beforeInputs", this.onFrame), this.dc.on("nA", this.zk)
+         this.setupEntityHandlers(), this.setupItemHandlers(), this.TBs.onStateChange(this.setUpPromoted), this.lq.on("beforeInputs", this.onFrame), this.lq.on("zE", this.jR)
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2221` → after: `L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2221) · [Before (L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2221)

```diff
-         if ((null === (RI = (0, fs.d)().client.getMsgHandler()) || void 0 === RI ? void 0 : RI.wTI) !== this.wTI) return this.dc.off("beforeInputs", this.onFrame), this.dc.off("nA", this.zk), this.queuedSetups.clear(), void this.promotedSetups.clear();
+         if ((null === (ds = (0, Id.d)().client.getMsgHandler()) || void 0 === ds ? void 0 : ds.TBs) !== this.TBs) return this.lq.off("beforeInputs", this.onFrame), this.lq.off("zE", this.jR), this.queuedSetups.clear(), void this.promotedSetups.clear();
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2223` → after: `L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2223) · [Before (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2223)

```diff
-           for (ds().copy(os, this.dc.zK.Fk(this.dc.pU)); this.setupBudgetLeftMs > 0;) {
+           for (Hd().copy(hd, this.lq.uH.JR(this.lq.I5)); this.setupBudgetLeftMs > 0;) {
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2243` → after: `L2243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2243) · [Before (L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2243)

```diff
-         const sI = this.dc.WU;
+         const xs = this.lq.B5;
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2246` → after: `L2246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2246) · [Before (L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2246)

```diff
-         return !(!WI || WI.ridingVehicleEId !== RI && WI.followingEId !== RI) || (Ps(II.type) === qs.d || (0, fs.d)().getFollowingEntities(RI).length > 0)
+         return !(!fs || fs.ridingVehicleEId !== ds && fs.followingEId !== ds) || (Dd(ss.type) === Ld.e || (0, Id.d)().getFollowingEntities(ds).length > 0)
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2260-L2262` → after: `L2260-L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2260-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2260-L2262) · [Before (L2260-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2260-L2262)

```diff
-         this.roomStateCallbacks.entities.WK(((II, RI) => {
-           this.dc.WU ? this.setUpOrQueue(II, RI) : this.deferEntitySetupUntilInitInfo(II, RI)
-         })), this.roomStateCallbacks.entities.lB(((II, RI) => {
+         this.roomStateCallbacks.entities.pH(((ss, ds) => {
+           this.lq.B5 ? this.setUpOrQueue(ss, ds) : this.deferEntitySetupUntilInitInfo(ss, ds)
+         })), this.roomStateCallbacks.entities.rD(((ss, ds) => {
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2264` → after: `L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2264) · [Before (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2264)

```diff
-           sI && (yR.m.unsubscribe(sI), this.deferredSetups.delete(RI)), this.queuedSetups.delete(RI), this.detach(RI), (0, fs.d)().client.disposeEntity(RI)
+           xs && (sd.k.unsubscribe(xs), this.deferredSetups.delete(ds)), this.queuedSetups.delete(ds), this.detach(ds), (0, Id.d)().client.disposeEntity(ds)
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2268` → after: `L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2268) · [Before (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2268)

```diff
-         const sI = yR.m.sE("initInfoReceived", (() => {
+         const xs = sd.k.JF("initInfoReceived", (() => {
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2272-L2273` → after: `L2272-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2272-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2272-L2273) · [Before (L2272-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2272-L2273)

```diff
-           this.deferredSetups.get(RI) === sI && (yR.m.unsubscribe(sI), this.deferredSetups.delete(RI)), (0, fs.d)().updatePositionAndPhysics(this.dc.pU, {
-             type: Bs.q.DEFAULT,
+           this.deferredSetups.get(ds) === xs && (sd.k.unsubscribe(xs), this.deferredSetups.delete(ds)), (0, Id.d)().updatePositionAndPhysics(this.lq.I5, {
+             type: od.p.DEFAULT,
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2275-L2277` → after: `L2275-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2275-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2275-L2277) · [Before (L2275-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2275-L2277)

```diff
-           }, !0), (0, fs.d)().takeHeldPlayerBodySize(this.dc.pU);
-           const II = this.dc.zK.aWI(this.dc.pU);
-           II && (II.movementType = Bs.m.NORMAL)
+           }, !0), (0, Id.d)().takeHeldPlayerBodySize(this.lq.I5);
+           const ss = this.lq.uH.qJs(this.lq.I5);
+           ss && (ss.movementType = od.l.NORMAL)
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2281-L2282` → after: `L2281-L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2281-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2281-L2282) · [Before (L2281-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2281-L2282)

```diff
-         const sI = RI === this.dc.WU;
-         if (sI)(0, fs.d)().client.kII(this.dc.pU, null, null);
+         const xs = ds === this.lq.B5;
+         if (xs)(0, Id.d)().client.ujs(this.lq.I5, null, null);
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2292-L2293` → after: `L2292-L2293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2292-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2292-L2293) · [Before (L2292-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2292-L2293)

```diff
-             const WI = sI.length > 80 ? `${sI.slice(0,80)}...` : sI,
-               QI = `No client handler for entity type ${JSON.stringify(WI)}, so entity ${RI} is not set up`;
+             const fs = xs.length > 80 ? `${xs.slice(0,80)}...` : xs,
+               Bs = `No client handler for entity type ${JSON.stringify(fs)}, so entity ${ds} is not set up`;
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2296` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2296) · [Before (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2296)

```diff
-           (0, fs.d)().client.kII(RI, II, new WI((0, fs.d)(), RI, sI))
+           (0, Id.d)().client.ujs(ds, ss, new fs((0, Id.d)(), ds, xs))
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2305` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2305) · [Before (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2305)

```diff
-         QI.WK(((sI, QI) => {
+         Bs.pH(((xs, Bs) => {
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2321` → after: `L2321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2321) · [Before (L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2321)

```diff
-         })), QI.lB(((sI, QI) => {
+         })), Bs.rD(((xs, Bs) => {
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2344` → after: `L2344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2344) · [Before (L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2344)

```diff
-         for (const sI of null !== (RI = this.detachers.get(II)) && void 0 !== RI ? RI : []) {
+         for (const xs of null !== (ds = this.detachers.get(ss)) && void 0 !== ds ? ds : []) {
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2357` → after: `L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2357) · [Before (L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2357)

```diff
-             const RI = this.dc.zK.JQI((0, Ds.d)(II));
+             const ds = this.lq.uH.vJs((0, ld.c)(ss));
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2396` → after: `L2396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2396) · [Before (L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2396)

```diff
-         (0, Ss.B)(II, QI, null !== (sI = null === TI || void 0 === TI ? void 0 : TI.itemName) && void 0 !== sI ? sI : null, null !== (WI = null === TI || void 0 === TI ? void 0 : TI.enchantmentTier) && void 0 !== WI ? WI : null)
+         (0, ed.v)(ss, Bs, null !== (xs = null === Gs || void 0 === Gs ? void 0 : Gs.itemName) && void 0 !== xs ? xs : null, null !== (fs = null === Gs || void 0 === Gs ? void 0 : Gs.enchantmentTier) && void 0 !== fs ? fs : null)
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2399-L2402` → after: `L2399-L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2399-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2399-L2402) · [Before (L2399-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2399-L2402)

```diff
-         const WI = (0, Ds.d)(II),
-           QI = WI === this.dc.pU;
-         if (this.dc.zK.rG(WI, this.dc.zK.names.sK), sI) this.dc.zK.rG(WI, "smoothToServerPos"), this.dc.zK.vG(WI, this.dc.zK.names.sK, {
-           EJ: (0, Ds.d)(sI),
+         const fs = (0, ld.c)(ss),
+           Bs = fs === this.lq.I5;
+         if (this.lq.uH.S_(fs, this.lq.uH.names.iH), xs) this.lq.uH.S_(fs, "smoothToServerPos"), this.lq.uH.R_(fs, this.lq.uH.names.iH, {
+           SK: (0, ld.c)(xs),
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2404-L2406` → after: `L2404-L2406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2404-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2404-L2406) · [Before (L2404-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2404-L2406)

```diff
-           ITI: RI.shouldMatchFollowingEntityRotation,
-           QTI: !0,
-           TTI: (II, WI) => {
+           LBs: ds.shouldMatchFollowingEntityRotation,
+           OBs: !0,
+           pBs: (ss, fs) => {
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2408` → after: `L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2408) · [Before (L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2408)

```diff
-               const RI = (0, Ds.d)(sI),
+               const ds = (0, ld.c)(xs),
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2410` → after: `L2410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2410) · [Before (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2410)

```diff
-               ds().WX(II, II, ds().ZERO, QI)
+               Hd().NL(ss, ss, Hd().ZERO, Bs)
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2415-L2417` → after: `L2415-L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2415-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2415-L2417) · [Before (L2415-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2415-L2417)

```diff
-           this.dc.zK.LWI(WI, "smoothToServerPos") || this.dc.zK.vG(WI, "smoothToServerPos");
-           const II = this.dc.zK.getState(WI, "smoothToServerPos"),
-             RI = this.dc.zK.bII(WI).position;
+           this.lq.uH.tfs(fs, "smoothToServerPos") || this.lq.uH.R_(fs, "smoothToServerPos");
+           const ss = this.lq.uH.getState(fs, "smoothToServerPos"),
+             ds = this.lq.uH.gjs(fs).position;
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2424-L2426` → after: `L2424-L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2424-L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2424-L2426) · [Before (L2424-L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2424-L2426)

```diff
-           const II = this.dc.zK.getState(QI, "meshRotation"),
-             RI = this.dc.zK.hQI(QI);
-           II && RI.ITI && (II.serverSetRotation[WI] = sI)
+           const ss = this.lq.uH.getState(Bs, "meshRotation"),
+             ds = this.lq.uH.wBs(Bs);
+           ss && ds.LBs && (ss.serverSetRotation[fs] = xs)
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2430-L2431` → after: `L2430-L2431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2430-L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2430-L2431) · [Before (L2430-L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2430-L2431)

```diff
-         const sI = (0, Ds.d)(II);
-         if (yR.m.QA(`entityScale|${sI}`, RI), sI === this.dc.pU) {
+         const xs = (0, ld.c)(ss);
+         if (sd.k.EE(`entityScale|${xs}`, ds), xs === this.lq.I5) {
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2434-L2436` → after: `L2434-L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2434-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2434-L2436) · [Before (L2434-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2434-L2436)

```diff
-           const II = this.dc.zK.aWI(this.dc.pU),
-             RI = null !== (WI = null === II || void 0 === II ? void 0 : II.physicsState) && void 0 !== WI ? WI : {
-               type: Bs.q.DEFAULT,
+           const ss = this.lq.uH.qJs(this.lq.I5),
+             ds = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.physicsState) && void 0 !== fs ? fs : {
+               type: od.p.DEFAULT,
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2439` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2439) · [Before (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2439)

```diff
-           return void(0, fs.d)().updatePositionAndPhysics(this.dc.pU, RI, !1)
+           return void(0, Id.d)().updatePositionAndPhysics(this.lq.I5, ds, !1)
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2446-L2447` → after: `L2446-L2447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2446-L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2446-L2447) · [Before (L2446-L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2446-L2447)

```diff
-         } = (0, Gs.g)(RI, QI);
-         this.dc.zK.oQI(sI, TI, eI, TI)
+         } = (0, Pd.i)(ds, Bs);
+         this.lq.uH.NBs(xs, Gs, Ys, Gs)
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2450` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2450) · [Before (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2450)

```diff
-         const sI = this.dc.zK.getState(II, "meshRotation");
+         const xs = this.lq.uH.getState(ss, "meshRotation");
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2453-L2455` → after: `L2453-L2455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2453-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2453-L2455) · [Before (L2453-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2453-L2455)

```diff
-           const II = this.dc.zK.getState(WI, "meshRotation"),
-             sI = this.dc.zK.hQI(WI);
-           II && sI.ITI && (II.baseRenderRotation[1] = RI)
+           const ss = this.lq.uH.getState(fs, "meshRotation"),
+             xs = this.lq.uH.wBs(fs);
+           ss && xs.LBs && (ss.baseRenderRotation[1] = ds)
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2459` → after: `L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2459) · [Before (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2459)

```diff
-         const sI = this.dc.zK.hQI((0, Ds.d)(II));
+         const xs = this.lq.uH.wBs((0, ld.c)(ss));
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2466-L2467` → after: `L2466-L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2466-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2466-L2467) · [Before (L2466-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2466-L2467)

```diff
-         const sI = this.dc.zK.hQI((0, Ds.d)(II));
-         sI && (sI.ITI = null === RI || void 0 === RI || RI)
+         const xs = this.lq.uH.wBs((0, ld.c)(ss));
+         xs && (xs.LBs = null === ds || void 0 === ds || ds)
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2470-L2471` → after: `L2470-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2470-L2471) · [Before (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2470-L2471)

```diff
-         if (this.dc.zK.LWI(II, "smoothToServerPos")) {
-           const WI = this.dc.zK.getState(II, "smoothToServerPos");
+         if (this.lq.uH.tfs(ss, "smoothToServerPos")) {
+           const fs = this.lq.uH.getState(ss, "smoothToServerPos");
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2476-L2477` → after: `L2476-L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2476-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2476-L2477) · [Before (L2476-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2476-L2477)

```diff
-         this.roomStateCallbacks.items.WK(((II, RI) => {
-           this.allItems[RI] = II, (0, ts.m)(this.dc, RI, [II.x, II.y, II.z], II.id, {
+         this.roomStateCallbacks.items.pH(((ss, ds) => {
+           this.allItems[ds] = ss, (0, md.l)(this.lq, ds, [ss.x, ss.y, ss.z], ss.id, {
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2480` → after: `L2480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2480) · [Before (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2480)

```diff
-             qW: (0, hR.b)(this.dc).cantPickUpItem(RI),
+             Ls: (0, jd.c)(this.lq).cantPickUpItem(ds),
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2488-L2489` → after: `L2488-L2489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2488-L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2488-L2489) · [Before (L2488-L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2488-L2489)

```diff
-         })), this.roomStateCallbacks.items.lB(((II, RI) => {
-           delete this.allItems[RI], this.detach(RI), (0, fs.d)().client.itemDropPrediction.onServerItemRemoved(RI), this.dc.zK.LWI(RI, this.dc.zK.names.itemState) && this.dc.zK.deleteEntity(RI), (0, hR.b)(this.dc).disposeEntity(RI)
+         })), this.roomStateCallbacks.items.rD(((ss, ds) => {
+           delete this.allItems[ds], this.detach(ds), (0, Id.d)().client.itemDropPrediction.onServerItemRemoved(ds), this.lq.uH.tfs(ds, this.lq.uH.names.itemState) && this.lq.uH.deleteEntity(ds), (0, jd.c)(this.lq).disposeEntity(ds)
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2494-L2495` → after: `L2494-L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2494-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2494-L2495) · [Before (L2494-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2494-L2495)

```diff
-           if (this.dc.zK.LWI(II, "itemState")) {
-             const WI = this.dc.zK.getState(II, "smoothToServerPos");
+           if (this.lq.uH.tfs(ss, "itemState")) {
+             const fs = this.lq.uH.getState(ss, "smoothToServerPos");
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2500-L2501` → after: `L2500-L2501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2500-L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2500-L2501) · [Before (L2500-L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2500-L2501)

```diff
-         if (!this.dc.zK.LWI(II, "itemState")) return;
-         const WI = this.dc.zK.getState(II, "itemState");
+         if (!this.lq.uH.tfs(ss, "itemState")) return;
+         const fs = this.lq.uH.getState(ss, "itemState");
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2505-L2509` → after: `L2505-L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2505-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2505-L2509) · [Before (L2505-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2505-L2509)

```diff
-         if (!this.pJ) {
-           this.pJ = !0, this.dc.off("beforeInputs", this.onFrame), this.dc.off("nA", this.zk), this.queuedSetups.clear(), this.promotedSetups.clear();
-           for (const II of this.deferredSetups.values()) yR.m.unsubscribe(II);
-           this.deferredSetups.clear(), this.dc.zK.rG(this.dc.pU, this.dc.zK.names.sK);
-           for (const II in this.allItems) this.dc.zK.deleteEntity(II), delete this.allItems[II];
+         if (!this.UK) {
+           this.UK = !0, this.lq.off("beforeInputs", this.onFrame), this.lq.off("zE", this.jR), this.queuedSetups.clear(), this.promotedSetups.clear();
+           for (const ss of this.deferredSetups.values()) sd.k.unsubscribe(ss);
+           this.deferredSetups.clear(), this.lq.uH.S_(this.lq.I5, this.lq.uH.names.iH);
+           for (const ss in this.allItems) this.lq.uH.deleteEntity(ss), delete this.allItems[ss];
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2511` → after: `L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2511) · [Before (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2511)

```diff
-           (0, hR.b)(this.dc).clear();
+           (0, jd.c)(this.lq).clear();
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2521` → after: `L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2521) · [Before (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2521)

```diff
-         sI = -1 === RI ? II : II.slice(0, RI),
+         xs = -1 === ds ? ss : ss.slice(0, ds),
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2535` → after: `L2535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2535) · [Before (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2535)

```diff
-         ...Object.fromEntries(Qs.m.map((II => {
+         ...Object.fromEntries(Bd.l.map((ss => {
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2537-L2538` → after: `L2537-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2537-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2537-L2538) · [Before (L2537-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2537-L2538)

```diff
-             vl: RI
-           } = (0, Ys.e)(II);
+             Rr: ds
+           } = (0, Qd.c)(ss);
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2541-L2704` → after: `L2541-L2704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2541-L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2541-L2704) · [Before (L2541-L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2541-L2704)

```diff
-         Pebble: qs.d,
-         Snowball: qs.d,
-         "Snowball Launcher": qs.d,
-         "Reinforced Pebble": qs.d,
-         Bullet: qs.d,
-         "Reinforced Ball": qs.d,
-         Ball: qs.d,
-         Mango: qs.d,
-         "Moonstone Orb": qs.d,
-         ...Object.fromEntries(Ws.q.map((II => [(0, bs.oc)(II), qs.d]))),
-         Arrow: qs.d,
-         "Arrow of Speed": qs.d,
-         "Arrow of Poison": qs.d,
-         "Arrow of Slowness": qs.d,
-         "Arrow of Weakness": qs.d,
-         "Arrow of Knockback": qs.d,
- ... (148 more removed lines; see GitHub link above)
+         Pebble: Ld.e,
+         Snowball: Ld.e,
+         "Snowball Launcher": Ld.e,
+         "Reinforced Pebble": Ld.e,
+         Bullet: Ld.e,
+         "Reinforced Ball": Ld.e,
+         Ball: Ld.e,
+         Mango: Ld.e,
+         "Moonstone Orb": Ld.e,
+         ...Object.fromEntries(Jd.v.map((ss => [(0, ud.Dc)(ss), Ld.e]))),
+         Arrow: Ld.e,
+         "Arrow of Speed": Ld.e,
+         "Arrow of Poison": Ld.e,
+         "Arrow of Slowness": Ld.e,
+         "Arrow of Weakness": Ld.e,
+         "Arrow of Knockback": Ld.e,
+ ... (148 more added lines; see GitHub link above)
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2710` → after: `L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2710) · [Before (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2710)

```diff
-   42244: (II, RI, sI) => {
+   42354: (ss, ds, xs) => {
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2713` → after: `L2713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2713) · [Before (L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2713)

```diff
-       h: () => eI
+       f: () => Ys
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2716` → after: `L2716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2716) · [Before (L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2716)

```diff
-       QI = sI(40895);
+       Bs = xs(40958);
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2724-L2726` → after: `L2724-L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2724-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2724-L2726) · [Before (L2724-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2724-L2726)

```diff
-         const TI = (0, WI.Y)(II),
-           eI = (0, WI.Y)(RI),
-           gI = (0, WI.Y)(sI),
+         const Gs = (0, fs.ab)(ss),
+           Ys = (0, fs.ab)(ds),
+           Xs = (0, fs.ab)(xs),
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2729` → after: `L2729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2729) · [Before (L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2729)

```diff
-           this.lastChunkX = TI, this.lastChunkY = eI, this.lastChunkZ = gI, this.lastChunkId = (0, QI.c)(TI, eI, gI), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, MI);
+           this.lastChunkX = Gs, this.lastChunkY = Ys, this.lastChunkZ = Xs, this.lastChunkId = (0, Bs.b)(Gs, Ys, Xs), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, rs);
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2743` → after: `L2743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2743) · [Before (L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2743)

```diff
-   42282: (II, RI, sI) => {
+   42389: (ss, ds, xs) => {
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2746-L2748` → after: `L2746-L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2746-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2746-L2748) · [Before (L2746-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2746-L2748)

```diff
-       c: () => fR,
-       d: () => LR,
-       g: () => YR
+       f: () => mj,
+       j: () => Tj,
+       k: () => Ij
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2750-L2769` → after: `L2750-L2769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2750-L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2750-L2769) · [Before (L2750-L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2750-L2769)

```diff
-     var WI = sI(2835),
-       QI = sI(10789),
-       TI = sI(39822),
-       eI = sI(39828),
-       gI = sI(1813),
-       MI = sI(39442),
-       OI = sI(42207),
-       lI = sI(42194),
-       AI = sI(2944),
-       cI = sI(41046),
-       zI = sI(42289),
-       JI = sI(1511),
-       qI = sI(406),
-       XI = sI(35),
-       wI = sI(2473),
-       EI = sI(117),
- ... (4 more removed lines; see GitHub link above)
+     var fs = xs(2793),
+       Bs = xs(10831),
+       Gs = xs(39860),
+       Ys = xs(39864),
+       Xs = xs(1755),
+       rs = xs(39486),
+       Es = xs(42305),
+       qs = xs(42288),
+       Ns = xs(2912),
+       Ks = xs(41106),
+       ws = xs(42396),
+       Ls = xs(776),
+       Vs = xs(447),
+       Fs = xs(19),
+       is = xs(2396),
+       Os = xs(3878),
+ ... (4 more added lines; see GitHub link above)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2772` → after: `L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2772) · [Before (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2772)

```diff
-         this.storeForMs = II, this.clicks = new SI.c
+         this.storeForMs = ss, this.clicks = new es.d
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2798` → after: `L2798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2798) · [Before (L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2798)

```diff
-         this.storeForMs = II, this.clickDownDurations = new SI.c
+         this.storeForMs = ss, this.clickDownDurations = new es.d
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2814` → after: `L2814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2814) · [Before (L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2814)

```diff
-         })), `${RI}:${sI}`
+         })), `${ds}:${xs}`
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2817-L2828` → after: `L2817-L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2817-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2817-L2818) · [Before (L2817-L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2817-L2828)

```diff
-     var vI = sI(39618),
-       KI = sI(42293),
-       rI = sI(30),
-       dI = sI(2854),
-       jI = sI(1686),
-       nI = sI(3839),
-       ZI = sI(5940),
-       LI = sI(157),
-       CI = sI(41332),
-       FI = sI(41554),
-       iI = sI(744),
-       mI = sI(39613),
+     var bs = xs(39662),
+       Ws = xs(42404),
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2830-L2846` → after: `L2820-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2820-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2820-L2846) · [Before (L2830-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2830-L2846)

```diff
-       DI = sI(11309),
-       BI = sI(1498),
-       tI = sI(237),
-       fI = sI(42297),
-       YI = sI(42302),
-       UI = sI(42310),
-       GI = sI(41374),
-       uI = sI(42321),
-       NI = sI(41266),
-       aI = sI(5338),
-       oI = sI(2068),
-       PI = sI(3878),
-       yI = sI(4371),
-       hI = sI(39416),
-       IR = sI(39420),
-       RR = sI(42313),
- ... (1 more removed lines; see GitHub link above)
+       Hs = xs(2807),
+       vs = xs(1621),
+       Us = xs(3840),
+       Ts = xs(5836),
+       ys = xs(803),
+       Zs = xs(41401),
+       Cs = xs(41634),
+       As = xs(744),
+       zs = xs(39657),
+       as = xs(8),
+       ls = xs(11351),
+       os = xs(439),
+       ms = xs(856),
+       Is = xs(42407),
+       Qs = xs(42413),
+       ks = xs(42419),
+ ... (11 more added lines; see GitHub link above)
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2864` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2864) · [Before (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2864)

```diff
-         bI.G.has(II) ? RI(II, sI) : RI(II, (RI => {
+         us.F.has(ss) ? ds(ss, xs) : ds(ss, (ds => {
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2887` → after: `L2887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2887) · [Before (L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2887)

```diff
-     const rR = [1, "b", 0, "h", 3, 9, "g", "e", "f", 4, 8, 255, "length", "d", 2, 197, 181, "undefined", void 0, 238, 54, "a", 63, 6, "fromCodePoint", 7, 12, "push", 211, 218, 91, 8191, 88, 13, 14, 33554432, 67108864, 180, "c", 200, !1, !0, 82, 203, 26, 48, 172, 62, 40, 5, 28, 17 … [truncated]
+     const cj = [221, 0, 1, "h", "c", "a", 9, 7, "e", "f", 111, 8, 255, "length", 174, 29, 206, 145, "undefined", void 0, 4, 32, 2, 63, 6, "fromCodePoint", 12, "push", 21, "b", 162, 91, 8191, 88, 13, 14, 3, 204, "g", 40, "d", 5, 76, 191, 187, 60, 141, 51, 37, !0, 104, !1, 58, 177, … [truncated]
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2890-L2905` → after: `L2890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2890) · [Before (L2890-L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2890-L2905)

```diff
-       return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = function(...II) {
-         for (ZR(II[rR[12]] = rR[0], II[rR[0]] = '.FEOMdmcaDhJnXsU;i~%x9I+:N^Y#?gw*lvyC]etHuQK>[!`{@fR1jB7o6/,_Gr0p("&k4)bq$3=5S2PzAT}|8L<WZV', II[rR[1]] = "" + (II[rR[2]] || ""), II[rR[4]] = II[rR[1]].length, II[rR[9]] = [], II[rR[7]] = rR[2], II[rR[8]] = rR[2], II[rR[6]] = -rR[0 … [truncated]
-           if (II[rR[5]] = II[rR[0]].indexOf(II[rR[1]][II[rR[3]]]), II[rR[5]] !== -rR[0])
-             if (II[rR[6]] < rR[2]) II[rR[6]] = II[rR[5]];
-             else {
-               ZR(II[rR[6]] += II[rR[5]] * rR[30], II[rR[7]] |= II[rR[6]] << II[rR[8]], II[rR[8]] += (II[rR[6]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
-               do {
-                 ZR(II[rR[9]].push(II[rR[7]] & rR[11]), II[rR[7]] >>= rR[10], II[rR[8]] -= rR[10])
-               } while (II[rR[8]] > rR[25]);
-               II[rR[6]] = -rR[0]
-             } return II[rR[6]] > -rR[0] && II[rR[9]].push((II[rR[7]] | II[rR[6]] << II[rR[8]]) & rR[11]), jR(II[rR[9]])
-       }(kR[II[rR[2]]]) : ER[II[rR[2]]]
-     }
- 
-     function jR(...II) {
-       return II[rR[12]] = rR[0], typeof xR !== rR[17] && xR ? (new xR).decode(new SR(II[rR[2]])) : typeof HR !== rR[17] && HR ? HR.from(II[rR[2]]).toString("utf-8") : KR(II[rR[2]])
+       return ss[cj[13]] = cj[2], typeof gj !== cj[18] && gj ? (new gj).decode(new ej(ss[cj[1]])) : typeof Rj !== cj[18] && Rj ? Rj.from(ss[cj[1]]).toString("utf-8") : Wj(ss[cj[1]])
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2916` → after: `L2901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2901) · [Before (L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2916)

```diff
-         return II.zK.VQI(II.pU)
+         return ss.uH.dBs(ss.I5)
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2927` → after: `L2912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2912) · [Before (L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2927)

```diff
-             return void(sI || null !== (eI = (0, dI.d)().client) && void 0 !== eI && eI.isReplayMode() || (II.zK.YQI()[WI] = !1))
+             return void(xs || null !== (Ys = (0, Hs.d)().client) && void 0 !== Ys && Ys.isReplayMode() || (ss.uH.GBs()[fs] = !1))
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2930` → after: `L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2915) · [Before (L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2930)

```diff
-           II.zK.YQI()[WI] = sI
+           ss.uH.GBs()[fs] = xs
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2936-L2938` → after: `L2921-L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2921-L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2921-L2923) · [Before (L2936-L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2936-L2938)

```diff
-         if (!II.vx.canCrouch) return;
-         const RI = II.zK.YQI();
-         rI.b.get("clientEscMenuOptions").crouchIsToggle && (RI.crouchToggled = !RI.crouchToggled && !RI.padSneakToggled), RI.padSneakToggled = !1
+         if (!ss.oR.canCrouch) return;
+         const ds = ss.uH.GBs();
+         cs.c.get("clientEscMenuOptions").crouchIsToggle && (ds.crouchToggled = !ds.crouchToggled && !ds.padSneakToggled), ds.padSneakToggled = !1
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2947` → after: `L2932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2932) · [Before (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2947)

```diff
-       for (const WI of bI.l) II.inputs.down.on(WI, (II => {
+       for (const fs of us.o) ss.inputs.down.on(fs, (ss => {
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2959` → after: `L2944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2944) · [Before (L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2959)

```diff
-         (0, vI.d)() || null === (II = (0, dI.d)().client) || void 0 === II || null === (RI = II.gameRecorder) || void 0 === RI || RI.saveClip()
+         (0, bs.b)() || null === (ss = (0, Hs.d)().client) || void 0 === ss || null === (ds = ss.gameRecorder) || void 0 === ds || ds.saveClip()
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2961` → after: `L2946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2946) · [Before (L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2961)

```diff
-       for (const WI of bI.G) II.inputs.down.on(WI, (() => {
+       for (const fs of us.F) ss.inputs.down.on(fs, (() => {
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2963-L2964` → after: `L2948-L2949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2948-L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2948-L2949) · [Before (L2963-L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2963-L2964)

```diff
-         if ((0, KI.d)()) return;
-         if ("replayViewerOpen" === WI) return void XI.m.QA("replayViewer|requested", "toggle");
+         if ((0, Ws.c)()) return;
+         if ("replayViewerOpen" === fs) return void Fs.k.EE("replayViewer|requested", "toggle");
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2966` → after: `L2951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2951) · [Before (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2966)

```diff
-         ((0, vI.d)() || null !== RI && void 0 !== RI && RI.isReplayMode()) && (null === RI || void 0 === RI || RI.handleAction(WI))
+         ((0, bs.b)() || null !== ds && void 0 !== ds && ds.isReplayMode()) && (null === ds || void 0 === ds || ds.handleAction(fs))
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2976` → after: `L2961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2961) · [Before (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2976)

```diff
-             press: () => (RI++, (0, fI.d)() || (WI(sI), sI = RI), RI),
+             press: () => (ds++, (0, Is.e)() || (fs(xs), xs = ds), ds),
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2982` → after: `L2967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2967) · [Before (L2982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2982)

```diff
-           sI && YR(JI.e.TouchDownFirePrimary), II ? DI() : ((0, FI.f)(), RI().CTI()), sI || YR(JI.e.DownFirePrimary), fR(!0), gI.click();
+           xs && Ij(Ls.d.TouchDownFirePrimary), ss ? ls() : ((0, Cs.c)(), ds().tBs()), xs || Ij(Ls.d.DownFirePrimary), mj(!0), Xs.click();
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2993` → after: `L2978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2978) · [Before (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2993)

```diff
-             }(0, WI.sendColyMessage)(AI.ek, II)
+             }(0, fs.sendColyMessage)(Ns.Lk, ss)
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2996` → after: `L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2981) · [Before (L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2996)

```diff
-         ZI = new YI.b,
+         Ts = new Qs.c,
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L2998` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2983) · [Before (L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L2998)

```diff
-           YI.b.stopRunning();
+           Qs.c.stopRunning();
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3000` → after: `L2985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2985) · [Before (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3000)

```diff
-           cI.registerClickDownDuration(II), RI().nTI(), YR(JI.e.UpFirePrimary), fR(!1);
+           Ks.registerClickDownDuration(ss), ds().kBs(), Ij(Ls.d.UpFirePrimary), mj(!1);
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3002` → after: `L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2987) · [Before (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3002)

```diff
-           (0, WI.sendColyMessage)(AI.xg, sI)
+           (0, fs.sendColyMessage)(Ns.Vg, xs)
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3011` → after: `L2996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2996) · [Before (L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3011)

```diff
-           RI().kcI(), YR(JI.e.DownFireSecondary), fR(!0), II.EWI && !II.EWI.position && (0, lI.j)()
+           ds().jKs(), Ij(Ls.d.DownFireSecondary), mj(!0), ss.Zfs && !ss.Zfs.position && (0, qs.e)()
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3014` → after: `L2999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R2999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L2999) · [Before (L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3014)

```diff
-           RI().jTI(), YR(JI.e.UpFireSecondary), fR(!1)
+           ds().QBs(), Ij(Ls.d.UpFireSecondary), mj(!1)
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3016` → after: `L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3001) · [Before (L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3016)

```diff
-       let VI = 0;
+       let as = 0;
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3018` → after: `L3003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3003) · [Before (L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3018)

```diff
-         VI = mI.press(), mI.owns(VI) && (iI(), qR(II))
+         as = zs.press(), zs.owns(as) && (As(), Vj(ss))
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3020` → after: `L3005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3005) · [Before (L3020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3020)

```diff
-         mI.release(VI) && qR(II, !0)
+         zs.release(as) && Vj(ss, !0)
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3022` → after: `L3007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3007) · [Before (L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3022)

```diff
-       const DI = () => RI().HcI();
+       const ls = () => ds().fKs();
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3024` → after: `L3009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3009) · [Before (L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3024)

```diff
-         (0, fI.d)() || DI()
+         (0, Is.e)() || ls()
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3027` → after: `L3012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3012) · [Before (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3027)

```diff
-           (0, WI.sendColyMessage)(AI.Kh, II, !0)
+           (0, fs.sendColyMessage)(Ns.hi, ss, !0)
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3030-L3032` → after: `L3015-L3017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3015-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3015-L3017) · [Before (L3030-L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3030-L3032)

```diff
-           (0, WI.sendColyMessage)(AI.Mh, {
-             UO: II,
-             GO: AR()
+           (0, fs.sendColyMessage)(Ns.ji, {
+             gr: ss,
+             er: Nj()
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3047` → after: `L3032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3032) · [Before (L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3047)

```diff
-         return II.physics.testSolid.toString().includes("ac") || (RI = "b"), RI
+         return ss.physics.testSolid.toString().includes("BN") || (ds = "b"), ds
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3050` → after: `L3035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3035) · [Before (L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3050)

```diff
-         (0, oI.w)() || II.preventDefault(), (0, oI.E)(II, "inventory", (0, UI.b)((0, dI.h)()))
+         (0, hs.H)() || ss.preventDefault(), (0, hs.U)(ss, "inventory", (0, ks.b)((0, Hs.e)()))
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3053` → after: `L3038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3038) · [Before (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3053)

```diff
-         XI.m.QA("DropItemKeyPressed", II)
+         Fs.k.EE("DropItemKeyPressed", ss)
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3056` → after: `L3041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3041) · [Before (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3056)

```diff
-         cR(II.zK.YQI().crouch)
+         Kj(ss.uH.GBs().crouch)
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3058` → after: `L3043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3043) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3058)

```diff
-         (0, vI.d)() || "inGame" === rI.b.get("gameState") && (0, oI.D)(RI, qI.p.SHOP, !(0, QI.d)(II.vx.shopInfo))
+         (0, bs.b)() || "inGame" === cs.c.get("gameState") && (0, hs.T)(ds, Vs.u.SHOP, !(0, Bs.b)(ss.oR.shopInfo))
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3060` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3045) · [Before (L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3060)

```diff
-         (0, vI.d)() || "inGame" === rI.b.get("gameState") && (0, oI.G)(RI, (0, RR.e)(II.vx), (0, PI.s)())
+         (0, bs.b)() || "inGame" === cs.c.get("gameState") && (0, hs.W)(ds, (0, xj.d)(ss.oR), (0, Ds.t)())
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3062` → after: `L3047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3047) · [Before (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3062)

```diff
-         XI.m.QA("showUi", !1)
+         Fs.k.EE("showUi", !1)
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3064` → after: `L3049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3049) · [Before (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3064)

```diff
-         XI.m.QA("showUi", !0)
+         Fs.k.EE("showUi", !0)
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3067` → after: `L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3052) · [Before (L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3067)

```diff
-         0 === II && (II = 10), XI.m.QA("setSelectedInventorySlotI", II - 1), XI.m.QA("numkeyPressed", II)
+         0 === ss && (ss = 10), Fs.k.EE("setSelectedInventorySlotI", ss - 1), Fs.k.EE("numkeyPressed", ss)
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3074` → after: `L3059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3059) · [Before (L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3074)

```diff
-         sI ? (0, oI.J)(RI, !0, sI) : (0, oI.E)(RI, "retentionFeatures", !(!II.vx._tasks && !II.vx._availableLeaderboards))
+         xs ? (0, hs.Z)(ds, !0, xs) : (0, hs.U)(ds, "retentionFeatures", !(!ss.oR._tasks && !ss.oR._availableLeaderboards))
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3076-L3077` → after: `L3061-L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3061-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3061-L3062) · [Before (L3076-L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3076-L3077)

```diff
-         (0, oI.J)(RI, (0, nI.d)((0, jI.b)()), (() => {
-           (0, nI.k)(II.zK.Fk(II.pU), "key")
+         (0, hs.Z)(ds, (0, Us.b)((0, vs.d)()), (() => {
+           (0, Us.g)(ss.uH.JR(ss.I5), "key")
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3080` → after: `L3065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3065) · [Before (L3080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3080)

```diff
-         XI.m.QA("toggleFullCoordinateOverlay")
+         Fs.k.EE("toggleFullCoordinateOverlay")
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3085-L3088` → after: `L3070-L3071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3070-L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3070-L3071) · [Before (L3085-L3088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3085-L3088)

```diff
-       II.inputs.down.on("SwapCameraZoom", wR), II.inputs.down.on("OpenInviteLink", (II => {
-         (0, oI.E)(II, "inviteLink", EI.featureFlags.canUseInviteLinks)
-       })), II.inputs.bind("Y", "KeyY"), II.inputs.down.on("Y", (II => {
-         (0, vI.d)() || XI.m.QA("YKeyPressed")
+       ss.inputs.down.on("SwapCameraZoom", ij), ss.inputs.down.on("OpenInviteLink", Os.f), ss.inputs.bind("Y", "KeyY"), ss.inputs.down.on("Y", (ss => {
+         (0, bs.b)() || Fs.k.EE("YKeyPressed")
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3090` → after: `L3073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3073) · [Before (L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3090)

```diff
-         (0, vI.d)() || XI.m.QA("XKeyPressed")
+         (0, bs.b)() || Fs.k.EE("XKeyPressed")
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3092` → after: `L3075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3075) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3092)

```diff
-         XI.m.QA("requestEmoteWheelHoldOpen")
+         Fs.k.EE("requestEmoteWheelHoldOpen")
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3094` → after: `L3077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3077) · [Before (L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3094)

```diff
-         XI.m.QA("requestEmoteWheelHoldRelease")
+         Fs.k.EE("requestEmoteWheelHoldRelease")
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3096` → after: `L3079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3079) · [Before (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3096)

```diff
-         "inGame" === rI.b.get("gameState") && (0, dI.d)().client.cameraController.setZoomKeyHeld("keys", !0)
+         "inGame" === cs.c.get("gameState") && (0, Hs.d)().client.cameraController.setZoomKeyHeld("keys", !0)
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3105` → after: `L3088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3088) · [Before (L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3105)

```diff
-         "inGame" !== rI.b.get("gameState") || (0, oI.n)() || (XI.m.QA("ctrlCrouchWithoutFullscreen"), II.preventDefault())
+         "inGame" !== cs.c.get("gameState") || (0, hs.w)() || (Fs.k.EE("ctrlCrouchWithoutFullscreen"), ss.preventDefault())
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3134` → after: `L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3117) · [Before (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3134)

```diff
-         "inGame" === rI.b.get("gameState") && II.ctrlKey && !(0, oI.n)() && II.preventDefault()
+         "inGame" === cs.c.get("gameState") && ss.ctrlKey && !(0, hs.w)() && ss.preventDefault()
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3139-L3140` → after: `L3122-L3123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3122-L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3122-L3123) · [Before (L3139-L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3139-L3140)

```diff
-       const xR = RI => (0, NI.l)(II, RI),
-         SR = RI => (0, NI.n)(II, RI),
+       const gj = ds => (0, Ms.k)(ss, ds),
+         ej = ds => (0, Ms.m)(ss, ds),
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3144` → after: `L3127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3127) · [Before (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3144)

```diff
-         IR.k.frame(RI, II.camera.heading, II.camera.pitch, IR.i.drawn), (0, TI.c)(II.camera.heading), (0, eI.f)(II.camera.heading), (0, NI.p)(II, HR, pR), (0, dI.d)().client.triggerGameCallback("onAfterRender", RI, {
+         dj.o.frame(ds, ss.camera.heading, ss.camera.pitch, dj.i.drawn), (0, Gs.g)(ss.camera.heading), (0, Ys.e)(ss.camera.heading), (0, Ms.n)(ss, Rj, Sj), (0, Hs.d)().client.triggerGameCallback("onAfterRender", ds, {
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3150` → after: `L3133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3133) · [Before (L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3150)

```diff
-           tanHalfFovY: Math.tan(II.dA.TRI().fov / 2),
+           tanHalfFovY: Math.tan(ss.CE.Lds().fov / 2),
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3152-L3153` → after: `L3135-L3136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3135-L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3135-L3136) · [Before (L3152-L3153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3152-L3153)

```diff
-             x: aI.b,
-             y: (0, aI.k)()
+             x: ts.d,
+             y: (0, ts.l)()
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3158-L3161` → after: `L3141-L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3141-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3141-L3144) · [Before (L3158-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3158-L3161)

```diff
-       })), II.camera.kY = (0, hI.startLookDebug)("js"), II.inputs.aY = hI.noteLookDroppedCopy, (0, yI.w)("remesh") && (0, sR.k)(II), II.on("beforeInputs", (() => {
-         if ((0, KI.d)()) return II.inputs.Y1.dx = 0, void(II.inputs.Y1.dy = 0);
-         if (II.camera.Y1.dx += II.inputs.Y1.dx, II.camera.Y1.dy += II.inputs.Y1.dy, 0 !== II.inputs.Y1.dx || 0 !== II.inputs.Y1.dy) {
-           II.zK.getState(II.pU, "playerCameraAdjustment").lastPointerMove = Date.now()
+       })), ss.camera.q4 = (0, jj.startLookDebug)("js"), ss.inputs.I3 = jj.noteLookDroppedCopy, (0, sj.p)("remesh") && (0, fj.l)(ss), ss.on("beforeInputs", (() => {
+         if ((0, Ws.c)()) return ss.inputs.fjs.dx = 0, void(ss.inputs.fjs.dy = 0);
+         if (ss.camera.fjs.dx += ss.inputs.fjs.dx, ss.camera.fjs.dy += ss.inputs.fjs.dy, 0 !== ss.inputs.fjs.dx || 0 !== ss.inputs.fjs.dy) {
+           ss.uH.getState(ss.I5, "playerCameraAdjustment").lastPointerMove = Date.now()
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3163` → after: `L3146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3146) · [Before (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3163)

```diff
-         II.inputs.Y1.dx = 0, II.inputs.Y1.dy = 0
+         ss.inputs.fjs.dx = 0, ss.inputs.fjs.dy = 0
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3173` → after: `L3156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3156) · [Before (L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3173)

```diff
-           const RI = tI.i.droppedBlockSize / 2;
+           const ds = ms.e.droppedBlockSize / 2;
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3176-L3177` → after: `L3159-L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3159-L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3159-L3160) · [Before (L3176-L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3176-L3177)

```diff
-       II.on("nA", (function(RI) {
-         XI.m.QA("noaTick", RI);
+       ss.on("zE", (function(ds) {
+         Fs.k.EE("noaTick", ds);
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3179-L3180` → after: `L3162-L3163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3162-L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3162-L3163) · [Before (L3179-L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3179-L3180)

```diff
-         if (sI.triggerGameCallback("nA", RI), sI.isClientGameSessionActive()) try {
-           OI.e.nA(RI)
+         if (xs.triggerGameCallback("zE", ds), xs.isClientGameSessionActive()) try {
+           Es.c.zE(ds)
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3184` → after: `L3167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3167) · [Before (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3184)

```diff
-         if (!II.zK.iQI(II.pU).isAlive) return;
+         if (!ss.uH.sBs(ss.I5).isAlive) return;
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3186-L3197` → after: `L3169-L3180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3169-L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3169-L3180) · [Before (L3186-L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3186-L3197)

```diff
-           const II = (0, dI.h)();
-           "number" === typeof II.vx.speedMultiplier && "number" === typeof II.vx.jumpAmount && (0, WI.sendColyMessage)(AI.oi, {
-             fl: (0, BI.d)(II.vx.speedMultiplier),
-             Yl: (0, BI.b)(II.vx.jumpAmount),
-             Ul: (0, BI.d)(II.vx.crouchingSpeed),
-             Gl: (0, BI.d)(II.vx.walkingSpeed),
-             ul: (0, BI.d)(II.vx.runningSpeed),
-             Nl: (0, BI.b)(II.AWI),
-             al: II.zK.aWI(II.pU).jumpForce,
-             ol: II.zK.bII(1).width,
-             Pl: II.zK.bII(1).height,
-             yl: II.zK.Y5(1).yl
+           const ss = (0, Hs.e)();
+           "number" === typeof ss.oR.speedMultiplier && "number" === typeof ss.oR.jumpAmount && (0, fs.sendColyMessage)(Ns.Ii, {
+             tY: (0, os.f)(ss.oR.speedMultiplier),
+             hY: (0, os.c)(ss.oR.jumpAmount),
+             DY: (0, os.f)(ss.oR.crouchingSpeed),
+             sX: (0, os.f)(ss.oR.walkingSpeed),
+             jX: (0, os.f)(ss.oR.runningSpeed),
+             dX: (0, os.c)(ss.Sfs),
+             xX: ss.uH.qJs(ss.I5).jumpForce,
+             fX: ss.uH.gjs(1).width,
+             JX: ss.uH.gjs(1).height,
+             BX: ss.uH.Uss(1).BX
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3200-L3206` → after: `L3183-L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3183-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3183-L3189) · [Before (L3200-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3200-L3206)

```diff
-         const QI = II.zK.YQI();
-         if ((QI.jump || QI.forward || QI.backward || QI.left || QI.right || QI.sprint) && XI.m.QA("usedKeyboard"), II.zK.EQI(II.pU) && !0 === II.vx.canPickUpItems) {
-           const RI = II.zK.Fk(II.pU),
-             sI = (0, xI.n)(OR),
-             QI = (0, xI.q)(OR);
-           KR[0] = RI[0] - sI, KR[1] = RI[1] - .6 * QI, KR[2] = RI[2] - sI, rR[0] = RI[0] + sI, rR[1] = RI[1] + tI.i.gw + .6 * QI, rR[2] = RI[2] + sI;
-           const TI = II.zK.KlI(dR, II.zK.names.autoRotate),
+         const Bs = ss.uH.GBs();
+         if ((Bs.jump || Bs.forward || Bs.backward || Bs.left || Bs.right || Bs.sprint) && Fs.k.EE("usedKeyboard"), ss.uH.ZJs(ss.I5) && !0 === ss.oR.canPickUpItems) {
+           const ds = ss.uH.JR(ss.I5),
+             xs = (0, gs.t)(Ej),
+             Bs = (0, gs.u)(Ej);
+           Wj[0] = ds[0] - xs, Wj[1] = ds[1] - .6 * Bs, Wj[2] = ds[2] - xs, cj[0] = ds[0] + xs, cj[1] = ds[1] + ms.e.gV + .6 * Bs, cj[2] = ds[2] + xs;
+           const Gs = ss.uH.rqs(Hj, ss.uH.names.autoRotate),
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3213` → after: `L3196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3196) · [Before (L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3213)

```diff
-               const RI = II.zK.getState(OI, "itemState");
+               const ds = ss.uH.getState(Es, "itemState");
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3217` → after: `L3200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3200) · [Before (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3217)

```diff
-               if (RI.qW) {
+               if (ds.Ls) {
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3221-L3222` → after: `L3204-L3205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3204-L3205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3204-L3205) · [Before (L3221-L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3221-L3222)

```diff
-                   PM: sI,
-                   IO: QI
+                   hX: xs,
+                   jr: Bs
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3225-L3226` → after: `L3208-L3209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3208-L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3208-L3209) · [Before (L3225-L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3225-L3226)

```diff
-               const TI = II.zK.getState(sI, "itemState");
-               if (TI.qW && null === QI) continue;
+               const Gs = ss.uH.getState(xs, "itemState");
+               if (Gs.Ls && null === Bs) continue;
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3234` → after: `L3217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3217) · [Before (L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3234)

```diff
-                 } = II.zK.XQI(II.pU).pickUpItem({
+                 } = ss.uH.TJs(ss.I5).pickUpItem({
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3241` → after: `L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3224) · [Before (L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3241)

```diff
-                 zI = GI.d.pickUp(TI, cI), TI.amount -= cI, TI.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === TI.amount ? JI = !0 : TI.creationTime = Date.now() + eR
+                 ws = Ps.b.pickUp(Gs, Ks), Gs.amount -= Ks, Gs.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === Gs.amount ? Ls = !0 : Gs.creationTime = Date.now() + Yj
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3244-L3251` → after: `L3227-L3234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3227-L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3227-L3234) · [Before (L3244-L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3244-L3251)

```diff
-               (0, WI.sendColyMessage)(AI.Gh, {
-                 PM: null === QI ? sI : "",
-                 yM: cI,
-                 hM: lI.h,
-                 Ee: qI,
-                 IO: QI
-               }, !0), JI && (gI && eI.onPickedUpOffline(sI, qI, QI), null === QI && II.zK.deleteEntity(sI));
-               MI.e.play("pickUp", tI.i.pickupSoundVol).rate(1 + Math.random() * tI.i.pickupSoundRateVariation)
+               (0, fs.sendColyMessage)(Ns.ai, {
+                 hX: null === Bs ? xs : "",
+                 DX: Ks,
+                 sr: qs.d,
+                 uB: Vs,
+                 jr: Bs
+               }, !0), Ls && (Xs && Ys.onPickedUpOffline(xs, Vs, Bs), null === Bs && ss.uH.deleteEntity(xs));
+               rs.b.play("pickUp", ms.e.pickupSoundVol).rate(1 + Math.random() * ms.e.pickupSoundRateVariation)
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3254-L3255` → after: `L3237-L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3237-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3237-L3238) · [Before (L3254-L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3254-L3255)

```diff
-         if (!II.zK.MQI(II.pU)) return;
-         const TI = II.inputs.Y1.IQI;
+         if (!ss.uH.RJs(ss.I5)) return;
+         const Gs = ss.inputs.fjs.VJs;
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3258` → after: `L3241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3241) · [Before (L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3258)

```diff
-           II.inputs.state["mid-fire"] || II.inputs.state.Alt || !II.vx.useInventory ? (II.inputs.state["mid-fire"] && XI.m.QA("requestEmoteWheelClose"), (0, dI.d)().client.cameraController.handleScrollZoom(RI)) : XI.m.QA("ScrollInventorySlot", RI)
+           ss.inputs.state["mid-fire"] || ss.inputs.state.Alt || !ss.oR.useInventory ? (ss.inputs.state["mid-fire"] && Fs.k.EE("requestEmoteWheelClose"), (0, Hs.d)().client.cameraController.handleScrollZoom(ds)) : Fs.k.EE("ScrollInventorySlot", ds)
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3261` → after: `L3244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3244) · [Before (L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3261)

```diff
-         OR = "number" === typeof II && isFinite(II) ? II : gR
+         Ej = "number" === typeof ss && isFinite(ss) ? ss : Xj
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3266` → after: `L3249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3249) · [Before (L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3266)

```diff
-       const II = (0, dI.h)();
+       const ss = (0, Hs.e)();
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3268` → after: `L3251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3251) · [Before (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3268)

```diff
-         for (const RI in bI.w) {
+         for (const ds in us.v) {
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3270` → after: `L3253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3253) · [Before (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3270)

```diff
-           for (const sI of bI.w[RI]) II.inputs.bind(RI, sI)
+           for (const xs of us.v[ds]) ss.inputs.bind(ds, xs)
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3273-L3274` → after: `L3256-L3257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3256-L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3256-L3257) · [Before (L3273-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3273-L3274)

```diff
-     ZR(ER = {}, kR = ['jD}jZ,33"_z)Q^.:)RPm', 'l?G3X3s/:/[9^@q~{Kkdz6:!3("SnYuwI(E', "UU93{k^zWxDxmA]wr+DmH$/HF0/", "z[]cK@(RKs|U5,cN$QD=a7hgdXW*_O", "FH01L23m|62~l;$N._N=TA]0GJ", "]^:@K)>:kD+{zUgQVoG5crBE", "G#_h0P2LU0UT$:wgJ+I1G{gCcxQ", "_BP@iAu6lnV&IdJx.yfq]z2:eXUx@_X", "m~Fm> … [truncated]
-       ZR(II[rR[12]] = rR[2], II[-rR[16]] = [function() {
+     Uj(Oj = {}, pj = ['1lFYi*@@wvsJd:Emk"p=%C1Vku!f<5ng[SnV', 'J=r/y[dd,8ecl"$F1RMmy*YpC.auLUGw|y@S8{L', "?[6OK{r0%_T(>B|FqULn^lf8iC82g:sm/wj=|?omZ", 'S^x//G{V!"9]qj9R0W<', "64UpR&CI(4:1c[:S8=VuE0%%I.:1L", '^h|^.{;;os)PWU[0&o[ax5lpD_pp@EU84(=V$?^JXf@RO"V', "A%G^kiN{t4vn|0#(@(k?j5 … [truncated]
+       Uj(ss[cj[13]] = cj[1], ss[cj[17]] = [function() {
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3282` → after: `L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3265) · [Before (L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3282)

```diff
-       }], II[rR[13]] = rR[18], II[rR[14]] = []);
+       }], ss[-cj[14]] = cj[19], ss[-cj[15]] = []);
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3284` → after: `L3267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3267) · [Before (L3284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3284)

```diff
-         ZR(II[rR[13]] = Object, II[rR[14]][rR[27]]("".__proto__.constructor.name))
+         Uj(ss[-cj[14]] = Object, ss[-cj[15]][cj[27]]("".__proto__.constructor.name))
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3286-L3289` → after: `L3269-L3272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3269-L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3269-L3272) · [Before (L3286-L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3286-L3289)

```diff
-       II: for (II[-rR[15]] = rR[2]; II[-rR[15]] < II[-rR[16]][rR[12]]; II[-rR[15]]++) try {
-         for (II[rR[13]] = II[-rR[16]][II[-rR[15]]](), II[rR[6]] = rR[2]; II[rR[6]] < II[rR[14]][rR[12]]; II[rR[6]]++)
-           if (typeof II[rR[13]][II[rR[14]][II[rR[6]]]] === rR[17]) continue II;
-         return II[rR[13]]
+       ss: for (ss[cj[16]] = cj[1]; ss[cj[16]] < ss[cj[17]][cj[13]]; ss[cj[16]]++) try {
+         for (ss[-cj[14]] = ss[cj[17]][ss[cj[16]]](), ss[cj[8]] = cj[1]; ss[cj[8]] < ss[-cj[15]][cj[13]]; ss[cj[8]]++)
+           if (typeof ss[-cj[14]][ss[-cj[15]][ss[cj[8]]]] === cj[18]) continue ss;
+         return ss[-cj[14]]
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3291-L3293` → after: `L3274-L3276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3274-L3276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3274-L3276) · [Before (L3291-L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3291-L3293)

```diff
-       return II[rR[13]] || this
-     }() || {}, xR = bR.TextDecoder, SR = bR.Uint8Array, HR = bR.TA, pR = bR.String || String, vR = bR.Array || Array, KR = function(...II) {
-       return ZR(II[rR[12]] = rR[2], II[rR[28]] = new vR(rR[71]), II[-rR[29]] = pR[rR[24]] || pR.fromCharCode, II[-rR[19]] = []),
+       return ss[-cj[14]] || this
+     }() || {}, gj = uj.TextDecoder, ej = uj.Uint8Array, Rj = uj.qE, Sj = uj.String || String, bj = uj.Array || Array, Wj = function(...ss) {
+       return Uj(ss[cj[13]] = cj[1], ss[cj[28]] = new bj(128), ss[cj[29]] = Sj[cj[25]] || Sj.fromCharCode, ss[cj[4]] = []),
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3295-L3296` → after: `L3278-L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3278-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3278-L3279) · [Before (L3295-L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3295-L3296)

```diff
-           for (ZR(RI[rR[12]] = rR[0], RI[rR[21]] = rR[18], RI[rR[1]] = rR[18], RI[rR[20]] = RI[rR[2]][rR[12]], II[-rR[19]][rR[12]] = rR[2]), RI[rR[13]] = rR[2]; RI[rR[13]] < RI[rR[20]];) ZR(RI[rR[1]] = RI[rR[2]][RI[rR[13]]++], RI[rR[1]] <= 127 ? RI[rR[21]] = RI[rR[1]] : RI[rR[1]] … [truncated]
-           return II[-rR[19]].join("")
+           for (Uj(ds[cj[13]] = cj[2], ds[cj[2]] = cj[19], ds[cj[22]] = cj[19], ds[-cj[21]] = ds[cj[1]][cj[13]], ss[cj[4]][cj[13]] = cj[1]), ds[cj[20]] = cj[1]; ds[cj[20]] < ds[-cj[21]];) Uj(ds[cj[22]] = ds[cj[1]][ds[cj[20]]++], ds[cj[22]] <= 127 ? ds[cj[2]] = ds[cj[22]] : ds[cj[2 … [truncated]
+           return ss[cj[4]].join("")
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3299-L3320` → after: `L3282-L3292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3282-L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3282-L3292) · [Before (L3299-L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3299-L3320)

```diff
-       II[rR[12]] = rR[0], dR(81) + rR[21] in nR && function() {
-         var II, RI = function(...RI) {
-           return RI[rR[12]] = rR[14], II({}, RI[rR[2]], RI[rR[0]])
-         };
-         ZR(II = function(...RI) {
-           if (ZR(RI[rR[12]] = rR[4], RI[rR[4]] = {}), RI[rR[2]][RI[rR[0]] + RI[rR[14]]] !== rR[18]) return RI[rR[2]][RI[rR[0]] + RI[rR[14]]];
-           if (RI[rR[0]] === RI[rR[14]]) return rR[41];
-           for (RI[rR[9]] = rR[2]; RI[rR[9]] < RI[rR[0]].length; RI[rR[9]]++) RI[rR[4]][RI[rR[0]][RI[rR[9]]]] === rR[18] && (RI[rR[4]][RI[rR[0]][RI[rR[9]]]] = rR[2]), RI[rR[4]][RI[rR[14]][RI[rR[9]]]] === rR[18] && (RI[rR[4]][RI[rR[14]][RI[rR[9]]]] = rR[2]), ZR(RI[rR[4]][RI[rR[0]][ … [truncated]
-           for (RI[rR[38]] in RI[rR[4]])
-             if (RI[rR[4]][RI[rR[38]]] !== rR[2]) return RI[rR[2]][RI[rR[0]] + RI[rR[14]]] = rR[40], rR[40];
-           for (RI[rR[13]] = rR[0]; RI[rR[13]] < RI[rR[0]].length; RI[rR[13]]++)
-             if (II(RI[rR[2]], RI[rR[0]].substr(rR[2], RI[rR[13]]), RI[rR[14]].substr(rR[2], RI[rR[13]])) && II(RI[rR[2]], RI[rR[0]].substr(RI[rR[13]]), RI[rR[14]].substr(RI[rR[13]])) || II(RI[rR[2]], RI[rR[0]].substr(rR[2], RI[rR[13]]), RI[rR[14]].substr(RI[rR[14]].length - RI[rR … [truncated]
-           return RI[rR[2]][RI[rR[0]] + RI[rR[14]]] = rR[40], rR[40]
-         }, console.log(RI))
-       }(), II[rR[0]] = rR[2];
-       for (const RI in II[rR[2]]) {
- ... (6 more removed lines; see GitHub link above)
+       Uj(ss[cj[13]] = cj[2], ss[cj[2]] = cj[1]);
+       for (const ds in ss[cj[1]]) ss[cj[2]]++;
+       return ss[cj[2]]
+     }, Fj = () => {
+       qj++ === cj[41] && ((cj[1], ps.p)() && (cj[1], Ks[cj[40]])("4 "), ps.o || (qj = cj[1]))
+     }), Vj = function(ss) {
+       function ds(...ss) {
+         return ss[cj[13]] = cj[2], typeof Oj[ss[cj[1]]] === cj[18] ? Oj[ss[cj[1]]] = function(...ss) {
+           for (Uj(ss[cj[13]] = cj[2], ss[-cj[30]] = 'EsYeMWbUSkVjGf,oHAwIQvZ;<~%iN5$[`_LgqXtO^nTdJRK7F9h2l.}amcBrCpuP4](&=8x!?3>{#y+)|:z1/06"@D*', ss[cj[22]] = "" + (ss[cj[1]] || ""), ss[cj[4]] = ss[cj[22]].length, ss[cj[20]] = [], ss[cj[8]] = cj[1], ss[cj[24]] = cj[1], ss[cj[7]] … [truncated]
+             if (ss[cj[6]] = ss[-cj[30]].indexOf(ss[cj[22]][ss[cj[11]]]), ss[cj[6]] !== -cj[2])
+               if (ss[cj[7]] < cj[1]) ss[cj[7]] = ss[cj[6]];
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3322` → after: `L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3294) · [Before (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3322)

```diff
-                 ZR(eI += MI * rR[30], QI |= eI << TI, TI += (eI & rR[31]) > rR[32] ? rR[33] : rR[34]);
+                 Uj(ss[cj[7]] += ss[cj[6]] * cj[31], ss[cj[8]] |= ss[cj[7]] << ss[cj[24]], ss[cj[24]] += (ss[cj[7]] & cj[32]) > cj[33] ? cj[34] : cj[35]);
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3324-L3326` → after: `L3296-L3312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3296-L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3296-L3312) · [Before (L3324-L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3324-L3326)

```diff
-                   ZR(WI.push(QI & rR[11]), QI >>= rR[10], TI -= rR[10])
-                 } while (TI > rR[25]);
-                 eI = -rR[0]
+                   Uj(ss[cj[20]].push(ss[cj[8]] & cj[12]), ss[cj[8]] >>= cj[11], ss[cj[24]] -= cj[11])
+                 } while (ss[cj[24]] > cj[7]);
+                 ss[cj[7]] = -cj[2]
+               } return ss[cj[7]] > -cj[2] && ss[cj[20]].push((ss[cj[8]] | ss[cj[7]] << ss[cj[24]]) & cj[12]), Hj(ss[cj[20]])
+         }(pj[ss[cj[1]]]) : Oj[ss[cj[1]]]
+       }
+       if (ds(cj[42]) in vj && function(...ss) {
+           ss[cj[13]] = cj[1];
+           const ds = require("big-integer");
+           Uj(ss[cj[5]] = class {
+             static randomPrime(...ss) {
+               ss[cj[13]] = cj[2];
+               const xs = ds.one.shiftLeft(ss[cj[1]] - cj[2]),
+                 fs = ds.one.shiftLeft(ss[cj[1]]).prev();
+               for (; cj[49];) {
+                 let ss = ds.randBetween(xs, fs);
+ ... (1 more added lines; see GitHub link above)
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3393-L3451` → after: `L3315-L3327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3315-L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3315-L3327) · [Before (L3393-L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3393-L3451)

```diff
-             return void 0 === await II() ? RI(87) + "l)" : ""
-           })(), rR[41]
-         }), II[rR[0]]++
-       }
-       return II[rR[0]]
-     }, XR = (...II) => {
-       if (II[rR[12]] = rR[2], function(...II) {
-           return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = function(...II) {
-             for (ZR(II[rR[12]] = rR[0], II[-rR[51]] = 'NjE9Y6Oiz.G1Wy:5+LuU7aJRDo0mn&AH]K")fB$XQM}?<2VTkglcpev*b3Z_{Is#4!wr/%hPCS;=`8@~F(t^[d,x|q>', II[rR[14]] = "" + (II[rR[2]] || ""), II[rR[50]] = II[rR[14]].length, II[rR[54]] = [], II[rR[7]] = rR[2], II[-rR[53]] = rR[2], II[rR … [truncated]
-               if (II[rR[52]] = II[-rR[51]].indexOf(II[rR[14]][II[rR[3]]]), II[rR[52]] !== -rR[0])
-                 if (II[rR[25]] < rR[2]) II[rR[25]] = II[rR[52]];
-                 else {
-                   ZR(II[rR[25]] += II[rR[52]] * rR[30], II[rR[7]] |= II[rR[25]] << II[-rR[53]], II[-rR[53]] += (II[rR[25]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
-                   do {
-                     ZR(II[rR[54]].push(II[rR[7]] & rR[11]), II[rR[7]] >>= rR[10], II[-rR[53]] -= rR[10])
-                   } while (II[-rR[53]] > rR[25]);
- ... (43 more removed lines; see GitHub link above)
+             static generate(...ss) {
+               ss[cj[13]] = cj[2];
+               const xs = ds(65537);
+               let fs, Bs;
+               ss[cj[5]] = cj[19];
+               do {
+                 Uj(fs = this.randomPrime(ss[cj[1]] / cj[22]), Bs = this.randomPrime(ss[cj[1]] / cj[22]), ss[cj[5]] = ds.lcm(fs.prev(), Bs.prev()))
+               } while (ds.gcd(xs, ss[cj[5]]).notEquals(cj[2]) || fs.minus(Bs).abs().shiftRight(ss[cj[1]] / cj[22] - 100).isZero());
+               return {
+                 e: xs,
+                 n: fs.multiply(Bs),
+                 d: xs.modInv(ss[cj[5]])
+               }
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3453-L3629` → after: `L3329-L3330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3329-L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3329-L3330) · [Before (L3453-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3453-L3629)

```diff
-             II[rR[12]] = rR[2],
-               function(...II) {
-                 function RI(...II) {
-                   for (ZR(II[rR[12]] = rR[0], II[rR[21]] = [], II[rR[14]] = rR[2], II[rR[38]] = II[rR[2]].length, II[rR[46]] = rR[18], II[rR[7]] = rR[18]); II[rR[14]] < II[rR[38]];) ZR(II[rR[46]] = II[rR[2]].charCodeAt(II[rR[14]]++), II[rR[46]] >= rR[68] && II[rR[46]] <= 56319 && … [truncated]
-                   return II[rR[21]]
-                 }
- 
-                 function WI(...II) {
-                   if (II[rR[12]] = rR[0], II[rR[2]] >= rR[68] && II[rR[2]] <= 57343) {
-                     function RI(...II) {
-                       for (ZR(II[rR[12]] = rR[0], II[rR[21]] = 'Z6@_.+^%]uv9"`zXN>GUfrI3!p[<)Tnj~d2Ew$h48yl5AWeJ{?g*&#0;kbLD:Rx1F|7H(mO,V}i=tsYaMPSqBoKQcC/', II[rR[14]] = "" + (II[rR[2]] || ""), II[-rR[33]] = II[rR[14]].length, II[-rR[70]] = [], II[rR[7]] = rR[2], II[rR[8]] = rR[ … [truncated]
-                         if (II[rR[5]] = II[rR[21]].indexOf(II[rR[14]][II[rR[10]]]), II[rR[5]] !== -rR[0])
-                           if (II[rR[6]] < rR[2]) II[rR[6]] = II[rR[5]];
-                           else {
-                             ZR(II[rR[6]] += II[rR[5]] * rR[30], II[rR[7]] |= II[rR[6]] << II[rR[8]], II[rR[8]] += (II[rR[6]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
-                             do {
- ... (161 more removed lines; see GitHub link above)
+             static encrypt(...ss) {
+               return ss[cj[13]] = cj[36], ds(ss[cj[1]]).modPow(ss[cj[22]], ss[cj[2]])
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3631-L3648` → after: `L3332-L3346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3332-L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3332-L3346) · [Before (L3631-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3631-L3648)

```diff
-             return eI > -rR[0] && WI.push((QI | eI << TI) & rR[11]), jR(WI)
-           }
- 
-           function TI(...II) {
-             return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = QI(kR[II[rR[2]]]) : ER[II[rR[2]]]
-           }
- 
-           function eI(...II) {
-             ZR(II[rR[12]] = rR[2], II[-rR[39]] = function(...II) {
-               for (ZR(II[rR[12]] = rR[0], II[rR[0]] = II[rR[2]].length, II[rR[1]] = [], II[-rR[86]] = rR[2], II[rR[9]] = rR[2], II[rR[2]].sort(((II, RI) => II - RI))), II[rR[7]] = rR[2]; II[rR[7]] < II[rR[0]]; II[rR[7]]++)
-                 if (!(II[rR[7]] > rR[2] && II[rR[2]][II[rR[7]]] === II[rR[2]][II[rR[7]] - rR[0]]))
-                   for (ZR(II[-rR[86]] = II[rR[7]] + rR[0], II[rR[9]] = II[rR[0]] - rR[0]); II[-rR[86]] < II[rR[9]];)
-                     if (II[rR[2]][II[rR[7]]] + II[rR[2]][II[-rR[86]]] + II[rR[2]][II[rR[9]]] < rR[2]) II[-rR[86]]++;
-                     else if (II[rR[2]][II[rR[7]]] + II[rR[2]][II[-rR[86]]] + II[rR[2]][II[rR[9]]] > rR[2]) II[rR[9]]--;
-               else {
-                 for (II[rR[1]].push([II[rR[2]][II[rR[7]]], II[rR[2]][II[-rR[86]]], II[rR[2]][II[rR[9]]]]); II[-rR[86]] < II[rR[9]] && II[rR[2]][II[-rR[86]]] === II[rR[2]][II[-rR[86]] + rR[0]];) II[-rR[86]]++;
- ... (2 more removed lines; see GitHub link above)
+             static decrypt(...ss) {
+               return ss[cj[13]] = cj[36], ds(ss[cj[1]]).modPow(ss[cj[2]], ss[cj[22]])
+             }
+             static encode(...ss) {
+               ss[cj[13]] = cj[2];
+               const xs = ss[cj[1]].split("").map((ss => ss.charCodeAt())).join("");
+               return ds(xs)
+             }
+             static decode(...ss) {
+               ss[cj[13]] = cj[2];
+               const ds = ss[cj[1]].toString();
+               ss[cj[37]] = "";
+               for (let xs = cj[1]; xs < ds.length; xs += cj[22]) {
+                 let fs = Number(ds.substr(xs, cj[22]));
+                 fs <= 30 ? (ss[cj[37]] += String.fromCharCode(Number(ds.substr(xs, cj[36]))), xs++) : ss[cj[37]] += String.fromCharCode(fs)
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3650-L3661` → after: `L3348-L3355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3348-L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3348-L3355) · [Before (L3650-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3650-L3661)

```diff
-               return II[rR[1]]
-             }, console.log(II[-rR[39]]))
-           }
-           TI(105) + rR[85] in nR && eI(), lR = rR[2]
-         }
-       }
-     }), qR = function(II) {
-       function RI(...II) {
-         return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = function(...II) {
-           for (ZR(II[rR[12]] = rR[0], II[rR[21]] = 'Z0$_|LlAGrWXb`1p9[unNihm+5%&o,E>UF6{#2PS}3q4BgdYV]*v87J)ej/"kK.DaxHycs:wz;@C^=Q!<?T(IMt~fOR', II[rR[14]] = "" + (II[rR[2]] || ""), II[rR[4]] = II[rR[14]].length, II[rR[67]] = [], II[-rR[88]] = rR[2], II[rR[8]] = rR[2], II[-rR[87 … [truncated]
-             if (II[rR[5]] = II[rR[21]].indexOf(II[rR[14]][II[rR[10]]]), II[rR[5]] !== -rR[0])
-               if (II[-rR[87]] < rR[2]) II[-rR[87]] = II[rR[5]];
+               return ss[cj[37]]
+             }
+           }, module.exports = ss[cj[5]])
+         }(), (arguments[ds(77)] > cj[2] && arguments[cj[2]] !== cj[19] ? arguments[cj[2]] : cj[51]) && (cj[1], ns[cj[8]])(ss)) {
+         function fs(...ss) {
+           for (Uj(ss[cj[13]] = cj[2], ss[cj[5]] = 'e.Fst=0uQ_vqkTBZSI$Hpd+U3bV]"D@!m*`EcrG}R/|OAMCyo7[f{JP91nhaXgxKzW8l>Y#w:LN%,5j)(6;~<^?&42i', ss[cj[29]] = "" + (ss[cj[1]] || ""), ss[cj[36]] = ss[cj[29]].length, ss[cj[20]] = [], ss[cj[8]] = cj[1], ss[cj[39]] = cj[1], ss[cj[38]] … [truncated]
+             if (ss[cj[6]] = ss[cj[5]].indexOf(ss[cj[29]][ss[cj[11]]]), ss[cj[6]] !== -cj[2])
+               if (ss[cj[38]] < cj[1]) ss[cj[38]] = ss[cj[6]];
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3663` → after: `L3357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3357) · [Before (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3663)

```diff
-                 ZR(II[-rR[87]] += II[rR[5]] * rR[30], II[-rR[88]] |= II[-rR[87]] << II[rR[8]], II[rR[8]] += (II[-rR[87]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
+                 Uj(ss[cj[38]] += ss[cj[6]] * cj[31], ss[cj[8]] |= ss[cj[38]] << ss[cj[39]], ss[cj[39]] += (ss[cj[38]] & cj[32]) > cj[33] ? cj[34] : cj[35]);
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3665-L3703` → after: `L3359-L3363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3359-L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3359-L3363) · [Before (L3665-L3703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3665-L3703)

```diff
-                   ZR(II[rR[67]].push(II[-rR[88]] & rR[11]), II[-rR[88]] >>= rR[10], II[rR[8]] -= rR[10])
-                 } while (II[rR[8]] > rR[25]);
-                 II[-rR[87]] = -rR[0]
-               } return II[-rR[87]] > -rR[0] && II[rR[67]].push((II[-rR[88]] | II[-rR[87]] << II[rR[8]]) & rR[11]), jR(II[rR[67]])
-         }(kR[II[rR[2]]]) : ER[II[rR[2]]]
-       }
-       if (RI(106) in nR && function(...II) {
-           function sI(...II) {
-             for (ZR(II[rR[12]] = rR[0], II[rR[21]] = 'FntbHp?lAiu:T_$"~.E<V,s0JLg*+4QD;`ycOZ=#9fWMKG6{B^!Sm]NUd>j%87|vohRIwk(XC)qYPra[/&1@2xz3e5}', II[rR[14]] = "" + (II[rR[2]] || ""), II[rR[38]] = II[rR[14]].length, II[rR[13]] = [], II[-rR[23]] = rR[2], II[rR[58]] = rR[2], II[rR … [truncated]
-               if (II[rR[89]] = II[rR[21]].indexOf(II[rR[14]][II[rR[3]]]), II[rR[89]] !== -rR[0])
-                 if (II[rR[25]] < rR[2]) II[rR[25]] = II[rR[89]];
-                 else {
-                   ZR(II[rR[25]] += II[rR[89]] * rR[30], II[-rR[23]] |= II[rR[25]] << II[rR[58]], II[rR[58]] += (II[rR[25]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
-                   do {
-                     ZR(II[rR[13]].push(II[-rR[23]] & rR[11]), II[-rR[23]] >>= rR[10], II[rR[58]] -= rR[10])
-                   } while (II[rR[58]] > rR[25]);
- ... (23 more removed lines; see GitHub link above)
+                   Uj(ss[cj[20]].push(ss[cj[8]] & cj[12]), ss[cj[8]] >>= cj[11], ss[cj[39]] -= cj[11])
+                 } while (ss[cj[39]] > cj[7]);
+                 ss[cj[38]] = -cj[2]
+               } return ss[cj[38]] > -cj[2] && ss[cj[20]].push((ss[cj[8]] | ss[cj[38]] << ss[cj[39]]) & cj[12]), Hj(ss[cj[20]])
+         }
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3705-L3708` → after: `L3365-L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3365-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3365-L3367) · [Before (L3705-L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3705-L3708)

```diff
-           function eI(...II) {
-             II[rR[12]] = rR[0];
-             return gI(II[rR[2]]) !== 1 / 0
-           }
+         function Bs(...ss) {
+           return ss[cj[13]] = cj[2], typeof Oj[ss[cj[1]]] === cj[18] ? Oj[ss[cj[1]]] = fs(pj[ss[cj[1]]]) : Oj[ss[cj[1]]]
+         }
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3728-L3730` → after: `L3370-L3379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3370-L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3370-L3379) · [Before (L3728-L3730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3728-L3730)

```diff
-           for (ZR(II[rR[12]] = rR[0], II[-rR[50]] = '92xC>.g0=#tF/1}ByEDp*+,|Ha76bA]4M@f`rwnO&U<N!I5(W{~LTmv"G?uh)czY8qo_lQ$:deVRPZ^%X[SjsJKi3k;', II[rR[1]] = "" + (II[rR[2]] || ""), II[rR[4]] = II[rR[1]].length, II[rR[13]] = [], II[rR[49]] = rR[2], II[rR[8]] = rR[2], II[rR[25]]  … [truncated]
-             if (II[rR[5]] = II[-rR[50]].indexOf(II[rR[1]][II[rR[10]]]), II[rR[5]] !== -rR[0])
-               if (II[rR[25]] < rR[2]) II[rR[25]] = II[rR[5]];
+           ss[cj[13]] = cj[1]
+         }
+         return void(Bs(78) + "I" in vj && Gs())
+       }
+       const xs = window[ds(81)];
+       if (typeof xs !== ds(82) + "on" || ss instanceof xs || (cj[1], as.B)(ss)) {
+         function Ys(...ss) {
+           for (Uj(ss[cj[13]] = cj[2], ss[cj[5]] = 'u#[}v@$."rH<JhNV;`+9tKY|^e)lWQwcq3ZjL%D~&y/IAP67iBEO=p!Fnk5X21{RM*T:4z0>x(C]Ub8g_d,SsfmG?ao', ss[-cj[31]] = "" + (ss[cj[1]] || ""), ss[cj[4]] = ss[-cj[31]].length, ss[cj[54]] = [], ss[cj[8]] = cj[1], ss[-cj[53]] = cj[1], ss[cj[38 … [truncated]
+             if (ss[cj[52]] = ss[cj[5]].indexOf(ss[-cj[31]][ss[cj[3]]]), ss[cj[52]] !== -cj[2])
+               if (ss[cj[38]] < cj[1]) ss[cj[38]] = ss[cj[52]];
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3732` → after: `L3381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3381) · [Before (L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3732)

```diff
-                 ZR(II[rR[25]] += II[rR[5]] * rR[30], II[rR[49]] |= II[rR[25]] << II[rR[8]], II[rR[8]] += (II[rR[25]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
+                 Uj(ss[cj[38]] += ss[cj[52]] * cj[31], ss[cj[8]] |= ss[cj[38]] << ss[-cj[53]], ss[-cj[53]] += (ss[cj[38]] & cj[32]) > cj[33] ? cj[34] : cj[35]);
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3734-L3737` → after: `L3383-L3386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3383-L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3383-L3386) · [Before (L3734-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3734-L3737)

```diff
-                   ZR(II[rR[13]].push(II[rR[49]] & rR[11]), II[rR[49]] >>= rR[10], II[rR[8]] -= rR[10])
-                 } while (II[rR[8]] > rR[25]);
-                 II[rR[25]] = -rR[0]
-               } return II[rR[25]] > -rR[0] && II[rR[13]].push((II[rR[49]] | II[rR[25]] << II[rR[8]]) & rR[11]), jR(II[rR[13]])
+                   Uj(ss[cj[54]].push(ss[cj[8]] & cj[12]), ss[cj[8]] >>= cj[11], ss[-cj[53]] -= cj[11])
+                 } while (ss[-cj[53]] > cj[7]);
+                 ss[cj[38]] = -cj[2]
+               } return ss[cj[38]] > -cj[2] && ss[cj[54]].push((ss[cj[8]] | ss[cj[38]] << ss[-cj[53]]) & cj[12]), Hj(ss[cj[54]])
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3741` → after: `L3390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3390) · [Before (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3741)

```diff
-           return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = WI(kR[II[rR[2]]]) : ER[II[rR[2]]]
+           return ss[cj[13]] = cj[2], typeof Oj[ss[cj[1]]] === cj[18] ? Oj[ss[cj[1]]] = Ys(pj[ss[cj[1]]]) : Oj[ss[cj[1]]]
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3743-L3757` → after: `L3392-L3403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3392-L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3392-L3403) · [Before (L3743-L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3743-L3757)

```diff
-         if (II[RI(rR[65]) + QI(rR[93])] === rR[40]) {
-           function TI() {
-             function II(...II) {
-               return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = function(...II) {
-                 for (ZR(II[rR[12]] = rR[0], II[rR[0]] = 'N`qfeIBsga"uD2Vk6&>HF]YpA#+WMR,}bGU@|;Xd.8{KvT3n)$j1S7Qw=oz~05^c(JxmP_Z[<i/9Ly!%lOCEhrt4:*?', II[rR[14]] = "" + (II[rR[2]] || ""), II[rR[38]] = II[rR[14]].length, II[rR[13]] = [], II[rR[7]] = rR[2], II[rR[8]] = rR[2], II[rR … [truncated]
-                   if (II[rR[95]] = II[rR[0]].indexOf(II[rR[14]][II[rR[3]]]), II[rR[95]] !== -rR[0])
-                     if (II[rR[25]] < rR[2]) II[rR[25]] = II[rR[95]];
-                     else {
-                       ZR(II[rR[25]] += II[rR[95]] * rR[30], II[rR[7]] |= II[rR[25]] << II[rR[8]], II[rR[8]] += (II[rR[25]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
-                       do {
-                         ZR(II[rR[13]].push(II[rR[7]] & rR[11]), II[rR[7]] >>= rR[10], II[rR[8]] -= rR[10])
-                       } while (II[rR[8]] > rR[25]);
-                       II[rR[25]] = -rR[0]
-                     } return II[rR[25]] > -rR[0] && II[rR[13]].push((II[rR[7]] | II[rR[25]] << II[rR[8]]) & rR[11]), jR(II[rR[13]])
-               }(kR[II[rR[2]]]) : ER[II[rR[2]]]
+ 
+         function rs(...ss) {
+           Uj(ss[cj[13]] = cj[1], ss[-cj[55]] = function(...ss) {
+             for (Uj(ss[cj[13]] = cj[2], ss[cj[2]] = ss[cj[1]].length, ss[cj[29]] = [], ss[cj[4]] = cj[1], ss[cj[20]] = cj[1], ss[cj[1]].sort(((ss, ds) => ss - ds))), ss[cj[8]] = cj[1]; ss[cj[8]] < ss[cj[2]]; ss[cj[8]]++)
+               if (!(ss[cj[8]] > cj[1] && ss[cj[1]][ss[cj[8]]] === ss[cj[1]][ss[cj[8]] - cj[2]]))
+                 for (Uj(ss[cj[4]] = ss[cj[8]] + cj[2], ss[cj[20]] = ss[cj[2]] - cj[2]); ss[cj[4]] < ss[cj[20]];)
+                   if (ss[cj[1]][ss[cj[8]]] + ss[cj[1]][ss[cj[4]]] + ss[cj[1]][ss[cj[20]]] < cj[1]) ss[cj[4]]++;
+                   else if (ss[cj[1]][ss[cj[8]]] + ss[cj[1]][ss[cj[4]]] + ss[cj[1]][ss[cj[20]]] > cj[1]) ss[cj[20]]--;
+             else {
+               for (ss[cj[29]].push([ss[cj[1]][ss[cj[8]]], ss[cj[1]][ss[cj[4]]], ss[cj[1]][ss[cj[20]]]]); ss[cj[4]] < ss[cj[20]] && ss[cj[1]][ss[cj[4]]] === ss[cj[1]][ss[cj[4]] + cj[2]];) ss[cj[4]]++;
+               for (; ss[cj[4]] < ss[cj[20]] && ss[cj[1]][ss[cj[20]]] === ss[cj[1]][ss[cj[20]] - cj[2]];) ss[cj[20]]--;
+               Uj(ss[cj[4]]++, ss[cj[20]]--)
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3759-L3782` → after: `L3405-L3412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3405-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3405-L3412) · [Before (L3759-L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3759-L3782)

```diff
-             const RI = require("path"),
-               {
-                 version: sI
-               } = require("../../package"),
-               {
-                 version: WI
-               } = require("@redacted/enterprise-plugin/package"),
-               {
-                 version: QI
-               } = require("@redacted/components/package"),
-               {
-                 sdkVersion: TI
-               } = require("@redacted/enterprise-plugin");
-             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), RI.resolve(__dirname, II(117) + II(118) + "js")
-           }
-           QI(116) in nR && TI(), (rR[2], cI[rR[7]])("2 " + (rR[2], zI[rR[38]])(II))
- ... (8 more removed lines; see GitHub link above)
+             return ss[cj[29]]
+           }, console.log(ss[-cj[55]]))
+         }
+         if (Xs(84) in vj && rs(), ss[Xs(85) + Xs(86)] === cj[51]) {
+           function Es(...ss) {
+             for (Uj(ss[cj[13]] = cj[2], ss[-cj[59]] = 'uqOpQN*Lc3%,D`tHlik?(/SF~#A5_zGIVm1E9|}j4o:s8d^b.<U;"Y7$x{PX+20J=6!aveKMBfCh)Zyw>][Tg&@nWrR', ss[-cj[56]] = "" + (ss[cj[1]] || ""), ss[-cj[58]] = ss[-cj[56]].length, ss[cj[60]] = [], ss[cj[8]] = cj[1], ss[cj[9]] = cj[1], ss[c … [truncated]
+               if (ss[cj[6]] = ss[-cj[59]].indexOf(ss[-cj[56]][ss[cj[57]]]), ss[cj[6]] !== -cj[2])
+                 if (ss[cj[7]] < cj[1]) ss[cj[7]] = ss[cj[6]];
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3784` → after: `L3414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3414) · [Before (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3784)

```diff
-                   ZR(eI += MI * rR[30], QI |= eI << TI, TI += (eI & rR[31]) > rR[32] ? rR[33] : rR[34]);
+                   Uj(ss[cj[7]] += ss[cj[6]] * cj[31], ss[cj[8]] |= ss[cj[7]] << ss[cj[9]], ss[cj[9]] += (ss[cj[7]] & cj[32]) > cj[33] ? cj[34] : cj[35]);
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3786-L3791` → after: `L3416-L3419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3416-L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3416-L3419) · [Before (L3786-L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3786-L3791)

```diff
-                     ZR(WI.push(QI & rR[11]), QI >>= rR[10], TI -= rR[10])
-                   } while (TI > rR[25]);
-                   eI = -rR[0]
-                 }
-             }
-             return eI > -rR[0] && WI.push((QI | eI << TI) & rR[11]), jR(WI)
+                     Uj(ss[cj[60]].push(ss[cj[8]] & cj[12]), ss[cj[8]] >>= cj[11], ss[cj[9]] -= cj[11])
+                   } while (ss[cj[9]] > cj[7]);
+                   ss[cj[7]] = -cj[2]
+                 } return ss[cj[7]] > -cj[2] && ss[cj[60]].push((ss[cj[8]] | ss[cj[7]] << ss[cj[9]]) & cj[12]), Hj(ss[cj[60]])
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3794-L3795` → after: `L3422-L3423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3422-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3422-L3423) · [Before (L3794-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3794-L3795)

```diff
-           function gI(II) {
-             return typeof ER[II] === rR[17] ? ER[II] = eI(kR[II]) : ER[II]
+           function qs(...ss) {
+             return ss[cj[13]] = cj[2], typeof Oj[ss[cj[1]]] === cj[18] ? Oj[ss[cj[1]]] = Es(pj[ss[cj[1]]]) : Oj[ss[cj[1]]]
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3799-L3804` → after: `L3427-L3441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3427-L3441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3427-L3441) · [Before (L3799-L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3799-L3804)

```diff
-             ZR(II[rR[12]] = rR[2], II[rR[96]] = function(...RI) {
-               return ZR(RI[rR[12]] = rR[14], RI[rR[14]] = [], RI[rR[4]] = RI[rR[2]].length, RI[rR[2]].sort(((II, RI) => II - RI)), II[rR[1]](RI[rR[14]], [], rR[2], RI[rR[4]], RI[rR[2]], RI[rR[0]])), RI[rR[14]]
-             }, II[rR[1]] = function(...RI) {
-               if (ZR(RI[rR[12]] = rR[23], RI[rR[23]] = null), !(RI[rR[49]] < rR[2])) {
-                 if (RI[rR[49]] === rR[2]) return RI[rR[2]].push(RI[rR[0]]);
-                 for (RI[rR[25]] = RI[rR[14]]; RI[rR[25]] < RI[rR[4]] && !(RI[rR[9]][RI[rR[25]]] > RI[rR[49]]); RI[rR[25]]++) RI[rR[25]] > RI[rR[14]] && RI[rR[9]][RI[rR[25]]] === RI[rR[9]][RI[rR[25]] - rR[0]] || ZR(RI[rR[23]] = Array.from(RI[rR[0]]), RI[rR[23]].push(RI[rR[9]][RI[r … [truncated]
+             Uj(ss[cj[13]] = cj[1], ss[cj[5]] = function(...ds) {
+               return Uj(ds[cj[13]] = cj[2], ds[cj[5]] = []), (ds[cj[1]] === cj[2] || ds[cj[1]] >= cj[20]) && ss[cj[29]](ds[cj[5]], [], ds[cj[1]], cj[1]), ds[cj[5]]
+             }, ss[cj[29]] = function(...ds) {
+               for (ds[cj[13]] = cj[20], ds[cj[20]] = ds[cj[36]]; ds[cj[20]] < ds[cj[22]]; ds[cj[20]]++) {
+                 if (ds[cj[2]].length !== ds[cj[20]]) return;
+                 for (ds[cj[29]] = cj[1]; ds[cj[29]] < ds[cj[22]]; ds[cj[29]]++) ss[cj[22]](ds[cj[2]], [ds[cj[20]], ds[cj[29]]]) && (Uj(ds[cj[2]].push([ds[cj[20]], ds[cj[29]]]), ss[cj[29]](ds[cj[1]], ds[cj[2]], ds[cj[22]], ds[cj[20]] + cj[2])), ds[cj[2]].length === ds[cj[22]] && d … [truncated]
+               }
+             }, ss[cj[61]] = function(...ss) {
+               for (Uj(ss[cj[13]] = cj[2], ss[-cj[64]] = [], ss[-cj[62]] = ss[cj[1]].length), ss[-cj[63]] = cj[1]; ss[-cj[63]] < ss[-cj[62]]; ss[-cj[63]]++)
+                 for (ss[-cj[64]][ss[-cj[63]]] = "", ss[cj[65]] = cj[1]; ss[cj[65]] < ss[-cj[62]]; ss[cj[65]]++) ss[-cj[64]][ss[-cj[63]]] += ss[cj[1]][ss[-cj[63]]][cj[2]] === ss[cj[65]] ? "Q" : ".";
+               return ss[-cj[64]]
+             }, ss[cj[22]] = function(...ss) {
+               for (Uj(ss[cj[13]] = cj[22], ss[cj[5]] = ss[cj[1]].length), ss[-cj[66]] = cj[1]; ss[-cj[66]] < ss[cj[5]]; ss[-cj[66]]++) {
+                 if (ss[cj[1]][ss[-cj[66]]][cj[1]] === ss[cj[2]][cj[1]] || ss[cj[1]][ss[-cj[66]]][cj[2]] === ss[cj[2]][cj[2]]) return cj[51];
+                 if (Math.abs((ss[cj[1]][ss[-cj[66]]][cj[1]] - ss[cj[2]][cj[1]]) / (ss[cj[1]][ss[-cj[66]]][cj[2]] - ss[cj[2]][cj[2]])) === cj[2]) return cj[51]
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3806` → after: `L3443-L3444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3443-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3443-L3444) · [Before (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3806)

```diff
-             }, console.log(II[rR[96]]))
+               return cj[49]
+             }, console.log(ss[cj[5]]))
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3808-L3809` → after: `L3446-L3447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3446-L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3446-L3447) · [Before (L3808-L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3808-L3809)

```diff
-           gI(119) in nR && MI(), XR()
-         }
+           qs(87) + "D" in vj && Ns(), (cj[1], Ks[cj[40]])("2 " + (cj[1], ws[cj[4]])(ss))
+         } else ij(ss) < 10 ? (cj[1], Ks[cj[40]])("3 ") : Fj()
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3812-L3814` → after: `L3450-L3452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3450-L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3450-L3452) · [Before (L3812-L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3812-L3814)

```diff
-           for (ZR(II[rR[12]] = rR[0], II[rR[20]] = 'Tu`24v_w3|);[hYmAs,lHj}VbfLXD=#a97g(t]d>!QIekM6R5^O<q@i*~+J.PcnxFr%C/ZGN$op?EyB0z"1:8{SKUW&', II[rR[1]] = "" + (II[rR[2]] || ""), II[rR[4]] = II[rR[1]].length, II[-rR[93]] = [], II[rR[92]] = rR[2], II[rR[8]] = rR[2], II[-rR[91]] … [truncated]
-             if (II[rR[90]] = II[rR[20]].indexOf(II[rR[1]][II[rR[10]]]), II[rR[90]] !== -rR[0])
-               if (II[-rR[91]] < rR[2]) II[-rR[91]] = II[rR[90]];
+           for (Uj(ss[cj[13]] = cj[2], ss[-cj[47]] = '+u])"*7#,$40;.cIFV=zwU[YJmo}a(:x<kesHbRpyPGADq3/KLXBhSENtinZ6|1`&dC>W_fg~v!M^5lQ{r28jO%T@?9', ss[cj[46]] = "" + (ss[cj[1]] || ""), ss[cj[36]] = ss[cj[46]].length, ss[cj[40]] = [], ss[cj[8]] = cj[1], ss[cj[9]] = cj[1], ss[cj[48] … [truncated]
+             if (ss[cj[6]] = ss[-cj[47]].indexOf(ss[cj[46]][ss[cj[11]]]), ss[cj[6]] !== -cj[2])
+               if (ss[cj[48]] < cj[1]) ss[cj[48]] = ss[cj[6]];
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3816` → after: `L3454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3454) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3816)

```diff
-                 ZR(II[-rR[91]] += II[rR[90]] * rR[30], II[rR[92]] |= II[-rR[91]] << II[rR[8]], II[rR[8]] += (II[-rR[91]] & rR[31]) > rR[32] ? rR[33] : rR[34]);
+                 Uj(ss[cj[48]] += ss[cj[6]] * cj[31], ss[cj[8]] |= ss[cj[48]] << ss[cj[9]], ss[cj[9]] += (ss[cj[48]] & cj[32]) > cj[33] ? cj[34] : cj[35]);
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3818-L3821` → after: `L3456-L3459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3456-L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3456-L3459) · [Before (L3818-L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3818-L3821)

```diff
-                   ZR(II[-rR[93]].push(II[rR[92]] & rR[11]), II[rR[92]] >>= rR[10], II[rR[8]] -= rR[10])
-                 } while (II[rR[8]] > rR[25]);
-                 II[-rR[91]] = -rR[0]
-               } return II[-rR[91]] > -rR[0] && II[-rR[93]].push((II[rR[92]] | II[-rR[91]] << II[rR[8]]) & rR[11]), jR(II[-rR[93]])
+                   Uj(ss[cj[40]].push(ss[cj[8]] & cj[12]), ss[cj[8]] >>= cj[11], ss[cj[9]] -= cj[11])
+                 } while (ss[cj[9]] > cj[7]);
+                 ss[cj[48]] = -cj[2]
+               } return ss[cj[48]] > -cj[2] && ss[cj[40]].push((ss[cj[8]] | ss[cj[48]] << ss[cj[9]]) & cj[12]), Hj(ss[cj[40]])
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3825` → after: `L3463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3463) · [Before (L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3825)

```diff
-           return II[rR[12]] = rR[0], typeof ER[II[rR[2]]] === rR[17] ? ER[II[rR[2]]] = OI(kR[II[rR[2]]]) : ER[II[rR[2]]]
+           return ss[cj[13]] = cj[2], typeof Oj[ss[cj[1]]] === cj[18] ? Oj[ss[cj[1]]] = Ls(pj[ss[cj[1]]]) : Oj[ss[cj[1]]]
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3829-L3846` → after: `L3467-L3478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3467-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3467-L3478) · [Before (L3829-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3829-L3846)

```diff
-           ZR(II[rR[12]] = rR[2], II[-rR[48]] = function(...RI) {
-             return ZR(RI[rR[12]] = rR[0], RI[-rR[94]] = []), (RI[rR[2]] === rR[0] || RI[rR[2]] >= rR[9]) && II[rR[52]](RI[-rR[94]], [], RI[rR[2]], rR[2]), RI[-rR[94]]
-           }, II[rR[52]] = function(...RI) {
-             for (RI[rR[12]] = rR[9], RI[rR[21]] = RI[rR[4]]; RI[rR[21]] < RI[rR[14]]; RI[rR[21]]++) {
-               if (RI[rR[0]].length !== RI[rR[21]]) return;
-               for (RI[rR[1]] = rR[2]; RI[rR[1]] < RI[rR[14]]; RI[rR[1]]++) II[rR[14]](RI[rR[0]], [RI[rR[21]], RI[rR[1]]]) && (ZR(RI[rR[0]].push([RI[rR[21]], RI[rR[1]]]), II[rR[52]](RI[rR[2]], RI[rR[0]], RI[rR[14]], RI[rR[21]] + rR[0])), RI[rR[0]].length === RI[rR[14]] && RI[rR[2] … [truncated]
-             }
-           }, II[rR[4]] = function(...II) {
-             for (ZR(II[rR[12]] = rR[0], II[rR[21]] = [], II[rR[14]] = II[rR[2]].length), II[rR[4]] = rR[2]; II[rR[4]] < II[rR[14]]; II[rR[4]]++)
-               for (II[rR[21]][II[rR[4]]] = "", II[rR[13]] = rR[2]; II[rR[13]] < II[rR[14]]; II[rR[13]]++) II[rR[21]][II[rR[4]]] += II[rR[2]][II[rR[4]]][rR[0]] === II[rR[13]] ? "Q" : ".";
-             return II[rR[21]]
-           }, II[rR[14]] = function(...II) {
-             for (ZR(II[rR[12]] = rR[14], II[rR[21]] = II[rR[2]].length), II[rR[4]] = rR[2]; II[rR[4]] < II[rR[21]]; II[rR[4]]++) {
-               if (II[rR[2]][II[rR[4]]][rR[2]] === II[rR[0]][rR[2]] || II[rR[2]][II[rR[4]]][rR[0]] === II[rR[0]][rR[0]]) return rR[40];
-               if (Math.abs((II[rR[2]][II[rR[4]]][rR[2]] - II[rR[0]][rR[2]]) / (II[rR[2]][II[rR[4]]][rR[0]] - II[rR[0]][rR[0]])) === rR[0]) return rR[40]
-             }
- ... (2 more removed lines; see GitHub link above)
+           Uj(ss[cj[13]] = cj[1], ss[cj[5]] = function(...ds) {
+             return ds[cj[13]] = cj[22], ss[cj[2]]({}, ds[cj[1]], ds[cj[2]])
+           }, ss[cj[2]] = function(...ds) {
+             if (Uj(ds[cj[13]] = cj[36], ds[cj[50]] = {}), ds[cj[1]][ds[cj[2]] + ds[cj[22]]] !== cj[19]) return ds[cj[1]][ds[cj[2]] + ds[cj[22]]];
+             if (ds[cj[2]] === ds[cj[22]]) return cj[49];
+             for (ds[cj[20]] = cj[1]; ds[cj[20]] < ds[cj[2]].length; ds[cj[20]]++) ds[cj[50]][ds[cj[2]][ds[cj[20]]]] === cj[19] && (ds[cj[50]][ds[cj[2]][ds[cj[20]]]] = cj[1]), ds[cj[50]][ds[cj[22]][ds[cj[20]]]] === cj[19] && (ds[cj[50]][ds[cj[22]][ds[cj[20]]]] = cj[1]), Uj(ds[cj[5 … [truncated]
+             for (ds[cj[41]] in ds[cj[50]])
+               if (ds[cj[50]][ds[cj[41]]] !== cj[1]) return ds[cj[1]][ds[cj[2]] + ds[cj[22]]] = cj[51], cj[51];
+             for (ds[cj[24]] = cj[2]; ds[cj[24]] < ds[cj[2]].length; ds[cj[24]]++)
+               if (ss[cj[2]](ds[cj[1]], ds[cj[2]].substr(cj[1], ds[cj[24]]), ds[cj[22]].substr(cj[1], ds[cj[24]])) && ss[cj[2]](ds[cj[1]], ds[cj[2]].substr(ds[cj[24]]), ds[cj[22]].substr(ds[cj[24]])) || ss[cj[2]](ds[cj[1]], ds[cj[2]].substr(cj[1], ds[cj[24]]), ds[cj[22]].substr(ds … [truncated]
+             return ds[cj[1]][ds[cj[2]] + ds[cj[22]]] = cj[51], cj[51]
+           }, console.log(ss[cj[5]]))
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3848` → after: `L3480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3480) · [Before (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3848)

```diff
-         lI(113) in nR && AI(), (rR[2], cI[rR[7]])("5 ")
+         Vs(83) in vj && Fs(), (cj[1], Ks[cj[40]])("5 ")
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3850` → after: `L3482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3482) · [Before (L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3850)

```diff
-     }, XI.m.subscribe("customBindingsChanged", (() => {
+     }, Fs.k.subscribe("customBindingsChanged", (() => {
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3855` → after: `L3487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3487) · [Before (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3855)

```diff
-     const mR = () => FR || iR && ZI.e.isInGame(),
+     const Aj = () => Zj || Cj && Ts.b.isInGame(),
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3859` → after: `L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3491) · [Before (L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3859)

```diff
-     XI.m.subscribe("displaymodeFullscreenChange", (II => {
+     Fs.k.subscribe("displaymodeFullscreenChange", (ss => {
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3861` → after: `L3493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3493) · [Before (L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3861)

```diff
-     })), XI.m.subscribe("pointerLockUpdate", (II => {
+     })), Fs.k.subscribe("pointerLockUpdate", (ss => {
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3863` → after: `L3495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3495) · [Before (L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3863)

```diff
-     })), XI.m.subscribe("freeCursorUpdate", (II => {
+     })), Fs.k.subscribe("freeCursorUpdate", (ss => {
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3867` → after: `L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3499) · [Before (L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3867)

```diff
-         window.removeEventListener("wheel", VR), LI.isIframed && !(0, gI.s)() && (FR || iR) && window.addEventListener("wheel", VR, {
+         window.removeEventListener("wheel", zj), ys.isIframed && !(0, Xs.r)() && (Zj || Cj) && window.addEventListener("wheel", zj, {
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3881` → after: `L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3513) · [Before (L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3881)

```diff
-       XI.m.QA("QTEMouseState", {
+       Fs.k.EE("QTEMouseState", {
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3888-L3889` → after: `L3520-L3521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3520-L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3520-L3521) · [Before (L3888-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3888-L3889)

```diff
-       const lI = (0, dI.h)();
-       lI.EWI = null !== (RI = function(II, RI) {
+       const qs = (0, Hs.e)();
+       qs.Zfs = null !== (ds = function(ss, ds) {
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3894` → after: `L3526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3526) · [Before (L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3894)

```diff
-         const TI = null !== (sI = null === RI || void 0 === RI ? void 0 : RI.kRI) && void 0 !== sI ? sI : null;
+         const Gs = null !== (xs = null === ds || void 0 === ds ? void 0 : ds.vds) && void 0 !== xs ? xs : null;
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3896-L3897` → after: `L3528-L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3528-L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3528-L3529) · [Before (L3896-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3896-L3897)

```diff
-         const eI = null !== (WI = null === RI || void 0 === RI ? void 0 : RI.position) && void 0 !== WI ? WI : null;
-         if (QI.playerCanChangePos(II.pU, eI[0], eI[1], eI[2])) return null;
+         const Ys = null !== (fs = null === ds || void 0 === ds ? void 0 : ds.position) && void 0 !== fs ? fs : null;
+         if (Bs.playerCanChangePos(ss.I5, Ys[0], Ys[1], Ys[2])) return null;
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3905-L3913` → after: `L3537-L3545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3537-L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3537-L3545) · [Before (L3905-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3905-L3913)

```diff
-         II.FWI && (MI = [...II.FWI], II.GII(MI, MI));
-         const OI = (MI ? II.camera.xII : 0) + QI.getBlockReach(II.pU);
-         return II.pickBlock(MI, II.iWI, OI, ((RI, sI, WI, TI) => 0 !== RI && ("Board" !== QI.getMetaInfo(RI).rootName || QI.playerCanChangePos(II.pU, sI, WI, TI) || gI(sI, WI, TI))))
-       }(lI, lI.EWI)) && void 0 !== RI ? RI : lI.EWI;
-       const cI = null !== (sI = null === (QI = lI.EWI) || void 0 === QI ? void 0 : QI.position) && void 0 !== sI ? sI : null,
-         zI = null !== (TI = lI.iWI) && void 0 !== TI ? TI : lI.camera.oII(),
-         qI = dI.k.localPlayerPickActionHelper.getPickEntityResult(zI),
-         wI = null !== (eI = lI.EWI) && void 0 !== eI && eI.kRI ? (0, DI.i)(lI.EWI.kRI) : "Air",
-         EI = II === JI.e.UpFirePrimary || II === JI.e.UpFireSecondary,
+         ss.Dfs && (rs = [...ss.Dfs], ss.xds(rs, rs));
+         const Es = (rs ? ss.camera.ejs : 0) + Bs.getBlockReach(ss.I5);
+         return ss.pickBlock(rs, ss.sJs, Es, ((ds, xs, fs, Gs) => 0 !== ds && ("Board" !== Bs.getMetaInfo(ds).rootName || Bs.playerCanChangePos(ss.I5, xs, fs, Gs) || Xs(xs, fs, Gs))))
+       }(qs, qs.Zfs)) && void 0 !== ds ? ds : qs.Zfs;
+       const Ks = null !== (xs = null === (Bs = qs.Zfs) || void 0 === Bs ? void 0 : Bs.position) && void 0 !== xs ? xs : null,
+         ws = null !== (Gs = qs.sJs) && void 0 !== Gs ? Gs : qs.camera.Gds(),
+         Vs = Hs.g.localPlayerPickActionHelper.getPickEntityResult(ws),
+         is = null !== (Ys = qs.Zfs) && void 0 !== Ys && Ys.vds ? (0, ls.d)(qs.Zfs.vds) : "Air",
+         Os = ss === Ls.d.UpFirePrimary || ss === Ls.d.UpFireSecondary,
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3915` → after: `L3547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3547) · [Before (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3915)

```diff
-         bI = EI ? II === JI.e.UpFireSecondary : II === JI.e.DownFireSecondary,
+         us = Os ? ss === Ls.d.UpFireSecondary : ss === Ls.d.DownFireSecondary,
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3917-L3918` → after: `L3549-L3550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3549-L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3549-L3550) · [Before (L3917-L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3917-L3918)

```diff
-       XI.m.QA("mouseState", {
-         mO: II,
+       Fs.k.EE("mouseState", {
+         lB: ss,
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3920-L3925` → after: `L3552-L3557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3552-L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3552-L3557) · [Before (L3920-L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3920-L3925)

```diff
-       }), (0, WI.sendColyMessage)(AI.Bh, {
-         mO: II,
-         VO: xI,
-         Ke: cI,
-         de: qI
-       }, !0), (0, dI.d)().client.triggerGameCallback(kI, lI.pU, bI, null !== (gI = null === cI || void 0 === cI ? void 0 : cI[0]) && void 0 !== gI ? gI : null, null !== (MI = null === cI || void 0 === cI ? void 0 : cI[1]) && void 0 !== MI ? MI : null, null !== (OI = null === cI | … [truncated]
+       }), (0, fs.sendColyMessage)(Ns.Xh, {
+         lB: ss,
+         oB: gs,
+         gB: Ks,
+         eB: Vs
+       }, !0), (0, Hs.d)().client.triggerGameCallback(ps, qs.I5, us, null !== (Xs = null === Ks || void 0 === Ks ? void 0 : Ks[0]) && void 0 !== Xs ? Xs : null, null !== (rs = null === Ks || void 0 === Ks ? void 0 : Ks[1]) && void 0 !== rs ? rs : null, null !== (Es = null === Ks | … [truncated]
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3930-L3932` → after: `L3562-L3564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3562-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3562-L3564) · [Before (L3930-L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3930-L3932)

```diff
-       (0, mI.c)(II, (() => {
-         const II = (0, dI.h)();
-         return (0, iI.L)(II) || !1 !== II.vx.canCustomiseChar
+       (0, zs.e)(ss, (() => {
+         const ss = (0, Hs.e)();
+         return (0, As.P)(ss) || !1 !== ss.oR.canCustomiseChar
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3936` → after: `L3568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3568) · [Before (L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3936)

```diff
-   42297: (II, RI, sI) => {
+   42407: (ss, ds, xs) => {
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3938-L3939` → after: `L3570-L3571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3570-L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3570-L3571) · [Before (L3938-L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3938-L3939)

```diff
-       d: () => TI,
-       e: () => eI
+       e: () => Gs,
+       f: () => Ys
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3941` → after: `L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3573) · [Before (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3941)

```diff
-     var WI = sI(41615);
+     var fs = xs(41679);
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3952` → after: `L3584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3584) · [Before (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3952)

```diff
-   42310: (II, RI, sI) => {
+   42419: (ss, ds, xs) => {
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3954` → after: `L3586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3586) · [Before (L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3954)

```diff
-       return Boolean(II.vx.useInventory && II.vx.useFullInventory && II.zK.EQI(II.pU))
+       return Boolean(ss.oR.useInventory && ss.oR.useFullInventory && ss.uH.ZJs(ss.I5))
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3960` → after: `L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3592) · [Before (L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3960)

```diff
-   42219: (II, RI, sI) => {
+   42325: (ss, ds, xs) => {
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3962` → after: `L3594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3594) · [Before (L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3962)

```diff
-       b: () => TI,
+       c: () => Gs,
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3965` → after: `L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3597) · [Before (L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3965)

```diff
-     var WI = sI(40288);
+     var fs = xs(40330);
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3982-L3983` → after: `L3614-L3615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3614-L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3614-L3615) · [Before (L3982-L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3982-L3983)

```diff
-             ZI: RI,
-             LI: sI
+             iJ: ds,
+             OJ: xs
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3986` → after: `L3618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3618) · [Before (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3986)

```diff
-         gI = null === eI ? sI : null,
+         Xs = null === Ys ? xs : null,
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3988-L3991` → after: `L3620-L3623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3620-L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3620-L3623) · [Before (L3988-L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3988-L3991)

```diff
-           ZI: MI = null,
-           LI: OI = 0
-         } = null !== eI && void 0 !== eI ? eI : {};
-       II.animateEntity(RI, WI.e.Custom, gI, QI, TI, MI, OI)
+           iJ: rs = null,
+           OJ: Es = 0
+         } = null !== Ys && void 0 !== Ys ? Ys : {};
+       ss.animateEntity(ds, fs.f.Custom, Xs, Bs, Gs, rs, Es)
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3994` → after: `L3626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3626) · [Before (L3994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3994)

```diff
-   42302: (II, RI, sI) => {
+   42413: (ss, ds, xs) => {
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3996` → after: `L3628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3628) · [Before (L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3996)

```diff
-       b: () => lI
+       c: () => qs
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L3998-L4000` → after: `L3630-L3632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3630-L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3630-L3632) · [Before (L3998-L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L3998-L4000)

```diff
-     var WI = sI(41554),
-       QI = sI(421),
-       TI = sI(2854);
+     var fs = xs(41634),
+       Bs = xs(456),
+       Gs = xs(2807);
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4004-L4007` → after: `L3636-L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3636-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3636-L3639) · [Before (L4004-L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4004-L4007)

```diff
-       const eI = (0, TI.h)(),
-         gI = null !== (II = null === (RI = eI.zK.qQI(eI.pU)) || void 0 === RI ? void 0 : RI.selectedItem) && void 0 !== II ? II : null,
-         MI = gI ? (0, TI.d)().getItemStat(eI.pU, gI.name, "attackCooldownMs") : null,
-         OI = (0, QI.Bd)(MI, null === gI || void 0 === gI || null === (sI = gI.attributes.customAttributes) || void 0 === sI || null === (WI = sI.enchantments) || void 0 === WI ? void 0 : WI["Attack Speed"]);
+       const Ys = (0, Gs.e)(),
+         Xs = null !== (ss = null === (ds = Ys.uH.UJs(Ys.I5)) || void 0 === ds ? void 0 : ds.selectedItem) && void 0 !== ss ? ss : null,
+         rs = Xs ? (0, Gs.d)().getItemStat(Ys.I5, Xs.name, "attackCooldownMs") : null,
+         Es = (0, Bs.Fd)(rs, null === Xs || void 0 === Xs || null === (xs = Xs.attributes.customAttributes) || void 0 === xs || null === (fs = xs.enchantments) || void 0 === fs ? void 0 : fs["Attack Speed"]);
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4028-L4029` → after: `L3660-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3660-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3660-L3661) · [Before (L4028-L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4028-L4029)

```diff
-     var MI = sI(42297),
-       OI = sI(1587);
+     var rs = xs(42407),
+       Es = xs(1530);
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4038` → after: `L3670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3670) · [Before (L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4038)

```diff
-             if (RI.noteTry(II, sI), this.tries = RI, (0, OI.y)() && !(0, MI.d)()) {
+             if (ds.noteTry(ss, xs), this.tries = ds, (0, Es.u)() && !(0, rs.e)()) {
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4040-L4042` → after: `L3672-L3674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3672-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3672-L3674) · [Before (L4040-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4040-L4042)

```diff
-               (0, WI.f)();
-               const II = (0, TI.h)();
-               null === (QI = II.zK.mQI(II.pU)) || void 0 === QI || null === (gI = QI.Av) || void 0 === gI || gI.repeatAttack()
+               (0, fs.c)();
+               const ss = (0, Gs.e)();
+               null === (Bs = ss.uH.jBs(ss.I5)) || void 0 === Bs || null === (Xs = Bs.YH) || void 0 === Xs || Xs.repeatAttack()
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4067` → after: `L3699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3699) · [Before (L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4067)

```diff
-   42226: (II, RI, sI) => {
+   42333: (ss, ds, xs) => {
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4070-L4072` → after: `L3703-L3704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3703-L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3703-L3704) · [Before (L4070-L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4070-L4072)

```diff
-       f: () => lI,
-       h: () => zI,
-       j: () => cI,
+       g: () => ws,
+       k: () => Ks,
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4074` → after: `L3706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3706) · [Before (L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4074)

```diff
-       q: () => AI
+       p: () => Ns
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4076-L4081` → after: `L3708-L3713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3708-L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3708-L3713) · [Before (L4076-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4076-L4081)

```diff
-     var WI = sI(42231),
-       QI = sI(40321),
-       TI = sI(2835),
-       eI = sI(2456),
-       gI = sI(35),
-       MI = sI(2854);
+     var fs = xs(42338),
+       Bs = xs(40354),
+       Gs = xs(2793),
+       Ys = xs(2371),
+       Xs = xs(19),
+       rs = xs(2807);
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4097` → after: `L3729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3729) · [Before (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4097)

```diff
-       AI(), gI.m.QA("playerRosterChanged", OI.ids())
+       Ns(), Xs.k.EE("playerRosterChanged", Es.ids())
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4103-L4104` → after: `L3735-L3736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3735-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3735-L3736) · [Before (L4103-L4104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4103-L4104)

```diff
-       const QI = (0, MI.h)();
-       return null === (sI = QI.DX[QI.pU]) || void 0 === sI || null === (WI = sI[II]) || void 0 === WI ? void 0 : WI[RI]
+       const Bs = (0, rs.e)();
+       return null === (xs = Bs.sV[Bs.I5]) || void 0 === xs || null === (fs = xs[ss]) || void 0 === fs ? void 0 : fs[ds]
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4126` → after: `L3758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3758) · [Before (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4126)

```diff
-       (RI.length > 0 || sI.length > 0) && gI.m.QA("playerRosterChanged", OI.ids())
+       (ds.length > 0 || xs.length > 0) && Xs.k.EE("playerRosterChanged", Es.ids())
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4132` → after: `L3764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3764) · [Before (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4132)

```diff
-         (0, QI.f)(II);
+         (0, Bs.g)(ss);
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4138` → after: `L3770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3770) · [Before (L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4138)

```diff
-       return II === (0, MI.h)().WU || (0, MI.d)().client.hasEntity(II)
+       return ss === (0, rs.e)().B5 || (0, rs.d)().client.hasEntity(ss)
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4141` → after: `L3773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3773) · [Before (L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4141)

```diff
-   41266: (II, RI, sI) => {
+   41334: (ss, ds, xs) => {
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4144-L4147` → after: `L3776-L3779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3776-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3776-L3779) · [Before (L4144-L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4144-L4147)

```diff
-       i: () => SI,
-       l: () => pI,
-       n: () => vI,
-       p: () => rI
+       g: () => es,
+       k: () => Ss,
+       m: () => bs,
+       n: () => cs
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4149-L4151` → after: `L3781-L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3781-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3781-L3783) · [Before (L4149-L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4149-L4151)

```diff
-     var WI = sI(40238),
-       QI = sI(41269),
-       TI = sI(437),
+     var fs = xs(40271),
+       Bs = xs(41336),
+       Gs = xs(467),
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4153-L4158` → after: `L3785-L3790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3785-L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3785-L3790) · [Before (L4153-L4158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4153-L4158)

```diff
-       gI = sI(5338);
-     const MI = new WI.VJ,
-       OI = new WI.VJ,
-       lI = new WI.VJ,
-       AI = new WI.VJ,
-       cI = new WI.VJ,
+       Xs = xs(5275);
+     const rs = new fs.kK,
+       Es = new fs.kK,
+       qs = new fs.kK,
+       Ns = new fs.kK,
+       Ks = new fs.kK,
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4164-L4165` → after: `L3796-L3797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3796-L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3796-L3797) · [Before (L4164-L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4164-L4165)

```diff
-       qI = new WI.VJ(1, 0, 0),
-       XI = new WI.VJ(0, 1, 0),
+       Vs = new fs.kK(1, 0, 0),
+       Fs = new fs.kK(0, 1, 0),
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4169-L4170` → after: `L3801-L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3801-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3801-L3802) · [Before (L4169-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4169-L4170)

```diff
-       bI = new WI.VJ,
-       xI = new QI.d(0, 0, 0, 0);
+       us = new fs.kK,
+       gs = new Bs.c(0, 0, 0, 0);
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4180` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3812) · [Before (L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4180)

```diff
-         return Math.abs(sI) <= gI.b && Math.abs(WI) <= (0, gI.k)() ? {
+         return Math.abs(xs) <= Xs.d && Math.abs(fs) <= (0, Xs.l)() ? {
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4185` → after: `L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3817) · [Before (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4185)

```diff
-       lI.GsI(RI[0], RI[1], RI[2]),
+       qs.Bfs(ds[0], ds[1], ds[2]),
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4187-L4189` → after: `L3819-L3821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3819-L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3819-L3821) · [Before (L4187-L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4187-L4189)

```diff
-           const RI = II.dA.rTI(),
-             sI = RI ? WI.Matrix.FromArrayToRef(RI.worldMatrix, 0, kI) : II.dA.rU().activeCamera.getWorldMatrix();
-           WI.VJ.TransformNormalToRef(qI, sI, AI), AI.normalize(), WI.VJ.TransformNormalToRef(XI, sI, cI), cI.normalize()
+           const ds = ss.CE.mBs(),
+             xs = ds ? fs.Matrix.FromArrayToRef(ds.worldMatrix, 0, ps) : ss.CE.x_().activeCamera.getWorldMatrix();
+           fs.kK.TransformNormalToRef(Vs, xs, Ns), Ns.normalize(), fs.kK.TransformNormalToRef(Fs, xs, Ks), Ks.normalize()
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4191-L4192` → after: `L3823-L3824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3823-L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3823-L3824) · [Before (L4191-L4192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4191-L4192)

```diff
-       const eI = WI.VJ.Dot(lI, AI);
-       let MI = -WI.VJ.Dot(lI, cI);
+       const Ys = fs.kK.Dot(qs, Ns);
+       let rs = -fs.kK.Dot(qs, Ks);
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4194` → after: `L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3826) · [Before (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4194)

```diff
-       const OI = null !== (sI = null === (QI = II.dA.rTI()) || void 0 === QI ? void 0 : QI.projectionMatrix) && void 0 !== sI ? sI : II.dA.rU().activeCamera.getProjectionMatrix().m;
+       const Es = null !== (xs = null === (Bs = ss.CE.mBs()) || void 0 === Bs ? void 0 : Bs.projectionMatrix) && void 0 !== xs ? xs : ss.CE.x_().activeCamera.getProjectionMatrix().m;
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4199-L4200` → after: `L3831-L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3831-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3831-L3832) · [Before (L4199-L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4199-L4200)

```diff
-       const sI = II.dA.rU(),
-         QI = sI.iJ(),
+       const xs = ss.CE.x_(),
+         Bs = xs.IK(),
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4204-L4206` → after: `L3836-L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3836-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3836-L3838) · [Before (L4204-L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4204-L4206)

```diff
-       const gI = II.dA.rTI(),
-         lI = gI ? bI.GsI(gI.eye[0], gI.eye[1], gI.eye[2]) : II.dA.camera.globalPosition;
-       MI.GsI(lI.x + 10 * RI[0], lI.y + 10 * RI[1], lI.z + 10 * RI[2]);
+       const Xs = ss.CE.mBs(),
+         qs = Xs ? us.Bfs(Xs.eye[0], Xs.eye[1], Xs.eye[2]) : ss.CE.camera.globalPosition;
+       rs.Bfs(qs.x + 10 * ds[0], qs.y + 10 * ds[1], qs.z + 10 * ds[2]);
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4208` → after: `L3840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3840) · [Before (L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4208)

```diff
-       return WI.VJ.ProjectToRef(MI, wI, AI, xI, OI), OI.z < 0 || OI.z > 1 ? null : (JI.x = OI.x / TI * 100, JI.y = OI.y / eI * 100, JI)
+       return fs.kK.ProjectToRef(rs, is, Ns, gs, Es), Es.z < 0 || Es.z > 1 ? null : (Ls.x = Es.x / Gs * 100, Ls.y = Es.y / Ys * 100, Ls)
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4225` → after: `L3857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3857) · [Before (L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4225)

```diff
-       return 1 / (null !== (RI = null === (sI = II.dA.rTI()) || void 0 === sI ? void 0 : sI.projectionMatrix[0]) && void 0 !== RI ? RI : II.dA.rU().activeCamera.getProjectionMatrix().m[0])
+       return 1 / (null !== (ds = null === (xs = ss.CE.mBs()) || void 0 === xs ? void 0 : xs.projectionMatrix[0]) && void 0 !== ds ? ds : ss.CE.x_().activeCamera.getProjectionMatrix().m[0])
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4229-L4231` → after: `L3861-L3863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3861-L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3861-L3863) · [Before (L4229-L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4229-L4231)

```diff
-       const WI = II.dA.rTI(),
-         QI = WI ? WI.worldMatrix : II.dA.rU().activeCamera.getWorldMatrix().m,
-         TI = II.uc;
+       const fs = ss.CE.mBs(),
+         Bs = fs ? fs.worldMatrix : ss.CE.x_().activeCamera.getWorldMatrix().m,
+         Gs = ss.fN;
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4237-L4239` → after: `L3869-L3871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3869-L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3869-L3871) · [Before (L4237-L4239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4237-L4239)

```diff
-       const sI = II.uc,
-         WI = II.dA.rTI(),
-         QI = WI ? bI.GsI(WI.eye[0], WI.eye[1], WI.eye[2]) : II.dA.camera.globalPosition;
+       const xs = ss.fN,
+         fs = ss.CE.mBs(),
+         Bs = fs ? us.Bfs(fs.eye[0], fs.eye[1], fs.eye[2]) : ss.CE.camera.globalPosition;
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4244` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3876) · [Before (L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4244)

```diff
-       return (0, gI.f)(II, RI, gI.b, (0, gI.k)())
+       return (0, Xs.h)(ss, ds, Xs.d, (0, Xs.l)())
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4247` → after: `L3879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3879) · [Before (L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4247)

```diff
-   42207: (II, RI, sI) => {
+   42305: (ss, ds, xs) => {
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4249` → after: `L3881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3881) · [Before (L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4249)

```diff
-       e: () => cI
+       c: () => Ks
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4251-L4252` → after: `L3883-L3884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3883-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3883-L3884) · [Before (L4251-L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4251-L4252)

```diff
-     var WI = sI(237),
-       QI = sI(437),
+     var fs = xs(856),
+       Bs = xs(467),
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4254-L4257` → after: `L3886-L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3886-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3886-L3889) · [Before (L4254-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4254-L4257)

```diff
-       eI = sI(39442),
-       gI = sI(39444),
-       MI = sI(2854);
-     const OI = WI.i.gw * WI.i.playerEyeToHeightRatio,
+       Ys = xs(39486),
+       Xs = xs(39488),
+       rs = xs(2807);
+     const Es = fs.e.gV * fs.e.playerEyeToHeightRatio,
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4286-L4288` → after: `L3918-L3920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3918-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3918-L3920) · [Before (L4286-L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4286-L4288)

```diff
-           const WI = (0, gI.i)(RI.soundName);
-           if (!WI) return console.error(`AudioEntityManager: no sound found for "${RI.soundName}", dropping audio entity ${II}`), void this.remove(II);
-           const QI = eI.e.play(WI, RI.volume, sI, RI.maxHearDist, RI.refDistance, !0);
+           const fs = (0, Xs.e)(ds.soundName);
+           if (!fs) return console.error(`AudioEntityManager: no sound found for "${ds.soundName}", dropping audio entity ${ss}`), void this.remove(ss);
+           const Bs = Ys.b.play(fs, ds.volume, xs, ds.maxHearDist, ds.refDistance, !0);
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4295` → after: `L3927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3927) · [Before (L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4295)

```diff
-           const II = (0, MI.h)();
+           const ss = (0, rs.e)();
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4297` → after: `L3929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3929) · [Before (L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4297)

```diff
-           const RI = II.zK.Fk(II.pU);
+           const ds = ss.uH.JR(ss.I5);
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4300-L4301` → after: `L3932-L3933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3932-L3933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3932-L3933) · [Before (L4300-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4300-L4301)

```diff
-               if (!II.zK.LWI(sI, "position")) continue;
-               const QI = II.zK.Fk(sI),
+               if (!ss.uH.tfs(xs, "position")) continue;
+               const Bs = ss.uH.JR(xs),
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4312` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3944) · [Before (L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4312)

```diff
-   39256: (II, RI, sI) => {
+   39238: (ss, ds, xs) => {
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4314` → after: `L3946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3946) · [Before (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4314)

```diff
-       b: () => MI
+       c: () => rs
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4316-L4318` → after: `L3948-L3950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3948-L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3948-L3950) · [Before (L4316-L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4316-L4318)

```diff
-     var WI = sI(10959),
-       QI = sI(8238),
-       TI = sI(39258);
+     var fs = xs(10988),
+       Bs = xs(8247),
+       Gs = xs(39244);
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4331` → after: `L3963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R3963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/189.js#L3963) · [Before (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/189.js#L4331)

```diff
-       if (II instanceof QI.h) return {
+       if (ss instanceof Bs.i) return {
```
