# Changed — Bundle Modifications Report (Part 015 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `15 / 80` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 44. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L399-L454` → after: `L366-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L366-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L366-L403) · [Before (L399-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L399-L454)

```diff
-       async presign(pp) {
-         const op = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(pp),
-           signal: this.signal(6e4)
-         });
-         if (!op.ok) throw new zp.d(`Segment presign failed with ${op.status}`, op.status);
-         return await op.json()
-       }
-       async put(pp, op, gp, Tp) {
-         const zp = await this.sendThroughRelay({
-           method: "PUT",
-           url: pp,
- ... (40 more removed lines; see GitHub link above)
+       onUnlock(DD) {
+         return this.unlocks.subscribe(DD)
+       }
+       onBackfill(DD) {
+         return this.backfills.subscribe(DD)
+       }
+       onClaimed(DD) {
+         return this.claimed.subscribe(DD)
+       }
+       setRequestSender(DD) {
+         const JD = this.sender;
+         return this.sender = DD, JD
+       }
+       applyServerMessage(DD) {
+         const JD = (0, xD.h)(DD);
+         JD && this.apply(JD)
+ ... (22 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L456-L461` → after: `L405-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L405-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L405-L447) · [Before (L456-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L456-L461)

```diff
-     }
-     class qp {
-       async requestPutUrl(pp) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
+       claimAll(DD) {
+         const JD = this.snapshot.claimable.filter((JD => {
+           var FD;
+           return null === DD || (null === (FD = (0, uD.j)(JD)) || void 0 === FD ? void 0 : FD.scope) === DD
+         }));
+         return JD.length > 0 && this.sendShown({
+           achKind: "claimAll",
+           achScope: DD
+         }, this.withClaimed(JD))
+       }
+       sendShown(DD, JD) {
+         const FD = this.snapshot;
+         return this.snapshot = JD, this.notify(), !!this.sender.send(DD) || (this.snapshot === JD && (this.snapshot = FD, this.notify()), !1)
+       }
+       apply(DD) {
+         switch (DD.achKind) {
+ ... (27 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L464-L472` → after: `L450-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L450-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L450-L460) · [Before (L464-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L464-L472)

```diff
-       async requestPostTargets(pp) {
-         return {
-           targets: Array.from({
-             length: pp.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+       applyShown(DD) {
+         const JD = !DD;
+         if (JD !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
+           if (this.announced.clear(), JD)
+             for (const DD of [this.unlocks, this.backfills, this.claimed]) DD.dropHeld();
+           this.snapshot = this.buildSnapshot({
+             ...BD(),
+             ...JD ? {
+               hidden: !0
+             } : {}
+           }), this.notify()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L475-L476` → after: `L463-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L463-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L463-L511) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L475-L476)

```diff
-       put() {
-         return Promise.resolve()
+       applySnapshot(DD) {
+         var JD;
+         const FD = DD.achCreatorSet;
+         for (const kD of this.announced) Object.hasOwn(DD.achUnlocks, kD) || this.announced.delete(kD);
+         this.snapshot = this.buildSnapshot({
+           hasRecord: !0,
+           releasedScopes: null !== (JD = DD.achReleasedScopes) && void 0 !== JD ? JD : [],
+           scopes: DD.achScopes,
+           rewardScopes: DD.achRewardScopes,
+           unlocks: LD(DD.achUnlocks),
+           claims: LD(DD.achClaims),
+           counters: LD(DD.achCounters),
+           companions: LD(DD.achCompanions),
+           showcase: DD.achShowcase,
+           creatorGames: DD.achCreatorGames.map((DD => {
+             let {
+ ... (33 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L478-L479` → after: `L513-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L513-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L513-L576) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L478-L479)

```diff
-       post() {
-         return Promise.resolve()
+       applyUnlock(DD) {
+         const {
+           achKey: JD
+         } = DD;
+         if (this.announced.has(JD)) return;
+         this.announced.add(JD);
+         const FD = {
+             ...this.snapshot.unlocks,
+             [JD]: DD.achUnlockedAt
+           },
+           kD = (0, pD.b)(this.Sj, JD, this.snapshot.showcase),
+           sD = this.withCreatorGameFirst(JD, DD.achUnlockedAt),
+           UD = DD.achWith,
+           xD = null === UD ? this.snapshot.companions : {
+             ...this.snapshot.companions,
+             [JD]: UD
+ ... (48 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L491` → after: `L581-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L581-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L581-L593) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L491)

```diff
-       return Tp()('(()=>{var pp={14:(pp,op,gp)=>{function Zp(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Tp(pp){return pp instanceof Uint8Array&&(!Zp()||!Buffer.isBuffer(pp))}function zp(pp){return pp  … [truncated]
+       return {
+         hasRecord: !1,
+         releasedScopes: zD.e.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, kD.e)(),
+         claims: (0, kD.e)(),
+         counters: (0, kD.e)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, kD.e)()
+       }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L493` → after: `L595-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L595-L601) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L493)

```diff
-     class Op {
+ 
+     function LD(DD) {
+       const JD = (0, kD.e)();
+       for (const FD in DD) JD[FD] = DD[FD];
+       return JD
+     }
+     const SD = new GD(new class {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L495-L512` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L603-L604) · [Before (L495-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L495-L512)

```diff
-         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = pp, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(pp) {
-         return new Promise(((op, gp) => {
-           var Zp;
-           const Tp = null !== (Zp = this.worker) && void 0 !== Zp ? Zp : this.start();
-           if (null === Tp) return void gp(this.failure);
-           const zp = this.nextId++;
-           this.waiting.set(zp, {
-             resolve: op,
-             reject: gp
-           });
-           const Op = {
-             id: zp,
-             text: pp
- ... (2 more removed lines; see GitHub link above)
+         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, hD.e.subscribe("connectedGameChanged", (() => {
+           (0, yD.d)().websocketUrl !== this.queuedFor && this.dropQueued()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L515-L522` → after: `L607-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L607-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L607-L609) · [Before (L515-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L515-L522)

```diff
-       forgetWaiting() {
-         this.waiting.clear(), this.stopWatchdog()
-       }
-       close() {
-         this.fail(new Error("page recording packer closed"))
-       }
-       start() {
-         if (null !== this.failure) return null;
+       send(DD) {
+         if (null === (0, yD.d)().websocketUrl) return !1;
+         0 === this.queued.length && (this.queuedFor = (0, yD.d)().websocketUrl), this.queued.push(DD);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L524` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L611) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L524)

```diff
-           this.worker = new zp
+           this.flush()
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L526` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L613) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L526)

```diff
-           return this.broke(`didn't start: ${String(pp)}`), null
+           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", JD), !1
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L528-L561` → after: `L615-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L615-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L615-L632) · [Before (L528-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L528-L561)

```diff
-         return this.worker.onmessage = pp => {
-           const {
-             id: op,
-             bytes: gp,
-             inflatedBytes: Zp
-           } = pp.data, Tp = this.waiting.get(op);
-           this.waiting.delete(op), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Tp || void 0 === Tp || Tp.resolve({
-             bytes: gp,
-             inflatedBytes: Zp
-           })
-         }, this.worker.onerror = pp => {
-           this.broke(pp.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
-       }
- ... (18 more removed lines; see GitHub link above)
+         return !0
+       }
+       dropQueued() {
+         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
+       }
+       flush() {
+         const DD = Date.now();
+         for (; this.sentAtMs.length > 0 && DD - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
+         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
+           const JD = this.queued.shift();
+           eD.gameBridge.send("achievementRequest", JD), this.sentAtMs.push(DD)
+         }
+         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
+           this.timer = null;
+           try {
+             this.flush()
+ ... (2 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L563-L564` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L634) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L563-L564)

```diff
-           of this.waiting.values()) gp(pp);
-         this.waiting.clear()
+         }), this.sentAtMs[0] + 1e4 - DD))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L566` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L636) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L566)

```diff
-     }
+     })
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L568` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L638) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L568)

```diff
-   41799: (pp, op, gp) => {
+   44587: (DD, JD, FD) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L570` → after: `L640-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L640-L642) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L570)

```diff
-       b: () => Tp
+       e: () => zD,
+       h: () => uD,
+       k: () => pD
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L572` → after: `L644-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L644-L647) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L572)

```diff
-     var Zp = gp(41808);
+     var kD = FD(12642),
+       sD = FD(4325),
+       UD = FD(4316),
+       xD = FD(4323);
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L575-L579` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L650) · [Before (L575-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L575-L579)

```diff
-       const op = (new TextEncoder).encode(pp);
-       return {
-         bytes: (0, Zp.b)(op),
-         inflatedBytes: op.byteLength
-       }
+       return (0, sD.e)() || kD.i.includes(DD)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L589-L592` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L653-L655) · [Before (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L589-L592)

```diff
-     function zp() {
-       const pp = performance.now(),
-         op = Date.now();
-       return Math.abs(op - (pp + Tp)) > Zp && (Tp = op - pp), pp + Tp
+     function uD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, sD.e)() || (0, kD.e)(DD, JD, FD)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L603-L612` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L658-L659) · [Before (L603-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L603-L612)

```diff
-     function Op() {
-       return {
-         segmentUploadUrl: `${zp.clientSideServerUrls.indexUrl}${Zp.m}`,
-         manifestUrl: `${zp.clientSideServerUrls.indexUrl}${Zp.i}`,
-         timeline: {
-           url: `${zp.clientSideServerUrls.indexUrl}${Tp.q}`,
-           maxEvents: Tp.g,
-           maxBodyBytes: Tp.c
-         }
-       }
+     function pD(DD, JD) {
+       return JD === xD.W || (0, UD.g)(JD) || ("all" === DD || DD.includes(JD)) && dD(JD)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L615` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L672) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L615)

```diff
-   41849: (pp, op, gp) => {
+   41696: (DD, JD, FD) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L617` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L674) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L617)

```diff
-       b: () => Tp,
+       c: () => sD,
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L619` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L676) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L619)

```diff
-       g: () => zp
+       j: () => jD
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L621-L622` → after: `L678-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L678-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L678-L689) · [Before (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L621-L622)

```diff
-     var Zp = gp(2225);
-     const Tp = 32768;
+     var kD = FD(38950);
+     const sD = !1,
+       UD = 12e3,
+       xD = 101,
+       dD = kD.e,
+       uD = (() => {
+         const DD = (UD / 1e3) ** (1 / (xD - 2)),
+           JD = 1e3 / dD,
+           FD = [0, 0];
+         for (let kD = 2; kD <= xD; kD++) FD.push(FD[kD - 1] + Math.round(JD * DD ** (kD - 2)) * dD);
+         return FD
+       })();
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L625` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L692) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L625)

```diff
-       return (new TextEncoder).encode(pp).byteLength
+       return DD < xD ? uD[DD + 1] - uD[DD] : UD
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L627-L661` → after: `L694-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L694-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L694-L707) · [Before (L627-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L627-L661)

```diff
-     const Op = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(pp, op, gp, Tp, zp) {
-         if (this.inFlightBytes + gp > 49152) return await fetch(pp, op);
-         this.inFlightBytes += gp, this.countLabel(Tp, 1), null === zp || void 0 === zp || zp(!0);
-         const Op = () => {
-           this.inFlightBytes -= gp, this.countLabel(Tp, -1)
-         };
-         let Dp;
-         try {
-           Dp = await fetch(pp, {
-             ...op,
-             keepalive: !0
-           })
- ... (19 more removed lines; see GitHub link above)
+ 
+     function zD(DD) {
+       return DD <= xD ? uD[Math.max(DD, 1)] : uD[xD] + (DD - xD) * UD
+     }
+ 
+     function jD(DD) {
+       let JD;
+       if (DD >= uD[xD]) JD = xD + Math.floor((DD - uD[xD]) / UD);
+       else
+         for (JD = 1; uD[JD + 1] <= DD;) JD++;
+       return {
+         level: JD,
+         xpIntoLevel: DD - zD(JD),
+         xpForNextLevel: pD(JD)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L663` → after: `L709-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L709-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L709-L732) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L663)

```diff
-       countLabel(pp, op) {
+     }
+     const tD = [
+         ["plain", 1],
+         ["bronze", 10],
+         ["silver", 20],
+         ["gold", 30],
+         ["diamond", 40],
+         ["emerald", 60],
+         ["amethyst", 80],
+         ["ruby", 100]
+       ],
+       eD = {
+         plain: "#959eab",
+         bronze: "#e3965a",
+         silver: "#aac6ea",
+         gold: "#f5d142",
+ ... (8 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L665-L671` → after: `L734-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L734-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L734-L738) · [Before (L665-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L665-L671)

```diff
-         void 0 !== pp && this.inFlightLabels.set(pp, (null !== (gp = this.inFlightLabels.get(pp)) && void 0 !== gp ? gp : 0) + op)
-       }
-       beaconSent(pp, op) {
-         return pp && (this.inFlightBytes += op, setTimeout((() => {
-           this.inFlightBytes -= op
-         }), 1e4)), pp
-       }
+         return (null !== (JD = tD.findLast((JD => {
+           let [, FD] = JD;
+           return DD >= FD
+         }))) && void 0 !== JD ? JD : tD[0])[0]
+       }(DD)]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L674` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L741) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L674)

```diff
-   41851: (pp, op, gp) => {
+   41676: (DD, JD, FD) => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L676` → after: `L743-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L743-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L743-L747) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L676)

```diff
-       e: () => Op
+       d: () => uD,
+       h: () => dD,
+       i: () => tD,
+       m: () => pD,
+       o: () => eD
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L678-L698` → after: `L749-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L749-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L749-L773) · [Before (L678-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L678-L698)

```diff
-     var Zp = gp(41849),
-       Tp = gp(1549);
-     const zp = 6e4;
-     async function Op(pp, op) {
-       const gp = JSON.stringify(op);
-       try {
-         const op = await Zp.f.fetch(pp, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
-           body: gp,
-           signal: (0, Tp.u)(zp)
-         }, (0, Zp.g)(gp));
-         return await async function(pp) {
-           if (!pp.ok) return 413 === pp.status ? "refused" : "retryLater";
- ... (5 more removed lines; see GitHub link above)
+     var kD = FD(132),
+       sD = FD(4316),
+       UD = FD(4323),
+       xD = FD(4307);
+     const dD = 3,
+       uD = 64,
+       pD = 20,
+       zD = 64,
+       jD = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+     function tD() {
+       return {
+         unlocks: (0, kD.e)(),
+         claims: (0, kD.e)(),
+         counters: (0, kD.e)(),
+ ... (9 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L702` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L786) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L702)

```diff
-   41854: (pp, op, gp) => {
+   44582: (DD, JD, FD) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L704-L705` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L788) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L704-L705)

```diff
-       b: () => Dp,
-       c: () => ap
+       d: () => hD
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L707-L710` → after: `L790-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L790-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L790-L794) · [Before (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L707-L710)

```diff
-     var Zp = gp(41849);
-     const Tp = 16384,
-       zp = 100,
-       Op = (0, Zp.g)(',"domSegments":[]');
+     var kD = FD(132),
+       sD = FD(44587),
+       UD = FD(4316),
+       xD = FD(12639),
+       dD = FD(4323);
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L712-L745` → after: `L796-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L796-L797) · [Before (L712-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L712-L745)

```diff
-     function Dp(pp, op) {
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tp;
-       const {
-         domSegments: Dp,
-         ...ap
-       } = pp.manifest, Bp = () => ({
-         ...pp,
-         manifest: {
-           ...ap,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), Ip = (0, Zp.g)(JSON.stringify(Bp())), lp = [];
-       let bp = {
- ... (18 more removed lines; see GitHub link above)
+     function uD(DD) {
+       return (0, dD.S)(DD, Number.POSITIVE_INFINITY)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L749-L772` → after: `L801-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L801-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L801-L807) · [Before (L749-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L749-L772)

```diff
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tp;
-       return Dp(pp, function(pp) {
-         var op;
-         return [...pp.creatorGrants.map((pp => ({
-           list: "creatorGrants",
-           value: pp
-         }))), ...pp.manifest.games.map((pp => ({
-           list: "games",
-           value: pp
-         }))), ...pp.manifest.videoSegments.map((pp => ({
-           list: "videoSegments",
-           value: pp
-         }))), ...pp.manifest.telemetrySegments.map((pp => ({
-           list: "telemetrySegments",
-           value: pp
-         }))), ...(null !== (op = pp.manifest.domSegments) && void 0 !== op ? op : []).map((pp => ({
- ... (8 more removed lines; see GitHub link above)
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uD(DD)).reduce(((JD, FD) => JD + (0, dD.Q)(DD.achievements[FD])), 0)
+     }
+ 
+     function zD(DD, JD, FD) {
+       return uD(DD).filter((kD => {
+         const sD = DD.achievements[kD].progress;
+         return (null === sD || void 0 === sD ? void 0 : sD.counter) === JD && sD.target > FD
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L775-L780` → after: `L810-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L810-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L810-L820) · [Before (L775-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L775-L780)

```diff
-   },
-   41861: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Zp
-     });
-     class Zp extends Error {
+ 
+     function jD(DD) {
+       const JD = JD => (0, sD.h)(DD.scope, JD),
+         FD = JD => (0, sD.h)(DD.scope, JD, "counter");
+       return Object.keys(DD.achievements).every(JD) && Object.keys(DD.counters).every(FD) ? DD : {
+         ...DD,
+         achievements: (0, kD.h)(DD.achievements, JD),
+         counters: (0, kD.h)(DD.counters, FD)
+       }
+     }
+     class tD {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L782-L783` → after: `L822-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L822-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L822-L866) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L782-L783)

```diff
-         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(pp), this.status = op, this.storageCode = gp
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = DD => (0, UD.g)(DD) || null !== this.shown.getAchievementSet(DD), this.isKeyShown = DD => {
+           var JD;
+           const FD = null === (JD = (0, UD.j)(DD)) || void 0 === JD ? void 0 : JD.scope;
+           return void 0 !== FD && ((0, UD.g)(FD) || null !== this.shown.getDefinition(DD))
+         }, this.isCounterShown = DD => {
+           const JD = (0, UD.j)(DD);
+           if (!JD) return !1;
+           if ((0, UD.g)(JD.scope)) return !0;
+           const FD = this.shown.getAchievementSet(JD.scope);
+           return null !== FD && Object.hasOwn(FD.counters, JD.name)
+         };
+         const FD = DD.sets.filter((FD => FD !== DD.globalSet && (0, sD.k)(JD, FD.scope))).map(jD),
+           kD = function(DD, JD) {
+             const FD = JD.reduce(((DD, JD) => DD + uD(JD).length), 0),
+               kD = JD.filter((DD => uD(DD).length > 0)).length,
+               sD = [...zD(DD, "achievements_unlocked", FD), ...zD(DD, "games_mastered", kD)],
+ ... (29 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L787-L801` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L880) · [Before (L787-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L787-L801)

```diff
-   41845: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Tp,
-       g: () => zp,
-       k: () => Op,
-       m: () => Dp,
-       q: () => Zp
-     });
-     const Zp = "/index/replay/timeline",
-       Tp = 102400,
-       zp = 100,
-       Op = 64,
-       Dp = 32768
-   },
-   41837: (pp, op, gp) => {
+   44594: (DD, JD, FD) => {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L803-L808` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L882) · [Before (L803-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L803-L808)

```diff
-       d: () => Dp,
-       f: () => ap,
-       i: () => Tp,
-       k: () => zp,
-       m: () => Zp,
-       p: () => Op
+       b: () => dD
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L810-L812` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L884-L885) · [Before (L810-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L810-L812)

```diff
-     const Zp = "/index/replay/segment-upload-url",
-       Tp = "/index/replay/manifest";
-     const zp = 65536;
+     var kD = FD(4316),
+       sD = FD(4323);
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L814-L818` → after: `L887-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L887-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/315.js#L887-L903) · [Before (L814-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/315.js#L814-L818)

```diff
-     function Op(pp) {
-       return {
-         count: Math.ceil(pp.segmentDurationMs / pp.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * pp.bitrate / 8 * (pp.partDurationMs / 1e3)) + 32768
-       }
+     function UD(DD, JD) {
+       var FD, UD;
+       const xD = (0, kD.j)(JD),
+         dD = xD && DD.getAchievementSet(xD.scope),
+         uD = null === (FD = DD.getDefinition(JD)) || void 0 === FD || null === (UD = FD.progress) || void 0 === UD ? void 0 : UD.counter;
+       return dD && void 0 !== uD ? (0, sD.O)(dD, uD).map((DD => (0, kD.f)(dD.scope, DD))) : []
+     }
+ 
+     function xD(DD, JD, FD) {
+       const kD = DD.indexOf(JD);
+       return kD >= 0 && kD < DD.indexOf(FD) ? FD : JD
+     }
+ 
+     function dD(DD, JD, FD) {
+       const kD = UD(DD, JD),
+         sD = FD.map((DD => xD(kD, DD, JD)));
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L4)

```diff
-   41910: (pp, op, gp) => {
+   41718: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6-L7` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L6-L10) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L6-L7)

```diff
-       c: () => rB,
-       e: () => xj
+       b: () => zD,
+       e: () => dD,
+       h: () => pD,
+       j: () => uD,
+       n: () => LD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9-L175` → after: `L12-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L12-L33) · [Before (L9-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L9-L175)

```diff
-     const Zp = "0.9.4",
-       Tp = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: Zp
-       };
-     var zp = Tp;
-     const Op = "$early_access_features",
-       Dp = "$active_feature_flags",
-       ap = "$feature_flag_details",
-       Bp = "$feature_flag_errors",
-       Ip = "$feature_flag_evaluated_at",
-       lp = "$feature_flag_request_id",
-       bp = "$minimal_flag_called_events",
-       jp = "$enabled_feature_flags",
- ... (151 more removed lines; see GitHub link above)
+     var kD = FD(730),
+       sD = FD(2493),
+       UD = FD(7546);
+     class xD {
+       constructor(DD, JD) {
+         this.width = DD, this.capacity = JD, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(DD * JD)
+       }
+       push(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const FD = this.data,
+           kD = this.next * this.width;
+         for (let sD = 0; sD < this.width; sD++) FD[kD + sD] = DD[JD + sD];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L177-L231` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L35) · [Before (L177-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L177-L231)

```diff
-         return !1
-       },
-       yg = pp => void 0 === pp,
-       sg = pp => "[object String]" == vg.call(pp),
-       Jg = pp => sg(pp) && 0 === pp.trim().length,
-       Lg = pp => null === pp,
-       kg = pp => yg(pp) || Lg(pp),
-       Mg = pp => "[object Number]" == vg.call(pp) && pp == pp,
-       ng = pp => Mg(pp) && pp > 0,
-       Xg = pp => "[object Boolean]" === vg.call(pp),
-       mg = pp => Cg(jg, pp),
-       Wg = pp => Cg(qg, pp);
- 
-     function cg(pp) {
-       return null === pp || "object" != typeof pp
-     }
- ... (39 more removed lines; see GitHub link above)
+         return FD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L233-L251` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L37-L38) · [Before (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L233-L251)

```diff
-       Dp.done ? op(ap) : Promise.resolve(ap).then(Zp, Tp)
-     }
- 
-     function Eg(pp) {
-       return function() {
-         var op = this,
-           gp = arguments;
-         return new Promise((function(Zp, Tp) {
-           var zp = pp.apply(op, gp);
- 
-           function Op(pp) {
-             Qg(zp, Zp, Tp, Op, Dp, "next", pp)
-           }
- 
-           function Dp(pp) {
-             Qg(zp, Zp, Tp, Op, Dp, "throw", pp)
- ... (3 more removed lines; see GitHub link above)
+       lines() {
+         return this.rows().map((DD => DD.join(",")))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L254-L345` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L41) · [Before (L254-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L254-L345)

```diff
-     const hg = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       tg = new Map,
-       eg = function(pp) {
-         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!pp) return !1;
-         const gp = function(pp, op) {
-             let gp = "";
-             for (let Zp = 0; op.length > Zp; Zp++) {
-               const pp = op[Zp];
-               gp += pp.length + ":" + pp
-             }
-             return pp.length + ":" + pp + "|" + op.length + ":" + gp
-           }(pp, op),
-           Zp = tg.get(gp);
-         if (void 0 !== Zp) return Zp;
-         const Tp = pp.toLowerCase(),
- ... (76 more removed lines; see GitHub link above)
+     const dD = 16,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L347-L366` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L43-L47) · [Before (L347-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L347-L366)

```diff
-         "NT3.51": "NT 3.11",
-         "NT4.0": "NT 4.0",
-         "5.0": "2000",
-         5.1: "XP",
-         5.2: "XP",
-         "6.0": "Vista",
-         6.1: "7",
-         6.2: "8",
-         6.3: "8.1",
-         6.4: "10",
-         "10.0": "10"
-       },
-       tZ = function(pp, op, gp, Zp) {
-         op = op || "";
-         const Tp = function(pp) {
-           return (null == pp ? void 0 : pp.brave) ? WZ : null
- ... (4 more removed lines; see GitHub link above)
+         idle: 0,
+         ej: 1,
+         VJD: 2,
+         bJD: 3,
+         Je: 4
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L369-L442` → after: `L50-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L50-L53) · [Before (L369-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L369-L442)

```diff
-         [lZ]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
-         [jZ]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
-         [aZ]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
-         [BZ]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
-         "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
-         [zZ]: [HZ],
-         [VZ]: [HZ],
-         [bZ]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
-         [qZ]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
-         [CZ]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
-         [sZ]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
-         [OZ]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), HZ],
-         [dZ]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
-         [DZ]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
-         [JZ]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
-         [LZ]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
- ... (58 more removed lines; see GitHub link above)
+         none: 0,
+         skipped: 1,
+         paced: 2,
+         drawn: 3
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L444-L537` → after: `L55-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L55-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L55-L79) · [Before (L444-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L444-L537)

```diff
-       pT = function(pp) {
-         return QZ.test(pp) ? iZ : xZ.test(pp) ? UZ : YZ.test(pp) ? rZ : new RegExp(FZ, "i").test(pp) ? FZ : new RegExp("(Windows Phone|WPDesktop)", "i").test(pp) ? SZ : /iPad/.test(pp) ? ZZ : /iPod/.test(pp) ? "iPod Touch" : /iPhone/.test(pp) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\ … [truncated]
-       },
-       oT = function(pp, op) {
-         var gp;
-         const Zp = pT(pp);
-         return Zp === ZZ || Zp === gZ || "Kobo" === Zp || "Kindle Fire" === Zp || Zp === yZ ? oZ : Zp === iZ || Zp === rZ || Zp === UZ || Zp === FZ ? "Console" : Zp === TZ ? "Wearable" : Zp ? Ng : "Android" === (null == op ? void 0 : op.userAgentDataPlatform) && (null !== (gp = n … [truncated]
-         var Tp, zp, Op
-       },
-       gT = /\bFBAV\/(\d+(?:\.\d+)*)/i,
-       ZT = [
-         [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
-         [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
-         [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", gT],
-         [/\bFBAN\/EMA\b/i, "Facebook Lite", gT],
-         [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", gT],
- ... (78 more removed lines; see GitHub link above)
+       zD = {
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
+         stepsLost: 11,
+         cameraSetsLost: 12
+       },
+       jD = 12e3,
+       tD = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L539-L570` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L81) · [Before (L539-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L539-L570)

```diff
-         this._until = 0, this._installedAt = 0
-       }
-     };
-     const IT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
- 
-     function lT(pp, op) {
-       return "string" == typeof(gp = pp) && IT.test(gp) ? pp : op();
-       var gp
-     }
- 
-     function bT(pp, op) {
-       const gp = new Error(op);
-       try {
-         Object.defineProperty(gp, "name", {
-           value: pp,
-           writable: !0,
- ... (16 more removed lines; see GitHub link above)
+         this.steps = new xD(dD, jD), this.events = new xD(eD.length, jD), this.frames = new xD(yD.length, jD), this.cameraSets = new xD(UD.h, 256), this.changes = new xD(rD.length, 256)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L573-L637` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L84-L86) · [Before (L573-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L573-L637)

```diff
- 
-     function CT(pp, op) {
-       const gp = setTimeout(pp, op);
-       return null != gp && gp.unref && (null == gp || gp.unref()), gp
-     }
- 
-     function iT(pp, op, gp) {
-       return UT.apply(this, arguments)
-     }
- 
-     function UT() {
-       return (UT = Eg((function*(pp, op, gp) {
-         let Zp;
-         try {
-           return yield Promise.race([pp, new Promise(((pp, Tp) => {
-             Zp = CT((() => {
- ... (49 more removed lines; see GitHub link above)
+     const LD = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(eD.length), this.startedClient = null, this.startedAtMs = 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L639-L649` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L88-L89) · [Before (L639-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L639-L649)

```diff
-       return gp
-     }
- 
-     function vT(pp) {
-       for (var op = 1; arguments.length > op; op++) {
-         var gp = null != arguments[op] ? arguments[op] : {};
-         op % 2 ? VT(Object(gp), !0).forEach((function(op) {
-           dT(pp, op, gp[op])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : VT(Object(gp)).forEach((function(op) {
-           Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
-         }))
+       get client() {
+         return this.startedClient
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L651-L693` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L91-L92) · [Before (L651-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L651-L693)

```diff
-       return pp
-     }
-     let ST, RT, FT, AT;
- 
-     function yT(pp) {
-       var op;
-       const gp = globalThis._posthogChunkIds,
-         Zp = globalThis._debugIds;
-       if (!gp && !Zp) return;
-       const Tp = gp ? Object.keys(gp) : [],
-         zp = Zp ? Object.keys(Zp) : [];
-       if (AT && sT(gp, Tp, RT) && sT(Zp, zp, FT)) return AT;
-       RT = gp ? vT({}, gp) : void 0, FT = Zp ? vT({}, Zp) : void 0, AT = {}, null !== (op = ST) && void 0 !== op || (ST = {});
-       const Op = (op, gp) => {
-         for (const Tp of op) {
-           const op = gp[Tp];
- ... (27 more removed lines; see GitHub link above)
+       start(DD, JD) {
+         this.startedClient = DD, this.startedAtMs = performance.now(), null !== this.rings ? this.change(GD(DD)) : JD && this.allocate()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L695-L707` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L94-L95) · [Before (L695-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L695-L707)

```diff
-       buildFromUnknown(pp) {
-         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const gp = op && op.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           Zp = this.buildCoercingContext(gp, op, 0).apply(pp),
-           Tp = this.buildParsingContext(op),
-           zp = this.parseStacktrace(Zp, Tp);
-         return {
-           $exception_list: this.convertToExceptionList(zp, gp),
-           $exception_level: "error"
-         }
+       lockGained() {
+         this.allocate(), this.change(zD.lockGained)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L709-L714` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L97-L98) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L709-L714)

```diff
-       modifyFrames(pp) {
-         var op = this;
-         return Eg((function*() {
-           for (const gp of pp) gp.stacktrace && gp.stacktrace.frames && Sg(gp.stacktrace.frames) && (gp.stacktrace.frames = yield op.applyModifiers(gp.stacktrace.frames));
-           return pp
-         }))()
+       allocate() {
+         null === this.rings && (this.rings = new BD, null !== this.startedClient && this.changeAt(this.startedAtMs, GD(this.startedClient), 1))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L716` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L100) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L716)

```diff
-       coerceFallback(pp) {
+       step(DD, JD) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L718-L723` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L102) · [Before (L718-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L718-L723)

```diff
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (op = pp.syntheticException) || void 0 === op ? void 0 : op.stack,
-           synthetic: !0
-         }
+         DD[JD + 6] !== uD.Je && (null === (FD = this.rings) || void 0 === FD || FD.steps.push(DD, JD))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L725` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L104) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L725)

```diff
-       parseStacktrace(pp, op) {
+       cameraSet(DD, JD) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L727-L738` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L106) · [Before (L727-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L727-L738)

```diff
-         let Zp, Tp;
-         if (null != pp.cause && (Zp = this.parseStacktrace(pp.cause, op)), "" != pp.stack && null != pp.stack) try {
-           Tp = this.applyChunkIds(this.stackParser(pp.stack, pp.synthetic ? op.skipFirstLines : 0), op.chunkIdMap)
-         } catch (pp) {}
-         return vT(vT({}, pp), {}, {
-           cause: Zp,
-           stack: Tp,
-           errors: null === (gp = pp.errors) || void 0 === gp ? void 0 : gp.map((pp => this.parseStacktrace(pp, op)))
-         })
-       }
-       applyChunkIds(pp, op) {
-         return pp.map((pp => (pp.filename && op && (pp.chunk_id = op[pp.filename]), pp)))
+         null === (FD = this.rings) || void 0 === FD || FD.cameraSets.push(DD, JD)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L740-L743` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L108-L112) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L740-L743)

```diff
-       applyCoercers(pp, op) {
-         for (const gp of this.coercers)
-           if (gp.match(pp)) return gp.coerce(pp, op);
-         return this.coerceFallback(op)
+       mouseMove(DD, JD) {
+         const FD = this.rings;
+         if (null === FD) return;
+         const kD = this.sample;
+         kD[0] = DD.timeStamp, kD[1] = performance.now(), kD[2] = DD.movementX, kD[3] = DD.movementY, kD[4] = JD ? 1 : 0, FD.events.push(kD)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L745-L751` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L114-L118) · [Before (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L745-L751)

```diff
-       applyModifiers(pp) {
-         var op = this;
-         return Eg((function*() {
-           let gp = pp;
-           for (const pp of op.modifiers) gp = yield pp(gp);
-           return gp
-         }))()
+       frame(DD, JD, FD, kD) {
+         const sD = this.rings;
+         if (null === sD || kD === pD.none) return;
+         const UD = this.sample;
+         UD[0] = performance.now(), UD[1] = DD, UD[2] = JD, UD[3] = FD, UD[4] = kD, sD.frames.push(UD)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L753-L785` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L120-L122) · [Before (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L753-L785)

```diff
-       convertToExceptionList(pp, op) {
-         const gp = [],
-           Zp = (pp, Tp, zp) => {
-             var Op;
-             const Dp = gp.length,
-               ap = void 0 === Tp ? vT(vT({
-                 type: "string" == typeof op.type && op.type.length > 0 ? op.type : "generic"
-               }, "boolean" == typeof op.handled ? {
-                 handled: op.handled
-               } : void 0 === op.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof op.synthetic ? op.synthetic : pp.synthetic,
-                 exception_id: Dp
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+       change(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.changeAt(performance.now(), DD, JD)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L787-L792` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L124-L128) · [Before (L787-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L787-L792)

```diff
-       buildParsingContext(pp) {
-         var op;
-         return {
-           chunkIdMap: yT(this.stackParser),
-           skipFirstLines: null !== (op = pp.skipFirstLines) && void 0 !== op ? op : 1
-         }
+       changeAt(DD, JD, FD) {
+         const kD = this.rings;
+         if (null === kD) return;
+         const sD = this.sample;
+         sD[0] = DD, sD[1] = JD, sD[2] = FD, kD.changes.push(sD)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L794-L808` → after: `L130-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L130-L133) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L794-L808)

```diff
-       getAggregateErrors(pp) {
-         try {
-           if (wg(pp)) {
-             let gp = Object.getPrototypeOf(pp);
-             for (let Zp = 0; gp && 100 > Zp; Zp++) {
-               var op;
-               const Zp = null === (op = Object.getOwnPropertyDescriptor(gp, "constructor")) || void 0 === op ? void 0 : op.value;
-               if ("function" == typeof Zp && "AggregateError" === Zp.name) {
-                 const op = pp.errors;
-                 return Sg(op) ? op : void 0
-               }
-               gp = Object.getPrototypeOf(gp)
-             }
-           }
-         } catch (pp) {}
+       dumpText() {
+         var DD, JD;
+         const FD = this.rings;
+         return [`look records (${this.startedClient}): ${tD.join(",")}`, ...null !== (DD = null === FD || void 0 === FD ? void 0 : FD.steps.lines()) && void 0 !== DD ? DD : [], `mousemove events: ${eD.join(",")}`, ...null !== (JD = null === FD || void 0 === FD ? void 0 : FD.event … [truncated]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L810-L818` → after: `L135-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L135-L138) · [Before (L810-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L810-L818)

```diff
-       buildCoercingContext(pp, op) {
-         var gp = this;
-         let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Tp = 0,
-           zp = 0,
-           Op = !1;
-         const Dp = new Set,
-           ap = [],
-           Bp = {},
+       toJson(DD, JD) {
+         var FD;
+         const sD = DD - 6e4,
+           UD = this.rings,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L821-L860` → after: `L142-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L142-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L142-L146) · [Before (L821-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L821-L860)

```diff
-             const Ip = lp(op, Zp),
-               bp = Ip.apply;
-             if (Ip.apply = op => {
-                 ap.push(pp);
-                 try {
-                   return bp(op)
-                 } finally {
-                   ap.pop()
-                 }
-               }, Zp > 4 || Zp > 0 && -1 !== ap.indexOf(pp)) return gp.coerceFallback(Ip);
-             const jp = "object" == typeof pp && null !== pp || "function" == typeof pp;
-             if (0 === Zp && Tp >= 50 || jp && Dp.has(pp)) return;
-             jp && Dp.add(pp), 0 === Zp && Tp++;
-             const qp = gp.getAggregateErrors(pp);
-             let Cp, ip;
-             Op || (Op = !!qp);
- ... (24 more removed lines; see GitHub link above)
+             const UD = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.rows(kD, sD)) && void 0 !== FD ? FD : [];
+             return {
+               columns: JD,
+               fromMs: 0 === UD.length ? null : UD[0][kD],
+               rows: UD
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L862-L877` → after: `L148-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L148-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L148-L160) · [Before (L862-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L862-L877)

```diff
-             return vT(vT({}, Cp), {}, {
-               errors: Up
-             })
-           },
-           lp = function(gp) {
-             let Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-             return vT(vT({}, op), {}, {
-               syntheticException: 0 == gp ? op.syntheticException : void 0,
-               mechanism: 0 == gp ? pp : {},
-               apply(pp) {
-                 const op = Ip(pp, gp, Zp + 1);
-                 if (!op) throw Bp;
-                 return op
-               },
-               next: pp => Ip(pp, gp + 1)
-             })
+           };
+         return {
+           version: kD.e,
+           client: null !== (FD = this.startedClient) && void 0 !== FD ? FD : "not started",
+           savedAt: (new Date).toISOString(),
+           savedAtMs: DD,
+           keptMs: 6e4,
+           page: window.location.href,
+           userAgent: navigator.userAgent,
+           devicePixelRatio: window.devicePixelRatio,
+           screen: {
+             width: window.screen.width,
+             height: window.screen.height
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L879-L889` → after: `L162-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L162-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L162-L197) · [Before (L879-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L879-L889)

```diff
-           bp = lp(Zp);
-         return vT(vT({}, bp), {}, {
-           apply: pp => {
-             var op;
-             return null !== (op = Ip(pp, Zp)) && void 0 !== op ? op : this.coerceFallback(bp)
-           }
-         })
-       }
-     };
-     const LT = /^([a-z][a-z0-9.+-]+):/i,
-       kT = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+           Xt: null !== document.pointerLockElement,
+           visibility: document.visibilityState,
+           ...JD,
+           outcomes: uD,
+           frameKinds: pD,
+           changes: zD,
+           lookSteps: xD(null === UD || void 0 === UD ? void 0 : UD.steps, tD),
+           mouseMoves: xD(null === UD || void 0 === UD ? void 0 : UD.events, eD, 1),
+           frames: xD(null === UD || void 0 === UD ? void 0 : UD.frames, yD),
+           cameraSets: xD(null === UD || void 0 === UD ? void 0 : UD.cameraSets, hD),
+           pageChanges: xD(null === UD || void 0 === UD ? void 0 : UD.changes, rD)
+         }
+       }
+       save(DD) {
+         const JD = JSON.stringify(this.toJson(performance.now(), DD));
+         (0, sD.c)(new Blob([JD], {
+ ... (20 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L892-L904` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L200) · [Before (L892-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L892-L904)

```diff
-       if (!pp || "<anonymous>" === pp) return !1;
-       const op = LT.exec(pp);
-       return !op || kT.includes(op[1].toLowerCase())
-     }
- 
-     function nT(pp, op, gp, Zp, Tp) {
-       const zp = {
-         platform: pp,
-         filename: op,
-         function: "<anonymous>" === gp ? "?" : gp,
-         in_app: MT(op)
-       };
-       return yg(Zp) || (zp.lineno = Zp), yg(Tp) || (zp.colno = Tp), zp
+       return (0, UD.A)(DD).toFixed(1)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L947` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L204) · [Before (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L947)

```diff
-       return pp.filename === op.filename && pp.function === op.function && pp.module === op.module && pp.lineno === op.lineno && pp.colno === op.colno
+       return `camera set by ${xD.get(DD[JD+1])}: heading ${`${dD(DD[JD+2])} -> ${dD(DD[JD+4])}`} deg, pitch ${`${dD(DD[JD+3])} -> ${dD(DD[JD+5])}`} deg, at ${DD[JD].toFixed(1)} ms`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L951-L978` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L210) · [Before (L951-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L951-L978)

```diff
-       for (let op = 1; 10 >= op; op++) {
-         const gp = pp.length - 2 * op;
-         if (0 > gp) break;
-         let Zp = !0;
-         for (let Tp = 0; op > Tp; Tp++)
-           if (!YT(pp[gp + Tp], pp[gp + op + Tp])) {
-             Zp = !1;
-             break
-           } if (Zp) {
-           for (let Zp = 0; op > Zp; Zp++) pp[gp + Zp] = pp[gp + op + Zp];
-           return pp.length = gp + op, {
-             start: gp,
-             length: op
-           }
-         }
-       }
- ... (12 more removed lines; see GitHub link above)
+       return Number.isFinite(DD) ? String(Math.round(10 * DD) / 10) : String(DD)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L981-L992` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L213-L214) · [Before (L981-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L981-L992)

```diff
-     function hT(pp, op) {
-       const gp = op.start + op.length;
-       let Zp = gp;
-       for (; pp.length > Zp && YT(pp[Zp], pp[Zp - op.length]);) Zp++;
-       return Zp - gp
-     }
- 
-     function tT(pp, op) {
-       const gp = op[0];
-       let Zp = pp.length - (gp ? ET(pp, gp) : 0);
-       for (const Tp of op) Zp -= hT(pp, Tp);
-       return Zp
+     function tD(DD) {
+       return Number.isFinite(DD) ? DD.toFixed(1) : String(DD)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L994-L999` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L216-L218) · [Before (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L994-L999)

```diff
- 
-     function eT(pp, op, gp) {
-       for (let Zp = 0; pp.length > Zp; Zp++) {
-         const Tp = pp[(op + Zp) % pp.length],
-           zp = pp[(gp + Zp) % pp.length];
-         if (Tp !== zp) return zp > Tp
+     class eD {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.VJD = 0, this.pastLimit = 0, this.lockSkips = 0, this.Je = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1001-L1093` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L220-L221) · [Before (L1001-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1001-L1093)

```diff
-       return !1
-     }
-     var fT = class {
-         match(pp) {
-           return this.isDOMException(pp) || this.isDOMError(pp)
-         }
-         coerce(pp, op) {
-           const gp = sg(pp.stack);
-           return {
-             type: this.getType(pp),
-             value: this.getValue(pp),
-             stack: gp ? pp.stack : void 0,
-             cause: pp.cause ? op.next(pp.cause) : void 0,
-             synthetic: !1
-           }
-         }
- ... (77 more removed lines; see GitHub link above)
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.VJD > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1095-L1103` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L223-L224) · [Before (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1095-L1103)

```diff
-       coerce(pp, op) {
-         var gp;
-         const [Zp, Tp] = this.getInfos(pp);
-         return {
-           type: null != Zp ? Zp : "Error",
-           value: null != Tp ? Tp : pp,
-           stack: null === (gp = op.syntheticException) || void 0 === gp ? void 0 : gp.stack,
-           synthetic: !0
-         }
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1105-L1109` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L226-L227) · [Before (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1105-L1109)

```diff
-       getInfos(pp) {
-         let op = "Error",
-           gp = pp;
-         const Zp = pp.match(pz);
-         return Zp && (op = Zp[1], gp = Zp[2]), [op, gp]
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1111-L1120` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L229-L230) · [Before (L1111-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1111-L1120)

```diff
-     };
-     const gz = ["fatal", "error", "warning", "log", "info", "debug"];
- 
-     function Zz(pp) {
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
-       const gp = Object.keys(pp);
-       if (gp.sort(), !gp.length) return "[object has no keys]";
-       for (let Zp = gp.length; Zp > 0; Zp--) {
-         const pp = gp.slice(0, Zp).join(", ");
-         if (op >= pp.length) return Zp === gp.length ? pp : pp.length > op ? `${pp.slice(0,op)}...` : pp
+       hasEvent() {
+         return this.VJD > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1124-L1229` → after: `L233-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L233-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L233-L300) · [Before (L1124-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1124-L1229)

```diff
-     var Tz = class {
-         match(pp) {
-           return "object" == typeof pp && null !== pp
-         }
-         coerce(pp, op) {
-           var gp, Zp;
-           const Tp = this.getErrorPropertyFromObject(pp);
-           return Tp ? op.apply(Tp) : {
-             type: this.getType(pp),
-             value: this.getValue(pp),
-             stack: null !== (gp = this.getStack(pp)) && void 0 !== gp ? gp : null === (Zp = op.syntheticException) || void 0 === Zp ? void 0 : Zp.stack,
-             level: this.isSeverityLevel(pp.level) ? pp.level : "error",
-             synthetic: !0
-           }
-         }
-         getType(pp) {
- ... (90 more removed lines; see GitHub link above)
+     class yD {
+       constructor() {
+         var DD = this;
+         this.topicOn = (0, sD.n)("look"), this.remote = (0, sD.q)(), this.tally = new eD, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(JD) {
+           let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+           if (pD.n.step(JD, FD), !DD.topicOn) return;
+           const kD = JD[FD],
+             sD = JD[FD + 1],
+             UD = JD[FD + 2],
+             xD = JD[FD + 3],
+             dD = JD[FD + 4],
+             uD = JD[FD + 5],
+             zD = JD[FD + 6],
+             eD = JD[FD + 7],
+             yD = JD[FD + 8],
+             hD = JD[FD + 9],
+ ... (52 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1231-L1236` → after: `L302-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L302-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L302-L319) · [Before (L1231-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1231-L1236)

```diff
-         getUnhandledRejectionReason(pp) {
-           try {
-             if ("reason" in pp) return pp.reason;
-             if ("detail" in pp && null != pp.detail && "object" == typeof pp.detail && "reason" in pp.detail) return pp.detail.reason
-           } catch (pp) {}
-           return pp
+       }
+       start(DD, JD) {
+         if (pD.n.start(DD, null !== document.pointerLockElement), this.takes = JD, this.topicOn) {
+           const {
+             screen: JD
+           } = window;
+           (0, sD.h)("look", `start: ${DD} client, dpr ${window.devicePixelRatio}, screen ${JD.width}x${JD.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
+         }
+         if (!this.started) {
+           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
+               capture: !0,
+               passive: !0
+             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
+             for (const DD of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(DD, this.onPointer, {
+               capture: !0,
+               passive: !0
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1258-L1259` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L322-L324) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1258-L1259)

```diff
-       setConfig(pp) {
-         this._config = bz(pp), this._trimToMaxBytes()
+       outlier(DD) {
+         const JD = this.tally;
+         JD.outliers >= 20 ? JD.suppressed++ : (JD.outliers++, (0, sD.h)("look", DD))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1261-L1296` → after: `L326-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L326-L328) · [Before (L1261-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1261-L1296)

```diff
-       add(pp) {
-         const op = function(pp) {
-           let op;
-           try {
-             op = rg(pp)
-           } catch (pp) {
-             return
-           }
-           try {
-             const pp = JSON.parse(op);
-             if (!Fg(pp)) return;
-             const gp = pp,
-               Zp = gp[az],
-               Tp = gp[Bz];
-             if (!sg(Zp) || 0 === Zp.trim().length) return;
-             if (!sg(Tp) && !Mg(Tp)) return;
- ... (20 more removed lines; see GitHub link above)
+       eventOutlier(DD) {
+         const JD = this.tally;
+         JD.eventLines >= 10 ? JD.suppressed++ : (JD.eventLines++, (0, sD.h)("look", DD))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1298-L1299` → after: `L330-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L330-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L330-L341) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1298-L1299)

```diff
-       getAttachable() {
-         return this._entries.map((pp => pp.step))
+       takeRecords() {
+         if (null === this.takes) return;
+         const DD = this.takes.look();
+         if (DD.length >= zD) {
+           this.counted(pD.b.stepsLost, DD[0]), this.counted(pD.b.droppedCopies, DD[1]);
+           for (let JD = zD; JD + pD.e <= DD.length; JD += pD.e) this.record(DD, JD)
+         }
+         const JD = this.takes.cameraSets();
+         if (JD.length >= kD.e) {
+           this.counted(pD.b.cameraSetsLost, JD[0]);
+           for (let DD = kD.e; DD + kD.h <= JD.length; DD += kD.h) pD.n.cameraSet(JD, DD), this.topicOn && (this.tally.cameraSets++, this.outlier(uD(JD, DD)))
+         }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1301-L1302` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L343-L344) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1301-L1302)

```diff
-       clear() {
-         this._entries = [], this._totalBytes = 0
+       droppedCopy() {
+         this.counted(pD.b.droppedCopies, 1)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1304-L1305` → after: `L346-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L346-L350) · [Before (L1304-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1304-L1305)

```diff
-       size() {
-         return this._entries.length
+       counted(DD, JD) {
+         if (0 === JD) return;
+         if (pD.n.change(DD, JD), !this.topicOn) return;
+         const FD = this.tally;
+         DD === pD.b.droppedCopies ? FD.dropped += JD : DD === pD.b.stepsLost ? FD.lost += JD : FD.cameraSetsLost += JD
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1307-L1311` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L352-L353) · [Before (L1307-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1307-L1311)

```diff
-       _trimToMaxBytes() {
-         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
-           const pp = this._entries.shift();
-           pp && (this._totalBytes -= pp.bytes)
-         }
+       endTake() {
+         this.takeRecords(), this.takes = null
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1334` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L359-L360) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1334)

```diff
-       return "string" == typeof pp ? pp : void 0
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return hD ??= new yD, hD.start(DD, JD), hD.record
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1549-L1631` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L365) · [Before (L1549-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1549-L1631)

```diff
-       const qp = null === bp ? lp.value : `${lp.value}?${bp.value}`;
-       qp !== zp.hash.slice(1) && (zp.hash = qp, Bp = !0);
-       const Cp = Dp ? null != bp ? bp : lp : Ip;
-       return (Bp ? lO(zp.toString()) : Zp) + (Cp.lastFieldSensitive ? "" : Tp)
-     }
- 
-     function IO(pp, op) {
-       return pp.replace(Gz, (gp => function(pp, op) {
-         const gp = function(pp) {
-           if (!pp.includes("://")) return [];
-           const op = [...pp.matchAll(Yz)].map((pp => pp.index)),
-             gp = [],
-             Zp = {
-               query: !1,
-               fragment: !1,
-               fragmentQuery: !1
- ... (67 more removed lines; see GitHub link above)
+       null === (DD = hD) || void 0 === DD || DD.endTake()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1927-L2434` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L369-L370) · [Before (L1927-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L1927-L2434)

```diff
-       return .75 + .5 * Math.random()
-     }
- 
-     function MO(pp, op, gp, Zp) {
-       const Tp = Math.min(Math.max(0, op - 1), 6),
-         zp = pp * Math.pow(2, Tp);
-       return Math.round((void 0 === Zp ? zp : Math.min(zp, Math.max(Zp, pp))) * gp)
-     }
-     var nO = class {
-       constructor(pp, op, gp, Zp, Tp) {
-         let zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
-           Op = arguments.length > 6 ? arguments[6] : void 0;
-         var Dp;
-         this._instance = pp, this._config = op, this._logger = gp, this._getContext = Zp, this._onReady = Tp, this._waitForStoragePersist = zp, this._scopeName = Op, this._flushTimer = new LO((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
-       }
-       clearQueue() {
- ... (492 more removed lines; see GitHub link above)
+       var DD;
+       null === (DD = hD) || void 0 === DD || DD.droppedCopy()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2436-L2437` → after: `L372-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L372-L374) · [Before (L2436-L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L2436-L2437)

```diff
- 
-     function fO(pp, op, gp, Zp) {
+     async function LD(DD) {
+       var JD;
+       null === (JD = hD) || void 0 === JD || JD.takeRecords();
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L2439-L2444` → after: `L376-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L376-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/316.js#L376-L381) · [Before (L2439-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/316.js#L2439-L2444)

```diff
-         capture: Tp = !1,
-         passive: zp = !0
-       } = null != Zp ? Zp : {};
-       null == pp || pp.addEventListener(op, gp, {
-         capture: Tp,
-         passive: zp
+         clientHintsRead: kD,
+         debugDeviceLines: sD
+       } = await FD.e(39).then((() => FD(9600)));
+       await kD, pD.n.save({
+         ...DD,
+         device: sD()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/317.js#L4)

```diff
-   42057: (pp, op, gp) => {
+   41765: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L6-L18` → after: `L6-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/317.js#L6-L16) · [Before (L6-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/317.js#L6-L18)

```diff
-       getBlockFaces: () => bp,
-       getIngameIconUrl: () => Cp,
-       getItemIconUrl: () => qp,
-       getItemTextureUrl: () => jp,
-       getParticleTextureUrl: () => ip
-     });
-     var Zp = gp(12454),
-       Tp = gp(42061),
-       zp = gp(12350),
-       Op = gp(5936);
-     const Dp = new Set,
-       ap = new Set;
-     let Bp = null;
+       PartyStripFigures: () => SD
+     });
+     var kD = FD(66),
+       sD = FD(6934),
+       UD = FD(38865),
+       xD = FD(41772),
+       dD = FD(41807),
+       uD = FD(6917),
+       pD = FD(41196),
+       zD = FD(41208),
+       jD = FD(6927);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L21-L24` → after: `L19-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L19-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/317.js#L19-L82) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/317.js#L21-L24)

```diff
-       Dp.has(pp) || (Dp.add(pp), ap.add(pp), Bp ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${ap.size} names`, [...ap]), ap.clear(), Bp = null
-       }), 1e3))
-     }
+       return (0, pD.d)(DD)
+     }
+     class eD {
+       constructor(DD, JD, FD) {
+         this.container = DD, this.onDone = FD, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Yj = () => {
+           this.frame++;
+           let DD = !1,
+             JD = 0;
+           if (this.keys.forEach(((FD, kD) => {
+               var sD;
+               if (void 0 !== jD.f.current().still(FD)) return;
+               JD++;
+               const UD = function(DD, JD, FD) {
+                 const kD = DD.getBoundingClientRect(),
+                   sD = kD.left + JD * kD.width / FD,
+                   UD = kD.left + (JD + 1) * kD.width / FD,
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L27-L49` → after: `L85-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L85-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/317.js#L85-L271) · [Before (L27-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/317.js#L27-L49)

```diff
-       try {
-         return (0, zp.getDefaultTexture)(pp, op).url
-       } catch {
-         return Ip(pp), null
-       }
-     }
- 
-     function bp(pp) {
-       var op, gp;
-       const zp = Tp.k[pp];
-       if (!zp || zp.itemTexture || !zp.textureInfo) return null;
-       const {
-         textureInfo: Dp,
-         texturePerSide: ap
-       } = zp, Bp = pp => {
-         return "string" === typeof(op = ap && Array.isArray(Dp) ? Dp[ap[pp]] : Dp) ? lp(op, Op.e.BLOCK) : op && "object" === typeof op && "animTextures" in op ? lp((0, Zp.l)(op), Op.e.BLOCK) : null;
- ... (7 more removed lines; see GitHub link above)
+       const [FD, sD] = (0, kD.useState)(new Map), UD = (0, kD.useRef)(DD);
+       UD.current = DD;
+       const xD = JSON.stringify(DD.map((DD => DD.name)));
+       return (0, kD.useEffect)((() => {
+         const DD = UD.current.map((DD => DD.name)).filter((DD => "" !== DD));
+         if (!JD || 0 === DD.length) return;
+         const FD = new Set,
+           kD = (DD, JD) => {
+             const kD = setTimeout((() => {
+               FD.delete(kD), JD()
+             }), DD);
+             FD.add(kD)
+           },
+           xD = DD => {
+             kD(2e4 + 2e4 * Math.random(), (() => {
+               const JD = UD.current.find((JD => JD.name === DD));
+ ... (171 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L54-L236` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/317.js#L276) · [Before (L54-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/317.js#L54-L236)

```diff
-       const gp = Tp.k[pp];
-       return lp(null !== (op = null === gp || void 0 === gp ? void 0 : gp.itemTexture) && void 0 !== op ? op : "string" === typeof(null === gp || void 0 === gp ? void 0 : gp.textureInfo) ? gp.textureInfo : pp, Op.e.ITEM)
-     }
- 
-     function qp(pp) {
-       var op, gp;
-       return Tp.k[pp] ? null !== (op = null === (gp = bp(pp)) || void 0 === gp ? void 0 : gp.top) && void 0 !== op ? op : jp(pp) : null
-     }
- 
-     function Cp(pp) {
-       return lp(pp, Op.e.ICON)
-     }
- 
-     function ip(pp) {
-       try {
-         return gp(6078)(`./${pp}.png`)
- ... (167 more removed lines; see GitHub link above)
+       return null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/318.js#L4)

```diff
-   42101: (pp, op, gp) => {
+   55410: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/318.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/318.js#L6)

```diff
-       playDocsSound: () => ap
+       PostMatchWinners: () => eD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L8-L12` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/318.js#L8-L74) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/318.js#L8-L12)

```diff
-     var Zp = gp(7501),
-       Tp = gp(12324),
-       zp = gp(1531),
-       Op = gp(12316);
-     const Dp = new Map;
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(38865),
+       dD = FD(41772),
+       uD = FD(41807),
+       pD = FD(2772),
+       zD = FD(42131),
+       jD = FD(42138),
+       tD = FD(1349);
+     const eD = (0, kD.memo)((function(DD) {
+       var JD, FD;
+       let {
+         view: sD
+       } = DD;
+       const eD = (0, pD.l)("players"),
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L14-L71` → after: `L76-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L76-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/318.js#L76-L142) · [Before (L14-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/318.js#L14-L71)

```diff
-     function ap(pp, op, gp, ap, Bp) {
-       let Ip, lp = 0;
-       if (op) Ip = new Zp.Howl({
-         src: [`${zp.clientSideServerUrls.staticUrl}/sounds/music/${pp}.mp3`],
-         html5: !0,
-         volume: gp
-       });
-       else {
-         const op = (0, Tp.u)(pp);
-         lp = op.ms / 1e3, Ip = Dp.get(pp), Ip || (Ip = new Zp.Howl({
-           src: [...op.src],
-           volume: 1
-         }), Dp.set(pp, Ip))
-       }
-       const bp = op ? Ip.play() : Ip.play(Op.e);
-       (0, Op.h)(Ip, gp, bp), ap > 0 && Ip.seek(ap, bp);
- ... (42 more removed lines; see GitHub link above)
+     function UD(DD, JD, FD) {
+       const UD = (0, kD.useRef)(null),
+         {
+           width: xD,
+           height: dD
+         } = (0, sD.e)(DD);
+       (0, kD.useEffect)((() => {
+         const FD = JD(DD.current);
+         return UD.current = FD, () => {
+           FD.close(), UD.current = null
+         }
+       }), [DD, JD]), (0, kD.useEffect)((() => {
+         xD <= 0 || dD <= 0 || UD.current.resize(xD, dD)
+       }), [xD, dD]), (0, kD.useEffect)((() => {
+         UD.current.show(FD)
+       }), [FD])
+ ... (51 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L5-L25` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L4-L8) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L5-L25)

```diff
-   44320: pp => {
-     pp.exports = function(pp) {
-       return null != pp && null != pp.constructor && "function" === typeof pp.constructor.isBuffer && pp.constructor.isBuffer(pp)
-     }
-   },
-   44300: (pp, op, gp) => {
-     var Zp = gp(44302),
-       Tp = gp(44311),
-       zp = gp(44320);
-     gp.g.__TYPEDARRAY_POOL || (gp.g.__TYPEDARRAY_POOL = {
-       UINT8: Tp([32, 0]),
-       UINT16: Tp([32, 0]),
-       UINT32: Tp([32, 0]),
-       INT8: Tp([32, 0]),
-       INT16: Tp([32, 0]),
-       INT32: Tp([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   41790: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => dD,
+       e: () => xD,
+       h: () => sD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L27-L221` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L10-L15) · [Before (L27-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L27-L221)

```diff
-     var Op = "undefined" !== typeof Uint8ClampedArray,
-       Dp = gp.g.__TYPEDARRAY_POOL;
-     Dp.UINT8C || (Dp.UINT8C = Tp([32, 0])), Dp.BUFFER || (Dp.BUFFER = Tp([32, 0]));
-     var ap = Dp.DATA,
-       Bp = Dp.BUFFER;
- 
-     function Ip(pp) {
-       if (pp) {
-         var op = pp.length || pp.byteLength,
-           gp = Zp.log2(op);
-         ap[gp].push(pp)
-       }
-     }
- 
-     function lp(pp) {
-       pp = Zp.nextPow2(pp);
- ... (179 more removed lines; see GitHub link above)
+     const kD = 1024,
+       sD = 16,
+       UD = 36e4;
+     class xD {
+       constructor(DD) {
+         this.boneCount = DD, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * DD), this.position = new Float64Array(3 * DD), this.scale = new Float64Array(3 * DD).fill(1), this.touched = new Uint8Arra … [truncated]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L223-L239` → after: `L17-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L17-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L17-L24) · [Before (L223-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L223-L239)

```diff
-       return zp
-     }
- 
-     function Bp(pp, op, gp, Zp) {
-       var Dp = pp.length,
-         Bp = op.length;
-       if (!(Dp <= 0 || Bp <= 0)) {
-         var Ip = pp[0].length >>> 1;
-         if (!(Ip <= 0)) {
-           var lp, bp = Tp.mallocDouble(2 * Ip * Dp),
-             jp = Tp.mallocInt32(Dp);
-           if ((Dp = ap(pp, Ip, bp, jp)) > 0) {
-             if (1 === Ip && Zp) zp.init(Dp), lp = zp.sweepComplete(Ip, gp, 0, Dp, bp, jp, 0, Dp, bp, jp);
-             else {
-               var qp = Tp.mallocDouble(2 * Ip * Bp),
-                 Cp = Tp.mallocInt32(Bp);
- ... (1 more removed lines; see GitHub link above)
+       clampToLimits() {
+         for (let DD = 0; DD < this.boneCount; DD++)
+           if (0 !== this.touched[DD])
+             for (let JD = 3 * DD; JD < 3 * DD + 3; JD++) {
+               const DD = this.rotation[JD],
+                 FD = this.position[JD],
+                 xD = this.scale[JD];
+               DD >= -36e4 && DD <= UD || (this.rotation[JD] = uD(DD, UD)), FD >= -1024 && FD <= kD || (this.position[JD] = uD(FD, kD)), xD >= -sD && xD <= sD || (this.scale[JD] = uD(xD, sD, 1))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L246-L280` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L27-L31) · [Before (L246-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L246-L280)

```diff
-     }
- 
-     function Ip(pp, op) {
-       Zp.push([pp, op])
-     }
-   },
-   44341: (pp, op) => {
-     var gp = "d",
-       Zp = "ax",
-       Tp = "fp",
-       zp = "es",
-       Op = "rs",
-       Dp = "re",
-       ap = "rb",
-       Bp = "bs",
-       Ip = "be",
- ... (19 more removed lines; see GitHub link above)
+       reset() {
+         for (let DD = 0; DD < this.boneCount; DD++)
+           if (0 !== this.touched[DD]) {
+             this.touched[DD] = 0;
+             for (let JD = 3 * DD; JD < 3 * DD + 3; JD++) this.rotation[JD] = 0, this.position[JD] = 0, this.scale[JD] = 1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L289-L327` → after: `L35-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L35-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L35-L49) · [Before (L289-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L289-L327)

```diff
-     op.partial = jp(!1), op.full = jp(!0)
-   },
-   44336: (pp, op, gp) => {
-     pp.exports = function(pp, op, gp, zp, Ip, sp, Jp, Lp, kp) {
-       ! function(pp, op) {
-         var gp = 8 * Tp.log2(op + 1) * (pp + 1) | 0,
-           zp = Tp.nextPow2(Vp * gp);
-         Sp.length < zp && (Zp.free(Sp), Sp = Zp.mallocInt32(zp));
-         var Op = Tp.nextPow2(vp * gp);
-         Rp.length < Op && (Zp.free(Rp), Rp = Zp.mallocDouble(Op))
-       }(pp, zp + Jp);
-       var Mp, np = 0,
-         Xp = 2 * pp;
-       Fp(np++, 0, 0, zp, 0, Jp, gp ? 16 : 0, -1 / 0, 1 / 0), gp || Fp(np++, 0, 0, Jp, 0, zp, 1, -1 / 0, 1 / 0);
-       for (; np > 0;) {
-         var mp = (np -= 1) * Vp,
- ... (23 more removed lines; see GitHub link above)
+     class dD {
+       constructor(DD) {
+         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * DD), this.position = new Float64Arra … [truncated]
+       }
+       touch(DD, JD, FD) {
+         0 === this.touched[DD] && (this.touched[DD] = 1, this.touchedBones[this.touchedCount++] = DD), this.boneWeight[DD] += JD, FD && (this.overrides[DD] = 1)
+       }
+       applyTo(DD, JD, FD) {
+         let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         for (let sD = 0; sD < this.touchedCount; sD++) {
+           const UD = this.touchedBones[sD],
+             xD = this.boneWeight[UD];
+           if (FD || 1 === this.overrides[UD]) {
+             const FD = JD * Math.min(1, xD);
+             for (let JD = 3 * UD; JD < 3 * UD + 3; JD++) DD.rotation[JD] += (this.rotation[JD] / xD - DD.rotation[JD]) * FD, DD.position[JD] += (this.position[JD] / xD - DD.position[JD]) * FD, DD.scale[JD] += (1 + this.scaleDelta[JD] / xD - DD.scale[JD]) * FD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L329-L408` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L51-L52) · [Before (L329-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L329-L408)

```diff
-             if (pp * Math.min(Np, po) < lp) {
-               if (void 0 !== (Mp = Op(pp, Wp, op, Ep, cp, Gp, tp, ep, wp, Pp, fp, Kp))) return Mp;
-               continue
-             }
-             if (pp * Np * po < bp) {
-               if (void 0 !== (Mp = ap.scanBipartite(pp, Wp, op, Ep, cp, Gp, tp, ep, wp, Pp, fp, Kp))) return Mp;
-               continue
-             }
-           }
-           var oo = qp(pp, Wp, cp, Gp, tp, ep, xp, Qp);
-           if (cp < oo)
-             if (pp * (oo - cp) < lp) {
-               if (void 0 !== (Mp = Dp(pp, Wp + 1, op, cp, oo, tp, ep, wp, Pp, fp, Kp))) return Mp
-             } else if (Wp === pp - 2) {
-             if (void 0 !== (Mp = Ep ? ap.sweepBipartite(pp, op, wp, Pp, fp, Kp, cp, oo, tp, ep) : ap.sweepBipartite(pp, op, cp, oo, tp, ep, wp, Pp, fp, Kp))) return Mp
-           } else Fp(np++, Wp + 1, cp, oo, wp, Pp, Ep, -1 / 0, 1 / 0), Fp(np++, Wp + 1, wp, Pp, cp, oo, 1 ^ Ep, -1 / 0, 1 / 0);
- ... (64 more removed lines; see GitHub link above)
+             const FD = kD && xD > 1 ? JD / xD : JD;
+             for (let JD = 3 * UD; JD < 3 * UD + 3; JD++) DD.rotation[JD] += this.rotation[JD] * FD, DD.position[JD] += this.position[JD] * FD, DD.scale[JD] *= 1 + this.scaleDelta[JD] * FD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L410` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L54) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L410)

```diff
-           if (void 0 !== (rp = Zp ? gp(Ip, dp) : gp(dp, Ip))) return rp
+           DD.touched[UD] = 1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L413-L433` → after: `L57-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L57-L61) · [Before (L413-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L413-L433)

```diff
-     }
- 
-     function yp(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp) {
-       var Ip = 2 * pp,
-         lp = Dp * Ip,
-         bp = ap[lp + op];
-       pp: for (var jp = Zp, qp = Zp * Ip; jp < Tp; ++jp, qp += Ip) {
-         var Cp = Op[jp];
-         if (Cp !== Bp) {
-           var ip = zp[qp + op],
-             Up = zp[qp + op + pp];
-           if (!(bp < ip || Up < bp)) {
-             for (var rp = op + 1; rp < pp; ++rp) {
-               ip = zp[qp + rp], Up = zp[qp + rp + pp];
-               var dp = ap[lp + rp],
-                 Vp = ap[lp + rp + pp];
- ... (5 more removed lines; see GitHub link above)
+       clear() {
+         for (let DD = 0; DD < this.touchedCount; DD++) {
+           const JD = this.touchedBones[DD];
+           this.touched[JD] = 0, this.overrides[JD] = 0, this.boneWeight[JD] = 0;
+           for (let DD = 3 * JD; DD < 3 * JD + 3; DD++) this.rotation[DD] = 0, this.position[DD] = 0, this.scaleDelta[DD] = 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L484-L493` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L67-L69) · [Before (L484-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L484-L493)

```diff
-     function zp(pp, op, gp, Zp, Tp, zp) {
-       for (var Op = 2 * pp, Dp = Op * (gp + 1) + op, ap = gp + 1; ap < Zp; ++ap, Dp += Op)
-         for (var Bp = Tp[Dp], Ip = ap, lp = Op * (ap - 1); Ip > gp && Tp[lp + op] > Bp; --Ip, lp -= Op) {
-           for (var bp = lp, jp = lp + Op, qp = 0; qp < Op; ++qp, ++bp, ++jp) {
-             var Cp = Tp[bp];
-             Tp[bp] = Tp[jp], Tp[jp] = Cp
-           }
-           var ip = zp[Ip];
-           zp[Ip] = zp[Ip - 1], zp[Ip - 1] = ip
-         }
+     function uD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       return Number.isNaN(DD) ? FD : Math.min(JD, Math.max(-JD, DD))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L496-L545` → after: `L72-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L72-L80) · [Before (L496-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L496-L545)

```diff
-   44354: pp => {
-     pp.exports = function(pp, gp) {
-       var Zp = "abcdef".split("").concat(gp),
-         Tp = [];
-       pp.indexOf("lo") >= 0 && Tp.push("lo=e[k+n]");
-       pp.indexOf("hi") >= 0 && Tp.push("hi=e[k+o]");
-       return Zp.push(op.replace("_", Tp.join()).replace("$", pp)), Function.apply(void 0, Zp)
-     };
-     var op = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
-   },
-   44332: pp => {
-     pp.exports = function(pp, Zp) {
-       Zp <= 4 * op ? gp(0, Zp - 1, pp) : Bp(0, Zp - 1, pp)
-     };
-     var op = 32;
- 
- ... (34 more removed lines; see GitHub link above)
+   41788: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => uD,
+       h: () => dD
+     });
+     var kD = FD(41799),
+       sD = FD(424),
+       UD = FD(2673),
+       xD = FD(41790);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L547-L551` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L82-L84) · [Before (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L547-L551)

```diff
-     function Dp(pp, op, gp) {
-       op *= 2;
-       var Zp = gp[pp *= 2],
-         Tp = gp[op];
-       return !(Zp < Tp) && (Zp !== Tp || gp[pp + 1] > gp[op + 1])
+     function dD(DD) {
+       if ("MJ" in DD) return cD.createAnimationScript(DD);
+       return new zD(DD).createAnimationScript()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L555-L592` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L88-L89) · [Before (L555-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L555-L592)

```diff
-       var Tp = Zp[pp *= 2];
-       return Tp < op || Tp === op && Zp[pp + 1] < gp
-     }
- 
-     function Bp(pp, Ip, lp) {
-       var bp = (Ip - pp + 1) / 6 | 0,
-         jp = pp + bp,
-         qp = Ip - bp,
-         Cp = pp + Ip >> 1,
-         ip = Cp - bp,
-         Up = Cp + bp,
-         rp = jp,
-         dp = ip,
-         Vp = Cp,
-         vp = Up,
-         Sp = qp,
- ... (22 more removed lines; see GitHub link above)
+       const UD = DD.MJ <= 0 ? 1 : JD + FD * Math.max(0, sD) / DD.MJ;
+       return DD.NJ === kD.l.LoopOnLastFrame ? UD % 1 : DD.NJ === kD.l.NoLoop && UD >= 1 ? null : Math.min(1, UD)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L594-L652` → after: `L91-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L91-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L91-L120) · [Before (L594-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L594-L652)

```diff
-   },
-   44324: (pp, op, gp) => {
-     pp.exports = {
-       init: function(pp) {
-         var op = Tp.nextPow2(pp);
-         ap.length < op && (Zp.free(ap), ap = Zp.mallocInt32(op));
-         Bp.length < op && (Zp.free(Bp), Bp = Zp.mallocInt32(op));
-         Ip.length < op && (Zp.free(Ip), Ip = Zp.mallocInt32(op));
-         lp.length < op && (Zp.free(lp), lp = Zp.mallocInt32(op));
-         bp.length < op && (Zp.free(bp), bp = Zp.mallocInt32(op));
-         jp.length < op && (Zp.free(jp), jp = Zp.mallocInt32(op));
-         var gp = 8 * op;
-         qp.length < gp && (Zp.free(qp), qp = Zp.mallocDouble(gp))
-       },
-       sweepBipartite: function(pp, op, gp, Zp, Tp, Dp, bp, jp, Up, rp) {
-         for (var dp = 0, Vp = 2 * pp, vp = pp - 1, Sp = Vp - 1, Rp = gp; Rp < Zp; ++Rp) {
- ... (43 more removed lines; see GitHub link above)
+     class pD {
+       createAnimationScript(DD) {
+         const {
+           MJ: JD,
+           loop: FD,
+           aJ: kD
+         } = DD;
+         return {
+           MJ: Math.round(JD),
+           NJ: this.createLoopMode(null !== FD && void 0 !== FD && FD),
+           aJ: this.createNodeSkeletonAnimationScript(null !== kD && void 0 !== kD ? kD : null)
+         }
+       }
+       createLoopMode(DD) {
+         switch (DD) {
+           case !1:
+ ... (14 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L654-L678` → after: `L122-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L122-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L122-L141) · [Before (L654-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L654-L678)

```diff
-         var Jp = Vp >>> 1;
-         zp(qp, Jp);
-         var Lp = 0,
-           kp = 0,
-           Mp = 0;
-         for (Fp = 0; Fp < Jp; ++Fp) {
-           var np = 0 | qp[2 * Fp + 1],
-             Xp = 1 & np;
-           if (Fp < Jp - 1 && np >> 1 === qp[2 * Fp + 3] >> 1 && (Xp = 2, Fp += 1), np < 0) {
-             for (var mp = -(np >> 1) - 1, Wp = 0; Wp < Mp; ++Wp) {
-               if (void 0 !== (cp = op(bp[Wp], mp))) return cp
-             }
-             if (0 !== Xp)
-               for (Wp = 0; Wp < Lp; ++Wp) {
-                 if (void 0 !== (cp = op(ap[Wp], mp))) return cp
-               }
- ... (9 more removed lines; see GitHub link above)
+         return JD
+       }
+       createNodeAnimationScript(DD) {
+         const {
+           timeline: JD
+         } = DD, FD = JD.filter((DD => Number.isFinite(DD.timeFraction)));
+         return FD.sort(((DD, JD) => DD.timeFraction - JD.timeFraction)), {
+           rotation: this.createTimelineFromKeyframes(FD, "rotation", eD),
+           position: this.createTimelineFromKeyframes(FD, "position", hD),
+           scale: this.createTimelineFromKeyframes(FD, "scale", hD, GD)
+         }
+       }
+       createTimelineFromKeyframes(DD, JD, FD) {
+         let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD => DD;
+         const sD = [];
+         for (const pD of DD) {
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L681-L736` → after: `L144-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L144-L154) · [Before (L681-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L681-L736)

```diff
-       },
-       scanBipartite: function(pp, op, gp, Zp, Tp, Dp, Ip, lp, bp, jp, Up, rp) {
-         var dp = 0,
-           Vp = 2 * pp,
-           vp = op,
-           Sp = op + pp,
-           Rp = 1,
-           Fp = 1;
-         Zp ? Fp = Op : Rp = Op;
-         for (var Ap = Tp; Ap < Dp; ++Ap) {
-           var yp = Ap + Rp,
-             sp = Vp * Ap;
-           qp[dp++] = Ip[sp + vp], qp[dp++] = -yp, qp[dp++] = Ip[sp + Sp], qp[dp++] = yp
-         }
-         for (Ap = bp; Ap < jp; ++Ap) {
-           yp = Ap + Fp;
- ... (40 more removed lines; see GitHub link above)
+         const UD = [];
+         for (let pD = 0; pD < sD.length; pD++) {
+           var xD, dD, uD;
+           const DD = sD[pD],
+             JD = null !== (xD = sD[pD - 1]) && void 0 !== xD ? xD : DD,
+             kD = null !== (dD = sD[pD + 1]) && void 0 !== dD ? dD : DD,
+             zD = null !== (uD = sD[pD + 2]) && void 0 !== uD ? uD : kD;
+           UD.push({
+             ...DD,
+             ...FD(JD.post, JD.timeFraction, DD.post, DD.timeFraction, kD.pre, kD.timeFraction, zD.pre, zD.timeFraction)
+           })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L738-L769` → after: `L156-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L156-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L156-L170) · [Before (L738-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L738-L769)

```diff
-         var Rp = Cp >>> 1;
-         zp(qp, Rp);
-         var Fp = 0;
-         for (dp = 0; dp < Rp; ++dp) {
-           var Ap = 0 | qp[2 * dp + 1];
-           if (Ap < 0) {
-             if ((Vp = -Ap) >= Op) ap[Fp++] = Vp - Op;
-             else {
-               var yp = jp[Vp -= 1],
-                 sp = ip * Vp,
-                 Jp = bp[sp + op + 1],
-                 Lp = bp[sp + op + 1 + pp];
-               pp: for (var kp = 0; kp < Fp; ++kp) {
-                 var Mp = ap[kp],
-                   np = Bp[Mp];
-                 if (np === yp) break;
- ... (16 more removed lines; see GitHub link above)
+         return UD
+       }
+       createAnimationFrameWithoutPrecomputes(DD, JD, FD) {
+         let kD, sD, UD = null;
+         var xD;
+         if ("object" === typeof JD && "point" in JD) UD = null !== (xD = JD.oJ) && void 0 !== xD ? xD : null, kD = JD.point, sD = JD.point;
+         else if ("object" === typeof JD && "pre" in JD) {
+           var dD;
+           UD = null !== (dD = JD.oJ) && void 0 !== dD ? dD : null, kD = JD.pre, sD = JD.post
+         } else kD = JD, sD = JD;
+         return {
+           timeFraction: DD,
+           oJ: this.createLerpMode(UD),
+           pre: FD(kD),
+           post: FD(sD)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L772-L817` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L173-L174) · [Before (L772-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L772-L817)

```diff
-     };
-     var Zp = gp(44300),
-       Tp = gp(44302),
-       zp = gp(44332),
-       Op = 1 << 28,
-       Dp = 1024,
-       ap = Zp.mallocInt32(Dp),
-       Bp = Zp.mallocInt32(Dp),
-       Ip = Zp.mallocInt32(Dp),
-       lp = Zp.mallocInt32(Dp),
-       bp = Zp.mallocInt32(Dp),
-       jp = Zp.mallocInt32(Dp),
-       qp = Zp.mallocDouble(8192);
- 
-     function Cp(pp, op, gp, Zp) {
-       var Tp = op[Zp],
- ... (30 more removed lines; see GitHub link above)
+       createLerpMode(DD) {
+         return null === DD ? kD.i.Linear : pD.LERP_MODE_SCHEMA_MAPPING[DD]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L821-L962` → after: `L177-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L177-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L177-L213) · [Before (L821-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L821-L962)

```diff
-   },
-   44257: (pp, op, gp) => {
-     pp.exports = function() {
-       var pp = this;
-       this.components = {}, this.comps = this.components;
-       var op = this.components,
-         gp = 1,
-         Tp = {},
-         zp = [],
-         Op = [],
-         Dp = {
-           timeout: !1,
-           removals: [],
-           multiComps: []
-         };
- 
- ... (126 more removed lines; see GitHub link above)
+     pD.LERP_MODE_SCHEMA_MAPPING = {
+       linear: kD.i.Linear,
+       "catmull-rom-spline": kD.i.CatmullRomSpline
+     };
+     class zD {
+       constructor(DD) {
+         this.animationSchema = DD
+       }
+       createAnimationScript() {
+         const {
+           animation_length: DD,
+           loop: JD,
+           bones: FD
+         } = this.animationSchema;
+         return {
+           MJ: Math.round(1e3 * DD),
+ ... (21 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L965-L971` → after: `L216-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L216-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L216-L263) · [Before (L965-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L965-L971)

```diff
-       }, this.render = function(gp) {
-         lp();
-         for (var Zp = 0; Zp < Op.length; Zp++) {
-           var zp = Op[Zp],
-             Dp = op[zp],
-             ap = Tp[zp];
-           Dp.dJ(gp, ap.list), lp()
+       }
+       createNodeAnimationScript(DD) {
+         const {
+           rotation: JD,
+           position: FD,
+           scale: kD
+         } = DD;
+         return {
+           rotation: this.createAnimationTimeline(null !== JD && void 0 !== JD ? JD : null, LD, eD, !0),
+           position: this.createAnimationTimeline(null !== FD && void 0 !== FD ? FD : null, fD, hD, !1),
+           scale: this.createAnimationTimeline(null !== kD && void 0 !== kD ? kD : null, rD, hD, !1)
+         }
+       }
+       createAnimationTimeline(DD, JD, FD, kD) {
+         if (null === DD) return [];
+         (Array.isArray(DD) || "number" === typeof DD) && (DD = {
+ ... (32 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1021-L1024` → after: `L267-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L267-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L267-L280) · [Before (L1021-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1021-L1024)

```diff
-       flush() {
-         for (var pp = 0; pp < this._pendingRemovals.length; pp++) {
-           var gp = this._pendingRemovals[pp];
-           null === this.hash[gp] && op(this, gp)
+       createAnimationFrameWithoutPrecomputes(DD, JD, FD) {
+         let kD, sD, UD = null;
+         if ("object" === typeof JD && "post" in JD) {
+           var xD;
+           UD = null !== (xD = JD.lerp_mode) && void 0 !== xD ? xD : null, sD = FD(JD.post), kD = void 0 !== JD.pre ? FD(JD.pre) : sD
+         } else {
+           const DD = FD(JD);
+           sD = DD, kD = DD
+         }
+         return {
+           timeFraction: DD,
+           oJ: this.createLerpMode(UD),
+           pre: kD,
+           post: sD
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1028-L1099` → after: `L283-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L283-L285) · [Before (L1028-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1028-L1099)

```diff
-     }
-   },
-   44199: pp => {
-     pp.exports = function(pp) {
-       for (var op = new Array(pp), gp = 0; gp < pp; ++gp) op[gp] = gp;
-       return op
-     }
-   },
-   44201: pp => {
-     function op(pp) {
-       return !!pp.constructor && "function" === typeof pp.constructor.isBuffer && pp.constructor.isBuffer(pp)
-     }
-     pp.exports = function(pp) {
-       return null != pp && (op(pp) || function(pp) {
-         return "function" === typeof pp.readFloatLE && "function" === typeof pp.slice && op(pp.slice(0, 0))
-       }(pp) || !!pp._isBuffer)
- ... (56 more removed lines; see GitHub link above)
+       createLerpMode(DD) {
+         return null === DD ? kD.i.Linear : zD.LERP_MODE_SCHEMA_MAPPING[DD]
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1103-L1107` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L289) · [Before (L1103-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1103-L1107)

```diff
-       var op = !1;
-       if (null != pp && "function" != typeof pp.toString) try {
-         op = !!(pp + "")
-       } catch (gp) {}
-       return op
+       return Number.isFinite(DD.timeFraction) && tD(DD.pre) && tD(DD.post)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1111-L1115` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L293) · [Before (L1111-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1111-L1115)

```diff
-       var op = -1,
-         gp = Array(pp.size);
-       return pp.forEach((function(pp, Zp) {
-         gp[++op] = [Zp, pp]
-       })), gp
+       return Number.isFinite(DD[0]) && Number.isFinite(DD[1]) && Number.isFinite(DD[2])
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1118-L1120` → after: `L296-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L296-L304) · [Before (L1118-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1118-L1120)

```diff
-     function hp(pp, op) {
-       return function(gp) {
-         return pp(op(gp))
+     function eD(DD, JD, FD, kD, sD, UD, xD, dD) {
+       const uD = UD - JD,
+         pD = UD - kD,
+         zD = dD - kD,
+         jD = [null, null, null];
+       for (let tD = 0; tD < jD.length; tD++) jD[tD] = yD(DD[tD], FD[tD], sD[tD], xD[tD], uD, zD);
+       return {
+         gJ: pD,
+         vJ: jD
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1124-L1172` → after: `L308-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L308-L312) · [Before (L1124-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1124-L1172)

```diff
-     function tp(pp) {
-       var op = -1,
-         gp = Array(pp.size);
-       return pp.forEach((function(pp) {
-         gp[++op] = pp
-       })), gp
-     }
-     var ep = Array.prototype,
-       fp = Function.prototype,
-       Kp = Object.prototype,
-       Np = cp["__core-js_shared__"],
-       po = function() {
-         var pp = /[^.]+$/.exec(Np && Np.keys && Np.keys.IE_PROTO || "");
-         return pp ? "Symbol(src)_1." + pp : ""
-       }(),
-       oo = fp.toString,
- ... (33 more removed lines; see GitHub link above)
+     function yD(DD, JD, FD, kD, UD, xD) {
+       return {
+         lJ: sD.d.computeShortestRotation(DD, FD) / UD,
+         OJ: sD.d.computeShortestRotation(JD, kD) / xD,
+         delta: sD.d.computeShortestRotation(JD, FD)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1176-L1181` → after: `L316-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L316-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L316-L328) · [Before (L1176-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1176-L1181)

```diff
-     function Mo(pp) {
-       var op = -1,
-         gp = pp ? pp.length : 0;
-       for (this.clear(); ++op < gp;) {
-         var Zp = pp[op];
-         this.set(Zp[0], Zp[1])
+     function hD(DD, JD, FD, kD, sD, UD, xD, dD) {
+       const uD = UD - JD,
+         pD = UD - kD,
+         zD = dD - kD,
+         jD = [null, null, null];
+       for (let tD = 0; tD < jD.length; tD++) jD[tD] = {
+         lJ: (sD[tD] - DD[tD]) / uD,
+         OJ: (xD[tD] - FD[tD]) / zD,
+         delta: sD[tD] - FD[tD]
+       };
+       return {
+         gJ: pD,
+         vJ: jD
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1186-L1191` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L333) · [Before (L1186-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1186-L1191)

```diff
-       var op = -1,
-         gp = pp ? pp.length : 0;
-       for (this.clear(); ++op < gp;) {
-         var Zp = pp[op];
-         this.set(Zp[0], Zp[1])
-       }
+       return GD("number" === typeof DD ? [DD, DD, DD] : DD)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1195-L1212` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L337) · [Before (L1195-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1195-L1212)

```diff
-       this.__data__ = new Mo(pp)
-     }
- 
-     function mo(pp, op) {
-       var gp = fo(pp) || function(pp) {
-           return function(pp) {
-             return function(pp) {
-               return !!pp && "object" == typeof pp
-             }(pp) && Ko(pp)
-           }(pp) && go.call(pp, "callee") && (!Io.call(pp, "callee") || Zo.call(pp) == zp)
-         }(pp) ? function(pp, op) {
-           for (var gp = -1, Zp = Array(pp); ++gp < pp;) Zp[gp] = op(gp);
-           return Zp
-         }(pp.length, String) : [],
-         Zp = gp.length,
-         Tp = !!Zp;
- ... (2 more removed lines; see GitHub link above)
+       return [BD(DD[0]), BD(DD[1]), BD(DD[2])]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1215-L1331` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L340-L341) · [Before (L1215-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1215-L1331)

```diff
-     function Wo(pp, op, gp) {
-       var Zp = pp[op];
-       go.call(pp, op) && eo(Zp, gp) && (void 0 !== gp || op in pp) || (pp[op] = gp)
-     }
- 
-     function co(pp, op) {
-       for (var gp = pp.length; gp--;)
-         if (eo(pp[gp][0], op)) return gp;
-       return -1
-     }
- 
-     function Go(pp, op, gp, Zp, Tp, jp, rp) {
-       var Mp;
-       if (Zp && (Mp = jp ? Zp(pp, Tp, jp, rp) : Zp(pp)), void 0 !== Mp) return Mp;
-       if (!og(pp)) return pp;
-       var np = fo(pp);
- ... (101 more removed lines; see GitHub link above)
+     function BD(DD) {
+       return Number.isFinite(DD) ? Math.min(xD.h, Math.max(-xD.h, DD)) : DD
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1335-L1336` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L345-L346) · [Before (L1335-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1335-L1336)

```diff
-       return !(!og(pp) || (op = pp, po && po in op)) && (pg(pp) || Qp(pp) ? To : Mp).test(to(pp));
-       var op
+       const [JD, FD, kD] = DD, xD = -(0, UD.n)(JD), dD = -(0, UD.n)(FD), uD = (0, UD.n)(kD), pD = sD.d.quaternionFromEulerZYX(xD, dD, uD);
+       return sD.d.eulerYXZFromQuaternion(pD)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1340-L1341` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L355) · [Before (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1340-L1341)

```diff
-       var op = new pp.constructor(pp.byteLength);
-       return new Do(op).set(new Do(pp)), op
+       return [-DD[0] * SD, DD[1] * SD, DD[2] * SD]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1344-L1351` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L358-L360) · [Before (L1344-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1344-L1351)

```diff
-     function Ho(pp, op, gp, Zp) {
-       gp || (gp = {});
-       for (var Tp = -1, zp = op.length; ++Tp < zp;) {
-         var Op = op[Tp],
-           Dp = Zp ? Zp(gp[Op], pp[Op], Op, gp, pp) : void 0;
-         Wo(gp, Op, void 0 === Dp ? pp[Op] : Dp)
-       }
-       return gp
+     function nD(DD) {
+       const [JD, FD, kD] = DD;
+       return [JD >= 0 ? Math.PI - JD : -Math.PI - JD, qD(FD + Math.PI), qD(kD + Math.PI)]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1354-L1359` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L363-L364) · [Before (L1354-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1354-L1359)

```diff
-     function uo(pp, op) {
-       var gp = pp.__data__;
-       return function(pp) {
-         var op = typeof pp;
-         return "string" == op || "number" == op || "symbol" == op || "boolean" == op ? "__proto__" !== pp : null === pp
-       }(op) ? gp["string" == typeof op ? "string" : "hash"] : gp.map
+     function qD(DD) {
+       return sD.d.mod(DD + Math.PI, 2 * Math.PI) - Math.PI
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1363-L1767` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L368) · [Before (L1363-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1363-L1767)

```diff
-       var gp = function(pp, op) {
-         return null == pp ? void 0 : pp[op]
-       }(pp, op);
-       return wo(gp) ? gp : void 0
-     }
-     ko.prototype.clear = function() {
-       this.__data__ = So ? So(null) : {}
-     }, ko.prototype.delete = function(pp) {
-       return this.has(pp) && delete this.__data__[pp]
-     }, ko.prototype.get = function(pp) {
-       var op = this.__data__;
-       if (So) {
-         var gp = op[pp];
-         return gp === Zp ? void 0 : gp
-       }
-       return go.call(op, pp) ? op[pp] : void 0
- ... (389 more removed lines; see GitHub link above)
+       return Math.abs(sD.d.computeShortestRotation(DD[0], JD[0])) + Math.abs(sD.d.computeShortestRotation(DD[1], JD[1])) + Math.abs(sD.d.computeShortestRotation(DD[2], JD[2]))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1770` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L372) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1770)

```diff
-   43557: (pp, op, gp) => {
+   41799: (DD, JD, FD) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1772-L1778` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L374-L377) · [Before (L1772-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1772-L1778)

```diff
-       c: () => Cp,
-       g: () => bp,
-       j: () => jp,
-       n: () => ap,
-       o: () => lp,
-       s: () => Ip,
-       v: () => Bp
+       e: () => xD,
+       f: () => UD,
+       i: () => kD,
+       l: () => sD
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1780-L4814` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/319.js#L379-L390) · [Before (L1780-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/319.js#L1780-L4814)

```diff
-     var Zp = gp(42311),
-       Tp = gp(42390),
-       zp = gp(42337);
-     class Op {
-       constructor(pp, op, gp) {
-         this.name = pp, this.from = op, this.to = gp
-       }
-       clone() {
-         return new Op(this.name, this.from, this.to)
-       }
-     }
-     var Dp = gp(42376);
-     const ap = Object.freeze(new Zp.d(0, 0, 0, 0)),
-       Bp = Object.freeze(Zp.r.Zero()),
-       Ip = Object.freeze(Zp.n.Zero()),
-       lp = Object.freeze(Dp.b.Zero()),
- ... (3019 more removed lines; see GitHub link above)
+     let kD = function(DD) {
+         return DD[DD.Linear = 0] = "Linear", DD[DD.CatmullRomSpline = 1] = "CatmullRomSpline", DD
+       }({}),
+       sD = function(DD) {
+         return DD[DD.NoLoop = 0] = "NoLoop", DD[DD.LoopOnLastFrame = 1] = "LoopOnLastFrame", DD[DD.HoldOnLastFrame = 2] = "HoldOnLastFrame", DD
+       }({}),
+       UD = function(DD) {
+         return DD[DD.Movement = 0] = "Movement", DD[DD.Action = 1] = "Action", DD[DD.Emote = 2] = "Emote", DD[DD.Custom = 3] = "Custom", DD
+       }({}),
+       xD = function(DD) {
+         return DD[DD.Start = 0] = "Start", DD[DD.Stop = 1] = "Stop", DD
+       }({})
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L29452` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L24) · [Before (L4-L29452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L29452)

```diff
-   42482: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Dp,
-       e: () => Cp,
-       g: () => Bp,
-       i: () => ap
-     });
-     var Zp = gp(42242),
-       Tp = gp(42162),
-       zp = gp(42417),
-       Op = gp(42289);
-     class Dp {
-       get Kx() {
-         return this._isDisposed
-       }
-       constructor(pp, op, gp) {
- ... (29433 more removed lines; see GitHub link above)
+   41824: (DD, JD, FD) => {
+     FD.d(JD, {
+       settleGuestBackupConflict: () => eD
+     });
+     var kD = FD(1158),
+       sD = FD(2649),
+       UD = FD(1585),
+       xD = FD(2273),
+       dD = FD(18),
+       uD = FD(2994),
+       pD = FD(1455),
+       zD = FD(1092),
+       jD = FD(1393),
+       tD = FD(3007);
+     async function eD() {
+       try {
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L30027` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/320.js#L27-L32) · [Before (L30027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/320.js#L30027)

```diff
-           this.NK.notifyObservers(this)
+           kD = await (0, jD.postJsonWithMetricsCookiesAndJsonResponse)(`${pD.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
+             token: FD.backup.token,
+             unread: FD.unread
+           }, {
+             retries: 2
+           }, JD.getMetricsCookies())
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L30029` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/320.js#L34) · [Before (L30029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/320.js#L30029)

```diff
-           Zg.c.Error("An error occurred while calling onDisposeObservable!", Tp)
+           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", DD), void hD("held", FD)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L30031-L30048` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/320.js#L36-L39) · [Before (L30031-L30048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/320.js#L30031-L30048)

```diff
-         this.detachControl();
-         const op = this._engine.getInputElement?.();
-         if (op)
-           for (let zp = 0; zp < this.cameras.length; zp++) this.cameras[zp].detachControl();
-         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (pp => pp.dispose(!0))), this._disp … [truncated]
-         const gp = this.cameras;
-         this._disposeList(gp), this._disposeList(this.gJ), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
-         let Zp = this._engine.scenes.indexOf(this);
-         if (Zp > -1 && this._engine.scenes.splice(Zp, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, ip.e)(), Vp.c._LastCreatedScene === this) {
-           Vp.c._LastCreatedScene = null;
-           let pp = Vp.c.Instances.length - 1;
-           for (; pp >= 0;) {
-             const op = Vp.c.Instances[pp];
-             if (op.scenes.length > 0) {
-               Vp.c._LastCreatedScene = op.scenes[this._engine.scenes.length - 1];
-               break
- ... (2 more removed lines; see GitHub link above)
+         await async function(DD, JD) {
+           if ("reason" in JD) {
+             var FD;
+             return "hasProgress" === JD.reason && (null === (FD = zD.e.heldConflict()) || void 0 === FD ? void 0 : FD.pageAccountId) !== DD.pageAccountId ? void hD("held", DD) : (await zD.e.settle(), void hD("hasProgress" === JD.reason ? "ej" : JD.reason, DD))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L30050-L30386` → after: `L41-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L41-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/320.js#L41-L56) · [Before (L30050-L30386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/320.js#L30050-L30386)

```diff
-         }
-         Zp = this._engine._virtualScenes.indexOf(this), Zp > -1 && this._engine._virtualScenes.splice(Zp, 1), this._engine.wipeCaches(!0), this.NK.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
-       }
-       _disposeList(pp, op) {
-         const gp = pp.slice(0);
-         op = op ?? (pp => pp.dispose());
-         for (const Zp of gp) op(Zp);
-         pp.length = 0
-       }
-       get Kx() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let pp = 0; pp < this.meshes.length; pp++) {
-           const op = this.meshes[pp].geometry;
-           op && op.clearCachedData()
- ... (321 more removed lines; see GitHub link above)
+           if (!yD(await jD.userContextManager.getCurrentUserContext(), DD)) return void hD("held", DD);
+           const {
+             backup: kD
+           } = DD;
+           hD("yielded", DD);
+           const {
+             gameAccountReleased: sD
+           } = JD, UD = await (0, tD.g)(kD, {
+             leftKeepsGameAccount: !sD,
+             gameAccountReleased: sD
+           });
+           if (UD !== kD.accountId) return void console.error(`The app's guest backup gave the device ${kD.accountId}, but it signed in as ${UD}`);
+           (0, uD.g)(await jD.userContextManager.getCurrentUserContext(), "welcomeBack")
+         }(FD, kD)
+       } catch (DD) {
+         console.error("Failed to settle the app's guest backup's conflict:", DD)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L30398-L30401` → after: `L60-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L60-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/320.js#L60-L65) · [Before (L30398-L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/320.js#L30398-L30401)

```diff
-     function zp(pp, op, gp, Zp) {
-       if ("a" === gp && !Zp) throw new TypeError("Private accessor was defined without a getter");
-       if ("function" === typeof op ? pp !== op || !Zp : !op.has(pp)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === gp ? Zp : "a" === gp ? Zp.call(pp) : Zp ? Zp.value : op.get(pp)
+     function yD(DD, JD) {
+       let {
+         whamm: FD,
+         type: UD
+       } = DD;
+       return FD === JD.pageAccountId && null !== UD && (UD === kD.b.ANONYMOUS || (0, sD.c)(UD)) && !(0, dD.i)(dD.e.get("gameState"))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L30404-L30408` → after: `L68-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/320.js#L68-L79) · [Before (L30404-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/320.js#L30404-L30408)

```diff
-     function Op(pp, op, gp, Zp, Tp) {
-       if ("m" === Zp) throw new TypeError("Private method is not writable");
-       if ("a" === Zp && !Tp) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof op ? pp !== op || !Tp : !op.has(pp)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === Zp ? Tp.call(pp, gp) : Tp ? Tp.value = gp : op.set(pp, gp), gp
+     function hD(DD, JD) {
+       let {
+         unread: FD,
+         pageAccountId: kD,
+         backup: sD
+       } = JD;
+       (0, UD.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: DD,
+         unread: FD ? "1" : "0",
+         page: kD,
+         backup: sD.accountId
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/321.js#L4-L6)

```diff
-   42560: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => yp
+   43968: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       reportShaderPackCouldntRun: () => jD,
+       reportShaderPackFailedInGame: () => tD,
+       reportShaderPackSession: () => eD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L8-L557` → after: `L10-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/321.js#L10-L29) · [Before (L8-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/321.js#L8-L557)

```diff
-     var Zp = gp(42356),
-       Tp = gp(42358),
-       zp = gp(42311),
-       Op = gp(42569),
-       Dp = gp(42617),
-       ap = gp(42521),
-       Bp = gp(42436);
-     let Ip = (() => {
-       var pp;
-       let op, gp, Op, Dp, Ip, lp, bp, jp, qp, Cp, ip, Up = [],
-         rp = [],
-         dp = [],
-         Vp = [],
-         vp = [],
-         Sp = [],
-         Rp = [],
- ... (534 more removed lines; see GitHub link above)
+     var kD = FD(708),
+       sD = FD(861),
+       UD = FD(1915),
+       xD = FD(2522),
+       dD = FD(1927),
+       uD = FD(41849),
+       pD = FD(1186),
+       zD = FD(5551);
+ 
+     function jD(DD) {
+       (0, xD.reportClientError)("matchmake_failed", DD, kD.g[kD.g.SHADER_PACK])
+     }
+ 
+     function tD() {
+       jD("shaderPack:failedToCompile"), zD.shaderPackPage.loadActivePreset().then((async DD => {
+         if (null !== DD && void 0 !== DD && DD.presetCopy) {
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L559-L678` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/321.js#L31-L35) · [Before (L559-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/321.js#L559-L678)

```diff
-       }, (() => {
-         const zp = "function" === typeof Symbol && Symbol.metadata ? Object.create(jp[Symbol.metadata] ?? null) : void 0;
-         op = [(0, Tp.J)()], gp = [(0, Tp.J)()], Op = [(0, Tp.J)()], Dp = [(0, Tp.J)()], ap = [(0, Tp.J)()], Bp = [(0, Tp.J)()], Ip = [(0, Tp.J)()], lp = [(0, Tp.J)()], bp = [(0, Tp.J)()], (0, Zp.j)(pp, null, op, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: pp => "wheelXMoveRelative" in pp,
-             set: (pp, op) => {
-               pp.wheelXMoveRelative = op
-             }
-           },
-           metadata: zp
-         }, null, qp), (0, Zp.j)(pp, null, gp, {
-           kind: "setter",
- ... (104 more removed lines; see GitHub link above)
+       })).catch((DD => {
+         console.error("Failed to turn off the shader pack preset", DD)
+       }))
+     }
+     async function eD(DD, JD) {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L680-L1033` → after: `L37-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/321.js#L37-L46) · [Before (L680-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/321.js#L680-L1033)

```diff
-       let op, gp, Op = [],
-         Dp = [],
-         ap = [],
-         Ip = [];
-       return pp = class {
-         constructor() {
-           let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           this.allowMouse = pp, this.touchAngularSensibility = (0, Zp.n)(this, Op, 2e5), this.touchMoveSensibility = ((0, Zp.n)(this, Dp), (0, Zp.n)(this, ap, 250)), this.singleFingerRotate = ((0, Zp.n)(this, Ip), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
-         }
-         attachControl(pp) {
-           pp = Bp.f.BackCompatCameraNoPreventDefault(arguments);
-           let op = null;
-           if (void 0 === this._pointerInput && (this._onLostFocus = () => {
-               this._offsetX = null, this._offsetY = null
-             }, this._pointerInput = gp => {
-               const Zp = gp.event,
- ... (338 more removed lines; see GitHub link above)
+       const kD = null === (FD = await zD.shaderPackPage.preload()) || void 0 === FD ? void 0 : FD.listing,
+         xD = (0, uD.e)();
+       kD && null !== xD && await dD.b.reportShaderPackSession(DD, {
+         packId: kD.packId,
+         sourceHash: kD.sourceHash,
+         game: (0, UD.e)(JD, sD.D, "other"),
+         playSessionId: xD,
+         visitSessionId: (0, pD.getVisitSessionId)()
+       })
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1035` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/321.js#L48) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/321.js#L1035)

```diff
-   42798: (pp, op, gp) => {
+   41849: (DD, JD, FD) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1038` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/321.js#L51-L53) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/321.js#L1038)

```diff
-       h: () => Fp
+       i: () => zD,
+       j: () => eD,
+       m: () => jD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1040-L1052` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/321.js#L55-L58) · [Before (L1040-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/321.js#L1040-L1052)

```diff
-     var Zp = gp(42390),
-       Tp = gp(42482),
-       zp = gp(42751),
-       Op = gp(42806),
-       Dp = gp(42649),
-       ap = gp(42378),
-       Bp = gp(42432),
-       Ip = gp(42311),
-       lp = gp(42714),
-       bp = gp(42711),
-       jp = gp(42701),
-       qp = gp(42697),
-       Cp = gp(42719);
+     var kD = FD(424),
+       sD = FD(1098),
+       UD = FD(1194),
+       xD = FD(27);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1054-L1570` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/321.js#L60-L69) · [Before (L1054-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/321.js#L1054-L1570)

```diff
-       effect: null,
-       subMesh: null
-     };
-     class Up extends bp.d {
-       constructor(pp, op, gp) {
-         let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-         super(pp, op, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this. … [truncated]
-           needAlphaBlending: !1,
-           needAlphaTesting: !1,
-           attributes: ["position", "normal", "uv"],
-           uniforms: ["worldViewProjection"],
-           uniformBuffers: [],
-           samplers: [],
-           externalTextures: [],
-           samplerObjects: [],
-           storageBuffers: [],
- ... (501 more removed lines; see GitHub link above)
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       uD = "playSessionGameNameWithVariation",
+       pD = "wasMatchmakePlayer";
+ 
+     function zD() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l;
+       (0, UD.h)(DD, dD)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1572-L1579` → after: `L71-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/321.js#L71-L73) · [Before (L1572-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/321.js#L1572-L1579)

```diff
-     vp.ForceGLSL = !1;
-     class Sp extends Op.e {
-       constructor(pp, op) {
-         super(pp, op), this.intersectionThreshold = op.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
-       }
+ 
+     function jD() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).setItem(pD, !0)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1584-L1585` → after: `L77-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L77-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/321.js#L77-L102) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/321.js#L1584-L1585)

```diff
-       Rp || (Rp = !0, zp.c._LinesMeshParser = (pp, op) => vp.Parse(pp, op))
-     }(rp = vp.prototype).enableEdgesRendering ?? (rp.enableEdgesRendering = (0, Vp.f)("LinesMesh", "enableEdgesRendering")), (dp = Sp.prototype).enableEdgesRendering ?? (dp.enableEdgesRendering = (0, Vp.f)("InstancedLinesMesh", "enableEdgesRendering"))
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l;
+       return (0, UD.b)(DD, dD)
+     }
+ 
+     function eD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xD.l;
+       const FD = (0, UD.b)(JD, dD),
+         zD = function(DD) {
+           const JD = DD.getItem(uD);
+           return "string" !== typeof JD ? null : JD
+         }(JD),
+         jD = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).getItem(pD)
+         }(JD);
+       let tD;
+       return tD = null !== FD && null !== zD && (0, UD.e)(JD, dD) && function(DD, JD, FD) {
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L4)

```diff
-   42823: (pp, op, gp) => {
+   55343: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L6` → after: `L6-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L6-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L6-L135) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L6)

```diff
-       default: () => Hg
+       CLASSIC_MAX_PLAYERS: () => mD.b,
+       DOCS_AGENT_PART_CHARS: () => NJ.c,
+       DOCS_LLMS_FULL_TXT_PATH: () => NJ.d,
+       DOCS_LLMS_TXT_PATH: () => NJ.h,
+       DOCS_LLMS_TXT_URL: () => NJ.k,
+       DOCS_SLUG_PATTERN: () => NJ.m,
+       ROOT_LLMS_TXT_PATH: () => NJ.n,
+       allGamemodeSettings: () => kD.b,
+       arcadeModeStaticConfig: () => hD.d,
+       arenaStaticConfig: () => xJ,
+       backroomsStaticConfig: () => UJ.d,
+       battleBoxStaticConfig: () => zJ,
+       bedwarsStaticConfig: () => bD.e,
+       bloxdAggregatorConfig: () => dD.c,
+       bloxdPreprodAggregatorConfig: () => uD.c,
+       bloxdStagingAggregatorConfig: () => pD.e,
+ ... (114 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L8-L38` → after: `L137-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L137-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L137-L191) · [Before (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L8-L38)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp);
-     const Op = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       Dp = 3e3;
- 
-     function ap(pp) {
-       return pp.down && pp.inPlay && !pp.bound
-     }
- 
-     function Bp(pp, op) {
-       let gp = 0,
-         Zp = pp.length;
-       for (; gp < Zp;) {
-         const Tp = gp + Zp >> 1;
-         pp[Tp].atMs <= op ? gp = Tp + 1 : Zp = Tp
- ... (15 more removed lines; see GitHub link above)
+     var kD = FD(128),
+       sD = FD(41866),
+       UD = FD(1293),
+       xD = FD(1304),
+       dD = FD(1290),
+       uD = FD(1281),
+       pD = FD(1288),
+       zD = FD(1276),
+       jD = FD(1269),
+       tD = FD(138),
+       eD = FD(169),
+       yD = FD(143),
+       hD = FD(152),
+       rD = FD(157),
+       GD = FD(160),
+       BD = FD(177),
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L40-L284` → after: `L193-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L193-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L193-L245) · [Before (L40-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L40-L284)

```diff
-       Mouse1: "Left click",
-       Mouse2: "Middle click",
-       Mouse3: "Right click",
-       Mouse4: "Back button",
-       Mouse5: "Forward button",
-       Space: "Space",
-       Escape: "Esc",
-       ShiftLeft: "Shift",
-       ShiftRight: "Right Shift",
-       ControlLeft: "Ctrl",
-       ControlRight: "Right Ctrl",
-       AltLeft: "Alt",
-       AltRight: "Right Alt",
-       MetaLeft: "Meta",
-       MetaRight: "Right Meta",
-       ArrowUp: "\u2191",
- ... (229 more removed lines; see GitHub link above)
+         type: "Arena",
+         title: "Battle Arena",
+         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
+         smallPicture: "battle_arena",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       dJ = {
+         type: "Arena",
+         title: "Goldrush",
+         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
+ ... (37 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L286-L287` → after: `L247-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L247-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L247-L263) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L286-L287)

```diff
-         onPointerCancel: () => {
-           sp.current = null, yp(null)
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       zJ = {
+         type: "Arena",
+         title: "BattleBox",
+         description: "Battle other teams in rounds!",
+         largePicture: "bloxd_battlebox_thumbnail_large",
+         smallPicture: "bloxd_battlebox_thumbnail_small",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         countdownInformation: {
+           type: "releaseCountdown",
+           previewText: "general:comingSoon",
+           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L289-L290` → after: `L265-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L265-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L265-L319) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L289-L290)

```diff
-         onPointerLeave: () => {
-           yp(null)
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: ""
+       },
+       jJ = {
+         type: "Simulator",
+         title: "game:petSim",
+         description: "game:petSimDescription",
+         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
+         largePicture: "bloxd_pet_sim_thumbnail_large_1",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L292-L502` → after: `L321-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L321-L322) · [Before (L292-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L292-L502)

```diff
-         children: [(0, ip.jsxs)("div", {
-           className: "brv-seekbar-track",
-           children: [(0, ip.jsx)(vp, {
-             draw: Mp,
-             className: "brv-seekbar-canvas"
-           }), Op.map((pp => {
-             const op = mp(pp.startMs);
-             return (0, ip.jsx)("div", {
-               className: "brv-seekbar-inactive",
-               style: {
-                 left: `${op}%`,
-                 width: mp(pp.endMs) - op + "%"
-               }
-             }, pp.startMs)
-           })), Bp.map((pp => {
-             const op = mp(pp.startMs);
- ... (195 more removed lines; see GitHub link above)
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L504-L544` → after: `L324-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L324-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L324-L334) · [Before (L504-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L504-L544)

```diff
-         $exception: "error",
-         [Ep]: "error",
-         death: "death",
-         [Qp]: "death"
-       };
- 
-     function tp(pp, op, gp) {
-       return function(pp, op) {
-         const gp = [];
-         for (const Zp of pp) {
-           let pp = Zp.startMs;
-           for (const Tp of op) Tp.endMs <= pp || Tp.startMs >= Zp.endMs || (Tp.startMs > pp && gp.push({
-             startMs: pp,
-             endMs: Tp.startMs
-           }), pp = Math.max(pp, Tp.endMs));
-           pp < Zp.endMs && gp.push({
- ... (25 more removed lines; see GitHub link above)
+         type: "Arena",
+         title: "Capture the Flag",
+         description: "Capture the flag to win! It's that simple!",
+         smallPicture: "bloxd_capture_the_flag_thumbnail_small",
+         largePicture: "bloxd_capture_the_flag_thumbnail_large",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: []
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L547-L1154` → after: `L337-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L337-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L337-L358) · [Before (L547-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L547-L1154)

```diff
-         [Xp.h.MouseUp]: "mouse",
-         [Xp.h.TouchEnd]: "touch",
-         [Xp.h.TouchCancel]: "touch"
-       };
- 
-     function Np(pp) {
-       var op, gp;
-       const Zp = pp.data;
-       if (pp.type !== Xp.c.IncrementalSnapshot || (null === Zp || void 0 === Zp ? void 0 : Zp.source) !== Xp.g.MouseInteraction) return null;
-       const Tp = fp[null !== (op = Zp.type) && void 0 !== op ? op : -1],
-         zp = null !== Tp && void 0 !== Tp ? Tp : Kp[null !== (gp = Zp.type) && void 0 !== gp ? gp : -1];
-       return void 0 === zp ? null : {
-         kind: 1 === Zp.pointerType ? "touch" : zp,
-         change: void 0 === Tp ? -1 : 1
-       }
-     }
- ... (592 more removed lines; see GitHub link above)
+         type: "Survival",
+         title: "Survival Royale",
+         description: "Fortnite but way better ofc ;)",
+         smallPicture: "survivalRoyale",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       GJ = {
+         type: "Parkour",
+         title: "Parkour Builder",
+         description: "Race through a parkour map with a twist - each round, you get to add a new block to the course!",
+         smallPicture: "uchThumbnail",
+         thumbnailUseLongRatio: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1156-L1161` → after: `L360-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L360-L362) · [Before (L1156-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L1156-L1161)

```diff
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1164-L1167` → after: `L365-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L365-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L365-L373) · [Before (L1164-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L1164-L1167)

```diff
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
+         type: "Arena",
+         title: "The Pit",
+         description: "Jump in the pit, beat everyone else!",
+         smallPicture: "thePitThumbnail",
+         thumbnailUseLongRatio: !1,
+         badges: [],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1169-L1201` → after: `L375-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L375-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L375-L414) · [Before (L1169-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L1169-L1201)

```diff
-       Po = "(min-width: 0px)",
-       Ho = "(not (min-width: 0px))",
-       uo = /@media\b[^{;]*/gi,
-       Yo = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       xo = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       Qo = new Set(["_cssText", "rule", "replace", "replaceSync"]);
- 
-     function Eo(pp) {
-       const op = pp.attributes,
-         gp = null === op || void 0 === op ? void 0 : op.rel,
-         Zp = null === op || void 0 === op ? void 0 : op.href;
-       return "link" === pp.tagName && "string" === typeof gp && gp.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Zp ? Zp : null
-     }
- 
-     function ho(pp) {
-       const op = new Map;
- ... (17 more removed lines; see GitHub link above)
+       LJ = {
+         type: "Racing",
+         title: "Rush Racing",
+         description: "Compete against other players in a fast-paced racing game!",
+         smallPicture: "racing_thumbnail_compressed",
+         thumbnailUseLongRatio: !1,
+         badges: [{
+           type: "limitedTimeGame"
+         }],
+         useRejoinLastLobbyButton: !1,
+         additionalMetaTags: [],
+         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       },
+       SJ = {
+         title: "Prison",
+         type: "Roleplay",
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1204-L1424` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L417) · [Before (L1204-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L1204-L1424)

```diff
-       var Zp;
-       if ("string" === typeof pp) {
-         if (!op) return pp;
-         const Zp = function(pp) {
-           return pp.replace(xo, "$1-webkit-mask-clip: $3; $2")
-         }(pp);
-         return null === gp.pointer ? Zp : function(pp, op) {
-           return pp.replace(uo, (pp => pp.replace(Yo, ((pp, gp, Zp) => {
-             const Tp = gp.toLowerCase(),
-               zp = Go[op][Tp];
-             if (void 0 === Zp) return "none" === zp ? Ho : Po;
-             const Op = Zp.toLowerCase();
-             return wo[Tp].includes(Op) ? Op === zp ? Po : Ho : pp
-           }))))
-         }(Zp, gp.pointer)
-       }
- ... (205 more removed lines; see GitHub link above)
+       return `<${DD}><h2>${(0,ZJ.f)(JD)}</h2>${FD}</${DD}>`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1428-L1497` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L421) · [Before (L1428-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L1428-L1497)

```diff
-       const op = [];
-       let gp = 0;
-       for (const Ip of pp) op.push(gp), gp += Ip.byteLength;
-       let Zp = 0;
-       const Tp = gp => {
-           for (; op[Zp] > gp;) Zp--;
-           for (; Zp + 1 < op.length && op[Zp + 1] <= gp;) Zp++;
-           return pp[Zp][gp - op[Zp]]
-         },
-         zp = pp => Tp(pp) * 2 ** 24 + 65536 * Tp(pp + 1) + 256 * Tp(pp + 2) + Tp(pp + 3);
-       let Op = 0,
-         Dp = !1,
-         ap = !1,
-         Bp = 0;
-       for (; Op + 8 <= gp;) {
-         const pp = String.fromCharCode(Tp(Op + 4), Tp(Op + 5), Tp(Op + 6), Tp(Op + 7));
- ... (54 more removed lines; see GitHub link above)
+       return DD.map((DD => `<p>${(0,ZJ.f)(DD)}</p>`)).join("")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1501-L1510` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L425) · [Before (L1501-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L1501-L1510)

```diff
-       const op = function(pp) {
-         return pp.map(((op, gp) => {
-           const Zp = pp[gp + 1];
-           return void 0 === Zp ? op.endMs : Math.min(op.endMs, Zp.startMs)
-         }))
-       }(pp);
-       return pp.map(((pp, gp) => ({
-         ...pp,
-         endMs: op[gp]
-       }))).filter((pp => pp.endMs > pp.startMs))
+       return `<ul>${DD.map((DD=>`<li>${DD}</li>`)).join("")}</ul>`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1513-L1525` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L428-L429) · [Before (L1513-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L1513-L1525)

```diff
-     function Bg(pp, op) {
-       let gp = 0,
-         Zp = pp.length - 1;
-       for (; gp <= Zp;) {
-         const Tp = gp + Zp >> 1,
-           zp = pp[Tp];
-         if (op < zp.startMs) Zp = Tp - 1;
-         else {
-           if (!(op >= zp.endMs)) return zp;
-           gp = Tp + 1
-         }
-       }
-       return null
+     function mJ(DD) {
+       return iJ(DD.map(ZJ.f))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1528-L1533` → after: `L432-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L432-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L432-L437) · [Before (L1528-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L1528-L1533)

```diff
-     function Ig(pp, op) {
-       return (op - pp.startMs) / 1e3
-     }
- 
-     function lg(pp) {
-       return Math.max(.4, .1 * pp)
+     function KJ(DD, JD) {
+       return iJ(DD.similarGames.map((DD => {
+         var FD, sD;
+         const UD = null !== (FD = null === (sD = VJ.e[DD]) || void 0 === sD ? void 0 : sD.name) && void 0 !== FD ? FD : JD(kD.b[DD].title);
+         return `<a href="${(0,ZJ.f)((0,ZJ.t)(DD))}">${(0,ZJ.f)(UD)}</a>`
+       })))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1535-L1632` → after: `L439-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L439-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L439-L444) · [Before (L1535-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L1535-L1632)

```diff
- 
-     function bg(pp) {
-       return Math.max(.0625, Math.min(16, pp))
-     }
-     class jg {
-       constructor(pp, op, gp, Zp, Tp, zp, Op) {
-         this.still = op, this.clock = gp, this.frameDurationS = Zp, this.wallNowMs = Tp, this.onLoadFailed = Op, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Og, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = ag(pp), this.segmentUrls = new gg(zp), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
- ... (82 more removed lines; see GitHub link above)
+     async function EJ(DD, JD) {
+       const FD = (0, ZJ.y)(DD);
+       if (!FD) return null;
+       const kD = await (0, VJ.h)(FD),
+         sD = (0, VJ.g)(kD),
+         UD = kD.faq.map((DD => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1634-L1638` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L446-L447) · [Before (L1634-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L1634-L1638)

```diff
-             targetS: op,
-             currentS: gp,
-             playing: Zp,
-             speed: Tp,
-             frameDurationS: zp
+             question: JD,
+             answer: FD
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1640-L2565` → after: `L449-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L449-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L449-L461) · [Before (L1640-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L1640-L2565)

```diff
-           const Op = gp - op;
-           if (!Zp) return Math.abs(Op) > zp / 2 ? {
-             kind: "seek",
-             mediaTimeS: op
-           } : {
-             kind: "none"
-           };
-           if (Math.abs(Op) > lg(Tp)) return {
-             kind: "seek",
-             mediaTimeS: op
-           };
-           if (Math.abs(Op) < zp / 4) return {
-             kind: "rate",
-             playbackRate: bg(Tp)
-           };
-           const Dp = Tp - Op / .5;
- ... (910 more removed lines; see GitHub link above)
+           return `<h3>${(0,ZJ.f)(JD)}</h3><p>${(0,ZJ.f)(FD)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,ZJ.f)(kD.name)}</h1><p>${(0,ZJ.f)(kD.description)}</p></header>`,bJ("section",sD.whatIs,TJ(kD.whatIs)),bJ("section",sD.howToPlay,TJ(kD.howToPlay)) … [truncated]
+     }
+     var YJ = FD(2027),
+       MJ = FD(762),
+       NJ = FD(2024)
+   },
+   41866: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => sD
+     });
+     var kD = FD(128);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2569-L2710` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/322.js#L465) · [Before (L2569-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/322.js#L2569-L2710)

```diff
-       let {
-         gameAnalyticsId: Tp,
-         userContext: Op
-       } = pp;
-       const {
-         t: Dp
-       } = (0, Fp.D)(), ap = function(pp, op) {
-         const {
-           t: gp
-         } = (0, Fp.D)(), [Tp, zp] = (0, Zp.useState)({
-           status: "loading"
-         });
-         return (0, Zp.useEffect)((() => {
-           let Zp = !1;
-           return zp({
-             status: "loading"
- ... (126 more removed lines; see GitHub link above)
+       return null !== (JD = null === (FD = (0, kD.m)(DD)) || void 0 === FD ? void 0 : FD.defaultListedVariation) && void 0 !== JD ? JD : DD
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L5)

```diff
-   42826: (pp, op, gp) => {
+   44211: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L7-L10` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L6-L7) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L7-L10)

```diff
-       c: () => kO,
-       g: () => MO,
-       h: () => nO,
-       j: () => Ia
+       e: () => UD,
+       g: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L12-L40` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L9-L10) · [Before (L12-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L12-L40)

```diff
-     var Zp, Tp = Object.defineProperty,
-       zp = (pp, op, gp) => ((pp, op, gp) => op in pp ? Tp(pp, op, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: gp
-       }) : pp[op] = gp)(pp, "symbol" !== typeof op ? op + "" : op, gp),
-       Op = Object.defineProperty,
-       Dp = (pp, op, gp) => ((pp, op, gp) => op in pp ? Op(pp, op, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: gp
-       }) : pp[op] = gp)(pp, "symbol" !== typeof op ? op + "" : op, gp),
-       ap = (pp => (pp[pp.Document = 0] = "Document", pp[pp.DocumentType = 1] = "DocumentType", pp[pp.Element = 2] = "Element", pp[pp.Text = 3] = "Text", pp[pp.CDATA = 4] = "CDATA", pp[pp.Comment = 5] = "Comment", pp))(ap || {});
-     const Bp = {
- ... (13 more removed lines; see GitHub link above)
+     var kD = FD(2724);
+     let sD = !1;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L42-L68` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L12-L13) · [Before (L42-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L42-L68)

```diff
-     function jp(pp) {
-       if (lp[pp]) return lp[pp];
-       const op = globalThis[pp],
-         gp = op.prototype,
-         Zp = pp in Bp ? Bp[pp] : void 0,
-         Tp = Boolean(Zp && Zp.every((pp => {
-           var op, Zp;
-           return Boolean(null == (Zp = null == (op = Object.getOwnPropertyDescriptor(gp, pp)) ? void 0 : op.get) ? void 0 : Zp.toString().includes("[native code]"))
-         }))),
-         zp = pp in Ip ? Ip[pp] : void 0,
-         Op = Boolean(zp && zp.every((pp => {
-           var op;
-           return "function" === typeof gp[pp] && (null == (op = gp[pp]) ? void 0 : op.toString().includes("[native code]"))
-         })));
-       if (Tp && Op && !globalThis.Zone) return lp[pp] = op.prototype, op.prototype;
-       try {
- ... (11 more removed lines; see GitHub link above)
+     function UD() {
+       sD = !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L72-L78` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L16-L17) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L72-L78)

```diff
-     function Cp(pp, op, gp) {
-       var Zp, Tp;
-       const zp = null == (Zp = qp[pp]) ? void 0 : Zp[gp];
-       if (zp) return zp.call(op);
-       const Op = jp(pp),
-         Dp = null == (Tp = Object.getOwnPropertyDescriptor(Op, gp)) ? void 0 : Tp.get;
-       return Dp ? ((qp[pp] || (qp[pp] = {}))[gp] = Dp, Dp.call(op)) : op[gp]
+     function xD() {
+       sD && (sD = !1, (0, kD.d)())
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L80` → after: `L19-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L19-L27) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L80)

```diff
-     const ip = {};
+   },
+   41869: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => UD,
+       e: () => xD,
+       i: () => dD
+     });
+     let kD = !1;
+     const sD = [];
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L82-L86` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L29-L30) · [Before (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L82-L86)

```diff
-     function Up(pp, op, gp) {
-       const Zp = `${pp}.${String(gp)}`;
-       if (ip[Zp]) return ip[Zp].bind(op);
-       const Tp = jp(pp)[gp];
-       return "function" !== typeof Tp ? op[gp] : (ip[Zp] = Tp, Tp.bind(op))
+     function UD() {
+       return kD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L163` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L34-L37) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L163)

```diff
-       return pp.nodeType === pp.ELEMENT_NODE
+       if (kD === DD) return !1;
+       kD = DD;
+       for (const JD of sD) JD();
+       return !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L167-L168` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L41) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L167-L168)

```diff
-       const op = pp && "host" in pp && "mode" in pp && dp.host(pp) || null;
-       return Boolean(op && "shadowRoot" in op && dp.shadowRoot(op) === pp)
+       sD.push(DD)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L172` → after: `L68-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L68-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L68-L97) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L172)

```diff
-       return "[object ShadowRoot]" === Object.prototype.toString.call(pp)
+       if (DD.queries.drawCensus() < kD.Ib.BYTES) return null;
+       const JD = DD.memoryData(DD.scratch(), kD.Ib.BYTES, 4, "the draw census");
+       return null === JD ? null : {
+         terrainOpaque: kD.Ib.terrainOpaque(JD, 0),
+         terrainTransparent: kD.Ib.terrainTransparent(JD, 0),
+         terrainPack: kD.Ib.terrainPack(JD, 0),
+         earthSky: kD.Ib.earthSky(JD, 0),
+         skyMeshes: kD.Ib.skyMeshes(JD, 0),
+         regular: kD.Ib.regular(JD, 0),
+         thin: kD.Ib.thin(JD, 0),
+         line: kD.Ib.line(JD, 0),
+         text: kD.Ib.text(JD, 0),
+         particles: kD.Ib.particles(JD, 0),
+         terrainParts: kD.Ib.terrainParts(JD, 0),
+         terrainCompiling: kD.Ib.terrainCompiling(JD, 0),
+         ringCopiesMax: kD.Ib.ringCopiesMax(JD, 0),
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L176-L186` → after: `L101-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L101-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L101-L193) · [Before (L176-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L176-L186)

```diff
-       try {
-         const gp = pp.rules || pp.cssRules;
-         if (!gp) return null;
-         let Zp = pp.href;
-         !Zp && pp.ownerNode && (Zp = pp.ownerNode.baseURI);
-         const Tp = Array.from(gp, (pp => Fp(pp, Zp))).join("");
-         return (op = Tp).includes(" background-clip: text;") && !op.includes(" -webkit-background-clip: text;") && (op = op.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), op
-       } catch (gp) {
-         return null
-       }
-       var op
+       const {
+         terrainOpaque: JD,
+         terrainTransparent: FD,
+         earthSky: kD,
+         skyMeshes: sD,
+         regular: UD,
+         thin: xD,
+         line: dD,
+         text: uD,
+         particles: pD
+       } = DD;
+       return JD + FD + kD + sD + UD + xD + dD + uD + pD
+     }
+ 
+     function dD() {
+       const DD = (0, sD.h)();
+ ... (77 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L190-L214` → after: `L197-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L197-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L197-L203) · [Before (L190-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L190-L214)

```diff
-       if (function(pp) {
-           return "styleSheet" in pp
-         }(pp)) {
-         let op;
-         try {
-           op = Rp(pp.styleSheet) || function(pp) {
-             const {
-               cssText: op
-             } = pp;
-             if (op.split('"').length < 3) return op;
-             const gp = ["@import", `url(${JSON.stringify(pp.href)})`];
-             return "" === pp.layerName ? gp.push("layer") : pp.layerName && gp.push(`layer(${pp.layerName})`), pp.supportsText && gp.push(`supports(${pp.supportsText})`), pp.media.length && gp.push(pp.media.mediaText), gp.join(" ") + ";"
-           }(pp)
-         } catch (gp) {
-           op = pp.cssText
-         }
- ... (9 more removed lines; see GitHub link above)
+       kD.e.update(DD, JD), zD.forEach((JD => {
+         JD(DD)
+       }))
+     }
+     const hD = {
+       localEffectUpdated: {
+         watch: DD => zD.add(DD)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L217` → after: `L206-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L206-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L206-L258) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L217)

```diff
-     class Ap {
+   },
+   44175: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => zD
+     });
+     var kD = FD(7546),
+       sD = FD(7543),
+       UD = FD(43861),
+       xD = FD(43873);
+     const dD = new Set(kD.U),
+       uD = kD.U.map((DD => (new TextEncoder).encode(DD))),
+       pD = new Map;
+ 
+     function zD(DD, JD) {
+       var FD;
+       return null === (FD = pD.get(DD)) || void 0 === FD ? void 0 : FD[JD]
+ ... (37 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L219-L227` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L260) · [Before (L219-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L219-L227)

```diff
-         Dp(this, "idNodeMap", new Map), Dp(this, "nodeMetaMap", new WeakMap)
-       }
-       getId(pp) {
-         var op;
-         if (!pp) return -1;
-         return (null == (op = this.getMeta(pp)) ? void 0 : op.id) ?? -1
-       }
-       iG(pp) {
-         return this.idNodeMap.get(pp) || null
+         this.members = new Map
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L229-L237` → after: `L262-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L262-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L262-L291) · [Before (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L229-L237)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
-       }
-       getMeta(pp) {
-         return this.nodeMetaMap.get(pp) || null
-       }
-       removeNodeFromMap(pp) {
-         const op = this.getId(pp);
-         this.idNodeMap.delete(op), pp.childNodes && pp.childNodes.forEach((pp => this.removeNodeFromMap(pp)))
+       apply(DD) {
+         const JD = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const kD of DD.kF) {
+           let DD = this.members.get(kD.sF);
+           if (DD || (DD = {
+               name: null,
+               settings: {}
+             }, this.members.set(kD.sF, DD), JD.added.push(kD.sF)), null !== kD.UF && (DD.name = kD.UF), null !== kD.xF || kD.dF.length > 0) {
+             const FD = null === kD.xF ? {} : JSON.parse(kD.xF);
+             Object.assign(DD.settings, FD);
+             for (const JD of kD.dF) delete DD.settings[JD], FD[JD] = void 0;
+             JD.settingChanges.push({
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L240` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L294) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L240)

```diff
-         return this.idNodeMap.has(pp)
+         return this.members.has(DD)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L242-L243` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L296-L297) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L242-L243)

```diff
-       hasNode(pp) {
-         return this.nodeMetaMap.has(pp)
+       ids() {
+         return [...this.members.keys()]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L245-L247` → after: `L299-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L299-L301) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L245-L247)

```diff
-       add(pp, op) {
-         const gp = op.id;
-         this.idNodeMap.set(gp, pp), this.nodeMetaMap.set(pp, op)
+       getName(DD) {
+         var JD, FD;
+         return null !== (JD = null === (FD = this.members.get(DD)) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : void 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L249-L255` → after: `L303-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L303-L305) · [Before (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L249-L255)

```diff
-       replace(pp, op) {
-         const gp = this.iG(pp);
-         if (gp) {
-           const pp = this.nodeMetaMap.get(gp);
-           pp && this.nodeMetaMap.set(op, pp)
-         }
-         this.idNodeMap.set(pp, op)
+       getSettings(DD) {
+         var JD;
+         return null === (JD = this.members.get(DD)) || void 0 === JD ? void 0 : JD.settings
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L257-L258` → after: `L307-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L307-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L307-L309) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L257-L258)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       getSetting(DD, JD) {
+         var FD;
+         return null === (FD = this.members.get(DD)) || void 0 === FD ? void 0 : FD.settings[JD]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L260-L264` → after: `L311-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L311-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L311-L315) · [Before (L260-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L260-L264)

```diff
-     }
- 
-     function yp() {
-       return new Ap
-     }
+       clear() {
+         this.members.clear()
+       }
+     };
+     let pD = {};
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L267-L276` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L318) · [Before (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L267-L276)

```diff
-       let {
-         element: op,
-         maskInputOptions: gp,
-         tagName: Zp,
-         type: Tp,
-         value: zp,
-         maskInputFn: Op
-       } = pp, Dp = zp || "";
-       const ap = Tp && Jp(Tp);
-       return (gp[Zp.toLowerCase()] || ap && gp[ap]) && (Dp = Op ? Op(Dp, op) : "*".repeat(Dp.length)), Dp
+       return pD[DD]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L280` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L323) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L280)

```diff
-       return pp.toLowerCase()
+       return jD.add(DD)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L285-L287` → after: `L327-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L327-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L327-L406) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L285-L287)

```diff
-       const op = pp.type;
-       return pp.hasAttribute("data-rr-is-password") ? "password" : op ? Jp(op) : null
-     }
+       jD.callEach(DD, "a roster listener")
+     }(0, dD.l)(UD.bb, (DD => {
+       const JD = (0, xD.d)(UD.bb, DD);
+       if (void 0 === JD) return;
+       const FD = JD.kF.some((DD => {
+           let {
+             sF: JD,
+             UF: FD
+           } = DD;
+           return null !== FD && uD.has(JD) && uD.getName(JD) !== FD
+         })),
+         {
+           added: sD,
+           removed: dD,
+           settingChanges: pD
+         } = uD.apply(JD),
+ ... (64 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L289-L294` → after: `L408-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L408-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L408-L425) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L289-L294)

```diff
-     function Mp(pp, op) {
-       let gp;
-       try {
-         gp = new URL(pp, op ?? window.location.href)
-       } catch (Tp) {
-         return null
+     function yD(DD) {
+       let {
+         deadEId: JD,
+         killerEId: FD,
+         killerLifeformType: kD,
+         withItem: sD,
+         killstreak: UD
+       } = DD;
+       return {
+         killer: SD({
+           eId: FD,
+           lifeformType: kD
+         }),
+         victim: SD({
+           eId: JD
+         }),
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L304-L319` → after: `L429-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L429-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L429-L440) · [Before (L304-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L304-L319)

```diff
-     function cp(pp, op) {
-       return (pp || "").replace(np, ((pp, gp, Zp, Tp, zp, Op) => {
-         const Dp = Zp || zp || Op,
-           ap = gp || Tp || "";
-         if (!Dp) return pp;
-         if (Xp.test(Dp) || mp.test(Dp)) return `url(${ap}${Dp}${ap})`;
-         if (Wp.test(Dp)) return `url(${ap}${Dp}${ap})`;
-         if ("/" === Dp[0]) return `url(${ap}${function(pp){let op="";return op=pp.indexOf("//")>-1?pp.split("/").slice(0,3).join("/"):pp.split("/")[0],op=op.split("?")[0],op}(op)+Dp}${ap})`;
-         const Bp = Dp.split("#")[0],
-           Ip = Dp.substring(Bp.length),
-           lp = op.split("#")[0].split("/"),
-           bp = Bp.split("/");
-         lp.pop();
-         for (const op of bp) "." !== op && (".." === op ? lp.pop() : lp.push(op));
-         return `url(${ap}${lp.join("/")}${Ip}${ap})`
-       }))
+     function hD(DD) {
+       let {
+         killer: JD,
+         victim: FD,
+         withItem: kD
+       } = DD;
+       return {
+         killer: SD(JD),
+         victim: SD(FD),
+         withItem: kD,
+         killstreak: 0
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L326` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L444) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L326)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? pp.replace(Pp, "") : pp.replace(wp, "$1")
+       ID && CD((() => "killed" === DD.kind ? yD(DD.body) : hD(DD.body)))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L330-L384` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L450-L451) · [Before (L330-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L330-L384)

```diff
-       return function(pp, op) {
-         let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const Zp = Array.from(op.childNodes),
-           Tp = [];
-         let zp = 0;
-         if (Zp.length > 1 && pp && "string" === typeof pp) {
-           let op = Hp(pp, gp);
-           const Op = op.length / pp.length;
-           for (let Dp = 1; Dp < Zp.length; Dp++)
-             if (Zp[Dp].textContent && "string" === typeof Zp[Dp].textContent) {
-               const ap = Hp(Zp[Dp].textContent, gp),
-                 Bp = 100;
-               let Ip = 3;
-               for (; Ip < ap.length && (ap[Ip].match(/[a-zA-Z0-9]/) || -1 !== ap.indexOf(ap.substring(0, Ip), 1)); Ip++);
-               for (; Ip < ap.length; Ip++) {
-                 let lp = ap.substring(0, Ip),
- ... (39 more removed lines; see GitHub link above)
+       var FD;
+       return jD.h.has(DD) ? null === (FD = jD.h.getSettings(DD)) || void 0 === FD ? void 0 : FD[JD] : (0, zD.c)(DD, JD)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L391-L392` → after: `L454-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L454-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L454-L491) · [Before (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L391-L392)

```diff
-     function Np(pp, op) {
-       return op && "" !== op.trim() ? oo(pp, op) : op
+     function SD(DD) {
+       var JD, FD, xD, dD, zD;
+       let {
+         eId: tD,
+         name: eD,
+         colour: yD,
+         lifeformType: hD
+       } = DD;
+       if (void 0 === tD || null === tD || "" === tD) {
+         const DD = eD || null;
+         return {
+           id: null,
+           shownName: DD,
+           lifeformType: null === DD && null !== hD && void 0 !== hD ? hD : null,
+           colour: yD || null,
+           local: !1,
+ ... (22 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L396` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L500) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L396)

```diff
-       return Boolean("svg" === pp.tagName || pp.ownerSVGElement)
+       null === qD ? (nD.length === fD && nD.shift(), nD.push(DD)) : qD(DD())
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L399-L404` → after: `L503-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L503-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L503-L512) · [Before (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L399-L404)

```diff
-     function oo(pp, op) {
-       let gp = Kp.get(pp);
-       if (gp || (gp = pp.createElement("a"), Kp.set(pp, gp)), op) {
-         if (op.startsWith("blob:") || op.startsWith("data:")) return op
-       } else op = "";
-       return gp.setAttribute("href", op), gp.href
+     function ZD() {
+       cD || (cD = !0, (0, eD.l)(xD.tc.PlayerKilled, (DD => {
+         const JD = (0, tD.e)(DD);
+         (0, tD.b)(JD) && CD((() => yD(JD)))
+       })), (0, eD.l)(xD.tc.CustomKillfeed, (DD => {
+         const JD = (0, tD.e)(DD);
+         (0, tD.b)(JD) && (0, tD.b)(JD.killer) && (0, tD.b)(JD.victim) && CD((() => hD(JD)))
+       })), (0, eD.f)((() => {
+         nD = []
+       })))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L406-L437` → after: `L514-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L514-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L514-L529) · [Before (L406-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L406-L437)

```diff
- 
-     function go(pp, op, gp, Zp) {
-       return Zp ? "src" === gp || "href" === gp && ("use" !== op || "#" !== Zp[0]) || "xlink:href" === gp && "#" !== Zp[0] || "background" === gp && ["table", "td", "th"].includes(op) ? Np(pp, Zp) : "srcset" === gp ? function(pp, op) {
-         if ("" === op.trim()) return op;
-         let gp = 0;
- 
-         function Zp(pp) {
-           let Zp;
-           const Tp = pp.exec(op.substring(gp));
-           return Tp ? (Zp = Tp[0], gp += Zp.length, Zp) : ""
-         }
-         const Tp = [];
-         for (; Zp(fp), !(gp >= op.length);) {
-           let zp = Zp(ep);
-           if ("," === zp.slice(-1)) zp = Np(pp, zp.substring(0, zp.length - 1)), Tp.push(zp);
-           else {
- ... (16 more removed lines; see GitHub link above)
+     const VD = Object.freeze([0, 0, 0]),
+       bD = [0, 0, 0],
+       TD = [0, 0, 0],
+       iD = {
+         kill: {
+           watch(DD) {
+             if (ID = !0, 0 === nD.length) return qD = DD, () => {
+               ID = !1, qD = null
+             };
+             const JD = setTimeout((() => {
+               const JD = nD;
+               nD = [], qD = DD;
+               for (const kD of JD) try {
+                 DD(kD())
+               } catch (FD) {
+                 console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", FD)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L439` → after: `L531-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L531-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L531-L533) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L439)

```diff
-               Zp += pp, gp += 1
+             }), 0);
+             return () => {
+               clearTimeout(JD), ID = !1, qD = null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L443-L445` → after: `L537-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L537-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L537-L566) · [Before (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L443-L445)

```diff
-         return Tp.join(", ")
-       }(pp, Zp) : "style" === gp ? cp(Zp, oo(pp)) : "object" === op && "data" === gp ? Np(pp, Zp) : Zp : Zp
-     }
+       },
+       mD = {
+         localPos() {
+           const DD = (0, pD.h)();
+           if (null === DD) return VD;
+           const JD = DD.api.apiView;
+           for (let FD = 0; FD < 3; FD++) bD[FD] = dD.y.localPos(JD, 0, FD);
+           return bD
+         },
+         targetedBlockPos() {
+           const DD = (0, pD.h)();
+           if (null === DD || dD.y.targetBlockId(DD.api.apiView, 0) === dD.sd) return null;
+           for (let JD = 0; JD < 3; JD++) TD[JD] = dD.y.targetBlock(DD.api.apiView, 0, JD);
+           return TD
+         }
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L447-L448` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L568-L569) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L447-L448)

```diff
-     function Zo(pp, op, gp) {
-       return ["video", "audio"].includes(pp) && "autoplay" === Jp(op)
+     function xD() {
+       UD++
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L450-L456` → after: `L571-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L571-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L571-L574) · [Before (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L450-L456)

```diff
- 
-     function To(pp, op, gp) {
-       if (!pp) return !1;
-       if (pp.nodeType !== pp.ELEMENT_NODE) return !!gp && To(dp.parentNode(pp), op, gp);
-       for (let Zp = pp.classList.length; Zp--;) {
-         const gp = pp.classList[Zp];
-         if (op.test(gp)) return !0
+     class dD {
+       constructor() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => UD;
+         this.menus = DD, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = DD()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L458-L467` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L576-L577) · [Before (L458-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L458-L467)

```diff
-       return !!gp && To(dp.parentNode(pp), op, gp)
-     }
- 
-     function zo(pp, op, gp, Zp) {
-       let Tp;
-       if (Vp(pp)) {
-         if (Tp = pp, !dp.childNodes(Tp).length) return !1
-       } else {
-         if (null === dp.parentElement(pp)) return !1;
-         Tp = dp.parentElement(pp)
+       blurred(DD) {
+         this.blurAtMs = DD
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L469-L694` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L579-L580) · [Before (L469-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L469-L694)

```diff
-       try {
-         if ("string" === typeof op) {
-           if (Zp) {
-             if (Tp.closest(`.${op}`)) return !0
-           } else if (Tp.classList.contains(op)) return !0
-         } else if (To(Tp, op, Zp)) return !0;
-         if (gp)
-           if (Zp) {
-             if (Tp.closest(gp)) return !0
-           } else if (Tp.matches(gp)) return !0
-       } catch (zp) {}
-       return !1
-     }
- 
-     function Oo(pp, op) {
-       const {
- ... (210 more removed lines; see GitHub link above)
+       focused(DD) {
+         this.focusAtMs = DD
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L696-L750` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L582-L583) · [Before (L696-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L696-L750)

```diff
-     }
- 
-     function Do(pp) {
-       return void 0 === pp || null === pp ? "" : pp.toLowerCase()
-     }
- 
-     function ao(pp) {
-       return !0 === pp || "all" === pp ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
- ... (39 more removed lines; see GitHub link above)
+       lockChanged(DD, JD, FD) {
+         this.lockLostAtMs = !DD && JD ? FD : -1, DD && (this.menusSeen = this.menus())
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L752-L796` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L585-L586) · [Before (L752-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L752-L796)

```diff
-       const Xp = Oo(pp, {
-         doc: gp,
-         mirror: Zp,
-         blockClass: Tp,
-         blockSelector: zp,
-         needsMask: kp,
-         inlineStylesheet: Ip,
-         maskInputOptions: lp,
-         maskTextFn: bp,
-         maskInputFn: jp,
-         dataURLOptions: Cp,
-         inlineImages: ip,
-         recordCanvas: Up,
-         keepIframeSrcFn: sp,
-         newlyAddedElement: Jp,
-         cssCaptured: Lp
- ... (29 more removed lines; see GitHub link above)
+       shown(DD) {
+         this.lastShowMs = DD, this.menusSeen = this.menus()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L798-L832` → after: `L588-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L588-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L588-L596) · [Before (L798-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L798-L832)

```diff
-       if ((Wp.type === ap.Document || Wp.type === ap.Element) && cp) {
-         qp.headWhitespace && Wp.type === ap.Element && "head" === Wp.tagName && (np = !1);
-         const op = {
-           doc: gp,
-           mirror: Zp,
-           blockClass: Tp,
-           blockSelector: zp,
-           needsMask: kp,
-           maskTextClass: Op,
-           maskTextSelector: Dp,
-           skipChild: Bp,
-           inlineStylesheet: Ip,
-           maskInputOptions: lp,
-           maskTextFn: bp,
-           maskInputFn: jp,
-           slimDOMOptions: qp,
- ... (19 more removed lines; see GitHub link above)
+       causeAt(DD) {
+         const JD = JD => JD >= 0 && JD >= this.lastShowMs && DD - JD <= 3e3 ? DD - JD : NaN,
+           FD = this.focusAtMs > this.blurAtMs && this.focusAtMs <= DD ? NaN : JD(this.blurAtMs),
+           kD = JD(this.lockLostAtMs);
+         let sD = "none";
+         return Number.isNaN(kD) || this.menus() === this.menusSeen ? !Number.isNaN(kD) && (Number.isNaN(FD) || this.lockLostAtMs <= this.blurAtMs) ? sD = "lock_loss_first" : Number.isNaN(FD) || (sD = "blur") : sD = "lock_loss_menu", {
+           reason: sD,
+           blurToHideMs: FD,
+           lockLossToHideMs: kD
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L841-L957` → after: `L599-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L599-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L599-L611) · [Before (L841-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L841-L957)

```diff
-       const Gp = dp.parentNode(pp);
-       return Gp && vp(Gp) && Sp(Gp) && (Wp.isShadow = !0), Wp.type === ap.Element && "iframe" === Wp.tagName && function(pp, op, gp) {
-         const Zp = pp.contentWindow;
-         if (!Zp) return;
-         let Tp, zp = !1;
-         try {
-           Tp = Zp.document.readyState
-         } catch (Dp) {
-           return
-         }
-         if ("complete" !== Tp) {
-           const Zp = setTimeout((() => {
-             zp || (op(), zp = !0)
-           }), gp);
-           return void pp.addEventListener("load", (() => {
-             clearTimeout(Zp), zp = !0, op()
- ... (101 more removed lines; see GitHub link above)
+       listen() {
+         const DD = DD => {
+             this.blurred(DD.timeStamp)
+           },
+           JD = DD => {
+             this.focused(DD.timeStamp)
+           };
+         window.addEventListener("blur", DD), window.addEventListener("focus", JD);
+         const FD = (0, kD.D)(((DD, JD) => {
+           this.lockChanged(DD, (0, kD.l)(), JD)
+         }));
+         this.unlisten = () => {
+           window.removeEventListener("blur", DD), window.removeEventListener("focus", JD), FD()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L11187-L11203` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L614) · [Before (L11187-L11203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L11187-L11203)

```diff
-       drawMouseTail(pp) {
-         if (!this.mouseTail) return;
-         const {
-           lineCap: op,
-           lineWidth: gp,
-           strokeStyle: Zp,
-           duration: Tp
-         } = !0 === this.config.mouseTail ? aa : Object.assign({}, aa, this.config.mouseTail), zp = () => {
-           if (!this.mouseTail) return;
-           const pp = this.mouseTail.getContext("2d");
-           pp && this.tailPositions.length && (pp.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), pp.beginPath(), pp.lineWidth = gp, pp.lineCap = op, pp.strokeStyle = Zp, pp.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((op => p … [truncated]
-         };
-         this.tailPositions.push(pp), zp(), setTimeout((() => {
-           this.tailPositions = this.tailPositions.filter((op => op !== pp)), zp()
-         }), Tp / this.speedService.state.context.timer.speed)
-       }
- ... (1 more removed lines; see GitHub link above)
+       stop() {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L11205-L11240` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/323.js#L616) · [Before (L11205-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/323.js#L11205-L11240)

```diff
-         null == (op = this.lastHoveredRootNode || this.iframe.contentDocument) || op.querySelectorAll(".\\:hover").forEach((pp => {
-           pp.classList.remove(":hover")
-         })), this.lastHoveredRootNode = pp.getRootNode();
-         let gp = pp;
-         for (; gp;) gp.classList && gp.classList.add(":hover"), gp = gp.parentElement
-       }
-       isUserInteraction(pp) {
-         return pp.type === kO.IncrementalSnapshot && (pp.data.source > MO.Mutation && pp.data.source <= MO.Input)
-       }
-       backToNormal() {
-         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
-           type: "BACK_TO_NORMAL"
-         }), this.emitter.emit(cO.SkipEnd, {
-           speed: this.speedService.state.context.normalSpeed
-         }))
-       }
- ... (20 more removed lines; see GitHub link above)
+         null === (DD = this.unlisten) || void 0 === DD || DD.call(this), this.unlisten = null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L5-L27` → after: `L4-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/324.js#L4-L819) · [Before (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/324.js#L5-L27)

```diff
-   42833: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       FirebaseError: () => Zp.d,
-       SDK_VERSION: () => Zp.h,
-       _DEFAULT_ENTRY_NAME: () => Zp.l,
-       RP: () => Zp.o,
-       _addOrOverwriteComponent: () => Zp.q,
-       _apps: () => Zp.r,
-       _clearComponents: () => Zp.t,
-       _components: () => Zp.w,
-       _getProvider: () => Zp.y,
-       _registerComponent: () => Zp.B,
-       _removeServiceInstance: () => Zp.D,
-       deleteApp: () => Zp.E,
-       getApp: () => Zp.K,
-       getApps: () => Zp.H,
- ... (7 more removed lines; see GitHub link above)
+   41951: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => zD,
+       g: () => uD
+     });
+     var kD = FD(1902),
+       sD = FD(2742),
+       UD = FD(2711);
+     const xD = 1e4;
+     let dD = 0;
+ 
+     function uD(DD) {
+       const JD = ++dD;
+       return new Promise((FD => {
+         const dD = JD => {
+             uD(), clearTimeout(pD), !1 === (null === JD || void 0 === JD ? void 0 : JD.ok) && (0, kD.reportAnalyticsClick)({
+ ... (800 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L4-L6) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L5-L30)

```diff
-   42847: (pp, op, gp) => {
-     gp.d(op, {
-       B: () => Ip,
-       E: () => bp,
-       G: () => Pp,
-       K: () => qp,
-       M: () => ip,
-       O: () => Ap,
-       S: () => rp,
-       V: () => dp,
-       Z: () => Cp,
-       ab: () => Up,
-       b: () => jp,
-       cb: () => Lp,
-       e: () => Rp,
-       eb: () => Jp,
- ... (10 more removed lines; see GitHub link above)
+   43093: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => pJ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L32-L196` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L8-L21) · [Before (L32-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L32-L196)

```diff
-     const Zp = function(pp) {
-         const op = [];
-         let gp = 0;
-         for (let Zp = 0; Zp < pp.length; Zp++) {
-           let Tp = pp.charCodeAt(Zp);
-           Tp < 128 ? op[gp++] = Tp : Tp < 2048 ? (op[gp++] = Tp >> 6 | 192, op[gp++] = 63 & Tp | 128) : 55296 === (64512 & Tp) && Zp + 1 < pp.length && 56320 === (64512 & pp.charCodeAt(Zp + 1)) ? (Tp = 65536 + ((1023 & Tp) << 10) + (1023 & pp.charCodeAt(++Zp)), op[gp++] = Tp >> 1 … [truncated]
-         }
-         return op
-       },
-       Tp = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (149 more removed lines; see GitHub link above)
+     FD(9234);
+     var kD = FD(66),
+       sD = FD(43101),
+       UD = FD(43382),
+       xD = FD(43510),
+       dD = FD(43555),
+       uD = FD(43565),
+       pD = FD(43680),
+       zD = FD(43682),
+       jD = FD(43276),
+       tD = FD(43340),
+       eD = FD(43691),
+       yD = FD(43704),
+       hD = FD(43721);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L198-L224` → after: `L23-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L23-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L23-L71) · [Before (L198-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L198-L224)

```diff
-     function qp() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
-     }
- 
-     function Cp() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(qp())
-     }
- 
-     function ip() {
-       const pp = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof pp && void 0 !== pp.id
-     }
- 
-     function Up() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
-     }
- ... (11 more removed lines; see GitHub link above)
+     function rD(DD) {
+       let JD = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const FD = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         kD = [],
+         sD = DD.width || DD.size || 1,
+         UD = DD.height || DD.size || 1,
+         xD = DD.depth || DD.size || 1,
+         dD = DD.wrap || !1;
+       let uD = void 0 === DD.topBaseAt ? 1 : DD.topBaseAt,
+         pD = void 0 === DD.bottomBaseAt ? 0 : DD.bottomBaseAt;
+       uD = (uD + 4) % 4, pD = (pD + 4) % 4;
+       let zD = [2, 0, 3, 1][uD],
+         eD = [2, 0, 1, 3][pD],
+         rD = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
+       if (dD) {
+         JD = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], rD = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L228-L240` → after: `L76-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L76-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L76-L118) · [Before (L228-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L228-L240)

```diff
-     function Vp() {
-       return new Promise(((pp, op) => {
-         try {
-           let gp = !0;
-           const Zp = "validate-browser-context-for-indexeddb-analytics-module",
-             Tp = self.indexedDB.open(Zp);
-           Tp.onsuccess = () => {
-             Tp.result.close(), gp || self.indexedDB.deleteDatabase(Zp), pp(!0)
-           }, Tp.onupgradeneeded = () => {
-             gp = !1
-           }, Tp.onerror = () => {
-             var pp;
-             op((null === (pp = Tp.error) || void 0 === pp ? void 0 : pp.message) || "")
+     function GD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const kD = new eD.b(DD, FD);
+       JD.sideOrientation = eD.b._GetDefaultSideOrientation(JD.sideOrientation), kD._originalBuilderSideOrientation = JD.sideOrientation;
+       return rD(JD).applyToMesh(kD, JD.updatable), kD
+     }
+     let BD = !1;
+     BD || (BD = !0, yD.c.CreateBox = rD, eD.b.CreateBox = function(DD, JD) {
+       return GD(DD, {
+         size: JD,
+         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
+         updatable: arguments.length > 3 ? arguments[3] : void 0
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     });
+     var LD = FD(43737),
+ ... (27 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L242-L243` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L120) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L242-L243)

```diff
-         } catch (gp) {
-           op(gp)
+           kD > 0 && (JD.push(xD - 1), JD.push(xD)), xD++
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L277-L279` → after: `L128-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L128-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L128-L145) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L277-L279)

```diff
-       for (const op in pp)
-         if (Object.prototype.hasOwnProperty.call(pp, op)) return !1;
-       return !0
+       const JD = DD.dashSize || 3,
+         FD = DD.gapSize || 1,
+         kD = DD.dashNb || 200,
+         sD = DD.points,
+         UD = [],
+         xD = [],
+         dD = jD.l.Zero();
+       let uD, pD, zD, tD = 0,
+         eD = 0;
+       for (zD = 0; zD < sD.length - 1; zD++) sD[zD + 1].subtractToRef(sD[zD], dD), tD += dD.length();
+       const hD = tD / kD,
+         rD = JD * hD / (JD + FD);
+       for (zD = 0; zD < sD.length - 1; zD++) {
+         sD[zD + 1].subtractToRef(sD[zD], dD), uD = Math.floor(dD.length() / hD), dD.normalize();
+         for (let DD = 0; DD < uD; DD++) pD = hD * DD, UD.push(sD[zD].x + pD * dD.x, sD[zD].y + pD * dD.y, sD[zD].z + pD * dD.z), UD.push(sD[zD].x + (pD + rD) * dD.x, sD[zD].y + (pD + rD) * dD.y, sD[zD].z + (pD + rD) * dD.z), xD.push(eD, eD + 1), eD += 2
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L283-L292` → after: `L149-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L149-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L149-L163) · [Before (L283-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L283-L292)

```diff
-       if (pp === op) return !0;
-       const gp = Object.keys(pp),
-         Zp = Object.keys(op);
-       for (const Tp of gp) {
-         if (!Zp.includes(Tp)) return !1;
-         const gp = pp[Tp],
-           zp = op[Tp];
-         if (sp(gp) && sp(zp)) {
-           if (!yp(gp, zp)) return !1
-         } else if (gp !== zp) return !1
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const kD = JD.instance,
+         sD = JD.lines,
+         UD = JD.colors;
+       if (kD) {
+         const DD = kD.getVerticesData(SD.k.PositionKind);
+         let JD, FD;
+         UD && (JD = kD.getVerticesData(SD.k.ColorKind));
+         let xD = 0,
+           dD = 0;
+         for (let kD = 0; kD < sD.length; kD++) {
+           const uD = sD[kD];
+           for (let sD = 0; sD < uD.length; sD++) DD[xD] = uD[sD].x, DD[xD + 1] = uD[sD].y, DD[xD + 2] = uD[sD].z, UD && JD && (FD = UD[kD], JD[dD] = FD[sD].r, JD[dD + 1] = FD[sD].g, JD[dD + 2] = FD[sD].b, JD[dD + 3] = FD[sD].a, dD += 4), xD += 3
+         }
+         return kD.updateVerticesData(SD.k.PositionKind, DD, !1, !1), UD && JD && kD.updateVerticesData(SD.k.ColorKind, JD, !1, !1), kD.refreshBoundingInfo(), kD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L294-L296` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L165-L167) · [Before (L294-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L294-L296)

```diff
-       for (const Tp of Zp)
-         if (!gp.includes(Tp)) return !1;
-       return !0
+       const xD = !!UD,
+         dD = new LD.d(DD, FD, null, void 0, void 0, xD, JD.useVertexAlpha, JD.material);
+       return nD(JD).applyToMesh(dD, JD.updatable), dD
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L299-L300` → after: `L170-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L170-L180) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L299-L300)

```diff
-     function sp(pp) {
-       return null !== pp && "object" === typeof pp
+     function cD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const kD = JD.colors ? [JD.colors] : null;
+       return ID(DD, {
+         lines: [JD.points],
+         updatable: JD.updatable,
+         instance: JD.instance,
+         colors: kD,
+         useVertexAlpha: JD.useVertexAlpha,
+         material: JD.material
+       }, FD)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L303-L309` → after: `L183-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L183-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L183-L273) · [Before (L303-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L303-L309)

```diff
-     function Jp(pp) {
-       const op = [];
-       for (const [gp, Zp] of Object.entries(pp)) Array.isArray(Zp) ? Zp.forEach((pp => {
-         op.push(encodeURIComponent(gp) + "=" + encodeURIComponent(pp))
-       })) : op.push(encodeURIComponent(gp) + "=" + encodeURIComponent(Zp));
-       return op.length ? "&" + op.join("&") : ""
-     }
+     function CD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const kD = JD.points,
+         sD = JD.instance,
+         UD = JD.gapSize || 1,
+         xD = JD.dashSize || 3;
+       if (sD) {
+         const DD = DD => {
+           const JD = jD.l.Zero(),
+             FD = DD.length / 6;
+           let UD, xD, dD, uD, pD = 0,
+             zD = 0;
+           for (dD = 0; dD < kD.length - 1; dD++) kD[dD + 1].subtractToRef(kD[dD], JD), pD += JD.length();
+           const tD = pD / FD,
+             eD = sD._creationDataStorage.dashSize,
+             yD = eD * tD / (eD + sD._creationDataStorage.gapSize);
+ ... (75 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L312-L316` → after: `L276-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L276-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L276-L462) · [Before (L312-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L312-L316)

```diff
-       const op = {};
-       return pp.replace(/^\?/, "").split("&").forEach((pp => {
-         if (pp) {
-           const [gp, Zp] = pp.split("=");
-           op[decodeURIComponent(gp)] = decodeURIComponent(Zp)
+       let {
+         heatmap: JD,
+         scale: FD,
+         fullyOpaqueFrom: jD,
+         bounds: tD,
+         fitBounds: eD,
+         schematic: yD,
+         controls: hD,
+         onStepTime: rD,
+         onShowAllTime: BD,
+         onTogglePlaying: LD,
+         getReadout: SD = null
+       } = DD;
+       const {
+         t: fD
+       } = (0, TD.I)(), {
+ ... (171 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L318` → after: `L464-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L464-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L464-L654) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L318)

```diff
-       })), op
+       }), []), (0, kD.useEffect)((() => {
+         const DD = cD.current;
+         if (!DD) return;
+         const JD = () => {
+             UJ.current = !1, FJ(document.pointerLockElement === DD)
+           },
+           FD = () => {
+             UJ.current && (UJ.current = !1, sJ(!1))
+           },
+           kD = JD => {
+             const FD = !aJ.current.canLock && document.activeElement === DD && 0 !== (1 & JD.buttons);
+             if (document.pointerLockElement !== DD && !FD) return;
+             const kD = aJ.current.mouseSensitivity * aD.e;
+             ZJ((DD => function(DD, JD, FD) {
+               const kD = 2 * Math.PI;
+               return {
+ ... (175 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L322-L387` → after: `L658-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L658-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L658-L697) · [Before (L322-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L322-L387)

```diff
-       const op = pp.indexOf("?");
-       if (!op) return "";
-       const gp = pp.indexOf("#", op);
-       return pp.substring(op, gp > 0 ? gp : void 0)
-     }
- 
-     function Mp(pp, op) {
-       const gp = new np(pp, op);
-       return gp.subscribe.bind(gp)
-     }
-     class np {
-       constructor(pp, op) {
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = op, this.task.then((() => {
-           pp(this)
-         })).catch((pp => {
-           this.error(pp)
- ... (50 more removed lines; see GitHub link above)
+       let {
+         heading: JD,
+         pitch: FD,
+         onViewFrom: sD,
+         onTurn: UD,
+         onFlip: xD
+       } = DD;
+       const {
+         t: dD
+       } = (0, TD.I)(), uD = (0, kD.useRef)(null), pD = hJ({
+         heading: JD,
+         pitch: FD
+       }), zD = rJ(JD), jD = IJ(pD, zD), tD = sJ + UJ + 2, eD = kJ.flatMap((DD => [1, -1].map((JD => {
+         const FD = nJ(DD.direction, JD);
+         return {
+           ...DD,
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L389-L395` → after: `L699-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L699-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L699-L763) · [Before (L389-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L389-L395)

```diff
-         }))
-       }
-       close(pp) {
-         this.finalized || (this.finalized = !0, void 0 !== pp && (this.finalError = pp), this.task.then((() => {
-           this.observers = void 0, this.onNoObservers = void 0
-         })))
-       }
+         },
+         onPointerMove: DD => {
+           const JD = uD.current;
+           if (null === JD || JD.pointerId !== DD.pointerId) return;
+           const FD = DD.clientX - JD.x,
+             kD = DD.clientY - JD.y;
+           JD.x = DD.clientX, JD.y = DD.clientY, JD.travel += Math.abs(FD) + Math.abs(kD), JD.travel >= uJ && UD(FD, kD)
+         },
+         onPointerUp: DD => {
+           const JD = uD.current;
+           uD.current = null, null === JD || JD.pointerId !== DD.pointerId || JD.travel >= uJ || (null !== JD.side ? sD(JD.side) : JD.isOnMiddle && xD())
+         },
+         onPointerCancel: () => {
+           uD.current = null
+         },
+         children: [eD.map(((DD, JD) => {
+ ... (49 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L405-L408` → after: `L767-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L767-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L767-L800) · [Before (L405-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L405-L408)

```diff
-       let op = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wp;
-       const gp = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mp) * Math.pow(op, pp),
-         Zp = Math.round(Gp * gp * (Math.random() - .5) * 2);
-       return Math.min(cp, gp + Zp)
+       var JD, FD, kD;
+       const {
+         chunkGridOrigin: sD,
+         camera: UD
+       } = DD;
+       if (null === sD) return;
+       const xD = [UD.position.x, UD.position.y, UD.position.z],
+         dD = [0, 2].map((DD => Math.floor((xD[DD] + sD[DD]) / bD.g.cj))),
+         uD = DD.chunkGridCentre;
+       if (null !== uD && uD.every(((DD, JD) => DD === dD[JD]))) return;
+       const jD = null === (JD = null === (FD = DD.chunkGrid) || void 0 === FD ? void 0 : FD.isVisible) || void 0 === JD || JD;
+       null === (kD = DD.chunkGrid) || void 0 === kD || kD.dispose();
+       const [tD, eD] = [0, 2].map(((DD, JD) => {
+         const FD = [];
+         for (let kD = dD[JD] - XD; kD <= dD[JD] + XD + 1; kD++) FD.push(kD * bD.g.cj - sD[DD]);
+         return FD
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L412` → after: `L804-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L804-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L804-L823) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L412)

```diff
-       return pp && pp._delegate ? pp._delegate : pp
+       const {
+         camera: JD,
+         translucent: FD
+       } = DD, kD = [JD.position.x, JD.position.y, JD.position.z], sD = DD.translucentSortedFrom;
+       if (null !== sD && Math.hypot(kD[0] - sD[0], kD[1] - sD[1], kD[2] - sD[2]) < QD) return;
+       DD.translucentSortedFrom = kD;
+       const UD = new Float64Array(FD.count),
+         xD = new Uint32Array(FD.count);
+       for (let pD = 0; pD < FD.count; pD++) {
+         const DD = FD.Se[3 * pD] - kD[0],
+           JD = FD.Se[3 * pD + 1] - kD[1],
+           sD = FD.Se[3 * pD + 2] - kD[2];
+         UD[pD] = DD * DD + JD * JD + sD * sD, xD[pD] = pD
+       }
+       xD.sort(((DD, JD) => UD[JD] - UD[DD]));
+       const dD = new Float32Array(3 * FD.count),
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L458-L469` → after: `L826-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L826-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L826-L831) · [Before (L458-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L458-L469)

```diff
-     function qp(pp) {
-       return pp !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Dp || (Dp = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(pp) ? function() {
-         for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
-         return pp.apply(Up(this), gp), ip(ap.get(this))
-       } : function() {
-         for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
-         return ip(pp.apply(Up(this), gp))
-       } : function(op) {
-         for (var gp = arguments.length, Zp = new Array(gp > 1 ? gp - 1 : 0), Tp = 1; Tp < gp; Tp++) Zp[Tp - 1] = arguments[Tp];
-         const zp = pp.call(Up(this), op, ...Zp);
-         return Ip.set(zp, op.sort ? op.sort() : [op]), ip(zp)
-       }
+     function yJ(DD, JD) {
+       const FD = (FD, kD, sD) => new zD.g(0 === FD ? DD[0] : JD[0], 0 === kD ? DD[1] : JD[1], 0 === sD ? DD[2] : JD[2]),
+         kD = [];
+       for (const sD of [0, 1])
+         for (const DD of [0, 1]) kD.push([FD(0, sD, DD), FD(1, sD, DD)], [FD(sD, 0, DD), FD(sD, 1, DD)], [FD(sD, DD, 0), FD(sD, DD, 1)]);
+       return kD
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L473-L489` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L835) · [Before (L473-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L473-L489)

```diff
-       return "function" === typeof pp ? qp(pp) : (pp instanceof IDBTransaction && function(pp) {
-         if (Bp.has(pp)) return;
-         const op = new Promise(((op, gp) => {
-           const Zp = () => {
-               pp.removeEventListener("complete", Tp), pp.removeEventListener("error", zp), pp.removeEventListener("abort", zp)
-             },
-             Tp = () => {
-               op(), Zp()
-             },
-             zp = () => {
-               gp(pp.error || new DOMException("AbortError", "AbortError")), Zp()
-             };
-           pp.addEventListener("complete", Tp), pp.addEventListener("error", zp), pp.addEventListener("abort", zp)
-         }));
-         Bp.set(pp, op)
-       }(pp), op = pp, (Op || (Op = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((pp => op instanceof pp)) ? new Proxy(pp, jp) : pp);
- ... (1 more removed lines; see GitHub link above)
+       return [Math.sin(DD.heading) * Math.cos(DD.pitch), -Math.sin(DD.pitch), Math.cos(DD.heading) * Math.cos(DD.pitch)]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L493-L512` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L839) · [Before (L493-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L493-L512)

```diff
-       if (pp instanceof IDBRequest) return function(pp) {
-         const op = new Promise(((op, gp) => {
-           const Zp = () => {
-               pp.removeEventListener("success", Tp), pp.removeEventListener("error", zp)
-             },
-             Tp = () => {
-               op(ip(pp.result)), Zp()
-             },
-             zp = () => {
-               gp(pp.error), Zp()
-             };
-           pp.addEventListener("success", Tp), pp.addEventListener("error", zp)
-         }));
-         return op.then((op => {
-           op instanceof IDBCursor && ap.set(op, pp)
-         })).catch((() => {})), bp.set(op, pp), op
- ... (4 more removed lines; see GitHub link above)
+       return [Math.cos(DD), 0, -Math.sin(DD)]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L519-L530` → after: `L842-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L842-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L842-L845) · [Before (L519-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L519-L530)

```diff
-     function vp(pp, op) {
-       if (!(pp instanceof IDBDatabase) || op in pp || "string" !== typeof op) return;
-       if (Vp.get(op)) return Vp.get(op);
-       const gp = op.replace(/FromIndex$/, ""),
-         Zp = op !== gp,
-         Tp = dp.includes(gp);
-       if (!(gp in (Zp ? IDBIndex : IDBObjectStore).prototype) || !Tp && !rp.includes(gp)) return;
-       const zp = async function(pp) {
-         const op = this.transaction(pp, Tp ? "readwrite" : "readonly");
-         let zp = op.store;
-         for (var Op = arguments.length, Dp = new Array(Op > 1 ? Op - 1 : 0), ap = 1; ap < Op; ap++) Dp[ap - 1] = arguments[ap];
-         return Zp && (zp = zp.index(Dp.shift())), (await Promise.all([zp[gp](...Dp), Tp && op.done]))[0]
+     function GJ(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: DJ,
+         pitch: JJ
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L532-L550` → after: `L847-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L847-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L847-L859) · [Before (L532-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L532-L550)

```diff
-       return Vp.set(op, zp), zp
-     }
-     jp = (pp => ({
-       ...pp,
-       get: (op, gp, Zp) => vp(op, gp) || pp.get(op, gp, Zp),
-       has: (op, gp) => !!vp(op, gp) || pp.has(op, gp)
-     }))(jp);
-     class Sp {
-       constructor(pp) {
-         this.container = pp
-       }
-       getPlatformInfoString() {
-         return this.container.getProviders().map((pp => {
-           if (function(pp) {
-               const op = pp.getComponent();
-               return "VERSION" === (null === op || void 0 === op ? void 0 : op.type)
- ... (3 more removed lines; see GitHub link above)
+       const sD = [DD.max[0] - DD.min[0], DD.max[1] - DD.min[1], DD.max[2] - DD.min[2]],
+         UD = hJ(kD),
+         xD = rJ(kD.heading),
+         dD = IJ(UD, xD),
+         uD = Math.tan(FD / 2),
+         pD = uD * JD;
+       let zD = 1;
+       for (const jD of [-sD[0] / 2, sD[0] / 2])
+         for (const DD of [-sD[1] / 2, sD[1] / 2])
+           for (const JD of [-sD[2] / 2, sD[2] / 2]) {
+             const FD = [jD, DD, JD],
+               kD = qJ(FD, UD);
+             zD = Math.max(zD, Math.abs(qJ(FD, xD)) / pD - kD, Math.abs(qJ(FD, dD)) / uD - kD)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L552-L553` → after: `L861-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L861-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L861-L864) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L552-L553)

```diff
-           return null
-         })).filter((pp => pp)).join(" ")
+       return {
+         position: fJ([DD.min[0] + sD[0] / 2, DD.min[1] + sD[1] / 2, DD.min[2] + sD[2] / 2], nJ(UD, -zD * FJ)),
+         heading: kD.heading,
+         pitch: kD.pitch
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L615-L619` → after: `L868-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L868-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L868-L876) · [Before (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L615-L619)

```diff
-     function Zo(pp, op) {
-       try {
-         pp.container.YK(op)
-       } catch (gp) {
-         Ap.debug(`Component ${op.name} failed to register with FirebaseApp ${pp.name}`, gp)
+     function BJ(DD, JD, FD) {
+       const kD = SJ(DD),
+         sD = SJ(FD),
+         UD = fJ(DD.position, nJ(JD, -1)),
+         xD = [0, 1, 2].reduce(((DD, JD) => fJ(DD, nJ(sD[JD], qJ(UD, kD[JD])))), [0, 0, 0]);
+       return {
+         position: fJ(JD, xD),
+         heading: FD.heading,
+         pitch: FD.pitch
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L623-L624` → after: `L880-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L880-L881) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L623-L624)

```diff
-     function To(pp, op) {
-       pp.container.addOrOverwriteComponent(op)
+     function LJ(DD) {
+       return nJ(fJ(DD.min, DD.max), .5)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L628-L632` → after: `L885-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L885-L887) · [Before (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L628-L632)

```diff
-       const op = pp.name;
-       if (go.has(op)) return Ap.debug(`There were multiple attempts to register component ${op}.`), !1;
-       go.set(op, pp);
-       for (const gp of oo.values()) Zo(gp, pp);
-       return !0
+       const JD = hJ(DD),
+         FD = rJ(DD.heading);
+       return [JD, FD, IJ(JD, FD)]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L636-L639` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L891) · [Before (L636-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L636-L639)

```diff
-       const gp = pp.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return gp && gp.triggerHeartbeat(), pp.container.getProvider(op)
+       return [DD[0] + JD[0], DD[1] + JD[1], DD[2] + JD[2]]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L643-L644` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L895) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L643-L644)

```diff
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Np;
-       Oo(pp, op).clearInstance(gp)
+       return [DD[0] * JD, DD[1] * JD, DD[2] * JD]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L647-L696` → after: `L898-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L898-L899) · [Before (L647-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L647-L696)

```diff
-     function ao() {
-       go.clear()
-     }
-     const Bo = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
-       },
- ... (34 more removed lines; see GitHub link above)
+     function qJ(DD, JD) {
+       return DD[0] * JD[0] + DD[1] * JD[1] + DD[2] * JD[2]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L700-L727` → after: `L902-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L902-L903) · [Before (L700-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L700-L727)

```diff
-     function qo(pp) {
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         gp = pp;
-       if ("object" !== typeof op) {
-         op = {
-           name: op
-         }
-       }
-       const Tp = Object.assign({
-           name: Np,
-           automaticDataCollectionEnabled: !1
-         }, op),
-         Op = Tp.name;
-       if ("string" !== typeof Op || !Op) throw Io.create("bad-app-name", {
-         appName: String(Op)
-       });
- ... (12 more removed lines; see GitHub link above)
+     function IJ(DD, JD) {
+       return [DD[1] * JD[2] - DD[2] * JD[1], DD[2] * JD[0] - DD[0] * JD[2], DD[0] * JD[1] - DD[1] * JD[0]]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L730-L737` → after: `L924-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L924-L925) · [Before (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L730-L737)

```diff
-     function Co() {
-       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Np;
-       const op = oo.get(pp);
-       if (!op && pp === Np && (0, zp.x)()) return qo();
-       if (!op) throw Io.create("no-app", {
-         appName: pp
-       });
-       return op
+     function dD(DD, JD) {
+       JD.heading = DD.heading, JD.pitch = DD.pitch
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L740-L745` → after: `L928-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L928-L930) · [Before (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L740-L745)

```diff
-     function io() {
-       return Array.from(oo.values())
-     }
-     async function Uo(pp) {
-       const op = pp.name;
-       oo.has(op) && (oo.delete(op), await Promise.all(pp.container.getProviders().map((pp => pp.delete()))), pp.isDeleted = !0)
+     function uD(DD, JD) {
+       const FD = JD - DD;
+       return FD - UD * Math.floor((FD + Math.PI) / UD)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L748-L761` → after: `L933-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L933-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L933-L936) · [Before (L748-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L748-L761)

```diff
-     function ro(pp, op, gp) {
-       var Tp;
-       let zp = null !== (Tp = po[pp]) && void 0 !== Tp ? Tp : pp;
-       gp && (zp += `-${gp}`);
-       const Op = zp.match(/\s|\//),
-         Dp = op.match(/\s|\//);
-       if (Op || Dp) {
-         const pp = [`Unable to register library "${zp}" with version "${op}":`];
-         return Op && pp.push(`library name "${zp}" contains illegal characters (whitespace or "/")`), Op && Dp && pp.push("and"), Dp && pp.push(`version name "${op}" contains illegal characters (whitespace or "/")`), void Ap.warn(pp.join(" "))
-       }
-       zo(new Zp.g(`${zp}-version`, (() => ({
-         library: zp,
-         version: op
-       })), "VERSION"))
+     function pD(DD) {
+       if (!Number.isFinite(DD)) return DD;
+       const JD = DD - UD * Math.floor(DD / UD);
+       return JD < UD ? JD : 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L765-L766` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L940) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L765-L766)

```diff
-       if (null !== pp && "function" !== typeof pp) throw Io.create("invalid-log-argument");
-       (0, Tp.l)(pp, op)
+       return DD + uD(DD, JD)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L770` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L944) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L770)

```diff
-       (0, Tp.h)(pp)
+       return Math.max(-kD, Math.min(kD, DD))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L775-L813` → after: `L947-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L947-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L947-L949) · [Before (L775-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L775-L813)

```diff
-     function Fo() {
-       return Ro || (Ro = function(pp, op) {
-         let {
-           blocked: gp,
-           upgrade: Zp,
-           blocking: Tp,
-           terminated: zp
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const Op = indexedDB.open(pp, op),
-           Dp = ip(Op);
-         return Zp && Op.addEventListener("upgradeneeded", (pp => {
-           Zp(ip(Op.result), pp.oldVersion, pp.newVersion, ip(Op.transaction), pp)
-         })), gp && Op.addEventListener("blocked", (pp => gp(pp.oldVersion, pp.newVersion, pp))), Dp.then((pp => {
-           zp && pp.addEventListener("close", (() => zp())), Tp && pp.addEventListener("versionchange", (pp => Tp(pp.oldVersion, pp.newVersion, pp)))
-         })).catch((() => {})), Dp
-       }("firebase-heartbeat-database", 1, {
- ... (23 more removed lines; see GitHub link above)
+     function tD(DD, JD, FD) {
+       const kD = Math.cos(JD);
+       return FD[0] = kD * Math.sin(DD), FD[1] = -Math.sin(JD), FD[2] = kD * Math.cos(DD), FD
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L816-L872` → after: `L952-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L952-L954) · [Before (L816-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L816-L872)

```diff
-     function yo(pp) {
-       return `${pp.name}!${pp.options.appId}`
-     }
-     class so {
-       constructor(pp) {
-         this.container = pp, this._heartbeatsCache = null;
-         const op = this.container.getProvider("app").getImmediate();
-         this.NZp = new Lo(op), this._heartbeatsCachePromise = this.NZp.read().then((pp => (this._heartbeatsCache = pp, pp)))
-       }
-       async triggerHeartbeat() {
-         const pp = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           op = Jo();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== op && !this._heartbeatsCache.heartbeats.some((pp => pp.date === op))) return this._heartbeatsCache.heartbeats.push({
-           date: op,
-           agent: pp
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((pp => {
- ... (41 more removed lines; see GitHub link above)
+     function eD(DD, JD, FD, kD) {
+       const sD = Math.sqrt(DD * DD + FD * FD);
+       return sD < xD && Math.abs(JD) < xD || (sD >= xD && (kD.heading = Math.atan2(DD, FD)), kD.pitch = jD(Math.atan2(-JD, sD) + 0)), kD
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L875-L927` → after: `L957-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L957-L958) · [Before (L875-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L875-L927)

```diff
-     function Jo() {
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class Lo {
-       constructor(pp) {
-         this.app = pp, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, zp.V)() && (0, zp.ib)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(pp) {
-             try {
-               const op = await Fo();
-               return await op.transaction(So).objectStore(So).get(yo(pp))
- ... (37 more removed lines; see GitHub link above)
+     function yD(DD, JD) {
+       return eD(DD[0], DD[1], DD[2], JD)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L930-L1115` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L961-L962) · [Before (L930-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L930-L1115)

```diff
-     function ko(pp) {
-       return (0, zp.r)(JSON.stringify({
-         version: 2,
-         heartbeats: pp
-       })).length
-     }
-     var Mo;
-     Mo = "", zo(new Zp.g("platform-logger", (pp => new Sp(pp)), "PRIVATE")), zo(new Zp.g("heartbeat", (pp => new so(pp)), "PRIVATE")), ro(Rp, Fp, Mo), ro(Rp, Fp, "esm2017"), ro("fire-js", "")
-   },
-   42845: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Dp,
-       g: () => Tp
-     });
-     var Zp = gp(42847);
-     class Tp {
- ... (170 more removed lines; see GitHub link above)
+     function hD(DD, JD, FD) {
+       return eD(JD[0] - DD[0], JD[1] - DD[1], JD[2] - DD[2], FD)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L1118` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L965) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L1118)

```diff
-   42851: (pp, op, gp) => {
+   43754: (DD, JD, FD) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L1120-L1123` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L967) · [Before (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L1120-L1123)

```diff
-       c: () => Tp,
-       e: () => Bp,
-       h: () => Ip,
-       l: () => lp
+       c: () => xD
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L1125-L1201` → after: `L969-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L969-L970) · [Before (L1125-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L1125-L1201)

```diff
-     const Zp = [];
-     var Tp;
-     ! function(pp) {
-       pp[pp.DEBUG = 0] = "DEBUG", pp[pp.VERBOSE = 1] = "VERBOSE", pp[pp.INFO = 2] = "INFO", pp[pp.WARN = 3] = "WARN", pp[pp.ERROR = 4] = "ERROR", pp[pp.SILENT = 5] = "SILENT"
-     }(Tp || (Tp = {}));
-     const zp = {
-         debug: Tp.DEBUG,
-         verbose: Tp.VERBOSE,
-         info: Tp.INFO,
-         warn: Tp.WARN,
-         error: Tp.ERROR,
-         silent: Tp.SILENT
-       },
-       Op = Tp.INFO,
-       Dp = {
-         [Tp.DEBUG]: "log",
- ... (61 more removed lines; see GitHub link above)
+     var kD = FD(4121),
+       sD = FD(4129);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L1203-L1206` → after: `L972-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L972-L973) · [Before (L1203-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L1203-L1206)

```diff
-     function Ip(pp) {
-       Zp.forEach((op => {
-         op.setLogLevel(pp)
-       }))
+     function UD() {
+       document.pointerLockElement && document.exitPointerLock()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L1209-L1232` → after: `L976-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/325.js#L976-L978) · [Before (L1209-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/325.js#L1209-L1232)

```diff
-     function lp(pp, op) {
-       for (const gp of Zp) {
-         let Zp = null;
-         op && op.level && (Zp = zp[op.level]), gp.userLogHandler = null === pp ? null : function(op, gp) {
-           for (var zp = arguments.length, Op = new Array(zp > 2 ? zp - 2 : 0), Dp = 2; Dp < zp; Dp++) Op[Dp - 2] = arguments[Dp];
-           const ap = Op.map((pp => {
-             if (null == pp) return null;
-             if ("string" === typeof pp) return pp;
-             if ("number" === typeof pp || "boolean" === typeof pp) return pp.toString();
-             if (pp instanceof Error) return pp.message;
-             try {
-               return JSON.stringify(pp)
-             } catch (op) {
-               return null
-             }
-           })).filter((pp => pp)).join(" ");
- ... (8 more removed lines; see GitHub link above)
+     function xD() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UD;
+       (0, sD.s)(kD.j.PointerLock, kD.l.Releasing, 0, 0, 0), DD()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L5-L18` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L4-L7) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L5-L18)

```diff
-   42857: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       getAnalytics: () => eo,
-       getGoogleAnalyticsClientId: () => pg,
-       initializeAnalytics: () => fo,
-       isSupported: () => Ko,
-       logEvent: () => zg,
-       setAnalyticsCollectionEnabled: () => Zg,
-       setConsent: () => Og,
-       setCurrentScreen: () => No,
-       setDefaultEventParameters: () => Tg,
-       setUserId: () => og,
-       setUserProperties: () => gg,
-       settings: () => ho
+   44634: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => uD,
+       h: () => dD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L20-L41` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L9-L12) · [Before (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L20-L41)

```diff
-     var Zp = gp(42838),
-       Tp = gp(42851),
-       zp = gp(42847),
-       Op = gp(42845);
-     let Dp, ap;
-     const Bp = new WeakMap,
-       Ip = new WeakMap,
-       lp = new WeakMap,
-       bp = new WeakMap,
-       jp = new WeakMap;
-     let qp = {
-       get(pp, op, gp) {
-         if (pp instanceof IDBTransaction) {
-           if ("done" === op) return Ip.get(pp);
-           if ("objectStoreNames" === op) return pp.objectStoreNames || lp.get(pp);
-           if ("store" === op) return gp.objectStoreNames[1] ? void 0 : gp.objectStore(gp.objectStoreNames[0])
- ... (6 more removed lines; see GitHub link above)
+     var kD = FD(4323),
+       sD = FD(1447),
+       UD = FD(41669),
+       xD = FD(1349);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L44-L74` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L15) · [Before (L44-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L44-L74)

```diff
-       return pp !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (ap || (ap = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(pp) ? function() {
-         for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
-         return pp.apply(rp(this), gp), Up(Bp.get(this))
-       } : function() {
-         for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
-         return Up(pp.apply(rp(this), gp))
-       } : function(op) {
-         for (var gp = arguments.length, Zp = new Array(gp > 1 ? gp - 1 : 0), Tp = 1; Tp < gp; Tp++) Zp[Tp - 1] = arguments[Tp];
-         const zp = pp.call(rp(this), op, ...Zp);
-         return lp.set(zp, op.sort ? op.sort() : [op]), Up(zp)
-       }
-     }
- 
-     function ip(pp) {
-       return "function" === typeof pp ? Cp(pp) : (pp instanceof IDBTransaction && function(pp) {
-         if (Ip.has(pp)) return;
- ... (15 more removed lines; see GitHub link above)
+       return `AchievementDifficulty-${DD}`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L78-L117` → after: `L19-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L19-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L19-L38) · [Before (L78-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L78-L117)

```diff
-       if (pp instanceof IDBRequest) return function(pp) {
-         const op = new Promise(((op, gp) => {
-           const Zp = () => {
-               pp.removeEventListener("success", Tp), pp.removeEventListener("error", zp)
-             },
-             Tp = () => {
-               op(Up(pp.result)), Zp()
-             },
-             zp = () => {
-               gp(pp.error), Zp()
-             };
-           pp.addEventListener("success", Tp), pp.addEventListener("error", zp)
-         }));
-         return op.then((op => {
-           op instanceof IDBCursor && Bp.set(op, pp)
-         })).catch((() => {})), jp.set(op, pp), op
- ... (24 more removed lines; see GitHub link above)
+       let {
+         difficulty: JD,
+         labelShown: FD = !0
+       } = DD;
+       const {
+         t: uD
+       } = (0, sD.I)(), pD = kD.h.indexOf(JD) + 1;
+       return (0, xD.jsxs)("span", {
+         className: `AchievementDifficultyPips ${dD(JD)}`,
+         children: [(0, xD.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: kD.h.map(((DD, JD) => (0, xD.jsx)("span", {
+             className: JD < pD ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, DD)))
+         }), (0, xD.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L119-L138` → after: `L40-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L40-L48) · [Before (L119-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L119-L138)

```diff
-     qp = (pp => ({
-       ...pp,
-       get: (op, gp, Zp) => Sp(op, gp) || pp.get(op, gp, Zp),
-       has: (op, gp) => !!Sp(op, gp) || pp.has(op, gp)
-     }))(qp);
-     const Rp = "@firebase/installations",
-       Fp = "0.6.4",
-       Ap = 1e4,
-       yp = `w:${Fp}`,
-       sp = "FIS_v2",
-       Jp = 36e5,
-       Lp = {
-         "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
-         "not-registered": "Firebase Installation is not registered.",
-         "installation-not-found": "Firebase Installation not found.",
-         "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
- ... (4 more removed lines; see GitHub link above)
+   },
+   44657: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => dD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1447),
+       xD = FD(1349);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L141` → after: `L51-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L51-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L51-L84) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L141)

```diff
-       return pp instanceof zp.h && pp.code.includes("request-failed")
+       let {
+         value: JD,
+         target: FD,
+         compact: kD = !1
+       } = DD;
+       const {
+         t: dD,
+         selectedLanguage: uD
+       } = (0, UD.I)(), pD = dD("achievements:progress", {
+         value: JD.toLocaleString(uD.code),
+         target: FD.toLocaleString(uD.code)
+       });
+       return (0, xD.jsxs)("div", {
+         className: sD()("AchievementProgress", {
+           Compact: kD
+         }),
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L146` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L100-L101) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L146)

```diff
-         projectId: op
+         rarity: JD,
+         className: FD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L148` → after: `L103-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L103-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L103-L112) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L148)

```diff
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${op}/installations`
+       const {
+         t: kD,
+         selectedLanguage: pD
+       } = (0, UD.I)();
+       return (0, uD.jsxs)("span", {
+         className: sD()("AchievementRarityLabel", `AchievementRarity-${JD.tier}`, FD),
+         children: [(0, uD.jsx)(xD.e, {
+           name: "gem"
+         }), (0, dD.t)(kD, pD.code, JD)]
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L153-L158` → after: `L140-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L140-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L140-L145) · [Before (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L153-L158)

```diff
-         token: pp.token,
-         requestStatus: 2,
-         expiresIn: (op = pp.expiresIn, Number(op.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var op
+         key: DD[0].key,
+         tiers: DD,
+         face: sD,
+         next: UD,
+         toClaim: xD
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L160-L167` → after: `L147-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L147-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L147-L159) · [Before (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L160-L167)

```diff
-     async function mp(pp, op) {
-       const gp = (await op.json()).error;
-       return kp.create("request-failed", {
-         requestName: pp,
-         serverCode: gp.code,
-         serverMessage: gp.message,
-         serverStatus: gp.status
-       })
+ 
+     function dD(DD) {
+       if (0 === DD.toClaim.length) return null;
+       const JD = DD.toClaim.filter((DD => DD.claimableHere)),
+         FD = JD.length > 0 ? JD : DD.toClaim;
+       let kD = 0;
+       for (const sD of FD) kD += sD.xp;
+       return {
+         keys: JD.map((DD => DD.key)),
+         xp: kD,
+         rewards: (0, sD.j)(FD.map((DD => DD.reward))),
+         here: JD.length > 0
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L171-L178` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L163-L165) · [Before (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L171-L178)

```diff
-       let {
-         apiKey: op
-       } = pp;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": op
-       })
+       let JD = null;
+       for (const FD of DD.toClaim) FD.claimableHere && (null === JD || FD.unlockedAt > JD) && (JD = FD.unlockedAt);
+       return JD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L182-L192` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L169-L170) · [Before (L182-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L182-L192)

```diff
-       let {
-         refreshToken: gp
-       } = op;
-       const Zp = Wp(pp);
-       return Zp.append("Authorization", function(pp) {
-         return `${sp} ${pp}`
-       }(gp)), Zp
-     }
-     async function Gp(pp) {
-       const op = await pp();
-       return op.status >= 500 && op.status < 600 ? pp() : op
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return jD((0, UD.q)(DD, JD, FD).filter((DD => !(0, kD.Z)(DD.definition, FD))), (0, kD.P)(JD))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L195-L198` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L173-L174) · [Before (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L195-L198)

```diff
-     function wp(pp) {
-       return new Promise((op => {
-         setTimeout(op, pp)
-       }))
+     function zD(DD, JD) {
+       return (0, kD.S)(DD, JD).length > 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L202-L207` → after: `L177-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L177-L181) · [Before (L202-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L202-L207)

```diff
-     function Hp() {
-       try {
-         const pp = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(pp), pp[0] = 112 + pp[0] % 16;
-         const op = function(pp) {
-           const op = (gp = pp, btoa(String.fromCharCode(...gp)).replace(/\+/g, "-").replace(/\//g, "_"));
+     function jD(DD, JD) {
+       const FD = new Map(DD.map((DD => [DD.id, DD]))),
+         kD = new Map;
+       for (const UD of JD) {
+         const DD = UD.ids.flatMap((DD => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L209-L213` → after: `L183-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L183-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L183-L190) · [Before (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L209-L213)

```diff
-           return op.substr(0, 22)
-         }(pp);
-         return Pp.test(op) ? op : ""
-       } catch (pp) {
-         return ""
+           return null !== (JD = FD.get(DD)) && void 0 !== JD ? JD : []
+         }));
+         for (const JD of UD.ids) kD.set(JD, DD)
+       }
+       const sD = [];
+       for (const UD of DD) {
+         const DD = kD.get(UD.id);
+         DD ? DD[0] === UD && sD.push(xD(DD)) : sD.push(xD([UD]))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L218` → after: `L196-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L196-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L196-L203) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L218)

```diff
-       return `${pp.appName}!${pp.appId}`
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       const FD = DD.scopes.filter((DD => DD !== kD.W)),
+         sD = DD => {
+           if (DD.scope === kD.W) return FD.length;
+           const JD = FD.indexOf(DD.scope);
+           return -1 === JD ? FD.length + 1 : JD
+         };
+       return DD.shown.sets.filter((DD => zD(DD, JD))).sort(((DD, JD) => sD(DD) - sD(JD)))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L223-L232` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L207) · [Before (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L223-L232)

```diff
-       const gp = Yp(pp);
-       Ep(gp, op),
-         function(pp, op) {
-           const gp = tp();
-           gp && gp.postMessage({
-             key: pp,
-             fid: op
-           });
-           ep()
-         }(gp, op)
+       return DD.tiers.some((DD => DD.key === JD))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L236-L238` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L211-L212) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L236-L238)

```diff
-       const gp = xp.get(pp);
-       if (gp)
-         for (const Zp of gp) Zp(op)
+       var FD;
+       return null !== (FD = DD.tiers.find((DD => DD.key === JD))) && void 0 !== FD ? FD : DD.face
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L242-L245` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L215-L216) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L242-L245)

```diff
-     function tp() {
-       return !hp && "BroadcastChannel" in self && (hp = new BroadcastChannel("[Firebase] FID Change"), hp.onmessage = pp => {
-         Ep(pp.data.key, pp.data.fid)
-       }), hp
+     function hD(DD, JD) {
+       return DD.tiers.filter((DD => DD !== JD))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L248-L249` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L219-L221) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L248-L249)

```diff
-     function ep() {
-       0 === xp.size && hp && (hp.close(), hp = null)
+     function rD(DD, JD) {
+       var FD;
+       return null !== (FD = DD.find((DD => eD(DD, JD)))) && void 0 !== FD ? FD : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L254-L391` → after: `L224-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L224-L228) · [Before (L254-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L254-L391)

```diff
-     function Np() {
-       return Kp || (Kp = function(pp, op) {
-         let {
-           blocked: gp,
-           upgrade: Zp,
-           blocking: Tp,
-           terminated: zp
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const Op = indexedDB.open(pp, op),
-           Dp = Up(Op);
-         return Zp && Op.addEventListener("upgradeneeded", (pp => {
-           Zp(Up(Op.result), pp.oldVersion, pp.newVersion, Up(Op.transaction))
-         })), gp && Op.addEventListener("blocked", (() => gp())), Dp.then((pp => {
-           zp && pp.addEventListener("close", (() => zp())), Tp && pp.addEventListener("versionchange", (() => Tp()))
-         })).catch((() => {})), Dp
-       }("firebase-installations-database", 1, {
- ... (122 more removed lines; see GitHub link above)
+     function GD(DD) {
+       var JD, FD;
+       let kD = null;
+       for (const xD of DD) {
+         var sD;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L393-L396` → after: `L230-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L230-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L230-L234) · [Before (L393-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L393-L396)

```diff
-           installationEntry: op,
-           registrationPromise: gp
-         } = await Zo(pp);
-         return gp || op
+           next: DD
+         } = xD;
+         if (!DD || !(0, UD.v)(DD)) continue;
+         const JD = null === (sD = kD) || void 0 === sD ? void 0 : sD.next;
+         (!JD || (0, UD.h)(DD, JD) < 0) && (kD = xD)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L398` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L236) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L398)

```diff
-       return op
+       return null !== (JD = null === (FD = kD) || void 0 === FD ? void 0 : FD.key) && void 0 !== JD ? JD : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L401-L406` → after: `L239-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L239-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L239-L279) · [Before (L401-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L401-L406)

```diff
-     function zo(pp) {
-       return go(pp, (pp => {
-         if (!pp) throw kp.create("installation-not-found");
-         return Oo(pp)
-       }))
-     }
+     function BD(DD, JD) {
+       var FD, kD, sD, xD, dD;
+       let pD = null;
+       for (const UD of JD) {
+         const DD = uD(UD);
+         null !== DD && (null === pD || DD > pD.at) && (pD = {
+           key: UD.key,
+           at: DD
+         })
+       }
+       if (pD) return pD.key;
+       const zD = null === (FD = JD[0]) || void 0 === FD ? void 0 : FD.face.scope,
+         jD = void 0 !== zD && DD.scopes.includes(zD) ? GD(JD) : null;
+       if (null !== jD) return jD;
+       const tD = null !== (kD = null !== (sD = null !== (xD = JD.find((DD => {
+         let {
+ ... (25 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L417-L418` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L283) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L417-L418)

```diff
-         appConfig: gp,
-         heartbeatServiceProvider: Zp
+         achRarities: JD
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L420-L432` → after: `L285-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L285-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L285-L309) · [Before (L420-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L420-L432)

```diff
-       const Tp = function(pp, op) {
-           let {
-             fid: gp
-           } = op;
-           return `${np(pp)}/${gp}/authTokens:generate`
-         }(gp, op),
-         zp = cp(gp, op),
-         Op = Zp.getImmediate({
-           optional: !0
-         });
-       if (Op) {
-         const pp = await Op.getHeartbeatsHeader();
-         pp && zp.append("x-firebase-client", pp)
+       return new Map(Object.entries(JD).map((DD => {
+         let [JD, {
+           achPercent: FD,
+           achTier: kD
+         }] = DD;
+         return [JD, {
+           percent: FD,
+           tier: kD
+         }]
+       })))
+     }
+     var xD = FD(1927),
+       dD = FD(1393),
+       uD = FD(18);
+ 
+     function pD() {
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L434-L447` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L311-L312) · [Before (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L434-L447)

```diff
-       const Dp = {
-           installation: {
-             sdkVersion: yp,
-             appId: gp.appId
-           }
-         },
-         ap = {
-           method: "POST",
-           headers: zp,
-           body: JSON.stringify(Dp)
-         },
-         Bp = await Gp((() => fetch(Tp, ap)));
-       if (Bp.ok) {
-         return Xp(await Bp.json())
+       get() {
+         return this.rarities
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L449-L497` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L314-L316) · [Before (L449-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L449-L497)

```diff
-       throw await mp("Generate Auth Token", Bp)
-     }
-     async function ao(pp) {
-       let op, gp = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const Zp = await go(pp.appConfig, (Zp => {
-         if (!Io(Zp)) throw kp.create("not-registered");
-         const Tp = Zp.authToken;
-         if (!gp && function(pp) {
-             return 2 === pp.requestStatus && ! function(pp) {
-               const op = Date.now();
-               return op < pp.creationTime || pp.creationTime + pp.expiresIn < op + Jp
-             }(pp)
-           }(Tp)) return Zp;
-         if (1 === Tp.requestStatus) return op = async function(pp, op) {
-           let gp = await Bo(pp.appConfig);
-           for (; 1 === gp.authToken.requestStatus;) await wp(100), gp = await Bo(pp.appConfig);
- ... (33 more removed lines; see GitHub link above)
+       subscribe(DD) {
+         return this.listeners.add(DD), () => {
+           this.listeners.delete(DD)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L499-L501` → after: `L318-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L318-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L318-L336) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L499-L501)

```diff
-       }));
-       return op ? await op : Zp.authToken
-     }
+       }
+       load() {
+         const DD = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && DD - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = DD, this.fetchRarities().then((DD => {
+           this.mocked || this.set(UD(DD))
+         }), (DD => {
+           console.error("Failed to load achievement rarities", DD)
+         })).finally((() => {
+           this.fetching = !1
+         })))
+       }
+       setMock(DD) {
+         this.mocked = !0, this.set(UD(DD))
+       }
+       set(DD) {
+         this.rarities = DD;
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L503-L513` → after: `L338-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/326.js#L338-L342) · [Before (L503-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/326.js#L503-L513)

```diff
-     function Bo(pp) {
-       return go(pp, (pp => {
-         if (!Io(pp)) throw kp.create("not-registered");
-         const op = pp.authToken;
-         return 1 === (gp = op).requestStatus && gp.requestTime + Ap < Date.now() ? Object.assign(Object.assign({}, pp), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : pp;
-         var gp
-       }))
+     function jD() {
+       const [DD, JD] = (0, kD.useState)((() => zD.get()));
+       return (0, kD.useEffect)((() => (zD.load(), JD(zD.get()), zD.subscribe((() => {
+         JD(zD.get())
+       })))), []), DD
```
