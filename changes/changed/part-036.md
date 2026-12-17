# Changed — Bundle Modifications Report (Part 036 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `36 / 102` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 035](part-035.md) · [Part 037 →](part-037.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 59. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L583-L596` → after: `L766-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L766-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L766-L790) · [Before (L583-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L583-L596)

```diff
-       markClaimed(ww) {
-         const Pw = this.withClaimed(ww);
-         Pw !== this.snapshot && (this.snapshot = Pw, this.notify())
-       }
-       withClaimed(ww) {
-         const Pw = ww.filter((ww => !Object.hasOwn(this.snapshot.claims, ww)));
-         if (0 === Pw.length) return this.snapshot;
-         const Uw = Math.floor(Date.now() / 1e3),
-           Fw = sw(this.snapshot.claims);
-         for (const Dw of Pw) Fw[Dw] = Uw;
-         return this.buildSnapshot({
-           ...this.snapshot,
-           claims: Fw
-         })
+       initOf(OO, DO) {
+         const MO = this.memory().buffer;
+         if (OO.byteLength !== TO.kb) return this.crash(UO, `worker-out Init record at ${DO} is ${OO.byteLength} bytes, not a view`), null;
+         const SO = new DataView(OO.buffer, OO.byteOffset, TO.kb),
+           HO = SO.getUint32(0, !0),
+           IO = SO.getUint32(4, !0);
+         return HO + IO > MO.byteLength ? (this.crash(UO, `worker-out Init record at ${DO} names ${IO} bytes at ${HO} outside ${MO.byteLength} bytes of memory`), null) : new Uint8Array(MO, HO, IO)
+       }
+       forEachOut(OO, DO, MO, SO, HO, IO, uO) {
+         if (!this.headerReadable()) return;
+         const kO = this.headerView(),
+           aO = kO[MO],
+           QO = kO[SO];
+         if (0 === QO) return;
+         const LO = this.memory().buffer;
+         if (aO % 4 !== 0 || aO + QO > LO.byteLength) return void this.crash(OO, `${DO} of ${QO} bytes at ${aO} outside ${LO.byteLength} bytes of memory`);
+ ... (9 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L598-L616` → after: `L792-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L792-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L792-L808) · [Before (L598-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L598-L616)

```diff
-       withCreatorGameFirst(ww, Pw) {
-         var Uw;
-         const {
-           creatorGames: Fw,
-           creatorSet: Dw
-         } = this.snapshot, uw = null === (Uw = (0, ow.l)(ww)) || void 0 === Uw ? void 0 : Uw.scope;
-         if (!Dw || uw !== Dw.game.scope) return Fw;
-         const jw = Fw.filter((ww => ww.scope !== uw));
-         return [{
-           scope: uw,
-           name: Dw.game.name,
-           playedAt: Pw
-         }, ...jw].slice(0, pw.f)
-       }
-       buildSnapshot(ww) {
-         return (0, Qw.b)(ww, this.st)
- ... (3 more removed lines; see GitHub link above)
+       forEachEvent(OO) {
+         if (this.stopped || null === this.lastHeader) return;
+         const DO = this.headerView(),
+           MO = DO[TO.gb.EventsPtr],
+           SO = DO[TO.gb.EventsLen];
+         if (0 === SO) return;
+         const HO = this.memory().buffer;
+         if (MO % 4 !== 0 || MO + SO > HO.byteLength) return void this.crash(rO, `events of ${SO} bytes at ${MO} outside ${HO.byteLength} bytes of memory`);
+         const IO = new DataView(HO, MO, SO);
+         let uO = 0;
+         for (; uO < SO;) {
+           const DO = uO + TO.W,
+             MO = DO <= SO ? IO.getUint32(uO, !0) : -1,
+             HO = MO >>> 16;
+           if (MO < 0 || HO > SO - DO) return void this.crash(rO, `event record at ${uO} overruns its ${SO} bytes`);
+           OO(65535 & MO, IO, DO, HO), uO = DO + (0, TO.re)(HO)
+ ... (1 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L618-L632` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L810-L811) · [Before (L618-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L618-L632)

```diff
-     }
- 
-     function nw() {
-       return {
-         hasRecord: !1,
-         releasedScopes: Kw.e.releasedSets,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: (0, Fw.m)(),
-         claims: (0, Fw.m)(),
-         counters: (0, Fw.m)(),
-         showcase: [],
-         creatorGames: [],
-         creatorSet: null,
-         companions: (0, Fw.m)()
+       crashOn(OO, DO) {
+         DO instanceof SO.d ? this.crash(rO, DO.message) : this.crash(OO, DO)
```

#### 62. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L634-L644` → after: `L813-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L813-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L813-L820) · [Before (L634-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L634-L644)

```diff
-     }
- 
-     function sw(ww) {
-       const Pw = (0, Fw.m)();
-       for (const Uw in ww) Pw[Uw] = ww[Uw];
-       return Pw
-     }
-     const aw = new Ww(new class {
-       constructor() {
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Zw.b.subscribe("connectedGameChanged", (() => {
-           (0, Ew.e)().websocketUrl !== this.queuedFor && this.dropQueued()
+       retire() {
+         this.stopped = !0
+       }
+       crash(OO, DO) {
+         this.stopped || (this.stopped = !0, this.handlers.onCrash({
+           site: OO,
+           error: DO,
+           header: this.lastHeader
```

#### 63. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L647-L655` → after: `L823-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L823-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L823-L824) · [Before (L647-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L647-L655)

```diff
-       send(ww) {
-         if (null === (0, Ew.e)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, Ew.e)().websocketUrl), this.queued.push(ww);
-         try {
-           this.flush()
-         } catch (Pw) {
-           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Pw), !1
-         }
-         return !0
+       headerWord(OO) {
+         return this.headerReadable() ? this.headerView()[OO] : 0
```

#### 64. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L657-L658` → after: `L826-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L826-L827) · [Before (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L657-L658)

```diff
-       dropQueued() {
-         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
+       headerReadable() {
+         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
```

#### 65. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L660-L674` → after: `L829-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L829-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L829-L831) · [Before (L660-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L660-L674)

```diff
-       flush() {
-         const ww = Date.now();
-         for (; this.sentAtMs.length > 0 && ww - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
-         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
-           const Pw = this.queued.shift();
-           hw.gameBridge.send("achievementRequest", Pw), this.sentAtMs.push(ww)
-         }
-         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
-           this.timer = null;
-           try {
-             this.flush()
-           } catch (ww) {
-             this.dropQueued(), console.warn("Dropped achievement requests", ww)
-           }
-         }), this.sentAtMs[0] + 1e4 - ww))
+       readLoadCounts(OO) {
+         const DO = this.loadCountWords();
+         return null !== DO && (OO.chunksReceived = DO[TO.Ib.ChunksReceived], OO.chunksCancelled = this.headerView()[TO.gb.ChunksCancelled], OO.chunksStored = DO[TO.Ib.ChunksStored], OO.jobsSent = DO[TO.Ib.JobsSent], OO.jobsDone = DO[TO.Ib.JobsDone], OO.jobsInFlight = DO[TO.Ib.Job … [truncated]
```

#### 66. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L676` → after: `L833-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L833-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L833-L853) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L676)

```diff
-     })
+       readViewQueuedPrograms() {
+         var OO, DO;
+         const MO = null !== (OO = null === (DO = this.loadCountWords()) || void 0 === DO ? void 0 : DO[TO.Ib.ViewQueuedPrograms]) && void 0 !== OO ? OO : 0;
+         return 0 === MO ? null : MO - 1
+       }
+       readFirstViewWait(OO, DO) {
+         const MO = this.loadCountWords();
+         return null === MO ? null : [MO[TO.Ib.FirstViewLinkMs], MO[TO.Ib.FirstViewTerrainMs], MO[TO.Ib.FirstViewHeldMs], MO[TO.Ib.FirstViewOtherMs], MO[TO.Ib.FirstViewGaps], MO[TO.Ib.FirstViewGapMs], OO, DO]
+       }
+       loadCountWords() {
+         if (this.stopped || null === this.lastHeader) return null;
+         const OO = this.core.Yg();
+         if (0 === OO) return null;
+         const DO = this.memory().buffer;
+         return DO !== this.loadCountsBuffer && (this.loadCountsBuffer = DO, this.loadCounts = new Uint32Array(DO, OO, TO.Ab)), this.loadCounts
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L678` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L855) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L678)

```diff
-   44455: (ww, Pw, Uw) => {
+   41509: (OO, DO, MO) => {
```

#### 68. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L680-L682` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L857-L858) · [Before (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L680-L682)

```diff
-       e: () => Kw,
-       g: () => ow,
-       k: () => Lw
+       c: () => IO,
+       f: () => HO
```

#### 69. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L684-L687` → after: `L860-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L860-L861) · [Before (L684-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L684-L687)

```diff
-     var Fw = Uw(38042),
-       Dw = Uw(4508),
-       uw = Uw(4498),
-       jw = Uw(4506);
+     var TO = MO(7561);
+     let SO = null;
```

#### 70. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L690-L695` → after: `L864-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L864-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L864-L871) · [Before (L690-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L690-L695)

```diff
-       return (0, Dw.d)() || Fw.j.includes(ww)
-     }
- 
-     function ow(ww, Pw) {
-       let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       return (0, Dw.d)() || (0, Fw.h)(ww, Pw, Uw)
+       SO = {
+         scanned: !1
+       };
+       try {
+         return OO()
+       } finally {
+         SO = null
+       }
```

#### 71. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L698-L699` → after: `L874-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L874-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L874-L878) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L698-L699)

```diff
-     function Lw(ww, Pw) {
-       return Pw === jw.cb || (0, uw.j)(Pw) || ("all" === ww || ww.includes(Pw)) && pw(Pw)
+     function IO() {
+       const OO = SO;
+       if (null === OO) return (0, TO.b)();
+       const DO = (0, TO.b)(!OO.scanned);
+       return OO.scanned = !0, DO
```

#### 72. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L712` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L881) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L712)

```diff
-   41190: (ww, Pw, Uw) => {
+   41627: (OO, DO, MO) => {
```

#### 73. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L714-L717` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L883) · [Before (L714-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L714-L717)

```diff
-       d: () => Dw,
-       e: () => Ew,
-       g: () => hw,
-       h: () => tw
+       d: () => TO
```

#### 74. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L719-L779` → after: `L885-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L885-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L885-L888) · [Before (L719-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L719-L779)

```diff
-     var Fw = Uw(38945);
-     const Dw = !1,
-       uw = 12e3,
-       jw = 101,
-       pw = Fw.b,
-       ow = (() => {
-         const ww = (uw / 1e3) ** (1 / (jw - 2)),
-           Pw = 1e3 / pw,
-           Uw = [0, 0];
-         for (let Fw = 2; Fw <= jw; Fw++) Uw.push(Uw[Fw - 1] + Math.round(Pw * ww ** (Fw - 2)) * pw);
-         return Uw
-       })();
- 
-     function Lw(ww) {
-       return ww < jw ? ow[ww + 1] - ow[ww] : uw
-     }
- ... (45 more removed lines; see GitHub link above)
+     const TO = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
```

#### 75. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L783` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L891) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L783)

```diff
-   41611: (ww, Pw, Uw) => {
+   41574: (OO, DO, MO) => {
```

#### 76. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L788-L789` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L895) · [Before (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L788-L789)

```diff
-       f: () => Lw,
-       j: () => Qw
+       i: () => IO
```

#### 77. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L791-L800` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L897-L898) · [Before (L791-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L791-L800)

```diff
-     var Fw = Uw(166),
-       Dw = Uw(4498),
-       uw = Uw(4506),
-       jw = Uw(4489);
-     const pw = 3,
-       ow = 64,
-       Lw = 20,
-       Kw = 64,
-       tw = 1;
-     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+     var TO = MO(5660),
+       SO = MO(5653);
```

#### 78. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L802` → after: `L900-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L900-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L900-L909) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L802)

```diff
-     function ew() {
+     function HO(OO, DO) {
+       if (void 0 === OO.builtIn) return function(OO, DO) {
+         const MO = OO.filter((OO => (0, TO.o)([OO], DO))),
+           SO = OO => MO.some((DO => DO[OO]));
+         return {
+           sceneDepth: SO("sceneDepth"),
+           sunShadow: SO("sunShadow"),
+           airShadow: SO("airShadow")
+         }
+       }(OO.variants, DO);
```

#### 79. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L804-L815` → after: `L911-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L911-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L911-L913) · [Before (L804-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L804-L815)

```diff
-         unlocks: (0, Fw.m)(),
-         claims: (0, Fw.m)(),
-         counters: (0, Fw.m)(),
-         modesPlayed: [],
-         showcase: [],
-         showcaseChosenAt: 0,
-         creatorGames: [],
-         seeds: (0, Fw.m)(),
-         companions: (0, Fw.m)(),
-         announcedOutOfGame: [],
-         schema: tw,
-         unknownFields: (0, Fw.m)()
+         sceneDepth: (0, SO.m)(DO) && SO.c[OO.builtIn].sceneDepth,
+         sunShadow: !1,
+         airShadow: !1
```

#### 80. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L820-L825` → after: `L925-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L925-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L925-L928) · [Before (L820-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L820-L825)

```diff
-       const Pw = new Set(ww.filter((ww => {
-           var Pw;
-           return "string" === typeof ww && (null === (Pw = (0, Dw.l)(ww)) || void 0 === Pw ? void 0 : Pw.scope) === uw.cb
-         }))),
-         Uw = jw.g.filter((ww => Pw.has(ww)));
-       return [...new Set([...Uw, ...Pw])].slice(0, Kw)
+       if (void 0 === OO.builtIn) return "compiled";
+       const DO = OO.plantless ? "builtin_plantless" : "builtin",
+         MO = (0, SO.j)(OO.builtIn);
+       return 0 === MO ? DO : `${DO}_levers${MO}`
```

#### 81. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L828` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L931) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L828)

```diff
-   44447: (ww, Pw, Uw) => {
+   41164: (OO, DO, MO) => {
```

#### 82. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L830` → after: `L933-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L933-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L933-L935) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L830)

```diff
-       e: () => Ew
+       e: () => uO,
+       h: () => HO,
+       l: () => aO
```

#### 83. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L832-L836` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L937-L938) · [Before (L832-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L832-L836)

```diff
-     var Fw = Uw(166),
-       Dw = Uw(44455),
-       uw = Uw(4498),
-       jw = Uw(38034),
-       pw = Uw(4506);
+     var TO = MO(6);
+     const SO = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 84. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L839` → after: `L941-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L941-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L941-L943) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L839)

```diff
-       return (0, pw.bb)(ww, Number.POSITIVE_INFINITY)
+       if (OO instanceof WebAssembly.RuntimeError) return !0;
+       const DO = OO instanceof Error ? OO.stack : void 0;
+       return "string" === typeof DO && SO.test(DO)
```

#### 85. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L843-L850` → after: `L948-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L948-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L948-L956) · [Before (L843-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L843-L850)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow(ww)).reduce(((Pw, Uw) => Pw + (0, pw.$)(ww.achievements[Uw])), 0)
-     }
- 
-     function Kw(ww, Pw, Uw) {
-       return ow(ww).filter((Fw => {
-         const Dw = ww.achievements[Fw].progress;
-         return (null === Dw || void 0 === Dw ? void 0 : Dw.counter) === Pw && Dw.target > Uw
-       }))
+       var DO;
+       let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(OO instanceof Error) || !IO.test(OO.message)) return {};
+       if (!("detached" in MO)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, TO.T)(null === (DO = (0, TO.K)(MO, "detached")) || void 0 === DO ? void 0 : DO.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
```

#### 86. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L854-L908` → after: `L961-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L961-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/315.js#L961-L970) · [Before (L854-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/315.js#L854-L908)

```diff
-       const Pw = Pw => (0, Dw.g)(ww.scope, Pw),
-         Uw = Pw => (0, Dw.g)(ww.scope, Pw, "counter");
-       return Object.keys(ww.achievements).every(Pw) && Object.keys(ww.counters).every(Uw) ? ww : {
-         ...ww,
-         achievements: (0, Fw.n)(ww.achievements, Pw),
-         counters: (0, Fw.n)(ww.counters, Uw)
-       }
-     }
-     class ew {
-       constructor(ww, Pw) {
-         this.shown = void 0, this.scopes = void 0, this.isScopeShown = ww => (0, uw.j)(ww) || null !== this.shown.getAchievementSet(ww), this.isKeyShown = ww => {
-           var Pw;
-           const Uw = null === (Pw = (0, uw.l)(ww)) || void 0 === Pw ? void 0 : Pw.scope;
-           return void 0 !== Uw && ((0, uw.j)(Uw) || null !== this.shown.getDefinition(ww))
-         }, this.isCounterShown = ww => {
-           const Pw = (0, uw.l)(ww);
- ... (39 more removed lines; see GitHub link above)
+       let DO = "[object Object]";
+       try {
+         DO = String(OO)
+       } catch {}
+       if ("[object Object]" !== DO) return DO;
+       try {
+         var MO, TO;
+         return null !== (MO = null === (TO = JSON.stringify(OO)) || void 0 === TO ? void 0 : TO.slice(0, kO)) && void 0 !== MO ? MO : DO
+       } catch {
+         return DO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L26` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/316.js#L4-L16) · [Before (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/316.js#L4-L26)

```diff
-   41261: (ww, Pw, Uw) => {
-     function Fw() {
-       return Uw(41270)
-     }
- 
-     function Dw() {
-       return Uw(41274)
-     }
- 
-     function uw(ww) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ww)
-     }
-     Uw.d(Pw, {
-       c: () => uw,
-       d: () => Fw,
-       e: () => Dw
- ... (7 more removed lines; see GitHub link above)
+   41182: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       ITEM_FILES_WITHOUT_SPRITE: () => uO,
+       ITEM_SPRITES: () => HO,
+       ITEM_SPRITES_WITHOUT_FILE: () => IO,
+       ITEM_SPRITE_RUNS: () => SO,
+       MAX_SPRITE_ITEM_ID: () => TO
+     });
+     const TO = 10404,
+       SO = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       HO = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       IO = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       uO = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/317.js#L4)

```diff
-   44683: (ww, Pw, Uw) => {
+   41220: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/317.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/317.js#L6-L8)

```diff
-       openMobLineupPreview: () => Tw,
-       openMobPreview: () => Ow,
-       openPetPreview: () => Jw
+       rasterNametag: () => IO
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L10-L29` → after: `L8-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/317.js#L8-L56) · [Before (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/317.js#L10-L29)

```diff
-     var Fw = Uw(42901),
-       Dw = Uw(43190),
-       uw = Uw(44686),
-       jw = Uw(43503),
-       pw = Uw(43508),
-       ow = Uw(43383),
-       Lw = Uw(44694),
-       Kw = Uw(45566),
-       tw = Uw(45570),
-       ew = Uw(41705),
-       Qw = Uw(44698),
-       hw = Uw(44712),
-       Ew = Uw(44728),
-       Zw = Uw(44733),
-       gw = Uw(44879),
-       Ww = Uw(44743),
- ... (4 more removed lines; see GitHub link above)
+     var TO = MO(41223),
+       SO = MO(41225),
+       HO = MO(41316);
+     async function IO(OO) {
+       var DO;
+       await HO.l.load();
+       const MO = {
+           name: OO.name,
+           info: null,
+           colour: null !== (DO = OO.nameColour) && void 0 !== DO ? DO : "default",
+           ranks: OO.ranks,
+           effects: [],
+           health: null,
+           KQ: null,
+           hideNameSeed: null,
+           player: !OO.isYou && void 0 === OO.relation
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L32-L33` → after: `L59-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L59-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/317.js#L59-L134) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/317.js#L32-L33)

```diff
-       const Uw = function(ww) {
-         return ww.flatMap((ww => {
+       let {
+         canvas: MO,
+         x: TO,
+         width: SO
+       } = OO;
+       if (0 === SO || 0 === MO.height) return null;
+       if (zO ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === zO) return null;
+       const HO = zO.canvas;
+       HO.height = Math.min(MO.height, DO), HO.width = Math.max(1, Math.round(SO * HO.height / MO.height));
+       const IO = zO;
+       return IO.imageSmoothingQuality = "high", IO.drawImage(MO, TO, 0, SO, MO.height, 0, 0, HO.width, HO.height), {
+         cols: HO.width,
+         rows: HO.height,
+         pixels: IO.getImageData(0, 0, HO.width, HO.height).data
+ ... (60 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L35-L156` → after: `L136-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L136-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/317.js#L136-L165) · [Before (L35-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/317.js#L35-L156)

```diff
-           let [Uw, Fw] = ww;
-           const Dw = void 0 === Fw || null === (Pw = (0, aw.n)(Uw, Fw)) || void 0 === Pw ? void 0 : Pw.attachments;
-           return null !== Dw && void 0 !== Dw ? Dw : []
-         }))
-       }(Pw).map((Pw => function(ww, Pw) {
-         const {
-           modelGlb: Uw,
-           texture: Fw
-         } = Pw, Dw = (0, gw.f)(Pw), uw = `${(0,Ww.j)(Uw,Fw)}|${Dw.keepTransforms}`;
-         let jw = Aw.get(uw);
-         return jw || (jw = (0, sw.h)(ww, Uw, Fw, Dw).then(sw.j, (ww => {
-           throw Aw.delete(uw), ww
-         })), Aw.set(uw, jw)), jw
-       }(ww, Pw).then((ww => ({
-         attachment: Pw,
-         nodes: ww
- ... (106 more removed lines; see GitHub link above)
+           OO.setCosmetic(IO, null !== (TO = DO.cosmetics[IO]) && void 0 !== TO ? TO : (0, xO.e)(IO))
+         }
+         const SO = Promise.all(PO.s.map((DO => OO.untilDrawn(DO)))).then((() => !0)),
+           HO = new Promise((OO => {
+             setTimeout((() => {
+               MO((() => {
+                 OO(!1)
+               }))
+             }), pO)
+           }));
+         return Promise.race([SO, HO])
+       }(zO, DO, HO.d))).then((async OO => {
+         if (!wO && zO.isReady() && await jO() && OO) return (0, aO.f)(zO.dev.canvas(), (() => !wO && zO.isReady()), kO, XO)
+       })).catch((OO => {
+         console.warn("[loading-character] a figure couldn't draw", OO)
+       })), {
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L158-L173` → after: `L167-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L167-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/317.js#L167-L196) · [Before (L158-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/317.js#L158-L173)

```diff
-           const uw = Mw.s[ww],
-             jw = (0, hw.j)();
-           (0, hw.e)(uw, null === (Dw = (0, Hw.c)(Uw).meshMetadata.heldItemPositionParams) || void 0 === Dw ? void 0 : Dw.itemOffset, jw);
-           const ow = mw.b * jw.xt.y,
-             Kw = jw.usesQuaternion ? jw.quaternion : pw.f.FromEulerVector(jw.rotation),
-             tw = new Lw.e(`${Pw.name}Hand`, kw().OF);
-           tw.position.cV((0, Ew.b)(jw.position, Kw, ow, uw.heldModelOffsetY())), tw.rotationQuaternion = Kw, tw.xt.set(jw.xt.x, ow, jw.xt.z), Pw.clone(`${Pw.name}Held`, tw).XM(!0);
-           const ew = (0, nw.f)().vt.yV;
-           ew.attachTransformNode(tw, Fw, ew.getNamedNode(Fw, "ArmRightMesh"))
-         }(zw, Gw, Dw, Sw), Cw.set(Sw, "aOpacity", 1);
-         const Ow = null !== (Uw = (0, Hw.c)(Dw).meshMetadata.lifeformTypeForModelOverride) && void 0 !== Uw ? Uw : Dw;
-         iw = new Qw.c, iw.thinInstMgr = Cw, iw.GV = Sw, iw.rV = Cw.Qy(Sw, 0), iw.modelLifeformType = Ow, iw.nodeNameAliases = null !== (Fw = null === (lw = (0, tw.e)(Ow)) || void 0 === lw ? void 0 : lw.nodeNameAliases) && void 0 !== Fw ? Fw : null, iw.startAnimation(jw, ew.i.Move … [truncated]
-       })).catch((ww => {
-         console.error(`Mob preview: could not load ${Dw}`, ww)
-       })), () => {
-         Yw = !0, Cw.onBeforeRenderObservable.remove(yw), null !== Sw && (0, nw.f)().vt.yV.delete(Sw)
+           null === (OO = RO) || void 0 === OO || OO();
+           const DO = OO => {
+             RO = (0, HO.d)((() => {
+               RO = null;
+               const MO = zO.dev.canvas(),
+                 TO = !wO && zO.isReady() && MO.isConnected ? function(OO) {
+                   const DO = EO({
+                     canvas: OO,
+                     x: 0,
+                     width: OO.width
+                   }, gO);
+                   if (null === DO || !(0, QO.d)(DO.pixels)) return null;
+                   const MO = new Uint8Array(DO.cols * DO.rows);
+                   for (let TO = 0; TO < MO.length; TO++) MO[TO] = 0 !== DO.pixels[4 * TO + 3] ? 1 : 0;
+                   return {
+                     cols: DO.cols,
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L177-L187` → after: `L200-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L200-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/317.js#L200-L207) · [Before (L177-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/317.js#L177-L187)

```diff
-     function Cw(ww) {
-       let {
-         mobType: Pw,
-         variation: Uw,
-         metaInfo: Fw,
-         tamed: Dw
-       } = ww, uw = !1, jw = null, pw = 0;
-       const ow = (0, nw.f)(),
-         Lw = ow.vt.yV,
-         Kw = ww => {
-           pw += zw * (ww / 1e3) % (2 * Math.PI), Lw.setRotationEulerY(jw, pw)
+     function jO(OO, DO) {
+       return new Promise((MO => {
+         const TO = SO => {
+           (0, HO.d)((() => {
+             if (!DO()) return void MO(null);
+             const HO = OO.isConnected ? (0, aO.g)((0, aO.d)(OO)) : null;
+             null !== HO || SO <= 1 || !OO.isConnected ? MO(HO) : TO(SO - 1)
+           }))
```

#### 8. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L189-L314` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/317.js#L209-L210) · [Before (L189-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/317.js#L189-L314)

```diff
-       return xw(Pw).then((ww => {
-         if (uw) return;
-         jw = (0, Zw.g)(Pw, Bw, !0, !0), Lw.setPosition(jw, 0, -Bw, 0), ww.meshApi.updateVariation(jw, Pw, Uw);
-         const pw = {
-           wool: "Sheared" !== Fw,
-           saddle: "Saddled" === Fw,
-           antlers: "Antlers" === Fw,
-           collar: Dw
-         };
-         for (const [Pw, Uw] of Object.entries(pw)) Lw.hasGroup(jw, Pw) && ww.meshApi.setMeshGroupVisibility(jw, Pw, Uw);
-         Lw.set(jw, "aOpacity", 1), ow.on("renderTickBegin", Kw)
-       })).catch((ww => {
-         console.error(`Pet preview: could not load ${Pw}`, ww)
-       })), () => {
-         uw = !0, ow.off("renderTickBegin", Kw), null !== jw && Lw.delete(jw)
-       }
- ... (110 more removed lines; see GitHub link above)
+         TO(XO)
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L317-L327` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/317.js#L213) · [Before (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/317.js#L317-L327)

```diff
-   41286: (ww, Pw, Uw) => {
-     function Fw(ww) {
-       let Pw = uw[ww];
-       const Uw = ww.split(" ");
-       if (Uw.splice(Uw.length - 2, 2), Uw.length > 0) {
-         const ww = Uw.join(" "),
-           Fw = Dw[ww];
-         Fw && (Pw = Fw)
-       }
-       return Pw
-     }
+   41196: (OO, DO, MO) => {
```

#### 10. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L329-L330` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/317.js#L215-L216) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/317.js#L329-L330)

```diff
-       e: () => uw,
-       i: () => Fw
+       b: () => TO,
+       c: () => HO
```

#### 11. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L332-L356` → after: `L218-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L218-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/317.js#L218-L225) · [Before (L332-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/317.js#L332-L356)

```diff
-     const Dw = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
-         Yellow: [254, 216, 61],
-         "Light Blue": [58, 179, 218],
-         Magenta: [199, 78, 189],
-         Orange: [249, 128, 29],
- ... (9 more removed lines; see GitHub link above)
+     const TO = 4e5,
+       SO = 2;
+ 
+     function HO(OO, DO, MO) {
+       let [HO, IO] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [OO, DO], uO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TO, kO = Math.min(Number.isFinite(MO) && MO > 0 ? MO : 1, SO);
+       const aO = Math.max(0, HO, OO) * Math.max(0, IO, DO) * kO * kO;
+       return aO > uO && (kO *= Math.sqrt(uO / aO)), [Math.max(1, Math.floor(Math.max(0, OO) * kO)), Math.max(1, Math.floor(Math.max(0, DO) * kO))]
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/318.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/318.js#L2)

```diff
- export const ids = [318];
+ export const ids = [92, 318];
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/318.js#L4)

```diff
-   41358: (ww, Pw, Uw) => {
+   42409: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L8-L9` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/318.js#L205-L207) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/318.js#L8-L9)

```diff
-       h: () => Vw,
-       l: () => Jw,
+       j: () => iO,
+       k: () => AO,
+       o: () => ZO,
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L11-L12` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/318.js#L209-L212) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/318.js#L11-L12)

```diff
-       q: () => Tw,
-       s: () => Rw
+       r: () => CO,
+       u: () => WO,
+       x: () => RO,
+       z: () => jO
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L14-L46` → after: `L214-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L214-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/318.js#L214-L246) · [Before (L14-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/318.js#L14-L46)

```diff
-     var Fw = Uw(958),
-       Dw = Uw(127),
-       uw = Uw(868),
-       jw = Uw(1002),
-       pw = Uw(5915),
-       ow = Uw(6826),
-       Lw = Uw(1227),
-       Kw = Uw(1659),
-       tw = Uw(6829),
-       ew = Uw(3142),
-       Qw = Uw(6842),
-       hw = Uw(41367),
-       Ew = Uw(41372),
-       Zw = Uw(41380);
-     const gw = 1048576,
-       Ww = 1024 * gw,
- ... (17 more removed lines; see GitHub link above)
+     var TO = MO(7162);
+     const SO = 30,
+       HO = 4,
+       IO = 10,
+       uO = 5,
+       kO = 3;
+     let aO = 0,
+       QO = [],
+       LO = !1,
+       gO = !1,
+       zO = null,
+       EO = !1,
+       PO = Number.NEGATIVE_INFINITY,
+       xO = [],
+       XO = [],
+       pO = [];
+ ... (17 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L48-L161` → after: `L248-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L248-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/318.js#L248-L300) · [Before (L48-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/318.js#L48-L161)

```diff
-       if ("ios" === Uw) switch ((0, jw.f)(ww)) {
-         case "ipad_m":
-           return {
-             footprintBytes: mw(hw.b, Pw), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
-             footprintBytes: dw, basis: "ipad", namesLimit: !0
-           };
-         case "iphone_6gb":
-           return {
-             footprintBytes: lw, basis: "iphone-6gb", namesLimit: !0
-           };
-         case "iphone":
-           return {
-             footprintBytes: dw, basis: "iphone", namesLimit: !0
- ... (98 more removed lines; see GitHub link above)
+       return TO.costAware && !QO.some(eO) && (XO = []), QO.push(TO), () => {
+         const OO = QO.indexOf(TO);
+         OO >= 0 && QO.splice(OO, 1)
+       }
+     }
+ 
+     function ZO(OO) {
+       OO && !gO && (gO = !0, zO = performance.now())
+     }
+ 
+     function KO() {
+       return zO
+     }
+ 
+     function UO(OO) {
+       EO = OO
+ ... (37 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L163-L298` → after: `L302-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L302-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/318.js#L302-L320) · [Before (L163-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/318.js#L163-L298)

```diff
- 
-     function yw() {
-       let ww = null;
-       try {
-         var Pw;
-         ww = JSON.parse(null !== (Pw = (0, Kw.w)((0, Kw.A)(), vw)) && void 0 !== Pw ? Pw : "null")
-       } catch {
-         return Cw
-       }
-       if ("object" !== typeof ww || null === ww) return Cw;
-       const {
-         halvedAt: Uw,
-         reloadSpent: Fw
-       } = ww;
-       return {
-         halvedAt: "number" === typeof Uw && Number.isFinite(Uw) ? Uw : null,
- ... (120 more removed lines; see GitHub link above)
+       return pO.push(OO), () => (pO = pO.filter((DO => DO !== OO)), OO)
+     }
+ 
+     function YO(OO) {
+       return xO.push(OO), () => {
+         xO = xO.filter((DO => DO !== OO))
+       }
+     }
+ 
+     function WO(OO) {
+       yO() && (XO.push(OO), XO.length > uO && XO.shift());
+       for (const TO of pO) TO.draws++, TO.costMs += OO, TO.maxMs = Math.max(TO.maxMs, OO);
+       if (0 === xO.length) return;
+       const DO = xO;
+       xO = [];
+       for (const TO of DO) try {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/319.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/319.js#L4-L7)

```diff
-   43727: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Fw,
-       e: () => Dw
+   41220: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       rasterNametag: () => IO
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L9-L108` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/319.js#L8-L23) · [Before (L9-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/319.js#L9-L108)

```diff
-     const Fw = "The world isn't loaded, so no blocks can be seen.",
-       Dw = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43674: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => Ew,
-       e: () => nw,
-       g: () => Ww,
-       k: () => Zw
-     });
-     var Fw = Uw(25),
-       Dw = Uw(43677),
-       uw = Uw(41463),
-       jw = Uw(43685),
-       pw = Uw(43668),
-       ow = Uw(43694),
- ... (84 more removed lines; see GitHub link above)
+     var TO = MO(41223),
+       SO = MO(41225),
+       HO = MO(41316);
+     async function IO(OO) {
+       var DO;
+       await HO.l.load();
+       const MO = {
+           name: OO.name,
+           info: null,
+           colour: null !== (DO = OO.nameColour) && void 0 !== DO ? DO : "default",
+           ranks: OO.ranks,
+           effects: [],
+           health: null,
+           KQ: null,
+           hideNameSeed: null,
+           player: !OO.isYou && void 0 === OO.relation
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L110-L245` → after: `L25-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L25-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/319.js#L25-L33) · [Before (L110-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/319.js#L110-L245)

```diff
-         ironChestOpenRequested: {
-           watch: ww => (0, Fw.o)("OpenIronChest", (Pw => {
-             let {
-               pos: Uw
-             } = Pw;
-             ww(function(ww) {
-               return {
-                 pos: ww,
-                 ...gw(ww)
-               }
-             }(Uw))
-           }))
-         }
-       },
-       nw = {
-         writeOnBoard(ww) {
- ... (120 more removed lines; see GitHub link above)
+         IO = document.createElement("canvas");
+       IO.getContext("2d", {
+         willReadFrequently: !0
+       });
+       const [uO, kO] = (0, SO.c)((0, SO.g)(TO.c.Nametag, MO), IO, !0);
+       return 0 === uO || 0 === kO ? null : {
+         src: IO.toDataURL("image/png"),
+         width: uO,
+         height: kO
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L249-L763` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/319.js#L37) · [Before (L249-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/319.js#L249-L763)

```diff
-   43720: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Lw
-     });
-     var Fw = Uw(41463),
-       Dw = Uw(43723),
-       uw = Uw(43725);
- 
-     function jw() {
-       var ww, Pw;
-       return null !== (ww = null === (Pw = (0, Fw.k)()) || void 0 === Pw ? void 0 : Pw.itemBridgeSources) && void 0 !== ww ? ww : uw.b
-     }
- 
-     function pw(ww) {
-       return {
-         current: () => jw().states[ww].current(),
- ... (499 more removed lines; see GitHub link above)
+   41232: (OO, DO, MO) => {
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L765-L800` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/319.js#L39-L41) · [Before (L765-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/319.js#L765-L800)

```diff
-       const Fw = jw.encode(Uw);
-       if (Fw.length > Dw.Cb) return !1;
-       const uw = ww.memoryView(Uint8Array, ww.scratch(), Fw.length, "has_effect's name");
-       return !!uw && (uw.set(Fw), 1 === ww.queries.hasEffect(Pw, Fw.length))
-     }
- 
-     function Lw(ww, Pw, Uw, Fw) {
-       const jw = ww.queries.blockData(Pw, Uw, Fw);
-       if (jw === Dw.uc) return;
-       const pw = ww.memoryView(Uint8Array, ww.scratch(), jw, "block_data's answer");
-       return pw ? JSON.parse(uw.decode(pw)) : void 0
-     }
-   },
-   41417: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Fw,
- ... (20 more removed lines; see GitHub link above)
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(OO, DO).getContext("2d", MO);
+       const TO = document.createElement("canvas");
+       return TO.width = OO, TO.height = DO, TO.getContext("2d", MO)
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L804-L805` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/319.js#L45) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/319.js#L804-L805)

```diff
-       if (jw(ww)) throw ww;
-       console.error(Pw, ww)
+       return OO.getContext("2d", DO)
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L822-L920` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/319.js#L48-L50) · [Before (L822-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/319.js#L822-L920)

```diff
-       e: () => Fw,
-       h: () => gw,
-       k: () => Ew,
-       m: () => Zw,
-       o: () => ew,
-       s: () => Qw,
-       u: () => Kw,
-       w: () => tw,
-       z: () => hw
-     });
-     class Fw extends Error {
-       constructor(ww) {
-         super(`the join's code did not load: ${ww instanceof Error?ww.message:String(ww)}`, {
-           cause: ww
-         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ww || void 0 === ww ? void 0 : ww.request
-       }
- ... (83 more removed lines; see GitHub link above)
+       b: () => SO,
+       c: () => TO
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L4-L6)

```diff
-   41590: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       default: () => Mw
+   44277: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => uO
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L22` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L8-L11) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L8-L22)

```diff
-     var Fw = Uw(1390),
-       Dw = Uw.n(Fw),
-       uw = Uw(76),
-       jw = Uw(2030),
-       pw = Uw(1374),
-       ow = Uw(157),
-       Lw = Uw(1527),
-       Kw = Uw(2652),
-       tw = Uw(6524),
-       ew = Uw(2014),
-       Qw = Uw(6491),
-       hw = Uw(1853),
-       Ew = Uw(6436),
-       Zw = Uw(1428);
-     const gw = 2;
+     var TO = MO(38509),
+       SO = MO(2622),
+       HO = MO(5044);
+     const IO = 1e3;
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L25-L30` → after: `L14-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L14-L26) · [Before (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L25-L30)

```diff
-       return "firstPartyGame" === ww.type ? {
-         type: "game",
-         gameNameWithVariation: ww.gameNameWithVariation
-       } : {
-         type: "preview",
-         preview: ww.preview
+       let DO;
+       const MO = () => {
+           clearTimeout(DO);
+           const OO = (0, HO.t)(),
+             MO = (0, TO.i)(OO);
+           null !== MO && (DO = setTimeout(uO, Math.min(MO - OO + IO, SO.e)))
+         },
+         uO = () => {
+           OO(), MO()
+         },
+         kO = (0, HO.p)(uO);
+       return MO(), () => {
+         clearTimeout(DO), kO()
```

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L35-L47` → after: `L39-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L39-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L39-L50) · [Before (L35-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L35-L47)

```diff
-       let {
-         game: Pw,
-         showPlaceholder: Uw
-       } = ww;
-       return null !== Pw ? (0, Zw.jsx)(Ew.h, {
-         source: Ww(Pw),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         entrySource: "customGamePlace"
-       }) : Uw ? (0, Zw.jsx)(Ew.e, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
+       const DO = new Map;
+       for (const TO of OO) {
+         var MO;
+         if (TO) DO.set(TO.currency, (null !== (MO = DO.get(TO.currency)) && void 0 !== MO ? MO : 0) + TO.amount)
+       }
+       return [...DO].map((OO => {
+         let [DO, MO] = OO;
+         return {
+           currency: DO,
+           amount: MO
+         }
+       }))
```

#### 5. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L51-L85` → after: `L54-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L54-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L54-L309) · [Before (L51-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L51-L85)

```diff
-       var Pw;
-       let {
-         category: Uw,
-         title: Fw,
-         tintColour: Dw,
-         layout: uw,
-         gameCount: jw,
-         games: pw,
-         landscape: ow = !1
-       } = ww;
-       const Lw = null !== (Pw = null === pw || void 0 === pw ? void 0 : pw.slice(0, jw)) && void 0 !== Pw ? Pw : [],
-         Kw = {
-           "--custom-game-place-tint": Dw
-         },
-         tw = uw.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
-         Qw = uw.bigTiles ? 1 : gw;
- ... (19 more removed lines; see GitHub link above)
+       let DO = 0;
+       for (const MO of OO.achClaims) DO += MO.achXp;
+       return {
+         keys: OO.achClaims.map((OO => {
+           let {
+             achKey: DO
+           } = OO;
+           return DO
+         })),
+         xp: DO,
+         rewards: SO(OO.achClaims.map((OO => {
+           let {
+             achReward: DO
+           } = OO;
+           return DO && {
+             currency: DO.achCurrency,
+ ... (240 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L87-L97` → after: `L311-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L311-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L311-L345) · [Before (L87-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L87-L97)

```diff
-           children: Array.from({
-             length: jw
-           }, ((ww, Pw) => {
-             var Uw;
-             return (0, Zw.jsx)(nw, {
-               game: null !== (Uw = Lw[Pw]) && void 0 !== Uw ? Uw : null,
-               showPlaceholder: !pw
-             }, Pw)
-           }))
-         })]
-       })
+           claims: {
+             ...OO.claims
+           },
+           counters: {
+             ...OO.counters
+           }
+         },
+         SO = (0, uO.d)(DO, OO.releasedScopes),
+         kO = new zO(TO, DO, void 0, SO),
+         aO = {
+           ...OO.counters
+         };
+       for (const [HO, IO] of Object.entries(kO.getShownDerivedCounters())) HO !== PO && (aO[HO] = IO);
+       const QO = kO.getClaimableKeys(MO);
+       return {
+         hasRecord: OO.hasRecord,
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L99-L120` → after: `L347-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L347-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L347-L429) · [Before (L99-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L99-L120)

```diff
-     const aw = {
-       parkourPlace: ww => (0, Zw.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, Zw.jsxs)("div", {
-           className: "CustomGamePlaceUpper",
-           children: [(0, Zw.jsxs)("div", {
-             className: "CustomGamePlaceMain",
-             children: [(0, Zw.jsxs)("div", {
-               className: "CustomGamePlaceRow",
-               children: [ww(0), ww(2)]
-             }), ww(1)]
-           }), ww(4)]
-         }), (0, Zw.jsxs)("div", {
-           className: "CustomGamePlaceRow",
-           children: [ww(3), ww(5)]
-         })]
- ... (6 more removed lines; see GitHub link above)
+   },
+   44265: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       AchievementClientState: () => pO,
+       achievementClientState: () => ZO
+     });
+     var TO = MO(115),
+       SO = MO(18),
+       HO = MO(38497),
+       IO = MO(42236),
+       uO = MO(41661),
+       kO = MO(4406),
+       aO = MO(44251),
+       QO = MO(44242),
+       LO = MO(44268),
+       gO = MO(44277),
+ ... (67 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L122-L123` → after: `L431-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L431-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L431-L634) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L122-L123)

```diff
-       })
-     };
+       }
+       claim(OO) {
+         const DO = [...new Set(OO)].filter((OO => this.snapshot.claimable.includes(OO)));
+         let MO = !1;
+         for (let TO = 0; TO < DO.length; TO += IO.e) {
+           const OO = DO.slice(TO, TO + IO.e);
+           if (!this.sendShown({
+               achKind: "claim",
+               achKeys: OO
+             }, this.withClaimed(OO))) break;
+           MO = !0
+         }
+         return MO
+       }
+       claimAll(OO) {
+         const DO = this.snapshot.claimable.filter((DO => {
+ ... (188 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L126-L136` → after: `L637-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L637-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L637-L699) · [Before (L126-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L126-L136)

```diff
-       let {
-         place: Pw,
-         categories: Uw
-       } = ww;
-       return aw[Pw]((ww => {
-         const Pw = Uw[ww];
-         return (0, Zw.jsx)(sw, {
-           ...Pw,
-           landscape: !0
-         }, Pw.id)
-       }))
+       const DO = (0, TO.h)();
+       for (const MO in OO) DO[MO] = OO[MO];
+       return DO
+     }
+     const ZO = new pO(new class {
+       constructor() {
+         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, xO.b.subscribe("connectedGameChanged", (() => {
+           (0, PO.b)().websocketUrl !== this.queuedFor && this.dropQueued()
+         }))
+       }
+       send(OO) {
+         if (null === (0, PO.b)().websocketUrl) return !1;
+         0 === this.queued.length && (this.queuedFor = (0, PO.b)().websocketUrl), this.queued.push(OO);
+         try {
+           this.flush()
+         } catch (DO) {
+ ... (47 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L139-L157` → after: `L702-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L702-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L702-L708) · [Before (L139-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L139-L157)

```diff
-       parkourPlace: [{
-         columnCount: 2
-       }, {
-         columnCount: 6
-       }, {
-         columnCount: 4
-       }, {
-         columnCount: 3
-       }, {
-         columnCount: 1
-       }, {
-         columnCount: 4
-       }],
-       holidayPlace: [{
-         columnCount: 1,
-         bigTiles: !0
- ... (3 more removed lines; see GitHub link above)
+       writes: !0,
+       ui: !0,
+       disabledScopes: [],
+       releasedSets: (0, SO.h)() ? "all" : [],
+       reason: "",
+       by: "",
+       changedAtMs: 0
```

#### 11. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L159-L161` → after: `L710-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L710-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L710-L800) · [Before (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L159-L161)

```diff
-     var dw = Uw(1448),
-       Hw = Uw(41584);
-     const qw = !1;
+     new Set(Object.keys(QO)), new Set(["rewards", "unreleasedSets", "playXpRates"])
+   },
+   41257: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => SO,
+       f: () => PO,
+       i: () => EO,
+       k: () => LO
+     });
+     var TO = MO(39102);
+     const SO = !1,
+       HO = 12e3,
+       IO = 101,
+       uO = TO.e,
+       kO = (() => {
+         const OO = (HO / 1e3) ** (1 / (IO - 2)),
+ ... (75 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L164-L188` → after: `L803-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L803-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L803-L820) · [Before (L164-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L164-L188)

```diff
-       var ww;
-       const {
-         t: Pw
-       } = (0, Lw.F)(), Uw = (0, jw.A)(), Fw = (0, dw.w)(), hw = (0, Qw.b)({
-         refresh: !0
-       }), Ew = function(ww) {
-         const [Pw, Uw] = (0, uw.useState)((() => Date.now())), Fw = (0, pw.p)(ww) ? (0, pw.i)(ww, Pw) : null;
-         return (0, uw.useEffect)((() => {
-           if (null === Fw) return;
-           const ww = setTimeout((() => {
-             Uw(Date.now())
-           }), Math.min(Fw, Kw.d));
-           return () => {
-             clearTimeout(ww)
-           }
-         }), [Fw]), qw && (0, pw.p)(ww) ? (0, pw.n)(ww, Pw) : null
- ... (9 more removed lines; see GitHub link above)
+       return {
+         unlocks: (0, TO.h)(),
+         claims: (0, TO.h)(),
+         counters: (0, TO.h)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, TO.h)(),
+         companions: (0, TO.h)(),
+         announcedOutOfGame: [],
+         schema: LO,
+         unknownFields: (0, TO.h)()
+       }
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L190-L230` → after: `L822-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L822-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L822-L825) · [Before (L190-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L190-L230)

```diff
-           return {
-             id: ww.id,
-             category: ww.category,
-             title: Pw(ww.displayTranslationKey),
-             tintColour: ww.tintColour,
-             layout: Mw[Uw],
-             gameCount: ww.maxGames,
-             games: null !== (Fw = null === aw || void 0 === aw ? void 0 : aw[ww.id]) && void 0 !== Fw ? Fw : null
-           }
-         }));
-       return (0, Zw.jsxs)("div", {
-         className: Dw()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === gw
-         }),
-         children: [(0, Zw.jsx)("div", {
-           className: "BackgroundImage",
- ... (25 more removed lines; see GitHub link above)
+           return "string" === typeof OO && (null === (DO = (0, SO.m)(OO)) || void 0 === DO ? void 0 : DO.scope) === HO.ab
+         }))),
+         MO = IO.e.filter((OO => DO.has(OO)));
+       return [...new Set([...MO, ...DO])].slice(0, QO)
```

#### 14. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L233` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L828) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L233)

```diff
-   41584: (ww, Pw, Uw) => {
+   44238: (OO, DO, MO) => {
```

#### 15. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L235` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L830) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L235)

```diff
-       e: () => sw
+       d: () => PO
```

#### 16. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L237-L253` → after: `L832-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L832-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L832-L836) · [Before (L237-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L237-L253)

```diff
-     var Fw = Uw(1597),
-       Dw = Uw(1383),
-       uw = Uw(1390),
-       jw = Uw.n(uw),
-       pw = Uw(76),
-       ow = Uw(1998),
-       Lw = Uw(5028),
-       Kw = Uw(1527),
-       tw = Uw(4118),
-       ew = Uw(1951),
-       Qw = Uw(4950),
-       hw = Uw(4665),
-       Ew = Uw(5074),
-       Zw = Uw(1455),
-       gw = Uw(1428);
-     const Ww = 15e3,
- ... (1 more removed lines; see GitHub link above)
+     var TO = MO(115),
+       SO = MO(44242),
+       HO = MO(4406),
+       IO = MO(38497),
+       uO = MO(4412);
```

#### 17. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L256-L471` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L839) · [Before (L256-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L256-L471)

```diff
-       var Pw;
-       let {
-         eventName: Uw,
-         inPlace: uw = !1,
-         children: sw
-       } = ww;
-       const {
-         t: Aw
-       } = (0, Kw.F)(), lw = Dw.g[Uw], [dw, Hw] = (0, pw.useState)((() => Date.now() >= lw.endsAt.getTime())), [qw, Mw] = (0, pw.useState)("overall"), mw = function(ww, Pw) {
-         const {
-           userContext: Uw,
-           isUserContextUpdating: Fw
-         } = (0, Zw.b)(), Dw = `${ww}:${Pw}`, [uw, jw] = (0, pw.useState)({
-           requestKey: Dw,
-           leaderboard: {
-             status: "loading"
- ... (200 more removed lines; see GitHub link above)
+       return (0, uO.Z)(OO, Number.POSITIVE_INFINITY)
```

#### 18. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L475-L519` → after: `L843-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L843-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/320.js#L843-L945) · [Before (L475-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/320.js#L475-L519)

```diff
-       let {
-         event: Pw,
-         progress: Uw
-       } = ww;
-       const {
-         t: Fw
-       } = (0, Kw.F)(), Dw = null !== Uw && Pw.prizeGoals.some(((ww, Pw) => Uw[Pw] >= ww.target));
-       let uw = 1 === Pw.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return Dw && (uw = "gameEvents:prizeEarned"), (0, gw.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, gw.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: Fw(uw)
-         }), (0, gw.jsx)("div", {
-           className: "GameEventPanelGoalRow",
-           children: Pw.prizeGoals.map(((ww, Pw) => {
- ... (29 more removed lines; see GitHub link above)
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO(OO)).reduce(((DO, MO) => DO + (0, uO.Y)(OO.achievements[MO])), 0)
+     }
+ 
+     function QO(OO, DO, MO) {
+       return kO(OO).filter((TO => {
+         const SO = OO.achievements[TO].progress;
+         return (null === SO || void 0 === SO ? void 0 : SO.counter) === DO && SO.target > MO
+       }))
+     }
+ 
+     function LO(OO) {
+       const DO = DO => (0, SO.e)(OO.scope, DO),
+         MO = DO => (0, SO.e)(OO.scope, DO, "counter");
+       return Object.keys(OO.achievements).every(DO) && Object.keys(OO.counters).every(MO) ? OO : {
+         ...OO,
+         achievements: (0, TO.l)(OO.achievements, DO),
+ ... (87 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4-L12` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/321.js#L4-L7) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/321.js#L4-L12)

```diff
-   44488: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => ow,
-       d: () => pw
-     });
-     var Fw = Uw(4506),
-       Dw = Uw(1527),
-       uw = Uw(41606),
-       jw = Uw(1428);
+   41329: (OO, DO, MO) => {
+     function TO() {
+       return MO(41336)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L14-L15` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/321.js#L9-L10) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/321.js#L14-L15)

```diff
-     function pw(ww) {
-       return `AchievementDifficulty-${ww}`
+     function SO() {
+       return MO(41342)
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L19-L38` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/321.js#L14) · [Before (L19-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/321.js#L19-L38)

```diff
-       let {
-         difficulty: Pw,
-         labelShown: Uw = !0
-       } = ww;
-       const {
-         t: ow
-       } = (0, Dw.F)(), Lw = Fw.h.indexOf(Pw) + 1;
-       return (0, jw.jsxs)("span", {
-         className: `AchievementDifficultyPips ${pw(Pw)}`,
-         children: [(0, jw.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: Fw.h.map(((ww, Pw) => (0, jw.jsx)("span", {
-             className: Pw < Lw ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, ww)))
-         }), (0, jw.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(OO)
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L685-L814` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/321.js#L19-L20) · [Before (L685-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/321.js#L685-L814)

```diff
-       e: () => Aw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(2224),
-       uw = Uw.n(Dw),
-       jw = Uw(776),
-       pw = Uw(797),
-       ow = Uw(2414),
-       Lw = Uw(1998),
-       Kw = Uw(2245),
-       tw = Uw(2238),
-       ew = Uw(1455);
-     const Qw = new(uw())({
-         ttl: 6e4,
-         max: 100
-       }),
- ... (114 more removed lines; see GitHub link above)
+       d: () => SO
+     })
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L816-L832` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/321.js#L22-L23) · [Before (L816-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/321.js#L816-L832)

```diff
-   42150: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Dw,
-       i: () => Fw,
-       m: () => pw
-     });
-     const Fw = "Plugin|Achievements",
-       Dw = 8,
-       uw = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
- 
-     function jw(ww) {
-       return "object" === typeof ww && null !== ww && !Array.isArray(ww)
-     }
- 
-     function pw(ww) {
-       return jw(ww) && uw.includes(ww.achKind) ? ww : (console.warn("Ignored a malformed achievements message"), null)
- ... (1 more removed lines; see GitHub link above)
+   41336: (OO, DO, MO) => {
+     OO.exports = MO.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L834` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/321.js#L25-L27) · [Before (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/321.js#L834)

```diff
-   44536: () => {}
+   41342: (OO, DO, MO) => {
+     OO.exports = MO.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/322.js#L4)

```diff
-   41640: (ww, Pw, Uw) => {
+   41428: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/322.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/322.js#L6)

```diff
-       b: () => Kw,
+       d: () => yO,
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L9-L10` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/322.js#L9-L12) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/322.js#L9-L10)

```diff
-       h: () => ow,
-       j: () => nw
+       i: () => FO,
+       l: () => qO,
+       p: () => mO,
+       r: () => JO
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L12-L14` → after: `L14-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L14-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/322.js#L14-L245) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/322.js#L12-L14)

```diff
-     var Fw = Uw(802),
-       Dw = Uw(2372),
-       uw = Uw(7782);
+     var TO = MO(861),
+       SO = MO(96),
+       HO = MO(761),
+       IO = MO(915),
+       uO = MO(5870),
+       kO = MO(6837),
+       aO = MO(1170),
+       QO = MO(1638),
+       LO = MO(6846),
+       gO = MO(3099),
+       zO = MO(6857),
+       EO = MO(41434),
+       PO = MO(41442),
+       xO = MO(41446);
+     const XO = 1048576,
+       pO = 1024 * XO,
+ ... (216 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L17-L33` → after: `L248-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L248-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/322.js#L248-L297) · [Before (L17-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/322.js#L17-L33)

```diff
-         this.width = ww, this.capacity = Pw, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ww * Pw)
-       }
-       push(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Uw = this.data,
-           Fw = this.next * this.width;
-         for (let Dw = 0; Dw < this.width; Dw++) Uw[Fw + Dw] = ww[Pw + Dw];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
-         const Uw = [],
-           Fw = (this.next - this.size + this.capacity) % this.capacity;
-         for (let Dw = 0; Dw < this.size; Dw++) {
-           const uw = (Fw + Dw) % this.capacity * this.width;
- ... (1 more removed lines; see GitHub link above)
+         this.budgetBytes = OO, this.reads = DO, this.estimate = null, this.shedAt = null, this.peak = null
+       }
+       read(OO) {
+         var DO, MO;
+         const TO = this.reads.storedChunks(),
+           IO = this.reads.gpuBytes(),
+           uO = Math.max(null !== (DO = this.reads.jsHeapBytes()) && void 0 !== DO ? DO : 0, this.reads.jsHeapFloorBytes),
+           kO = SO + OO + uO + IO + TO * HO;
+         this.estimate = {
+           wasmBytes: OO,
+           jsHeapBytes: uO,
+           gpuBytes: IO,
+           storedChunks: TO,
+           totalBytes: kO
+         }, this.peak = Math.max(null !== (MO = this.peak) && void 0 !== MO ? MO : 0, kO)
+       }
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L35-L382` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/322.js#L299) · [Before (L35-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/322.js#L35-L382)

```diff
-         return Uw
-       }
-       lines() {
-         return this.rows().map((ww => ww.join(",")))
-       }
-     }
-     const pw = 16,
-       ow = {
-         idle: 0,
-         Qt: 1,
-         kPw: 2,
-         xPw: 3,
-         PQ: 4
-       },
-       Lw = {
-         none: 0,
- ... (332 more removed lines; see GitHub link above)
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L4-L6)

```diff
-   41689: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       PartyStripFigures: () => sw
+   43845: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => TO,
+       f: () => SO
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L8-L118` → after: `L9-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L9-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L9-L55) · [Before (L8-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L8-L118)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(7195),
-       uw = Uw(38831),
-       jw = Uw(41692),
-       pw = Uw(41712),
-       ow = Uw(7186),
-       Lw = Uw(41143),
-       Kw = Uw(41149),
-       tw = Uw(7192);
- 
-     function ew(ww) {
-       return (0, Lw.e)(ww)
-     }
-     class Qw {
-       constructor(ww, Pw, Uw) {
-         this.container = ww, this.onDone = Uw, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.yt = () => {
- ... (95 more removed lines; see GitHub link above)
+     const TO = "The world isn't loaded, so no blocks can be seen.",
+       SO = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43791: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => PO,
+       e: () => wO,
+       g: () => pO,
+       k: () => xO
+     });
+     var TO = MO(18),
+       SO = MO(43800),
+       HO = MO(41535),
+       IO = MO(43807),
+       uO = MO(43789),
+       kO = MO(43813),
+ ... (31 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L120-L121` → after: `L57-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L57-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L57-L68) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L120-L121)

```diff
-       }), [Pw, jw]), (0, Fw.useMemo)((() => {
-         if (0 !== Uw.size) return ww.map((ww => {
+       }
+       return {
+         ...OO,
+         type: DO,
+         ironChest: MO
+       }
+     }
+ 
+     function XO(OO) {
+       const DO = QO(OO),
+         MO = null === DO || void 0 === DO ? void 0 : DO.ownerDbId,
+         TO = function(OO) {
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L123` → after: `L70-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L70-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L70-L244) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L123)

```diff
-           return null !== (Pw = Uw.get(ww.name)) && void 0 !== Pw ? Pw : null
+           let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QO(OO);
+           const TO = LO(OO),
+             SO = gO.get(TO);
+           return SO ? SO.lastOpened < (null !== (DO = null === MO || void 0 === MO ? void 0 : MO.passkeyLastUpdated) && void 0 !== DO ? DO : 0) ? (gO.delete(TO), null) : [...SO.AI] : null
+         }(OO, DO);
+       return void 0 === MO ? {
+         cachedPasskey: TO
+       } : {
+         ownerDbId: MO,
+         cachedPasskey: TO
+       }
+     }(0, aO.n)(IO.e, (OO => {
+       const DO = (0, kO.d)(IO.e, OO);
+       if (!(0, kO.c)(DO) || DO.NM) return;
+       if (EO++, !DO.yM || null === DO.WM) return void(zO = null);
+       const MO = LO(DO.WM);
+ ... (159 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L125-L155` → after: `L246-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L246-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L246-L456) · [Before (L125-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L125-L155)

```diff
-       }), [ww, Uw])
-     }
-     var nw = Uw(1428);
-     const sw = (0, Fw.memo)((function(ww) {
-       let {
-         people: Pw,
-         onShown: Uw,
-         onStills: Lw
-       } = ww;
-       const Kw = (0, Fw.useRef)(null),
-         tw = (0, Fw.useRef)(Uw);
-       tw.current = Uw;
-       const ew = (0, Fw.useRef)(!1),
-         hw = (0, Fw.useRef)(null),
-         Ew = Pw.map((ww => Object.entries((0, Dw.i)(ww.cosmetics)))),
-         Zw = JSON.stringify(Ew),
- ... (15 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   43837: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => aO
+     });
+     var TO = MO(41535),
+       SO = MO(43841),
+       HO = MO(43843);
+ 
+     function IO() {
+       var OO, DO;
+       return null !== (OO = null === (DO = (0, TO.l)()) || void 0 === DO ? void 0 : DO.itemBridgeSources) && void 0 !== OO ? OO : HO.e
+     }
+ 
+ ... (195 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L157-L171` → after: `L458-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L458-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L458-L557) · [Before (L157-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L157-L171)

```diff
-         }), [Zw]),
-         sw = void 0 !== Lw,
-         aw = Ww(Pw, !sw),
-         Aw = (0, Fw.useMemo)((() => void 0 === aw ? gw : {
-           ...gw,
-           emotes: aw
-         }), [gw, aw]);
-       return (0, pw.c)(Kw, uw.d, Aw), (0, Fw.useEffect)((() => {
-         var ww;
-         ew.current = !1, null === (ww = tw.current) || void 0 === ww || ww.call(tw, !1)
-       }), [gw]), (0, Fw.useEffect)((() => {
-         if (!sw) return;
-         const ww = new Qw(Kw.current, Pw, Lw);
-         return ew.current && ww.drawn(), hw.current = ww, () => {
-           ww.stop(), hw.current = null
+         },
+         commands: {
+           selectHotbarSlot: IO,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: IO,
+           setInventoryOpen: IO,
+           changeIronChestPasskey: IO,
+           dragReplayCamera: IO,
+           applyTemporaryThirdPerson: IO,
+           holdEmoteWheel: IO,
+           recordFlyingMiddleText: IO,
+           focusCrafting: IO,
+           craftRecipe: () => ({
+ ... (84 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L173-L177` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L559) · [Before (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L173-L177)

```diff
-       }), [sw, Zw]), (0, nw.jsx)("div", {
-         className: "PartyStripFigures",
-         ref: Kw
-       })
-     }))
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L179-L204` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L561) · [Before (L179-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L179-L204)

```diff
-   41712: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => uw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(5645);
- 
-     function uw(ww, Pw, Uw) {
-       const uw = (0, Fw.useRef)(null),
-         {
-           width: jw,
-           height: pw
-         } = (0, Dw.b)(ww);
-       (0, Fw.useEffect)((() => {
-         const Uw = Pw(ww.current);
-         return uw.current = Uw, () => {
- ... (10 more removed lines; see GitHub link above)
+   43786: (OO, DO, MO) => {
```

#### 9. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L207-L208` → after: `L564-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L564-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L564-L567) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L207-L208)

```diff
-       f: () => tw,
-       j: () => ow
+       g: () => sO,
+       j: () => RO,
+       k: () => UO,
+       n: () => ZO
```

#### 10. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L210-L211` → after: `L569-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L569-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L569-L753) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L210-L211)

```diff
-     var Fw = Uw(41699),
-       Dw = Uw(41695);
+     var TO = MO(43848),
+       SO = MO(372),
+       HO = MO(2627),
+       IO = MO(2634),
+       uO = MO(6199),
+       kO = MO(42190),
+       aO = MO(1779),
+       QO = MO(41535),
+       LO = MO(7615),
+       gO = MO(4205),
+       zO = MO(43789),
+       EO = MO(43791),
+       PO = MO(43837);
+     let xO = null;
+ 
+     function XO(OO) {
+ ... (169 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L214-L221` → after: `L756-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L756-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L756-L762) · [Before (L214-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L214-L221)

```diff
-       let [Uw, Fw, Dw] = ww;
-       return [0, .5, 1].map((ww => ({
-         timeFraction: ww,
-         rotation: {
-           HU: "catmull-rom-spline",
-           point: [Uw, Fw, Dw + (.5 === ww ? Pw : 0)]
-         }
-       })))
+       const MO = OO.queries.entityName(DO);
+       if (MO === SO.Cc) return;
+       const IO = OO.memoryData(OO.scratch(), 4 + MO, 4, "entity_name's answer");
+       if (!IO) return;
+       const uO = IO.getUint32(0, !0),
+         kO = HO.decode(new Uint8Array(IO.buffer, IO.byteOffset + 4, MO));
+       return (0, TO.c)(kO, !1, uO === SO.Ud ? null : uO)
```

#### 12. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L225-L261` → after: `L766-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L766-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L766-L777) · [Before (L225-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L225-L261)

```diff
-       return {
-         sU: 3200,
-         loop: !0,
-         AU: {
-           Root: {
-             timeline: [0, .5, 1].map((ww => ({
-               timeFraction: ww,
-               position: {
-                 HU: "catmull-rom-spline",
-                 point: [0, .5 === ww ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ww => ({
-               timeFraction: ww,
- ... (21 more removed lines; see GitHub link above)
+       const TO = IO.encode(MO);
+       if (TO.length > SO.zb) return !1;
+       const HO = OO.memoryView(Uint8Array, OO.scratch(), TO.length, "has_effect's name");
+       return !!HO && (HO.set(TO), 1 === OO.queries.hasEffect(DO, TO.length))
+     }
+ 
+     function aO(OO, DO, MO, TO) {
+       const IO = OO.queries.blockData(DO, MO, TO);
+       if (IO === SO.Cc) return;
+       const uO = OO.memoryView(Uint8Array, OO.scratch(), IO, "block_data's answer");
+       return uO ? JSON.parse(HO.decode(uO)) : void 0
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L263` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L779) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L263)

```diff
-   41695: (ww, Pw, Uw) => {
+   41494: (OO, DO, MO) => {
```

#### 14. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L265-L266` → after: `L781-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L781-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L781-L786) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L265-L266)

```diff
-       b: () => Dw,
-       d: () => uw
+       d: () => TO,
+       h: () => QO,
+       k: () => IO,
+       m: () => SO,
+       o: () => uO,
+       r: () => aO
```

#### 15. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L268` → after: `L788-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L788-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L788-L802) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L268)

```diff
-     const Fw = new WeakMap;
+     class TO extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ 
+     function SO(OO) {
+       return OO instanceof RangeError && /call stack/i.test(OO.message) || OO instanceof Error && "InternalError" === OO.name && /recursion/i.test(OO.message)
+     }
+     const HO = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function IO(OO) {
+       var DO;
+       return OO instanceof WebAssembly.RuntimeError || OO instanceof TO || SO(OO) && HO.test(null !== (DO = OO.stack) && void 0 !== DO ? DO : "")
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L271-L276` → after: `L805-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L805-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/323.js#L805-L920) · [Before (L271-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/323.js#L271-L276)

```diff
-       return Fw.set(ww, Pw), ww
-     }
- 
-     function uw(ww) {
-       var Pw;
-       return null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : null
+       if (IO(OO)) throw OO;
+       console.error(DO, OO)
+     }
+ 
+     function kO(OO, DO, MO, SO, HO) {
+       if (DO % SO !== 0 || DO + MO > OO.byteLength) throw new TO(`${HO}: ${MO} bytes at ${DO}, ${SO}-aligned, outside ${OO.byteLength} bytes of memory`)
+     }
+ 
+     function aO(OO, DO, MO, TO, SO) {
+       return 0 === MO ? null : (kO(DO, MO, TO * OO.BYTES_PER_ELEMENT, OO.BYTES_PER_ELEMENT, SO), new OO(DO, MO, TO))
+     }
+ 
+     function QO(OO, DO, MO, TO, SO) {
+       return 0 === DO ? null : (kO(OO, DO, MO, TO, SO), new DataView(OO, DO, MO))
+     }
+   },
+ ... (100 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L4-L6)

```diff
-   55372: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       PostMatchWinners: () => Qw
+   44296: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => kO,
+       d: () => uO
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L8-L19` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L9-L18) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L8-L19)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1390),
-       uw = Uw.n(Dw),
-       jw = Uw(38831),
-       pw = Uw(41692),
-       ow = Uw(41712),
-       Lw = Uw(2683),
-       Kw = Uw(41999),
-       tw = Uw(42006),
-       ew = Uw(1428);
-     const Qw = (0, Fw.memo)((function(ww) {
-       var Pw, Uw;
+     var TO = MO(4412),
+       SO = MO(1489),
+       HO = MO(41655),
+       IO = MO(1386);
+ 
+     function uO(OO) {
+       return `AchievementDifficulty-${OO}`
+     }
+ 
+     function kO(OO) {
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L20-L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L21)

```diff
-         view: Dw
+         difficulty: DO,
+         labelShown: MO = !0
```

#### 4. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L23-L64` → after: `L23-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L23-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L23-L36) · [Before (L23-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L23-L64)

```diff
-       const Qw = (0, Lw.i)("players"),
-         hw = (0, Fw.useRef)(null),
-         Ew = Dw.winners.slice(0, (0, Kw.u)(Dw)),
-         Zw = Dw.winners.length - Ew.length,
-         gw = (0, Fw.useMemo)((() => Ew.map((ww => ({
-           cosmetics: (0, Kw.e)(ww, Qw.byId),
-           size: 1.15,
-           YB: null,
-           animation: pw.j
-         })))), [Dw.Wt]),
-         Ww = (0, Fw.useMemo)((() => ({
-           figures: gw,
-           shown: gw.map((() => !0))
-         })), [gw]);
-       return (0, ow.c)(hw, jw.d, Ww), (0, ew.jsxs)("div", {
-         className: "PostMatchWinners",
- ... (26 more removed lines; see GitHub link above)
+       const {
+         t: kO
+       } = (0, SO.E)(), aO = TO.e.indexOf(DO) + 1;
+       return (0, IO.jsxs)("span", {
+         className: `AchievementDifficultyPips ${uO(DO)}`,
+         children: [(0, IO.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: TO.e.map(((OO, DO) => (0, IO.jsx)("span", {
+             className: DO < aO ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, OO)))
+         }), (0, IO.jsx)("span", {
+           className: MO ? "AchievementDifficultyLabel" : "VisuallyHidden",
+           children: (0, HO.p)(kO, DO)
```

#### 5. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L67` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L39) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L67)

```diff
-     }))
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L69` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L41) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L69)

```diff
-   41712: (ww, Pw, Uw) => {
+   44284: (OO, DO, MO) => {
```

#### 7. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L71` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L43) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L71)

```diff
-       c: () => uw
+       b: () => uO
```

#### 8. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L73-L91` → after: `L45-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L45-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L45-L84) · [Before (L73-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L73-L91)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(5645);
- 
-     function uw(ww, Pw, Uw) {
-       const uw = (0, Fw.useRef)(null),
-         {
-           width: jw,
-           height: pw
-         } = (0, Dw.b)(ww);
-       (0, Fw.useEffect)((() => {
-         const Uw = Pw(ww.current);
-         return uw.current = Uw, () => {
-           Uw.close(), uw.current = null
-         }
-       }), [ww, Pw]), (0, Fw.useEffect)((() => {
-         jw <= 0 || pw <= 0 || uw.current.resize(jw, pw)
- ... (3 more removed lines; see GitHub link above)
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(1489),
+       IO = MO(1386);
+ 
+     function uO(OO) {
+       let {
+         value: DO,
+         target: MO,
+         compact: TO = !1
+       } = OO;
+       const {
+         t: uO,
+         selectedLanguage: kO
+       } = (0, HO.E)(), aO = uO("achievements:progress", {
+         value: DO.toLocaleString(kO.code),
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L94` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L87) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L94)

```diff
-   41692: (ww, Pw, Uw) => {
+   44309: (OO, DO, MO) => {
```

#### 10. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L96` → after: `L89-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L89-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L89-L274) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L96)

```diff
-       e: () => ew,
+       b: () => aO
+     });
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(1489),
+       IO = MO(1844),
+       uO = MO(41655),
+       kO = MO(1386);
+ 
+     function aO(OO) {
+       let {
+         rarity: DO,
+         className: MO
+       } = OO;
+       const {
+         t: TO,
+ ... (170 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L100-L110` → after: `L278-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L278-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L278-L293) · [Before (L100-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L100-L110)

```diff
-     var Fw = Uw(41699),
-       Dw = Uw(41695);
- 
-     function uw(ww, Pw) {
-       let [Uw, Fw, Dw] = ww;
-       return [0, .5, 1].map((ww => ({
-         timeFraction: ww,
-         rotation: {
-           HU: "catmull-rom-spline",
-           point: [Uw, Fw, Dw + (.5 === ww ? Pw : 0)]
-         }
+     var TO = MO(63),
+       SO = MO(44265);
+ 
+     function HO(OO) {
+       let {
+         achRarities: DO
+       } = OO;
+       return new Map(Object.entries(DO).map((OO => {
+         let [DO, {
+           achPercent: MO,
+           achTier: TO
+         }] = OO;
+         return [DO, {
+           percent: MO,
+           tier: TO
+         }]
```

#### 12. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L113-L151` → after: `L296-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L296-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L296-L355) · [Before (L113-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L113-L151)

```diff
- 
-     function jw(ww, Pw, Uw) {
-       return {
-         sU: 3200,
-         loop: !0,
-         AU: {
-           Root: {
-             timeline: [0, .5, 1].map((ww => ({
-               timeFraction: ww,
-               position: {
-                 HU: "catmull-rom-spline",
-                 point: [0, .5 === ww ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
- ... (23 more removed lines; see GitHub link above)
+     var IO = MO(1989),
+       uO = MO(1415),
+       kO = MO(13);
+ 
+     function aO() {
+       const [OO, DO] = (0, TO.useState)((() => SO.achievementClientState.getSnapshot()));
+       return (0, TO.useEffect)((() => (DO(SO.achievementClientState.getSnapshot()), SO.achievementClientState.subscribe((() => {
+         DO(SO.achievementClientState.getSnapshot())
+       })))), []), OO
+     }
+     const QO = new class {
+       constructor(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = OO, this.now = DO, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       }
+       get() {
+ ... (44 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L153` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L357) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L153)

```diff
-   41695: (ww, Pw, Uw) => {
+   44299: (OO, DO, MO) => {
```

#### 14. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L156` → after: `L360-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L360-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L360-L365) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L156)

```diff
-       d: () => uw
+       e: () => PO,
+       i: () => CO,
+       k: () => pO,
+       n: () => XO,
+       o: () => xO,
+       r: () => ZO
```

#### 15. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L158-L164` → after: `L367-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L367-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L367-L524) · [Before (L158-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L158-L164)

```diff
-     const Fw = new WeakMap;
- 
-     function Dw(ww, Pw) {
-       return Fw.set(ww, Pw), ww
-     }
- 
-     function uw(ww) {
+     var TO = MO(63),
+       SO = MO(4412),
+       HO = MO(44301),
+       IO = MO(41655),
+       uO = MO(44304);
+     const kO = 6e4,
+       aO = 60 * kO,
+       QO = 24 * aO;
+ 
+     function LO(OO, DO) {
+       const MO = OO - DO;
+       return MO <= 0 ? null : MO >= QO ? {
+         unit: "days",
+         count: Math.floor(MO / QO)
+       } : MO >= aO ? {
+         unit: "hours",
+ ... (142 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L166-L168` → after: `L526-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L526-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/324.js#L526-L834) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/324.js#L166-L168)

```diff
-       return null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : null
-     }
-   }
+       const TO = null === (MO = DO.progress) || void 0 === MO ? void 0 : MO.counter;
+       return OO.scope === SO.ab && void 0 !== TO && SO.z.includes(TO)
+     }
+ 
+     function zO(OO, DO, MO) {
+       var uO, kO, aO, QO;
+       const zO = DO.achievements[MO],
+         EO = (0, HO.g)(DO.scope, MO),
+         PO = Object.hasOwn(OO.unlocks, EO) ? OO.unlocks[EO] : null,
+         xO = OO.unclaimed.includes(EO),
+         XO = null !== (uO = null === (kO = zO.progress) || void 0 === kO ? void 0 : kO.target) && void 0 !== uO ? uO : 0,
+         pO = zO.progress && (0, HO.g)(DO.scope, zO.progress.counter),
+         wO = pO && Object.hasOwn(OO.counters, pO) ? OO.counters[pO] : 0,
+         CO = void 0 !== OO.otherPlayer,
+         ZO = !CO && null === PO && void 0 !== zO.progress && XO > 1;
+       return {
+ ... (293 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/325.js#L4)

```diff
-   41703: (ww, Pw, Uw) => {
+   41688: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L7-L8` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/325.js#L8-L10) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/325.js#L7-L8)

```diff
-       i: () => jw,
-       k: () => Dw
+       f: () => aO,
+       g: () => kO,
+       i: () => wO
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L10-L12` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/325.js#L12-L14) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/325.js#L10-L12)

```diff
-     const Fw = 1024,
-       Dw = 16,
-       uw = 36e4;
+     var TO = MO(679),
+       SO = MO(2349),
+       HO = MO(7740);
```

#### 4. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L14-L24` → after: `L16-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L16-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/325.js#L16-L146) · [Before (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/325.js#L14-L24)

```diff
-       constructor(ww) {
-         this.boneCount = ww, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ww), this.position = new Float64Array(3 * ww), this.scale = new Float64Array(3 * ww).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let ww = 0; ww < this.boneCount; ww++)
-           if (0 !== this.touched[ww])
-             for (let Pw = 3 * ww; Pw < 3 * ww + 3; Pw++) {
-               const ww = this.rotation[Pw],
-                 Uw = this.position[Pw],
-                 jw = this.scale[Pw];
-               ww >= -36e4 && ww <= uw || (this.rotation[Pw] = ow(ww, uw)), Uw >= -1024 && Uw <= Fw || (this.position[Pw] = ow(Uw, Fw)), jw >= -Dw && jw <= Dw || (this.scale[Pw] = ow(jw, Dw, 1))
+       constructor(OO, DO) {
+         this.width = OO, this.capacity = DO, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(OO * DO)
+       }
+       push(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const MO = this.data,
+           TO = this.next * this.width;
+         for (let SO = 0; SO < this.width; SO++) MO[TO + SO] = OO[DO + SO];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
+         const MO = [],
+           TO = (this.next - this.size + this.capacity) % this.capacity;
+         for (let SO = 0; SO < this.size; SO++) {
+ ... (115 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L26-L31` → after: `L148-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L148-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/325.js#L148-L256) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/325.js#L26-L31)

```diff
-       }
-       reset() {
-         for (let ww = 0; ww < this.boneCount; ww++)
-           if (0 !== this.touched[ww]) {
-             this.touched[ww] = 0;
-             for (let Pw = 3 * ww; Pw < 3 * ww + 3; Pw++) this.rotation[Pw] = 0, this.position[Pw] = 0, this.scale[Pw] = 1
+           };
+         return {
+           version: TO.b,
+           client: null !== (MO = this.startedClient) && void 0 !== MO ? MO : "not started",
+           savedAt: (new Date).toISOString(),
+           savedAtMs: OO,
+           keptMs: 6e4,
+           page: window.location.href,
+           userAgent: navigator.userAgent,
+           devicePixelRatio: window.devicePixelRatio,
+           screen: {
+             width: window.screen.width,
+             height: window.screen.height
+           },
+           qg: null !== document.pointerLockElement,
+           visibility: document.visibilityState,
+ ... (93 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L33-L52` → after: `L258-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L258-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/325.js#L258-L294) · [Before (L33-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/325.js#L33-L52)

```diff
-       }
-     }
-     class pw {
-       constructor(ww) {
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * ww), this.position = new Float64Arra … [truncated]
-       }
-       touch(ww, Pw, Uw) {
-         0 === this.touched[ww] && (this.touched[ww] = 1, this.touchedBones[this.touchedCount++] = ww), this.boneWeight[ww] += Pw, Uw && (this.overrides[ww] = 1)
-       }
-       applyTo(ww, Pw, Uw) {
-         let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let Dw = 0; Dw < this.touchedCount; Dw++) {
-           const uw = this.touchedBones[Dw],
-             jw = this.boneWeight[uw];
-           if (Uw || 1 === this.overrides[uw]) {
-             const Uw = Pw * Math.min(1, jw);
- ... (4 more removed lines; see GitHub link above)
+           xO.looked++, Number.isFinite(SO) && (xO.dtMin = Math.min(xO.dtMin, SO), xO.dtMax = Math.max(xO.dtMax, SO), xO.dtSum += SO, SO > 0 && (xO.peakRate = Math.max(xO.peakRate, Math.hypot(uO, kO) / SO))), xO.raw[0] += HO, xO.raw[1] += IO, 0 === HO && 0 === IO || xO.rawFrames++ … [truncated]
+           const XO = Math.abs(HO) > PO || Math.abs(IO) > PO,
+             pO = `raw (${LO(HO)}, ${LO(IO)}) over ${gO(SO)} ms, limit ${LO(PO)}, filter v (${zO.toFixed(3)}, ${EO.toFixed(3)}) px/ms, at ${gO(TO)} ms`;
+           QO === aO.g.KDO ? (xO.KDO++, OO.outlier(`spike put right: ${pO} -> turned (${LO(uO)}, ${LO(kO)})`)) : XO ? (xO.pastLimit++, OO.outlier(`kept past limit: ${pO}`)) : SO > 50 && (xO.longFrames++, OO.remote || OO.outlier(`long frame: ${pO}, turned in full`))
+         }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = OO => {
+           this.pointerType = OO.pointerType, this.pointerMoved = "pointermove" === OO.type
+         }, this.onMouseMove = OO => {
+           var DO;
+           const MO = null !== document.pointerLockElement;
+           if (aO.i.mouseMove(OO, MO), !this.topicOn) return;
+           const TO = this.tally,
+             {
+               movementX: SO,
+               movementY: HO
+             } = OO;
+           TO.events++, TO.pointers.set(this.pointerType, (null !== (DO = TO.pointers.get(this.pointerType)) && void 0 !== DO ? DO : 0) + 1);
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L54-L390` → after: `L296-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L296-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/325.js#L296-L383) · [Before (L54-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/325.js#L54-L390)

```diff
-           ww.touched[uw] = 1
-         }
-       }
-       clear() {
-         for (let ww = 0; ww < this.touchedCount; ww++) {
-           const Pw = this.touchedBones[ww];
-           this.touched[Pw] = 0, this.overrides[Pw] = 0, this.boneWeight[Pw] = 0;
-           for (let ww = 3 * Pw; ww < 3 * Pw + 3; ww++) this.rotation[ww] = 0, this.position[ww] = 0, this.scaleDelta[ww] = 0
-         }
-         this.touchedCount = 0
-       }
-     }
- 
-     function ow(ww, Pw) {
-       let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(ww) ? Uw : Math.min(Pw, Math.max(-Pw, ww))
- ... (321 more removed lines; see GitHub link above)
+           const DO = OO.looked > 0 ? OO.dtSum / OO.looked : NaN,
+             MO = [`${OO.frames} frames (${OO.looked} looked, ${OO.idle} idle${"wasm"===aO.i.client?`, ${OO.Jg} carried`:""})`, `dt avg ${gO(DO)} min ${gO(OO.dtMin)} max ${gO(OO.dtMax)}, ${OO.longFrames} long`, `${OO.events} mousemoves (max ${LO(OO.eventMax)} px, ${OO.bigEvents} b … [truncated]
+           OO.dropped > 0 && MO.push(`${OO.dropped} doubled spike copies dropped`), OO.cameraSets > 0 && MO.push(`${OO.cameraSets} camera sets`), OO.cameraSetsLost > 0 && MO.push(`${OO.cameraSetsLost} camera set records lost`), OO.lost > 0 && MO.push(`${OO.lost} records lost`), OO … [truncated]
+           const TO = [];
+           OO.events > 0 && TO.push(`moves by pointer: ${Array.from(OO.pointers,(OO=>{let[DO,MO]=OO;return`${DO} ${MO}`})).join(", ")}`), "wasm" === aO.i.client && TO.push(`menu ${OO.menuFrames}, frozen ${OO.frozenFrames}, lockless ${OO.locklessFrames} frames`, `moves dropped: unp … [truncated]
+         }
+       }
+       start(OO, DO) {
+         if (aO.i.start(OO, null !== document.pointerLockElement), this.takes = DO, this.topicOn) {
+           const {
+             screen: DO
+           } = window;
+           (0, SO.f)("look", `start: ${OO} client, dpr ${window.devicePixelRatio}, screen ${DO.width}x${DO.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
+         }
+         if (!this.started) {
+           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
+ ... (72 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4` → after: `L4-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/326.js#L4-L179) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/326.js#L4)

```diff
-   41723: (ww, Pw, Uw) => {
+   41738: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       PartyStripFigures: () => CO
+     });
+     var TO = MO(63),
+       SO = MO(7195),
+       HO = MO(39046),
+       IO = MO(41745),
+       uO = MO(41771),
+       kO = MO(7172),
+       aO = MO(41194),
+       QO = MO(41204),
+       LO = MO(7188);
+ 
+     function gO(OO) {
+       return (0, aO.d)(OO)
+ ... (160 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L6-L39` → after: `L181-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L181-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/326.js#L181-L251) · [Before (L6-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/326.js#L6-L39)

```diff
-       settleGuestBackupConflict: () => Qw
-     });
-     var Fw = Uw(1209),
-       Dw = Uw(2560),
-       uw = Uw(1647),
-       jw = Uw(2497),
-       pw = Uw(18),
-       ow = Uw(2972),
-       Lw = Uw(1538),
-       Kw = Uw(1148),
-       tw = Uw(1462),
-       ew = Uw(2988);
-     async function Qw() {
-       try {
-         await jw.e;
-         const Pw = await tw.userContextManager.getCurrentUserContext(),
- ... (18 more removed lines; see GitHub link above)
+       b: () => HO
+     });
+     var TO = MO(63),
+       SO = MO(5591);
+ 
+     function HO(OO, DO, MO) {
+       const HO = (0, TO.useRef)(null),
+         {
+           width: IO,
+           height: uO
+         } = (0, SO.b)(OO);
+       (0, TO.useEffect)((() => {
+         const MO = DO(OO.current);
+         return HO.current = MO, () => {
+           MO.close(), HO.current = null
+         }
+ ... (55 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L41-L58` → after: `L253-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L253-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/326.js#L253-L268) · [Before (L41-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/326.js#L41-L58)

```diff
-           if (!hw(await tw.userContextManager.getCurrentUserContext(), ww)) return void Ew("held", ww);
-           const {
-             backup: Fw
-           } = ww;
-           Ew("yielded", ww);
-           const {
-             gameAccountReleased: Dw
-           } = Pw, uw = await (0, ew.h)(Fw, {
-             leftKeepsGameAccount: !Dw,
-             gameAccountReleased: Dw
-           });
-           if (uw !== Fw.accountId) return void console.error(`The app's guest backup gave the device ${Fw.accountId}, but it signed in as ${uw}`);
-           (0, ow.f)(await tw.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(Uw, Fw)
-       } catch (ww) {
-         console.error("Failed to settle the app's guest backup's conflict:", ww)
- ... (2 more removed lines; see GitHub link above)
+         }
+       }
+     }
+     const uO = IO([0, 0, 0], [0, 0, 0], .07),
+       kO = (0, SO.b)((0, TO.g)(uO), "mobIdle"),
+       aO = IO([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       QO = IO([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       LO = (0, SO.b)((0, TO.g)(aO), "gunReady"),
+       gO = (0, SO.b)((0, TO.g)(QO), "gunAimed")
+   },
+   41749: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => SO,
+       e: () => HO
+     });
+     const TO = new WeakMap;
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L61-L79` → after: `L271-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L271-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/326.js#L271-L276) · [Before (L61-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/326.js#L61-L79)

```diff
-       let {
-         whamm: Uw,
-         type: uw
-       } = ww;
-       return Uw === Pw.pageAccountId && null !== uw && (uw === Fw.d.ANONYMOUS || (0, Dw.b)(uw)) && !(0, pw.g)(pw.d.get("gameState"))
-     }
- 
-     function Ew(ww, Pw) {
-       let {
-         unread: Uw,
-         pageAccountId: Fw,
-         backup: Dw
-       } = Pw;
-       (0, uw.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: ww,
-         unread: Uw ? "1" : "0",
- ... (3 more removed lines; see GitHub link above)
+       return TO.set(OO, DO), OO
+     }
+ 
+     function HO(OO) {
+       var DO;
+       return null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/327.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/327.js#L4)

```diff
-   43811: (ww, Pw, Uw) => {
+   55463: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/327.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/327.js#L6-L9)

```diff
-       reportLowDroppedToClassic: () => Qw,
-       reportShaderPackCouldntRun: () => tw,
-       reportShaderPackFailedInGame: () => ew,
-       reportShaderPackSession: () => hw
+       PostMatchWinners: () => zO
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L11-L18` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/327.js#L8-L74) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/327.js#L11-L18)

```diff
-     var Fw = Uw(776),
-       Dw = Uw(943),
-       uw = Uw(1987),
-       jw = Uw(2414),
-       pw = Uw(1998),
-       ow = Uw(41747),
-       Lw = Uw(1235),
-       Kw = Uw(5685);
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(39046),
+       uO = MO(41745),
+       kO = MO(41771),
+       aO = MO(2654),
+       QO = MO(42068),
+       LO = MO(42071),
+       gO = MO(1386);
+     const zO = (0, TO.memo)((function(OO) {
+       var DO, MO;
+       let {
+         view: SO
+       } = OO;
+       const zO = (0, aO.i)("players"),
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L20-L21` → after: `L76-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L76-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/327.js#L76-L111) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/327.js#L20-L21)

```diff
-     function tw(ww) {
-       (0, jw.reportClientError)("matchmake_failed", ww, Fw.n[Fw.n.SHADER_PACK])
+     function HO(OO, DO, MO) {
+       const HO = (0, TO.useRef)(null),
+         {
+           width: IO,
+           height: uO
+         } = (0, SO.b)(OO);
+       (0, TO.useEffect)((() => {
+         const MO = DO(OO.current);
+         return HO.current = MO, () => {
+           MO.close(), HO.current = null
+         }
+       }), [OO, DO]), (0, TO.useEffect)((() => {
+         IO <= 0 || uO <= 0 || HO.current.resize(IO, uO)
+       }), [IO, uO]), (0, TO.useEffect)((() => {
+         HO.current.show(MO)
+       }), [MO])
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L24-L30` → after: `L114-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L114-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/327.js#L114-L142) · [Before (L24-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/327.js#L24-L30)

```diff
-     function ew() {
-       tw("shaderPack:failedToCompile"), Kw.shaderPackPage.loadActivePreset().then((async ww => {
-         if (null !== ww && void 0 !== ww && ww.presetCopy) {
-           const {
-             turnOffFailedPreset: Pw
-           } = await Uw.e(186).then((() => Uw(9659)));
-           await Pw(ww.presetCopy)
+     function IO(OO, DO, MO) {
+       return {
+         uT: 3200,
+         loop: !0,
+         aT: {
+           Root: {
+             timeline: [0, .5, 1].map((OO => ({
+               timeFraction: OO,
+               position: {
+                 zT: "catmull-rom-spline",
+                 point: [0, .5 === OO ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((OO => ({
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L32-L34` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/327.js#L144) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/327.js#L32-L34)

```diff
-       })).catch((ww => {
-         console.error("Failed to turn off the shader pack preset", ww)
-       }))
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L37-L83` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/327.js#L160-L161) · [Before (L37-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/327.js#L37-L83)

```diff
-     function Qw() {
-       tw("shaderPack:lowDroppedToClassic")
-     }
-     async function hw(ww, Pw) {
-       var Uw;
-       const Fw = null === (Uw = await Kw.shaderPackPage.preload()) || void 0 === Uw ? void 0 : Uw.listing,
-         jw = (0, ow.d)();
-       Fw && null !== jw && await pw.e.reportShaderPackSession(ww, {
-         packId: Fw.packId,
-         sourceHash: Fw.sourceHash,
-         game: (0, uw.i)(Pw, Dw.z, "other"),
-         playSessionId: jw,
-         visitSessionId: (0, Lw.getVisitSessionId)()
-       })
-     }
-   },
- ... (31 more removed lines; see GitHub link above)
+     function SO(OO, DO) {
+       return TO.set(OO, DO), OO
```

#### 8. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L87-L106` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/327.js#L165-L166) · [Before (L87-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/327.js#L87-L106)

```diff
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jw.k;
-       const Uw = (0, uw.c)(Pw, pw),
-         Kw = function(ww) {
-           const Pw = ww.getItem(ow);
-           return "string" !== typeof Pw ? null : Pw
-         }(Pw),
-         tw = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k).getItem(Lw)
-         }(Pw);
-       let ew;
-       return ew = null !== Uw && null !== Kw && (0, uw.d)(Pw, pw) && function(ww, Pw, Uw) {
-           const Dw = (0, Fw.Wb)(ww),
-             uw = (0, Fw.Wb)(Pw),
-             jw = (0, Fw.Tb)(ww),
-             pw = (0, Fw.Tb)(Pw);
-           return !(Dw !== uw || !Uw) || Dw === uw && jw === pw
- ... (4 more removed lines; see GitHub link above)
+       var DO;
+       return null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4-L135` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/328.js#L4-L8) · [Before (L4-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/328.js#L4-L135)

```diff
-   55288: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       CLASSIC_MAX_PLAYERS: () => Yw.b,
-       DOCS_AGENT_PART_CHARS: () => vP.e,
-       DOCS_LLMS_FULL_TXT_PATH: () => vP.f,
-       DOCS_LLMS_TXT_PATH: () => vP.i,
-       DOCS_LLMS_TXT_URL: () => vP.j,
-       DOCS_SLUG_PATTERN: () => vP.l,
-       ROOT_LLMS_TXT_PATH: () => vP.n,
-       allGamemodeSettings: () => Fw.b,
-       arcadeModeStaticConfig: () => Ew.d,
-       arenaStaticConfig: () => pP,
-       backroomsStaticConfig: () => jP.d,
-       battleBoxStaticConfig: () => tP,
-       bedwarsStaticConfig: () => fw.b,
-       bloxdAggregatorConfig: () => pw.c,
- ... (116 more removed lines; see GitHub link above)
+   41761: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => uO,
+       e: () => IO,
+       h: () => SO
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L137-L405` → after: `L10-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L10-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/328.js#L10-L324) · [Before (L137-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/328.js#L137-L405)

```diff
-     var Fw = Uw(157),
-       Dw = Uw(41760),
-       uw = Uw(1359),
-       jw = Uw(1370),
-       pw = Uw(1353),
-       ow = Uw(1348),
-       Lw = Uw(1350),
-       Kw = Uw(1339),
-       tw = Uw(1332),
-       ew = Uw(171),
-       Qw = Uw(207),
-       hw = Uw(174),
-       Ew = Uw(182),
-       Zw = Uw(191),
-       gw = Uw(200),
-       Ww = Uw(216),
- ... (253 more removed lines; see GitHub link above)
+     const TO = 1024,
+       SO = 16,
+       HO = 36e4;
+     class IO {
+       constructor(OO) {
+         this.boneCount = OO, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * OO), this.position = new Float64Array(3 * OO), this.scale = new Float64Array(3 * OO).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let OO = 0; OO < this.boneCount; OO++)
+           if (0 !== this.touched[OO])
+             for (let DO = 3 * OO; DO < 3 * OO + 3; DO++) {
+               const OO = this.rotation[DO],
+                 MO = this.position[DO],
+                 IO = this.scale[DO];
+               OO >= -36e4 && OO <= HO || (this.rotation[DO] = kO(OO, HO)), MO >= -1024 && MO <= TO || (this.position[DO] = kO(MO, TO)), IO >= -SO && IO <= SO || (this.scale[DO] = kO(IO, SO, 1))
+             }
+ ... (299 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L407-L455` → after: `L326-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L326-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/328.js#L326-L370) · [Before (L407-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/328.js#L407-L455)

```diff
-     var AP = Uw(2086),
-       lP = Uw(2093),
-       dP = Uw(6458),
-       HP = Uw(6466),
-       qP = Uw(2088),
-       MP = Uw(5137),
-       mP = Uw(2050),
-       fP = Uw(2104);
- 
-     function BP(ww, Pw, Uw) {
-       return `<${ww}><h2>${(0,mP.c)(Pw)}</h2>${Uw}</${ww}>`
-     }
- 
-     function zP(ww) {
-       return ww.map((ww => `<p>${(0,mP.c)(ww)}</p>`)).join("")
-     }
- ... (33 more removed lines; see GitHub link above)
+       return {
+         ET: aO,
+         PT: LO
+       }
+     }
+ 
+     function xO(OO) {
+       return XO("number" === typeof OO ? [OO, OO, OO] : OO)
+     }
+ 
+     function XO(OO) {
+       return [pO(OO[0]), pO(OO[1]), pO(OO[2])]
+     }
+ 
+     function pO(OO) {
+       return Number.isFinite(OO) ? Math.min(IO.h, Math.max(-IO.h, OO)) : OO
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L457` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/328.js#L372) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/328.js#L457)

```diff
-   41760: (ww, Pw, Uw) => {
+   41766: (OO, DO, MO) => {
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L459` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/328.js#L374-L377) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/328.js#L459)

```diff
-       c: () => Dw
+       b: () => IO,
+       d: () => HO,
+       f: () => TO,
+       g: () => SO
```

#### 6. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L461-L466` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/328.js#L379-L390) · [Before (L461-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/328.js#L461-L466)

```diff
-     var Fw = Uw(157);
- 
-     function Dw(ww) {
-       var Pw, Uw;
-       return null !== (Pw = null === (Uw = (0, Fw.l)(ww)) || void 0 === Uw ? void 0 : Uw.defaultListedVariation) && void 0 !== Pw ? Pw : ww
-     }
+     let TO = function(OO) {
+         return OO[OO.Linear = 0] = "Linear", OO[OO.CatmullRomSpline = 1] = "CatmullRomSpline", OO
+       }({}),
+       SO = function(OO) {
+         return OO[OO.NoLoop = 0] = "NoLoop", OO[OO.LoopOnLastFrame = 1] = "LoopOnLastFrame", OO[OO.HoldOnLastFrame = 2] = "HoldOnLastFrame", OO
+       }({}),
+       HO = function(OO) {
+         return OO[OO.Movement = 0] = "Movement", OO[OO.Action = 1] = "Action", OO[OO.Emote = 2] = "Emote", OO[OO.Custom = 3] = "Custom", OO
+       }({}),
+       IO = function(OO) {
+         return OO[OO.Start = 0] = "Start", OO[OO.Stop = 1] = "Stop", OO
+       }({})
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/329.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/329.js#L4)

```diff
-   44078: (ww, Pw, Uw) => {
+   41778: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/329.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/329.js#L6-L7)

```diff
-       b: () => uw,
-       f: () => jw
+       settleGuestBackupConflict: () => zO
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L9-L96` → after: `L8-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/329.js#L8-L56) · [Before (L9-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/329.js#L9-L96)

```diff
-     var Fw = Uw(2640);
-     let Dw = !1;
- 
-     function uw() {
-       Dw = !0
-     }
- 
-     function jw() {
-       Dw && (Dw = !1, (0, Fw.c)())
-     }
-   },
-   41767: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => uw,
-       f: () => jw,
-       g: () => pw
- ... (72 more removed lines; see GitHub link above)
+     var TO = MO(1150),
+       SO = MO(2528),
+       HO = MO(1627),
+       IO = MO(2468),
+       uO = MO(13),
+       kO = MO(2924),
+       aO = MO(1501),
+       QO = MO(1080),
+       LO = MO(1415),
+       gO = MO(2940);
+     async function zO() {
+       try {
+         await IO.b;
+         const DO = await LO.userContextManager.getCurrentUserContext(),
+           MO = QO.d.heldConflict();
+         if (null === MO) return;
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L100-L110` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/329.js#L60-L63) · [Before (L100-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/329.js#L100-L110)

```diff
-     function jw(ww) {
-       const {
-         terrainOpaque: Pw,
-         terrainTransparent: Uw,
-         earthSky: Fw,
-         skyMeshes: Dw,
-         regular: uw,
-         thin: jw,
-         line: pw,
-         text: ow,
-         particles: Lw
+     function EO(OO, DO) {
+       let {
+         whamm: MO,
+         type: HO
```

#### 5. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L112-L193` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/329.js#L65) · [Before (L112-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/329.js#L112-L193)

```diff
-       return Pw + Uw + Fw + Dw + uw + jw + pw + ow + Lw
-     }
- 
-     function pw() {
-       const ww = (0, Dw.k)();
-       return !0 === (null === ww || void 0 === ww ? void 0 : ww.isCoreRunning) ? function(ww) {
-         const Pw = uw(ww);
-         if (null === Pw) return [];
-         const {
-           terrainOpaque: Uw,
-           terrainTransparent: Fw,
-           terrainPack: Dw,
-           earthSky: pw,
-           skyMeshes: ow,
-           regular: Lw,
-           thin: Kw,
- ... (66 more removed lines; see GitHub link above)
+       return MO === DO.pageAccountId && null !== HO && (HO === TO.c.ANONYMOUS || (0, SO.e)(HO)) && !(0, uO.g)(uO.e.get("gameState"))
```

#### 6. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L197-L358` → after: `L69-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L69-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/329.js#L69-L78) · [Before (L197-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/329.js#L197-L358)

```diff
-       Fw.e.update(ww, Pw), Kw.forEach((Pw => {
-         Pw(ww)
-       }))
-     }
-     const Ew = {
-       localEffectUpdated: {
-         watch: ww => Kw.add(ww)
-       }
-     }
-   },
-   44048: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Kw
-     });
-     var Fw = Uw(7782),
-       Dw = Uw(7773),
- ... (146 more removed lines; see GitHub link above)
+       let {
+         unread: MO,
+         pageAccountId: TO,
+         backup: SO
+       } = DO;
+       (0, HO.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: OO,
+         unread: MO ? "1" : "0",
+         page: TO,
+         backup: SO.accountId
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L4` → after: `L4-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L4-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/330.js#L4-L72) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/330.js#L4)

```diff
-   41992: (ww, Pw, Uw) => {
+   43932: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       reportLowDroppedToClassic: () => zO,
+       reportShaderPackCouldntRun: () => LO,
+       reportShaderPackFailedInGame: () => gO,
+       reportShaderPackSession: () => EO
+     });
+     var TO = MO(662),
+       SO = MO(854),
+       HO = MO(1972),
+       IO = MO(2386),
+       uO = MO(1989),
+       kO = MO(41803),
+       aO = MO(1173),
+       QO = MO(5637);
+ 
+ ... (53 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L9-L12` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/330.js#L76-L77) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/330.js#L9-L12)

```diff
-       k: () => sw,
-       m: () => ew,
-       q: () => nw,
-       u: () => gw
+       j: () => zO,
+       m: () => LO
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L14-L22` → after: `L79-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L79-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/330.js#L79-L89) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/330.js#L14-L22)

```diff
-     var Fw = Uw(38667),
-       Dw = Uw(4349),
-       uw = Uw(4355),
-       jw = Uw(12061),
-       pw = Uw(1938),
-       ow = Uw(6620),
-       Lw = Uw(76),
-       Kw = Uw(97),
-       tw = Uw(1428);
+     var TO = MO(390),
+       SO = MO(1086),
+       HO = MO(1178),
+       IO = MO(27);
+     const uO = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       kO = "playSessionGameNameWithVariation",
+       aO = "wasMatchmakePlayer";
```

#### 4. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L25-L28` → after: `L92-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L92-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/330.js#L92-L102) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/330.js#L25-L28)

```diff
-       var ww;
-       return (0, pw.m)(Dw.h, (0, Dw.I)()), (0, tw.jsx)(tw.Fragment, {
-         children: null === (ww = (0, Dw.I)()) || void 0 === ww ? void 0 : ww.content
-       })
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i;
+       (0, HO.h)(OO, uO)
+     }
+ 
+     function LO() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).setItem(aO, !0)
+     }
+ 
+     function gO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i;
+       return (0, HO.c)(OO, uO)
```

#### 5. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L32-L756` → after: `L106-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L106-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/330.js#L106-L125) · [Before (L32-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/330.js#L32-L756)

```diff
-       var Pw;
-       let {
-         show: Uw
-       } = ww;
-       (0, pw.m)(Dw.h, (0, Dw.I)());
-       const ow = null === (Pw = (0, Dw.I)()) || void 0 === Pw ? void 0 : Pw.menu;
-       return (0, Lw.useEffect)((() => {
-         var ww;
-         Uw || (null === ow || void 0 === ow || null === (ww = ow.onClose) || void 0 === ww || ww.call(ow), (0, uw.n)())
-       }), [Uw, ow]), (0, Lw.useEffect)((() => Uw ? (0, jw.h)(uw.v, uw.f) : void 0), [Uw]), (0, tw.jsx)(Fw.d, {
-         showing: Uw,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === ow || void 0 === ow ? void 0 : ow.content
-       })
-     }
-     const hw = new Map;
- ... (709 more removed lines; see GitHub link above)
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IO.i;
+       const MO = (0, HO.c)(DO, uO),
+         QO = function(OO) {
+           const DO = OO.getItem(kO);
+           return "string" !== typeof DO ? null : DO
+         }(DO),
+         LO = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).getItem(aO)
+         }(DO);
+       let gO;
+       return gO = null !== MO && null !== QO && (0, HO.g)(DO, uO) && function(OO, DO, MO) {
+           const SO = (0, TO.Xb)(OO),
+             HO = (0, TO.Xb)(DO),
+             IO = (0, TO.Rb)(OO),
+             uO = (0, TO.Rb)(DO);
+           return !(SO !== HO || !MO) || SO === HO && IO === uO
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/331.js#L4-L457) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/331.js#L4)

```diff
-   41830: (ww, Pw, Uw) => {
+   55421: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       CLASSIC_MAX_PLAYERS: () => WO.e,
+       DOCS_AGENT_PART_CHARS: () => qD.c,
+       DOCS_LLMS_FULL_TXT_PATH: () => qD.d,
+       DOCS_LLMS_TXT_PATH: () => qD.e,
+       DOCS_LLMS_TXT_URL: () => qD.h,
+       DOCS_SLUG_PATTERN: () => qD.k,
+       ROOT_LLMS_TXT_PATH: () => qD.l,
+       allGamemodeSettings: () => TO.c,
+       arcadeModeStaticConfig: () => PO.d,
+       arenaStaticConfig: () => ID,
+       backroomsStaticConfig: () => HD.e,
+       battleBoxStaticConfig: () => QD,
+       bedwarsStaticConfig: () => yO.b,
+       bloxdAggregatorConfig: () => uO.e,
+ ... (438 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L6-L7` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/331.js#L459) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/331.js#L6-L7)

```diff
-       d: () => Kw,
-       g: () => ow
+       c: () => SO
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L9-L13` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/331.js#L461) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/331.js#L9-L13)

```diff
-     var Fw = Uw(1972),
-       Dw = Uw(2654),
-       uw = Uw(2629);
-     const jw = 1e4;
-     let pw = 0;
+     var TO = MO(111);
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L16-L818` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/331.js#L464-L465) · [Before (L16-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/331.js#L16-L818)

```diff
-       const Pw = ++pw;
-       return new Promise((Uw => {
-         const pw = Pw => {
-             ow(), clearTimeout(Lw), !1 === (null === Pw || void 0 === Pw ? void 0 : Pw.ok) && (0, Fw.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: ww.type
-             }), Uw(Pw)
-           },
-           ow = Dw.b.subscribe("lobbyManage", (ww => {
-             const Uw = function(ww, Pw) {
-               var Uw;
-               return null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.results.find((ww => ww.requestId === Pw))) && void 0 !== Uw ? Uw : null
-             }(ww, Pw);
-             null !== Uw && pw(Uw)
-           })),
-           Lw = setTimeout((() => {
- ... (787 more removed lines; see GitHub link above)
+       var DO, MO;
+       return null !== (DO = null === (MO = (0, TO.k)(OO)) || void 0 === MO ? void 0 : MO.defaultListedVariation) && void 0 !== DO ? DO : OO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L4-L6)

```diff
-   42893: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       default: () => KP
+   42057: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => xO,
+       h: () => pO,
+       j: () => zO,
+       l: () => CO,
+       m: () => gO,
+       o: () => wO,
+       p: () => XO
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L8-L21` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L14-L29) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L8-L21)

```diff
-     Uw(9353);
-     var Fw = Uw(76),
-       Dw = Uw(42901),
-       uw = Uw(43190),
-       jw = Uw(43328),
-       pw = Uw(43383),
-       ow = Uw(43395),
-       Lw = Uw(43503),
-       Kw = Uw(43508),
-       tw = Uw(43082),
-       ew = Uw(43146),
-       Qw = Uw(43517),
-       hw = Uw(43528),
-       Ew = Uw(43547);
+     var TO = MO(38945),
+       SO = MO(4260),
+       HO = MO(4269),
+       IO = MO(12540),
+       uO = MO(1926),
+       kO = MO(6643),
+       aO = MO(63),
+       QO = MO(80),
+       LO = MO(1386);
+ 
+     function gO() {
+       var OO;
+       return (0, uO.g)(SO.d, (0, SO.B)()), (0, LO.jsx)(LO.Fragment, {
+         children: null === (OO = (0, SO.B)()) || void 0 === OO ? void 0 : OO.content
+       })
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L24-L73` → after: `L32-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L32-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L32-L45) · [Before (L24-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L24-L73)

```diff
-       let Pw = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const Uw = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         Fw = [],
-         Dw = ww.width || ww.size || 1,
-         uw = ww.height || ww.size || 1,
-         jw = ww.depth || ww.size || 1,
-         pw = ww.wrap || !1;
-       let ow = void 0 === ww.topBaseAt ? 1 : ww.topBaseAt,
-         Lw = void 0 === ww.bottomBaseAt ? 0 : ww.bottomBaseAt;
-       ow = (ow + 4) % 4, Lw = (Lw + 4) % 4;
-       let Kw = [2, 0, 3, 1][ow],
-         Qw = [2, 0, 1, 3][Lw],
-         Zw = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (pw) {
-         Pw = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Zw = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let ww = [
- ... (34 more removed lines; see GitHub link above)
+       var DO;
+       let {
+         show: MO
+       } = OO;
+       (0, uO.g)(SO.d, (0, SO.B)());
+       const kO = null === (DO = (0, SO.B)()) || void 0 === DO ? void 0 : DO.menu;
+       return (0, aO.useEffect)((() => {
+         var OO;
+         MO || (null === kO || void 0 === kO || null === (OO = kO.onClose) || void 0 === OO || OO.call(kO), (0, HO.p)())
+       }), [MO, kO]), (0, aO.useEffect)((() => MO ? (0, IO.f)(HO.v, HO.h) : void 0), [MO]), (0, LO.jsx)(TO.b, {
+         showing: MO,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === kO || void 0 === kO ? void 0 : kO.content
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L77-L93` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L50-L52) · [Before (L77-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L77-L93)

```diff
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Fw = new Qw.c(ww, Uw);
-       Pw.sideOrientation = Qw.c._GetDefaultSideOrientation(Pw.sideOrientation), Fw._originalBuilderSideOrientation = Pw.sideOrientation;
-       return Zw(Pw).applyToMesh(Fw, Pw.updatable), Fw
-     }
-     let Ww = !1;
-     Ww || (Ww = !0, hw.b.CreateBox = Zw, Qw.c.CreateBox = function(ww, Pw) {
-       return gw(ww, {
-         size: Pw,
-         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
-         updatable: arguments.length > 3 ? arguments[3] : void 0
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     });
-     var nw = Uw(43568),
-       sw = Uw(43259),
- ... (1 more removed lines; see GitHub link above)
+       let DO = EO.get(OO);
+       return DO || (DO = new kO.e, EO.set(OO, DO)), DO
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L96-L120` → after: `L55-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L55-L63) · [Before (L96-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L96-L120)

```diff
-       const Pw = [],
-         Uw = [],
-         Fw = ww.lines,
-         Dw = ww.colors,
-         uw = [];
-       let jw = 0;
-       for (let ow = 0; ow < Fw.length; ow++) {
-         const ww = Fw[ow];
-         for (let Fw = 0; Fw < ww.length; Fw++) {
-           const {
-             x: pw,
-             y: Lw,
-             z: Kw
-           } = ww[Fw];
-           if (Uw.push(pw, Lw, Kw), Dw) {
-             const ww = Dw[ow],
- ... (9 more removed lines; see GitHub link above)
+       let {
+         placement: DO = "bottom"
+       } = OO;
+       const MO = (0, aO.useRef)(null);
+       return (0, aO.useLayoutEffect)((() => PO(DO).claim(MO.current)), [DO]), (0, LO.jsx)("div", {
+         ref: MO,
+         id: `clientGameHud-${DO}`,
+         style: {
+           display: "contents"
```

#### 6. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L122-L124` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L65) · [Before (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L122-L124)

```diff
-       }
-       const pw = new hw.b;
-       return pw.indices = Pw, pw.positions = Uw, Dw && (pw.colors = uw), pw
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L128-L145` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L69) · [Before (L128-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L128-L145)

```diff
-       const Pw = ww.dashSize || 3,
-         Uw = ww.gapSize || 1,
-         Fw = ww.dashNb || 200,
-         Dw = ww.points,
-         uw = [],
-         jw = [],
-         pw = tw.o.Zero();
-       let ow, Lw, Kw, ew = 0,
-         Qw = 0;
-       for (Kw = 0; Kw < Dw.length - 1; Kw++) Dw[Kw + 1].subtractToRef(Dw[Kw], pw), ew += pw.length();
-       const Ew = ew / Fw,
-         Zw = Pw * Ew / (Pw + Uw);
-       for (Kw = 0; Kw < Dw.length - 1; Kw++) {
-         Dw[Kw + 1].subtractToRef(Dw[Kw], pw), ow = Math.floor(pw.length() / Ew), pw.normalize();
-         for (let ww = 0; ww < ow; ww++) Lw = Ew * ww, uw.push(Dw[Kw].x + Lw * pw.x, Dw[Kw].y + Lw * pw.y, Dw[Kw].z + Lw * pw.z), uw.push(Dw[Kw].x + (Lw + Zw) * pw.x, Dw[Kw].y + (Lw + Zw) * pw.y, Dw[Kw].z + (Lw + Zw) * pw.z), jw.push(Qw, Qw + 1), Qw += 2
-       }
- ... (2 more removed lines; see GitHub link above)
+       return (0, kO.i)(PO(OO))
```

#### 8. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L148-L167` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L72-L78) · [Before (L148-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L148-L167)

```diff
-     function dw(ww, Pw) {
-       let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Fw = Pw.instance,
-         Dw = Pw.lines,
-         uw = Pw.colors;
-       if (Fw) {
-         const ww = Fw.getVerticesData(sw.l.PositionKind);
-         let Pw, Uw;
-         uw && (Pw = Fw.getVerticesData(sw.l.ColorKind));
-         let jw = 0,
-           pw = 0;
-         for (let Fw = 0; Fw < Dw.length; Fw++) {
-           const ow = Dw[Fw];
-           for (let Dw = 0; Dw < ow.length; Dw++) ww[jw] = ow[Dw].x, ww[jw + 1] = ow[Dw].y, ww[jw + 2] = ow[Dw].z, uw && Pw && (Uw = uw[Fw], Pw[pw] = Uw[Dw].r, Pw[pw + 1] = Uw[Dw].g, Pw[pw + 2] = Uw[Dw].b, Pw[pw + 3] = Uw[Dw].a, pw += 4), jw += 3
-         }
-         return Fw.updateVerticesData(sw.l.PositionKind, ww, !1, !1), uw && Pw && Fw.updateVerticesData(sw.l.ColorKind, Pw, !1, !1), Fw.refreshBoundingInfo(), Fw
- ... (4 more removed lines; see GitHub link above)
+     function pO(OO) {
+       let {
+         children: DO,
+         placement: MO = "bottom"
+       } = OO;
+       const TO = XO(MO);
+       return TO ? (0, QO.createPortal)(DO, TO) : null
```

#### 9. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L170-L180` → after: `L82-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L82-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L82-L92) · [Before (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L170-L180)

```diff
-     function Hw(ww, Pw) {
-       let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Fw = Pw.colors ? [Pw.colors] : null;
-       return dw(ww, {
-         lines: [Pw.points],
-         updatable: Pw.updatable,
-         instance: Pw.instance,
-         colors: Fw,
-         useVertexAlpha: Pw.useVertexAlpha,
-         material: Pw.material
-       }, Uw)
+     function CO() {
+       const OO = (0, kO.i)(wO);
+       return (0, LO.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === OO ? void 0 : {
+           "--top-hud-floor": `${OO}px`
+         },
+         children: (0, LO.jsx)(xO, {
+           placement: "topCentre"
+         })
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L182-L223` → after: `L94-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L94-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L94-L101) · [Before (L182-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L182-L223)

```diff
- 
-     function qw(ww, Pw) {
-       let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Fw = Pw.points,
-         Dw = Pw.instance,
-         uw = Pw.gapSize || 1,
-         jw = Pw.dashSize || 3;
-       if (Dw) {
-         const ww = ww => {
-           const Pw = tw.o.Zero(),
-             Uw = ww.length / 6;
-           let uw, jw, pw, ow, Lw = 0,
-             Kw = 0;
-           for (pw = 0; pw < Fw.length - 1; pw++) Fw[pw + 1].subtractToRef(Fw[pw], Pw), Lw += Pw.length();
-           const ew = Lw / Uw,
-             Qw = Dw._creationDataStorage.dashSize,
- ... (26 more removed lines; see GitHub link above)
+   },
+   41851: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => eO,
+       h: () => AO,
+       j: () => RO,
+       n: () => UO,
+       q: () => sO
```

#### 11. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L225-L228` → after: `L103-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L103-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L103-L109) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L225-L228)

```diff
-     Uw(43580);
-     var mw = Uw(448),
-       fw = Uw(958),
-       Bw = Uw(1527),
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(4935),
+       uO = MO(383),
+       kO = MO(4238),
+       aO = MO(6394),
```

#### 12. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L230-L273` → after: `L111-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L111-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L111-L122) · [Before (L230-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L230-L273)

```diff
-       Yw = Uw(5645),
-       Sw = Uw(1943),
-       iw = Uw(1853),
-       kw = Uw(9351),
-       xw = Uw(9360),
-       Gw = Uw(43583),
-       vw = Uw(42044),
-       Cw = Uw(1428);
-     const yw = 1.2,
-       Rw = .2,
-       Ow = new Set(["Escape", "KeyG"]),
-       Tw = {
-         ArrowLeft: -1,
-         ArrowRight: 1
-       },
-       Jw = "ArrowUp",
- ... (28 more removed lines; see GitHub link above)
+       LO = MO(2627),
+       gO = MO(27),
+       zO = MO(2654),
+       EO = MO(13),
+       PO = MO(2564),
+       xO = MO(1856),
+       XO = MO(12715),
+       pO = MO(2589),
+       wO = MO(1489),
+       CO = MO(41858),
+       ZO = MO(1386);
+     const KO = 7e3;
```

#### 13. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L275-L288` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L124) · [Before (L275-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L275-L288)

```diff
-     function KP(ww) {
-       let {
-         heatmap: Pw,
-         scale: Uw,
-         fullyOpaqueFrom: tw,
-         bounds: ew,
-         fitBounds: Qw,
-         schematic: hw,
-         controls: Ew,
-         onStepTime: Zw,
-         onShowAllTime: Ww,
-         onTogglePlaying: nw,
-         getReadout: sw = null
-       } = ww;
+     function UO() {
```

#### 14. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L290-L398` → after: `L126-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L126-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L126-L138) · [Before (L290-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L290-L398)

```diff
-         t: aw
-       } = (0, Bw.F)(), {
-         clientEscMenuOptions: Aw
-       } = (0, zw.p)(["clientEscMenuOptions"]), lw = (0, Fw.useRef)(null), Hw = (0, Fw.useRef)(null), qw = (0, Fw.useRef)(null), Mw = (0, Yw.b)(lw), [Iw, PP] = (0, Fw.useState)(!1), [UP, FP] = (0, Fw.useState)(!1), [DP, uP] = (0, Fw.useState)(!0), jP = (0, Fw.useRef)(!1), [pP, LP] … [truncated]
-       BP[0] === fP[0] && BP[1] === fP[1] && BP[2] === fP[2] || (zP(fP), null !== MP && mP({
-         ...MP,
-         position: AP(MP.position, AP(BP, lP(fP, -1)))
-       }));
-       const YP = (0, Fw.useMemo)((() => function(ww) {
-           return [ww.max[0] - ww.min[0] + 1, ww.max[1] - ww.min[1] + 1, ww.max[2] - ww.min[2] + 1]
-         }(ew)), [ew]),
-         SP = (0, Fw.useMemo)((() => function(ww, Pw) {
-           const Uw = [],
-             Fw = [];
-           for (const [Dw, uw] of Object.entries(ww.frequencies)) {
-             const ww = Number(Dw);
- ... (93 more removed lines; see GitHub link above)
+         loadingOverlayVisible: OO,
+         menuStack: DO
+       } = (0, EO.n)(["loadingOverlayVisible", "menuStack"]), MO = (0, aO.c)();
+       return OO || DO.length > 0 || MO
+     }
+ 
+     function sO(OO, DO, MO) {
+       const SO = (0, TO.useRef)(MO);
+       SO.current = MO;
+       const HO = (0, TO.useRef)({
+         card: OO,
+         ms: 0
+       });
```

#### 15. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L400-L487` → after: `L140-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L140-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L140-L151) · [Before (L400-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L400-L487)

```diff
-         const ww = Hw.current;
-         if (!ww) return;
-         let Pw;
-         try {
-           Pw = function(ww, Pw) {
-             const Uw = new Dw.d(ww, !0, {
-                 stencil: !1
-               }, !0),
-               Fw = new uw.c(Uw),
-               [tw, ew, Qw] = kw.N;
-             Fw.clearColor = new Lw.i(tw / 255, ew / 255, Qw / 255, 1);
-             const hw = new jw.c("Heatmap3DCamera", Kw.m.Zero(), Fw);
-             hw.fov = Pw, hw.minZ = .05;
-             const Ew = new pw.c("Heatmap3DLight", new Kw.m(.4, 1, -.6), Fw);
-             Ew.diffuse = Lw.e.White(), Ew.groundColor = Lw.e.Black(), Ew.specular = Lw.e.Black();
-             const Zw = new ow.c("Heatmap3DCellMaterial", Fw);
- ... (72 more removed lines; see GitHub link above)
+         if (DO || null === OO) return;
+         HO.current.card !== OO && (HO.current = {
+           card: OO,
+           ms: 0
+         });
+         const MO = HO.current,
+           TO = performance.now(),
+           IO = setTimeout((() => {
+             SO.current()
+           }), KO - MO.ms);
+         return () => {
+           clearTimeout(IO), MO.ms += performance.now() - TO
```

#### 16. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L489-L556` → after: `L153-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L153-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L153-L165) · [Before (L489-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L489-L556)

```diff
-       }), []), (0, Fw.useEffect)((() => {
-         const ww = qw.current;
-         null !== ww && 0 !== Mw.width && 0 !== Mw.height && (ww.engine.resize(), ww.needsRender = !0)
-       }), [Mw.width, Mw.height]), (0, Fw.useEffect)((() => {
-         const ww = qw.current;
-         null !== ww && (ww.targetFieldOfView = iP * (aP ? Rw : 1))
-       }), [iP, aP]), (0, Fw.useEffect)((() => {
-         const ww = qw.current;
-         null !== ww && function(ww, Pw, Uw, Fw) {
-           const Dw = [],
-             uw = [],
-             jw = [],
-             pw = [];
-           for (let ow = 0; ow < Pw.count; ow++) {
-             const ww = Pw.values[ow],
-               Lw = (0, kw.w)(ww, Uw, Fw);
- ... (52 more removed lines; see GitHub link above)
+       }), [DO, OO])
+     }
+     const AO = (0, TO.memo)((function() {
+       const {
+         isTouchScreen: OO
+       } = (0, EO.n)(["isTouchScreen"]), DO = (0, xO.u)();
+       (0, IO.b)();
+       const MO = (0, kO.i)("showBasicMovementControls"),
+         [SO, aO] = (0, TO.useState)("movement"),
+         LO = "movement" === SO,
+         zO = DO && !1 !== MO;
+       (0, TO.useEffect)((() => {
+         "padActions" !== SO || zO || aO("done")
```

#### 17. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L558-L562` → after: `L167-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L167-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L167-L182) · [Before (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L558-L562)

```diff
-       return (0, Cw.jsxs)("div", {
-         className: "StudioHeatmapMap StudioHeatmap3D",
-         ref: lw,
-         children: [(0, Cw.jsx)("canvas", {
-           className: "StudioHeatmapMapCanvas",
+       const PO = UO();
+       sO("done" === SO ? null : SO, PO, (() => {
+         aO("movement" === SO && (0, xO.m)() ? "padActions" : "done")
+       }));
+       const XO = gO.g.getItem(uO.ec) > 2,
+         pO = (!OO || DO) && LO && !1 !== MO,
+         wO = "padActions" === SO && zO,
+         KO = (0, TO.useRef)(null);
+       (0, CO.e)(!XO && !PO && pO, KO), (0, CO.e)(!XO && !PO && wO);
+       const AO = !XO && pO;
+       return (0, TO.useEffect)((() => {
+         AO && !PO && QO.k.kL("controlsTutorialShown", "movement")
+       }), [AO, PO]), XO ? (0, ZO.jsx)(yO, {
+         showingMovementControls: !1
+       }) : (0, ZO.jsxs)(ZO.Fragment, {
+         children: [pO ? (0, ZO.jsxs)("div", {
```

#### 18. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L564-L650` → after: `L184-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L184-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L184-L215) · [Before (L564-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L564-L650)

```diff
-           style: {
-             width: `${Mw.width}px`,
-             height: `${Mw.height}px`
-           },
-           tabIndex: 0,
-           "aria-label": aw("3D heatmap"),
-           onClick: () => {
-             const ww = Hw.current;
-             if (null === ww) return;
-             if (ww.focus({
-                 preventScroll: !0
-               }), UP || !DP) return;
-             const Pw = ww.requestPointerLock();
-             Pw instanceof Promise ? Pw.catch((ww => {
-               ww instanceof DOMException && ("WrongDocumentError" === ww.name || "NotSupportedError" === ww.name) && uP(!1)
-             })) : jP.current = !0
- ... (71 more removed lines; see GitHub link above)
+           className: HO()("ControlsTutorialDiv", {
+             Covered: PO
+           }),
+           children: [(0, ZO.jsx)(RO, {}), (0, ZO.jsx)(eO, {
+             header: "Sprint",
+             noaAction: "sprint"
+           }), (0, ZO.jsx)(eO, {
+             header: "Jump",
+             noaAction: "jump"
+           })]
+         }) : null, wO && (0, ZO.jsx)(jO, {
+           covered: PO
+         }), (0, ZO.jsx)(yO, {
+           showingMovementControls: "done" !== SO
+         })]
+       })
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L659-L663` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L233) · [Before (L659-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L659-L663)

```diff
-         heading: Pw,
-         pitch: Uw,
-         onViewFrom: Dw,
-         onTurn: uw,
-         onFlip: jw
+         covered: DO
```

#### 20. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L667-L761` → after: `L237-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L237-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L237-L253) · [Before (L667-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L667-L761)

```diff
-       } = (0, Bw.F)(), ow = (0, Fw.useRef)(null), Lw = ZP({
-         heading: Pw,
-         pitch: Uw
-       }), Kw = gP(Pw), tw = HP(Lw, Kw), ew = uP + jP + 2, Qw = DP.flatMap((ww => [1, -1].map((Pw => {
-         const Uw = lP(ww.direction, Pw);
-         return {
-           ...ww,
-           sign: Pw,
-           direction: Uw,
-           endX: ew + dP(Uw, Kw) * uP,
-           endY: ew - dP(Uw, tw) * uP,
-           depth: dP(Uw, Lw)
-         }
-       })))).sort(((ww, Pw) => Pw.depth - ww.depth));
-       return (0, Cw.jsxs)("svg", {
-         className: "StudioHeatmap3DGizmo",
- ... (79 more removed lines; see GitHub link above)
+       } = (0, wO.E)(), TO = (0, kO.i)("useInventory");
+       return (0, ZO.jsxs)("div", {
+         className: HO()("ControlsTutorialDiv", {
+           Covered: DO
+         }),
+         children: [(0, ZO.jsx)(eO, {
+           header: MO("controller:tutorialMine"),
+           noaAction: "primary-fire"
+         }), (0, ZO.jsx)(eO, {
+           header: MO("controller:tutorialPlace"),
+           noaAction: "alt-fire"
+         }), !1 !== TO && (0, ZO.jsx)(eO, {
+           header: MO("controller:tutorialInventory"),
+           noaAction: "OpenInventory"
+         }), (0, ZO.jsx)(eO, {
+           header: MO("controller:tutorialPause"),
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L767-L770` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L259-L261) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L767-L770)

```diff
-       var Pw, Uw, Fw;
-       const {
-         chunkGridOrigin: Dw,
-         camera: uw
+       let {
+         header: DO,
+         noaAction: MO
```

#### 22. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L772-L800` → after: `L263-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L263-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L263-L271) · [Before (L772-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L772-L800)

```diff
-       if (null === Dw) return;
-       const jw = [uw.position.x, uw.position.y, uw.position.z],
-         pw = [0, 2].map((ww => Math.floor((jw[ww] + Dw[ww]) / fw.h.ft))),
-         ow = ww.chunkGridCentre;
-       if (null !== ow && ow.every(((ww, Pw) => ww === pw[Pw]))) return;
-       const tw = null === (Pw = null === (Uw = ww.chunkGrid) || void 0 === Uw ? void 0 : Uw.isVisible) || void 0 === Pw || Pw;
-       null === (Fw = ww.chunkGrid) || void 0 === Fw || Fw.dispose();
-       const [ew, Qw] = [0, 2].map(((ww, Pw) => {
-         const Uw = [];
-         for (let Fw = pw[Pw] - Xw; Fw <= pw[Pw] + Xw + 1; Fw++) Uw.push(Fw * fw.h.ft - Dw[ww]);
-         return Uw
-       })), hw = -Dw[1], Ew = [];
-       for (const Lw of Qw) Ew.push([new Kw.m(ew[0], hw, Lw), new Kw.m(ew[ew.length - 1], hw, Lw)]);
-       for (const Lw of ew) Ew.push([new Kw.m(Lw, hw, Qw[0]), new Kw.m(Lw, hw, Qw[Qw.length - 1])]);
-       const Zw = dw("Heatmap3DChunkGrid", {
-         lines: Ew
- ... (13 more removed lines; see GitHub link above)
+       return (0, ZO.jsxs)("div", {
+         className: "KeyControlDiv",
+         children: [(0, ZO.jsx)("div", {
+           className: "KeyHeader",
+           children: DO
+         }), (0, ZO.jsx)(PO.c, {
+           noaAction: MO
+         })]
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L805-L823` → after: `L279-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L279-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L279-L318) · [Before (L805-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L805-L823)

```diff
-         camera: Pw,
-         translucent: Uw
-       } = ww, Fw = [Pw.position.x, Pw.position.y, Pw.position.z], Dw = ww.translucentSortedFrom;
-       if (null !== Dw && Math.hypot(Fw[0] - Dw[0], Fw[1] - Dw[1], Fw[2] - Dw[2]) < Iw) return;
-       ww.translucentSortedFrom = Fw;
-       const uw = new Float64Array(Uw.count),
-         jw = new Uint32Array(Uw.count);
-       for (let Lw = 0; Lw < Uw.count; Lw++) {
-         const ww = Uw.nQ[3 * Lw] - Fw[0],
-           Pw = Uw.nQ[3 * Lw + 1] - Fw[1],
-           Dw = Uw.nQ[3 * Lw + 2] - Fw[2];
-         uw[Lw] = ww * ww + Pw * Pw + Dw * Dw, jw[Lw] = Lw
-       }
-       jw.sort(((ww, Pw) => uw[Pw] - uw[ww]));
-       const pw = new Float32Array(3 * Uw.count),
-         ow = new Float32Array(4 * Uw.count);
- ... (3 more removed lines; see GitHub link above)
+         isTouchScreen: MO
+       } = (0, EO.n)(["isTouchScreen"]), SO = (0, xO.u)(), HO = (0, pO.d)("OpenShop"), [IO, uO] = (0, TO.useState)(!1), aO = `SeenShopControls|${(0,zO.e)("connectedGame",(OO=>OO.gameNameWithVariation))}`, PO = () => (!(0, xO.m)() || null !== (0, XO.b)("OpenShop")) && !gO.g.getItem … [truncated]
+         uO(!1)
+       }), 7e3));
+       (0, TO.useEffect)((() => {
+         let OO;
+         const DO = QO.k.subscribe("showShopTutorial", (() => {
+           PO() && (OO = wO())
+         }));
+         return () => {
+           clearTimeout(OO), QO.k.unsubscribe(DO)
+         }
+       }), [DO]);
+       const CO = (0, TO.useRef)();
+       return (0, kO.g)("currencyAmounts", (OO => {
+         if (PO()) {
+ ... (24 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L827-L832` → after: `L343-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L343-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L343-L388) · [Before (L827-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L827-L832)

```diff
-       const Uw = (Uw, Fw, Dw) => new Kw.m(0 === Uw ? ww[0] : Pw[0], 0 === Fw ? ww[1] : Pw[1], 0 === Dw ? ww[2] : Pw[2]),
-         Fw = [];
-       for (const Dw of [0, 1])
-         for (const ww of [0, 1]) Fw.push([Uw(0, Dw, ww), Uw(1, Dw, ww)], [Uw(Dw, 0, ww), Uw(Dw, 1, ww)], [Uw(Dw, ww, 0), Uw(Dw, ww, 1)]);
-       return Fw
-     }
+       const MO = (0, TO.useRef)(null);
+       return (0, TO.useLayoutEffect)((() => (IO.i.set(OO, MO.current, DO), () => {
+         IO.i.set(OO, null)
+       })), [OO, DO]), MO
+     }
+     const EO = {
+         Crouch: "C",
+         Jump: "J",
+         Use: "U",
+         Primary: "P",
+         Attack: "A",
+         Game: "G",
+         Context: "X",
+         Zoom: "Z",
+         Drop: "D"
+       },
+ ... (30 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L834-L835` → after: `L390-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L390-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L390-L396) · [Before (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L834-L835)

```diff
-     function ZP(ww) {
-       return [Math.sin(ww.heading) * Math.cos(ww.pitch), -Math.sin(ww.pitch), Math.cos(ww.heading) * Math.cos(ww.pitch)]
+     function xO(OO, DO) {
+       (0, TO.useEffect)((() => () => {
+         DO.current && (DO.current = !1, (0, kO.u)(OO, !1, {
+           isTrusted: !0,
+           timeStamp: performance.now()
+         }))
+       }), [])
```

#### 26. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L839-L845` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L400-L401) · [Before (L839-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L839-L845)

```diff
-       return [Math.cos(ww), 0, -Math.sin(ww)]
-     }
- 
-     function WP(ww, Pw, Uw) {
-       let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: PP,
-         pitch: UP
+       const DO = DO => MO => {
+         (0, aO.g)(MO.currentTarget, DO), OO(DO, MO.nativeEvent)
```

#### 27. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L862-L864` → after: `L404-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L404-L406) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L862-L864)

```diff
-         position: AP([ww.min[0] + Dw[0] / 2, ww.min[1] + Dw[1] / 2, ww.min[2] + Dw[2] / 2], lP(uw, -Kw * FP)),
-         heading: Fw.heading,
-         pitch: Fw.pitch
+         onPointerDown: DO(!0),
+         onPointerUp: DO(!1),
+         onPointerCancel: DO(!1)
```

#### 28. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L868-L872` → after: `L410-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L410-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L410-L428) · [Before (L868-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L868-L872)

```diff
-     function nP(ww, Pw, Uw) {
-       const Fw = aP(ww),
-         Dw = aP(Uw),
-         uw = AP(ww.position, lP(Pw, -1)),
-         jw = [0, 1, 2].reduce(((ww, Pw) => AP(ww, lP(Dw[Pw], dP(uw, Fw[Pw])))), [0, 0, 0]);
+     function pO(OO, DO) {
+       const MO = (0, TO.useRef)(!1);
+       xO(OO, MO);
+       const SO = (0, TO.useRef)(null),
+         HO = (DO, TO) => {
+           DO && MO.current && (0, kO.u)(OO, !1, TO), MO.current = DO, (0, kO.u)(OO, DO, TO)
+         },
+         IO = () => {
+           MO.current && (SO.current && (0, aO.g)(SO.current, !1), HO(!1, {
+             isTrusted: !0,
+             timeStamp: performance.now()
+           }))
+         };
+       (0, TO.useEffect)((() => {
+         DO || IO()
+       }), [DO]);
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L874-L876` → after: `L430-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L430-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L430-L434) · [Before (L874-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L874-L876)

```diff
-         position: AP(Pw, jw),
-         heading: Uw.heading,
-         pitch: Uw.pitch
+         keyRef: SO,
+         handlers: {
+           ...uO,
+           ...XO(HO)
+         }
```

#### 30. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L880-L881` → after: `L438-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L438-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L438-L458) · [Before (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L880-L881)

```diff
-     function sP(ww) {
-       return lP(AP(ww.min, ww.max), .5)
+     function wO(OO, DO) {
+       return OO.filter((OO => null !== OO)).slice(0, DO.length).map(((OO, MO) => {
+         const SO = DO[MO];
+         return (0, gO.jsx)(TO.Fragment, {
+           children: OO.render(SO)
+         }, `${OO.id}:${SO}`)
+       }))
+     }
+   },
+   41858: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => kO,
+       e: () => uO,
+       i: () => aO
+     });
+     var TO = MO(63);
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L885-L887` → after: `L462-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L462-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L462-L473) · [Before (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L885-L887)

```diff
-       const Pw = ZP(ww),
-         Uw = gP(ww.heading);
-       return [Pw, Uw, HP(Pw, Uw)]
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       (0, TO.useEffect)((() => OO ? function() {
+         const OO = {
+           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
+         };
+         return SO.add(OO), IO(), () => {
+           SO.delete(OO) && IO()
+         }
+       }(DO) : void 0), [OO, DO]), (0, TO.useEffect)((() => {
+         OO && IO()
+       }), [OO, MO])
```

#### 32. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L890-L891` → after: `L476-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L476-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L476-L493) · [Before (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L890-L891)

```diff
-     function AP(ww, Pw) {
-       return [ww[0] + Pw[0], ww[1] + Pw[1], ww[2] + Pw[2]]
+     function kO() {
+       const OO = [];
+       for (const {
+           element: MO
+         }
+         of SO) {
+         var DO;
+         if (null === MO) return {
+           anywhere: !0,
+           boxes: []
+         };
+         const TO = null === (DO = MO.current) || void 0 === DO ? void 0 : DO.getBoundingClientRect();
+         TO && TO.width > 0 && OO.push(TO)
+       }
+       return {
+         anywhere: !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L894-L895` → after: `L496-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L496-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L496-L499) · [Before (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L894-L895)

```diff
-     function lP(ww, Pw) {
-       return [ww[0] * Pw, ww[1] * Pw, ww[2] * Pw]
+     function aO(OO) {
+       return HO.add(OO), () => {
+         HO.delete(OO)
+       }
```

#### 34. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L898-L899` → after: `L509-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L509-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L509-L517) · [Before (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L898-L899)

```diff
-     function dP(ww, Pw) {
-       return ww[0] * Pw[0] + ww[1] * Pw[1] + ww[2] * Pw[2]
+     function HO(OO) {
+       const DO = new Set(Array.from(OO.touches, (OO => OO.identifier)));
+       for (const MO of SO) {
+         for (const OO of MO.ids) DO.has(OO) || MO.ids.delete(OO);
+         if (0 === MO.ids.size) {
+           SO.delete(MO);
+           MO.pressesOnPointerDown && "touchstart" === OO.type && Array.from(OO.changedTouches).some((OO => OO.target instanceof Node && MO.element.contains(OO.target))) || MO.release()
+         }
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L902-L903` → after: `L525-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L525-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L525-L559) · [Before (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L902-L903)

```diff
-     function HP(ww, Pw) {
-       return [ww[1] * Pw[2] - ww[2] * Pw[1], ww[2] * Pw[0] - ww[0] * Pw[2], ww[0] * Pw[1] - ww[1] * Pw[0]]
+     function IO(OO) {
+       let {
+         pressesOnPointerDown: DO = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const MO = (0, TO.useRef)(OO);
+       MO.current = OO;
+       const HO = (0, TO.useRef)({
+         ids: new Set,
+         element: null,
+         pressesOnPointerDown: DO,
+         release: () => {
+           MO.current()
+         }
+       });
+       (0, TO.useEffect)((() => {
+         const OO = HO.current;
+ ... (19 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L906` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L562) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L906)

```diff
-   42044: (ww, Pw, Uw) => {
+   42099: (OO, DO, MO) => {
```

#### 37. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L913` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L571-L572) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L913)

```diff
-       m: () => hw,
+       n: () => aO,
+       o: () => QO,
```

#### 38. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L915-L917` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L574-L576) · [Before (L915-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L915-L917)

```diff
-       r: () => Lw,
-       s: () => ow,
-       t: () => Kw
+       u: () => wO,
+       y: () => CO,
+       z: () => ZO
```

#### 39. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L919-L922` → after: `L578-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L578-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L578-L620) · [Before (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L919-L922)

```diff
-     const Fw = Math.PI / 2 - .001,
-       Dw = .0066 * Math.PI / 180,
-       uw = 2 * Math.PI,
-       jw = 1e-9;
+     var TO = MO(63),
+       SO = MO(4935),
+       HO = MO(4370),
+       IO = MO(18),
+       uO = MO(6626);
+     const kO = 8,
+       aO = "InGameHeaderContainer",
+       QO = "TopRightElements",
+       LO = "TopRightAlerts";
+ 
+     function gO(OO) {
+       const [DO] = (0, SO.b)(), [MO, HO] = (0, TO.useState)(!1);
+       return (0, TO.useLayoutEffect)((() => {
+         if (!OO) return;
+         const DO = document.querySelector(`.${aO}`),
+           MO = document.querySelector(`.${QO}`),
+ ... (27 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L925` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L623) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L925)

```diff
-       Pw.heading = ww.heading, Pw.pitch = ww.pitch
+       return KO(OO).some((OO => UO(OO, DO)))
```

#### 41. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L929-L930` → after: `L627-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L627-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L627-L630) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L929-L930)

```diff
-       const Uw = Pw - ww;
-       return Uw - uw * Math.floor((Uw + Math.PI) / uw)
+       return KO(OO).some((OO => {
+         var MO;
+         return OO.getBoundingClientRect().bottom > DO.top && 0 !== (null === (MO = OO.closest(`.${uO.j}-exit`)) || void 0 === MO ? void 0 : MO.getBoundingClientRect().height) && UO(OO, DO)
+       }))
```

#### 42. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L934-L936` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L634) · [Before (L934-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L934-L936)

```diff
-       if (!Number.isFinite(ww)) return ww;
-       const Pw = ww - uw * Math.floor(ww / uw);
-       return Pw < uw ? Pw : 0
+       return Array.from(OO.querySelectorAll(`:scope > .${uO.j} .NotificationToast`))
```

#### 43. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L940` → after: `L638-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L638-L640) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L940)

```diff
-       return ww + ow(ww, Pw)
+       const MO = OO.getBoundingClientRect(),
+         TO = new DOMMatrixReadOnly(getComputedStyle(OO).transform).m41;
+       return MO.width > 0 && DO.left < MO.right - TO + kO && DO.right > MO.left - TO - kO
```

#### 44. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L944` → after: `L649-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L649-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L649-L711) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L944)

```diff
-       return Math.max(-Fw, Math.min(Fw, ww))
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
+         MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         SO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [uO, aO] = (0, TO.useState)(sO), QO = (0, TO.useRef)(null);
+       return (0, TO.useLayoutEffect)((() => {
+         if (!OO) return;
+         const TO = new ResizeObserver((() => {
+           KO()
+         }));
+         TO.observe(OO), DO && DO !== OO && TO.observe(DO);
+         let uO = [],
+           gO = null;
+ 
+         function XO(OO, DO, MO) {
+           aO((TO => TO.top === OO && TO.bottom === DO && TO.belowToasts === MO ? TO : {
+             top: OO,
+ ... (47 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L947-L949` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L722-L723) · [Before (L947-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L947-L949)

```diff
-     function ew(ww, Pw, Uw) {
-       const Fw = Math.cos(Pw);
-       return Uw[0] = Fw * Math.sin(ww), Uw[1] = -Math.sin(Pw), Uw[2] = Fw * Math.cos(ww), Uw
+     function SO(OO) {
+       return uO(OO, kO)
```

#### 46. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L952-L954` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L726-L727) · [Before (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L952-L954)

```diff
-     function Qw(ww, Pw, Uw, Fw) {
-       const Dw = Math.sqrt(ww * ww + Uw * Uw);
-       return Dw < jw && Math.abs(Pw) < jw || (Dw >= jw && (Fw.heading = Math.atan2(ww, Uw)), Fw.pitch = tw(Math.atan2(-Pw, Dw) + 0)), Fw
+     function HO(OO) {
+       return uO(OO, aO)
```

#### 47. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L957-L958` → after: `L730-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L730-L731) · [Before (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L957-L958)

```diff
-     function hw(ww, Pw) {
-       return Qw(ww[0], ww[1], ww[2], Pw)
+     function IO(OO) {
+       return `${Math.floor(OO/60)}:${String(OO%60).padStart(2,"0")}`
```

#### 48. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L961-L962` → after: `L734-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L734-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L734-L748) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L961-L962)

```diff
-     function Ew(ww, Pw, Uw) {
-       return Qw(Pw[0] - ww[0], Pw[1] - ww[1], Pw[2] - ww[2], Uw)
+     function uO(OO, DO) {
+       const [, MO] = (0, TO.useState)(null);
+       return (0, TO.useEffect)((() => {
+         if (0 === OO) return;
+         const TO = window.setInterval((() => {
+           const TO = DO(OO);
+           MO((DO => (null === DO || void 0 === DO ? void 0 : DO.endsAt) === OO && DO.value === TO ? DO : {
+             endsAt: OO,
+             value: TO
+           }))
+         }), 250);
+         return () => {
+           window.clearInterval(TO)
+         }
+       }), [OO, DO]), DO(OO)
```

#### 49. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L972-L973` → after: `L751-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L751-L752) · [Before (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L972-L973)

```diff
-     function uw() {
-       document.pointerLockElement && document.exitPointerLock()
+     function kO(OO) {
+       return (OO - performance.now()) / 1e3
```

#### 50. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L976-L978` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/332.js#L755-L756) · [Before (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/332.js#L976-L978)

```diff
-     function jw() {
-       let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uw;
-       (0, Dw.k)(Fw.k.PointerLock, Fw.m.Releasing, 0, 0, 0), ww()
+     function aO(OO) {
+       return Math.max(0, Math.ceil(kO(OO)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/333.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/333.js#L4)

```diff
-   42371: (ww, Pw, Uw) => {
+   44716: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6-L17` → after: `L6-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/333.js#L6-L31) · [Before (L6-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/333.js#L6-L17)

```diff
-       default: () => Zw
-     });
-     Uw(42367);
-     var Fw = Uw(76),
-       Dw = Uw(2059),
-       uw = Uw(1527),
-       jw = Uw(1813),
-       pw = Uw(1524),
-       ow = Uw(7301),
-       Lw = Uw(2014),
-       Kw = Uw(1597);
-     let tw;
+       LobbyManageView: () => UD
+     });
+     var TO = MO(63),
+       SO = MO(1960),
+       HO = MO(42424),
+       IO = MO(4256),
+       uO = MO(4258),
+       kO = MO(42268),
+       aO = MO(1348),
+       QO = MO.n(aO),
+       LO = MO(1489),
+       gO = MO(39022),
+       zO = MO(1844),
+       EO = MO(1951),
+       PO = MO(2136);
+     var xO = MO(2654),
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L19-L21` → after: `L33-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L33-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/333.js#L33-L506) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/333.js#L19-L21)

```diff
-     function ew() {
-       var ww;
-       void 0 === tw && (tw = null !== (ww = window.bloxdGiftCardCode) && void 0 !== ww ? ww : null, delete window.bloxdGiftCardCode);
+     function jO(OO, DO, MO) {
+       return DO.map((DO => {
+         if ("string" === typeof DO) return DO;
+         const TO = "str" in DO ? DO.str : DO;
+         return "string" === typeof TO ? TO : "entityName" in TO ? TO.entityName : "translationKey" in TO ? OO(TO.translationKey, (0, LO.r)(TO.params, MO)) : ""
+       })).join("")
+     }
+ 
+     function eO(OO, DO, MO, TO, SO) {
+       return SO - TO < 6e4 ? OO(`${MO}JustNow`) : OO(MO, {
+         time: (0, RO.ib)((0, LO.q)(DO, MO), TO, SO)
+       })
+     }
+     var yO = MO(2558),
+       iO = MO(2236),
+       YO = MO(1386);
+ ... (458 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L26` → after: `L1678-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1678-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/333.js#L1678-L1701) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/333.js#L26)

```diff
-       tw = null
+       const OO = (0, SO.i)("lobbyManage"),
+         [DO, MO] = (0, TO.useReducer)((OO => OO + 1), 0),
+         [IO] = (0, TO.useState)((() => new HO.e(MO)));
+       return (0, TO.useEffect)((() => {
+         const OO = IO.nextDeadline();
+         if (null === OO) return;
+         const DO = setTimeout((() => {
+           IO.expire(Date.now()), MO()
+         }), Math.max(0, OO - Date.now()));
+         return () => {
+           clearTimeout(DO)
+         }
+       })), (0, TO.useMemo)((() => null === OO ? null : {
+         state: OO,
+         send: (OO, DO, TO) => {
+           const SO = IO.send(OO, DO, null !== TO && void 0 !== TO ? TO : null);
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L34-L51` → after: `L1915-L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1915-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/333.js#L1915-L2083) · [Before (L34-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/333.js#L34-L51)

```diff
-       } = (0, uw.F)(), [Pw] = (0, Fw.useState)(ew);
-       return (0, Fw.useEffect)((() => Qw), []), (0, Ew.jsxs)(ow.c, {
-         children: [(0, Ew.jsxs)("main", {
-           className: "GiftCardPageBody GiftCardRedeemPage",
-           children: [(0, Ew.jsx)("header", {
-             className: "GiftCardPageHeader",
-             children: (0, Ew.jsx)("h1", {
-               className: "FullyFancyText",
-               children: ww("giftCard:heading")
-             })
-           }), (0, Ew.jsx)(Kw.d, {
-             level: 2,
-             surface: "panel",
-             className: "GiftCardRedeemPanel",
-             children: (0, Ew.jsx)(hw.e, {
-               initialCode: Pw,
- ... (2 more removed lines; see GitHub link above)
+       } = (0, IO.E)(), LO = (0, TO.useRef)([]);
+       return (0, kO.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": SO("worldSocial:whoCanJoin"),
+         children: QO.map(((OO, TO) => {
+           const IO = OO === DO;
+           return (0, kO.jsxs)("button", {
+             ref: OO => {
+               LO.current[TO] = OO
+             },
+             type: "button",
+             className: HO()("WorldSocialTile", {
+               WorldSocialTileSelected: IO
+             }),
+             "aria-pressed": IO,
+ ... (153 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L54-L55` → after: `L2086-L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2086-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/333.js#L2086-L2171) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/333.js#L54-L55)

```diff
-           })]
-         }), (0, Ew.jsx)(jw.PopupHost, {}), pw.b]
+           },
+           children: [(0, PO.jsx)(zO.b, {
+             name: ZO ? "check" : AO ? "up-from-bracket" : "copy"
+           }), " ", XO(ZO ? "general:copied" : AO ? "worldSocial:share" : "general:copy")]
+         }), xO && (0, PO.jsxs)(gO.f, {
+           className: "WorldSocialCopy",
+           onClick: QO.openDiscordInvite,
+           children: [(0, PO.jsx)(zO.b, {
+             name: "user-plus"
+           }), " ", XO("general:invite")]
+         })]
+       })
+     }
+   },
+   42160: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (70 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L59` → after: `L2367-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2367-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/333.js#L2367-L2389) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/333.js#L59)

```diff
-   42367: () => {}
+   42424: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => HO
+     });
+     var TO = MO(63),
+       SO = MO(4238);
+ 
+     function HO() {
+       const OO = (0, SO.i)("lobbyLeaderboardInfo");
+       return (0, TO.useMemo)((() => function(OO) {
+         if (null === OO) return null;
+         const DO = Object.entries(OO),
+           MO = DO.filter((OO => {
+             let [, DO] = OO;
+             return void 0 !== DO
+           }));
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L4-L6)

```diff
-   42470: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => Lw
+   43009: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => aD
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L8-L9` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L8-L21) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L8-L9)

```diff
-     var Fw = Uw(7274);
-     const Dw = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+     MO(9414);
+     var TO = MO(63),
+       SO = MO(43017),
+       HO = MO(43310),
+       IO = MO(43449),
+       uO = MO(43497),
+       kO = MO(43514),
+       aO = MO(43621),
+       QO = MO(43627),
+       LO = MO(43183),
+       gO = MO(43256),
+       zO = MO(43635),
+       EO = MO(43647),
+       PO = MO(43667);
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L12-L18` → after: `L24-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L24-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L24-L73) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L12-L18)

```diff
-       return new Promise(((Pw, Uw) => {
-         ww.onsuccess = () => {
-           Pw(ww.result)
-         }, ww.onerror = () => {
-           Uw(ww.error)
-         }
-       }))
+       let DO = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const MO = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         TO = [],
+         SO = OO.width || OO.size || 1,
+         HO = OO.height || OO.size || 1,
+         IO = OO.depth || OO.size || 1,
+         uO = OO.wrap || !1;
+       let kO = void 0 === OO.topBaseAt ? 1 : OO.topBaseAt,
+         aO = void 0 === OO.bottomBaseAt ? 0 : OO.bottomBaseAt;
+       kO = (kO + 4) % 4, aO = (aO + 4) % 4;
+       let QO = [2, 0, 3, 1][kO],
+         zO = [2, 0, 1, 3][aO],
+         xO = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
+       if (uO) {
+         DO = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], xO = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
+         let OO = [
+ ... (34 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22-L29` → after: `L77-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L77-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L77-L120) · [Before (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L22-L29)

```diff
-       return new Promise(((Pw, Uw) => {
-         ww.oncomplete = () => {
-           Pw()
-         }, ww.onerror = () => {
-           Uw(ww.error)
-         }, ww.onabort = () => {
-           var Pw;
-           Uw(null !== (Pw = ww.error) && void 0 !== Pw ? Pw : new Error("IndexedDB transaction aborted"))
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const TO = new zO.d(OO, MO);
+       DO.sideOrientation = zO.d._GetDefaultSideOrientation(DO.sideOrientation), TO._originalBuilderSideOrientation = DO.sideOrientation;
+       return xO(DO).applyToMesh(TO, DO.updatable), TO
+     }
+     let pO = !1;
+     pO || (pO = !0, EO.b.CreateBox = xO, zO.d.CreateBox = function(OO, DO) {
+       return XO(OO, {
+         size: DO,
+         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
+         updatable: arguments.length > 3 ? arguments[3] : void 0
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     });
+     var wO = MO(43682),
+       CO = MO(43360),
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31` → after: `L122-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L122-L124) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L31)

```diff
-       }))
+       }
+       const uO = new EO.b;
+       return uO.indices = DO, uO.positions = MO, SO && (uO.colors = HO), uO
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L35` → after: `L128-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L128-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L128-L145) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L35)

```diff
-       return IDBKeyRange.bound([ww], [ww, []])
+       const DO = OO.dashSize || 3,
+         MO = OO.gapSize || 1,
+         TO = OO.dashNb || 200,
+         SO = OO.points,
+         HO = [],
+         IO = [],
+         uO = LO.p.Zero();
+       let kO, aO, QO, gO = 0,
+         zO = 0;
+       for (QO = 0; QO < SO.length - 1; QO++) SO[QO + 1].subtractToRef(SO[QO], uO), gO += uO.length();
+       const PO = gO / TO,
+         xO = DO * PO / (DO + MO);
+       for (QO = 0; QO < SO.length - 1; QO++) {
+         SO[QO + 1].subtractToRef(SO[QO], uO), kO = Math.floor(uO.length() / PO), uO.normalize();
+         for (let OO = 0; OO < kO; OO++) aO = PO * OO, HO.push(SO[QO].x + aO * uO.x, SO[QO].y + aO * uO.y, SO[QO].z + aO * uO.z), HO.push(SO[QO].x + (aO + xO) * uO.x, SO[QO].y + (aO + xO) * uO.y, SO[QO].z + (aO + xO) * uO.z), IO.push(zO, zO + 1), zO += 2
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L39-L52` → after: `L149-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L149-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L149-L161) · [Before (L39-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L39-L52)

```diff
-       return IDBKeyRange.bound([ww, Pw], [ww, Pw, []])
-     }
-     class Lw {
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const TO = DO.instance,
+         SO = DO.lines,
+         HO = DO.colors;
+       if (TO) {
+         const OO = TO.getVerticesData(CO.l.PositionKind);
+         let DO, MO;
+         HO && (DO = TO.getVerticesData(CO.l.ColorKind));
+         let IO = 0,
+           uO = 0;
+         for (let TO = 0; TO < SO.length; TO++) {
+           const kO = SO[TO];
+           for (let SO = 0; SO < kO.length; SO++) OO[IO] = kO[SO].x, OO[IO + 1] = kO[SO].y, OO[IO + 2] = kO[SO].z, HO && DO && (MO = HO[TO], DO[uO] = MO[SO].r, DO[uO + 1] = MO[SO].g, DO[uO + 2] = MO[SO].b, DO[uO + 3] = MO[SO].a, uO += 4), IO += 3
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L55-L196` → after: `L165-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L165-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L165-L189) · [Before (L55-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L55-L196)

```diff
-       putRecording(ww) {
-         this.write(["recordings"], (Pw => {
-           Pw.objectStore("recordings").put(ww)
-         }))
-       }
-       putVideoSequence(ww, Pw, Uw) {
-         this.write(["recordings", "videoSequences"], (Fw => {
-           Fw.objectStore("recordings").put(ww), Fw.objectStore("videoSequences").put({
-             recordingId: ww.recordingId,
-             segmentId: Pw,
-             sequence: Uw
-           })
-         }))
-       }
-       appendVideo(ww, Pw) {
-         this.write(["videoHeaders", "videoChunks"], (Uw => {
- ... (126 more removed lines; see GitHub link above)
+       const IO = !!HO,
+         uO = new wO.e(OO, MO, null, void 0, void 0, IO, DO.useVertexAlpha, DO.material);
+       return KO(DO).applyToMesh(uO, DO.updatable), uO
+     }
+ 
+     function AO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const TO = DO.colors ? [DO.colors] : null;
+       return sO(OO, {
+         lines: [DO.points],
+         updatable: DO.updatable,
+         instance: DO.instance,
+         colors: TO,
+         useVertexAlpha: DO.useVertexAlpha,
+         material: DO.material
+       }, MO)
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L198-L204` → after: `L191-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L191-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L191-L201) · [Before (L198-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L198-L204)

```diff
-           try {
-             var Dw;
-             const uw = Fw.transaction(ww, "readwrite");
-             Pw(uw), null === (Dw = uw.commit) || void 0 === Dw || Dw.call(uw), jw(uw).catch(Uw)
-           } catch (uw) {
-             Uw(uw)
-           }
+           const DO = LO.p.Zero(),
+             MO = OO.length / 6;
+           let HO, IO, uO, kO, aO = 0,
+             QO = 0;
+           for (uO = 0; uO < TO.length - 1; uO++) TO[uO + 1].subtractToRef(TO[uO], DO), aO += DO.length();
+           const gO = aO / MO,
+             zO = SO._creationDataStorage.dashSize,
+             EO = zO * gO / (zO + SO._creationDataStorage.gapSize);
+           for (uO = 0; uO < TO.length - 1; uO++)
+             for (TO[uO + 1].subtractToRef(TO[uO], DO), HO = Math.floor(DO.length() / gO), DO.normalize(), kO = 0; kO < HO && QO < OO.length;) IO = gO * kO, OO[QO] = TO[uO].x + IO * DO.x, OO[QO + 1] = TO[uO].y + IO * DO.y, OO[QO + 2] = TO[uO].z + IO * DO.z, OO[QO + 3] = TO[uO].x + … [truncated]
+           for (; QO < OO.length;) OO[QO] = TO[uO].x, OO[QO + 1] = TO[uO].y, OO[QO + 2] = TO[uO].z, QO += 3
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L206-L211` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L203) · [Before (L206-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L206-L211)

```diff
-         null === this.db ? this.open().then(Fw, (ww => {
-           this.fail(ww)
-         })) : Fw(this.db)
-       }
-       fail(ww) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", ww), this.dropTails())
+         return (DO.dashNb || DO.dashSize || DO.gapSize || DO.useVertexAlpha || DO.material) && ZO.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), SO.updateMeshPositions(OO, !1), SO
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L213-L217` → after: `L205-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L205-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L205-L402) · [Before (L213-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L213-L217)

```diff
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const ww = ww => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", ww)
-         };
+       const uO = new wO.e(OO, MO, null, void 0, void 0, void 0, DO.useVertexAlpha, DO.material);
+       return UO(DO).applyToMesh(uO, DO.updatable), uO._creationDataStorage = new zO.i, uO._creationDataStorage.dashSize = IO, uO._creationDataStorage.gapSize = HO, uO
+     }
+     let jO = !1;
+     jO || (jO = !0, EO.b.CreateLineSystem = KO, EO.b.CreateDashedLines = UO, zO.d.CreateLines = function(OO, DO) {
+       return AO(OO, {
+         points: DO,
+         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }, zO.d.CreateDashedLines = function(OO, DO, MO, TO, SO) {
+       return RO(OO, {
+         points: DO,
+         dashSize: MO,
+         gapSize: TO,
+         dashNb: SO,
+ ... (182 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L219-L221` → after: `L404-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L404-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L404-L454) · [Before (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L219-L221)

```diff
-           const Pw = this.db.transaction(["domTail"], "readwrite");
-           for (const ww of this.tailRecordings) Pw.objectStore("domTail").delete(pw(ww));
-           jw(Pw).catch(ww)
+           DO = function(OO, DO) {
+             const MO = new SO.d(OO, !0, {
+                 stencil: !1
+               }, !0),
+               TO = new HO.e(MO),
+               [LO, gO, zO] = lO.N;
+             TO.clearColor = new aO.e(LO / 255, gO / 255, zO / 255, 1);
+             const EO = new IO.c("Heatmap3DCamera", QO.k.Zero(), TO);
+             EO.fov = DO, EO.minZ = .05;
+             const PO = new uO.c("Heatmap3DLight", new QO.k(.4, 1, -.6), TO);
+             PO.diffuse = aO.d.White(), PO.groundColor = aO.d.Black(), PO.specular = aO.d.Black();
+             const xO = new kO.c("Heatmap3DCellMaterial", TO);
+             xO.diffuseColor = new aO.d(.4, .4, .4), xO.emissiveColor = new aO.d(.62, .62, .62), xO.specularColor = aO.d.Black();
+             const pO = XO("Heatmap3DCells", {
+               size: 1
+             }, TO);
+ ... (35 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L223` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L456) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L223)

```diff
-           ww(Pw)
+           return console.error("Failed to start the 3D heatmap", MO), void OD(!0)
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L225-L249` → after: `L458-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L458-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L458-L484) · [Before (L225-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L225-L249)

```diff
-       }
-       open() {
-         return this.opening ??= new Promise(((ww, Pw) => {
-           const Uw = indexedDB.open(Fw.h, 5);
-           Uw.onupgradeneeded = ww => {
-             const Pw = Uw.result;
-             ww.oldVersion < 1 && (Pw.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), Pw.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), Pw.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), Pw.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), Pw.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
- ... (9 more removed lines; see GitHub link above)
+         return RO.current = DO, DO.engine.runRenderLoop((() => {
+           const OO = DO.camera;
+           OO.fov !== DO.targetFieldOfView && (OO.fov += (DO.targetFieldOfView - OO.fov) * (OO.fov > DO.targetFieldOfView ? .3 : .2), Math.abs(DO.targetFieldOfView - OO.fov) < 5e-4 && (OO.fov = DO.targetFieldOfView), DO.needsRender = !0), DO.needsRender && (DO.TO.render(), DO.need … [truncated]
+         })), () => {
+           RO.current = null, DO.engine.dispose()
+         }
+       }), []), (0, TO.useEffect)((() => {
+         const OO = AO.current;
+         if (!OO) return;
+         const DO = () => {
+             HD.current = !1, MD(document.pointerLockElement === OO)
+           },
+           MO = () => {
+             HD.current && (HD.current = !1, SD(!1))
+           },
+           TO = DO => {
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L251-L260` → after: `L486-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L486-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L486-L507) · [Before (L251-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L251-L260)

```diff
-           let Dw = !1;
-           Uw.onblocked = () => {
-             Dw = !0, Pw(new Error("An older tab holds the upload journal at an earlier version"))
-           }, Uw.onsuccess = () => {
-             Dw ? Uw.result.close() : (this.db = Uw.result, this.db.onversionchange = () => {
-               var ww;
-               this.dropTails(), null === (ww = this.db) || void 0 === ww || ww.close(), this.db = null, this.opening = null
-             }, ww(Uw.result))
-           }, Uw.onerror = () => {
-             Pw(Uw.error)
+         return document.addEventListener("pointerlockchange", DO), document.addEventListener("pointerlockerror", MO), document.addEventListener("pointermove", TO), () => {
+           document.removeEventListener("pointerlockchange", DO), document.removeEventListener("pointerlockerror", MO), document.removeEventListener("pointermove", TO), document.pointerLockElement === OO && (0, qO.c)()
+         }
+       }), []), (0, TO.useEffect)((() => {
+         const OO = RO.current;
+         null !== OO && 0 !== jO.width && 0 !== jO.height && (OO.engine.resize(), OO.needsRender = !0)
+       }), [jO.width, jO.height]), (0, TO.useEffect)((() => {
+         const OO = RO.current;
+         null !== OO && (OO.targetFieldOfView = fD * (CD ? JO : 1))
+       }), [fD, CD]), (0, TO.useEffect)((() => {
+         const OO = RO.current;
+         null !== OO && function(OO, DO, MO, TO) {
+           const SO = [],
+             HO = [],
+             IO = [],
+             uO = [];
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L262-L263` → after: `L509-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L509-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L509-L654) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L262-L263)

```diff
-         })), this.opening
-       }
+           gD(OO.cells, Float32Array.from(SO), Float32Array.from(HO), HO.length / 4), OO.translucent = {
+             Qz: Float32Array.from(IO),
+             colours: Float32Array.from(uO),
+             count: uO.length / 4
+           }, OO.translucentSortedFrom = null, zD(OO), OO.needsRender = !0
+         }(OO, WD, MO, LO)
+       }), [WD, MO, LO]), (0, TO.useEffect)((() => {
+         const OO = RO.current;
+         null !== OO && function(OO, DO) {
+           OO.chunkGridOrigin = DO, OO.chunkGridCentre = null, LD(OO)
+         }(OO, gO.min)
+       }), [gO]), (0, TO.useEffect)((() => {
+         const OO = RO.current;
+         null !== OO && function(OO, DO, MO) {
+           const TO = [],
+             SO = [];
+ ... (130 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L275-L277` → after: `L657-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L657-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L657-L762) · [Before (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L275-L277)

```diff
-     function uw(ww, Pw) {
-       return new Blob([Dw.encode(`${JSON.stringify(ww)}\n`), Pw], {
-         type: "text/plain"
+     function QD(OO) {
+       let {
+         heading: DO,
+         pitch: MO,
+         onViewFrom: SO,
+         onTurn: HO,
+         onFlip: IO
+       } = OO;
+       const {
+         t: uO
+       } = (0, iO.E)(), kO = (0, TO.useRef)(null), aO = PD({
+         heading: DO,
+         pitch: MO
+       }), QO = xD(DO), LO = sD(aO, QO), gO = SD + HD + 2, zO = TD.flatMap((OO => [1, -1].map((DO => {
+         const MO = KD(OO.direction, DO);
+         return {
+ ... (90 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L280-L307` → after: `L765-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L765-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L765-L797) · [Before (L280-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L280-L307)

```diff
-     class jw {
-       constructor(ww, Pw) {
-         let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = ww, this.relay = Pw, this.nowMs = Uw, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(ww, Pw, Uw, Dw, jw) {
-         if (this.goesDirect(Pw, Uw)) return null;
-         const pw = uw({
-             token: this.token,
-             contentType: Uw,
-             target: ww
-           }, Pw),
-           ow = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
- ... (12 more removed lines; see GitHub link above)
+ 
+     function LD(OO) {
+       var DO, MO, TO;
+       const {
+         chunkGridOrigin: SO,
+         camera: HO
+       } = OO;
+       if (null === SO) return;
+       const IO = [HO.position.x, HO.position.y, HO.position.z],
+         uO = [0, 2].map((OO => Math.floor((IO[OO] + SO[OO]) / yO.g.UL))),
+         kO = OO.chunkGridCentre;
+       if (null !== kO && kO.every(((OO, DO) => OO === uO[DO]))) return;
+       const LO = null === (DO = null === (MO = OO.chunkGrid) || void 0 === MO ? void 0 : MO.isVisible) || void 0 === DO || DO;
+       null === (TO = OO.chunkGrid) || void 0 === TO || TO.dispose();
+       const [gO, zO] = [0, 2].map(((OO, DO) => {
+         const MO = [];
+ ... (17 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L309-L322` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L799-L800) · [Before (L309-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L309-L322)

```diff
-         return "refused" === Lw.outcome ? (console.info(`Session replay's part joiner refused to relay (${Lw.reason}); uploading straight to storage.`), this.refused = !0, null) : Lw.status
-       }
-       beacon(ww, Pw, Uw, Fw) {
-         if (this.goesDirect(Pw, Uw)) return null;
-         const Dw = uw({
-           token: this.token,
-           contentType: Uw,
-           target: ww
-         }, Pw);
-         return Fw.sendUploadBeacon(this.relay.url, Dw, Dw.size)
-       }
-       goesDirect(ww, Pw) {
-         return this.refused || this.nowMs() < this.skipUntilMs || ww.byteLength > this.relay.maxBytes || "video/mp4" === Pw
-       }
+         return MO
+       }(DO, TO), 16, !0), OO.kN("color", MO, 4, !0), OO.isVisible = TO > 0
```

#### 20. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L326` → after: `L804-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L804-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L804-L823) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L326)

```diff
-       return void 0 === (null === ww || void 0 === ww ? void 0 : ww.relay) ? null : new jw(ww.token, ww.relay)
+       const {
+         camera: DO,
+         translucent: MO
+       } = OO, TO = [DO.position.x, DO.position.y, DO.position.z], SO = OO.translucentSortedFrom;
+       if (null !== SO && Math.hypot(TO[0] - SO[0], TO[1] - SO[1], TO[2] - SO[2]) < vO) return;
+       OO.translucentSortedFrom = TO;
+       const HO = new Float64Array(MO.count),
+         IO = new Uint32Array(MO.count);
+       for (let aO = 0; aO < MO.count; aO++) {
+         const OO = MO.Qz[3 * aO] - TO[0],
+           DO = MO.Qz[3 * aO + 1] - TO[1],
+           SO = MO.Qz[3 * aO + 2] - TO[2];
+         HO[aO] = OO * OO + DO * DO + SO * SO, IO[aO] = aO
+       }
+       IO.sort(((OO, DO) => HO[DO] - HO[OO]));
+       const uO = new Float32Array(3 * MO.count),
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L328-L335` → after: `L825-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L825-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L825-L835) · [Before (L328-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L328-L335)

```diff
-     class ow {
-       constructor() {
-         this.relays = new Map
-       }
-       for (ww) {
-         let Pw = this.relays.get(ww.recordingId);
-         return void 0 === Pw && (Pw = pw(ww.partJoiner), this.relays.set(ww.recordingId, Pw)), Pw
-       }
+ 
+     function ED(OO, DO) {
+       const MO = (MO, TO, SO) => new QO.k(0 === MO ? OO[0] : DO[0], 0 === TO ? OO[1] : DO[1], 0 === SO ? OO[2] : DO[2]),
+         TO = [];
+       for (const SO of [0, 1])
+         for (const OO of [0, 1]) TO.push([MO(0, SO, OO), MO(1, SO, OO)], [MO(SO, 0, OO), MO(SO, 1, OO)], [MO(SO, OO, 0), MO(SO, OO, 1)]);
+       return TO
+     }
+ 
+     function PD(OO) {
+       return [Math.sin(OO.heading) * Math.cos(OO.pitch), -Math.sin(OO.pitch), Math.cos(OO.heading) * Math.cos(OO.pitch)]
```

#### 22. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L350` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L839) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L350)

```diff
-       return 6e4 + Math.ceil(ww / 16384 * 1e3)
+       return [Math.cos(OO), 0, -Math.sin(OO)]
```

#### 23. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L354-L361` → after: `L843-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L843-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L843-L864) · [Before (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L354-L361)

```diff
-       const Dw = new FormData;
-       let uw = Pw.byteLength + jw;
-       for (const [jw, pw] of Object.entries(ww.fields)) Dw.append(jw, pw), uw += (0, Fw.h)(jw) + (0, Fw.h)(pw);
-       return Dw.append("file", new Blob([Pw], {
-         type: Uw
-       })), {
-         form: Dw,
-         byteLength: uw
+       let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: OD,
+         pitch: DD
+       };
+       const SO = [OO.max[0] - OO.min[0], OO.max[1] - OO.min[1], OO.max[2] - OO.min[2]],
+         HO = PD(TO),
+         IO = xD(TO.heading),
+         uO = sD(HO, IO),
+         kO = Math.tan(MO / 2),
+         aO = kO * DO;
+       let QO = 1;
+       for (const LO of [-SO[0] / 2, SO[0] / 2])
+         for (const OO of [-SO[1] / 2, SO[1] / 2])
+           for (const DO of [-SO[2] / 2, SO[2] / 2]) {
+             const MO = [LO, OO, DO],
+               TO = UD(MO, HO);
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L366` → after: `L869-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L869-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L869-L877) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L366)

```diff
-       return new uw.e(`Segment ${ww} failed with ${Pw}${null===Uw?"":` (${Uw})`}`, Pw, Uw)
+       const TO = CD(OO),
+         SO = CD(MO),
+         HO = ZD(OO.position, KD(DO, -1)),
+         IO = [0, 1, 2].reduce(((OO, DO) => ZD(OO, KD(SO[DO], UD(HO, TO[DO])))), [0, 0, 0]);
+       return {
+         position: ZD(DO, IO),
+         heading: MO.heading,
+         pitch: MO.pitch
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L370` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L881) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L370)

```diff
-       if (ww < 200 || ww > 299) throw Lw("POST", ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+       return KD(ZD(OO.min, OO.max), .5)
```

#### 26. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L373-L385` → after: `L884-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L884-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L884-L887) · [Before (L373-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L373-L385)

```diff
-     function tw(ww, Pw) {
-       if ((ww < 200 || ww > 299) && (!Pw || 412 !== ww)) throw Lw("PUT", ww, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function ew(ww) {
-       var Pw, Uw;
-       if (ww.ok) return null;
-       let Fw;
-       try {
-         Fw = await ww.text()
-       } catch (Dw) {
-         return console.warn("Session replay couldn't read storage's error answer", Dw), null
-       }
-       return null !== (Pw = null === (Uw = /<Code>([^<]+)<\/Code>/.exec(Fw)) || void 0 === Uw ? void 0 : Uw[1]) && void 0 !== Pw ? Pw : null
+     function CD(OO) {
+       const DO = PD(OO),
+         MO = xD(OO.heading);
+       return [DO, MO, sD(DO, MO)]
```

#### 27. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L387-L455` → after: `L889-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L889-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L889-L891) · [Before (L387-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L387-L455)

```diff
-     class Qw {
-       constructor(ww) {
-         var Pw;
-         let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = ww, this.deadline = void 0, this.relay = void 0, this.deadline = Uw.deadline, this.relay = null !== (Pw = Uw.relay) && void 0 !== Pw ? Pw : null
-       }
-       requestPutUrl(ww) {
-         return this.presign(ww)
-       }
-       requestPostTargets(ww) {
-         return this.presign(ww)
-       }
-       async presign(ww) {
-         const Pw = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
- ... (53 more removed lines; see GitHub link above)
+ 
+     function ZD(OO, DO) {
+       return [OO[0] + DO[0], OO[1] + DO[1], OO[2] + DO[2]]
```

#### 28. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L457-L480` → after: `L893-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L893-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L893-L895) · [Before (L457-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L457-L480)

```diff
-     class hw {
-       async requestPutUrl(ww) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
-         }
-       }
-       async requestPostTargets(ww) {
-         return {
-           targets: Array.from({
-             length: ww.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
- ... (8 more removed lines; see GitHub link above)
+ 
+     function KD(OO, DO) {
+       return [OO[0] * DO, OO[1] * DO, OO[2] * DO]
```

#### 29. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L490-L491` → after: `L898-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L898-L899) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L490-L491)

```diff
-     function uw() {
-       return Dw()('(()=>{var ww={15:(ww,Pw,Uw)=>{function Fw(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Dw(ww){return ww instanceof Uint8Array&&(!Fw()||!Buffer.isBuffer(ww))}function uw(ww){return ww  … [truncated]
+     function UD(OO, DO) {
+       return OO[0] * DO[0] + OO[1] * DO[1] + OO[2] * DO[2]
```

#### 30. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L493-L565` → after: `L901-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L901-L903) · [Before (L493-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L493-L565)

```diff
-     class jw {
-       constructor() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = ww, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(ww) {
-         return new Promise(((Pw, Uw) => {
-           var Fw;
-           const Dw = null !== (Fw = this.worker) && void 0 !== Fw ? Fw : this.start();
-           if (null === Dw) return void Uw(this.failure);
-           const uw = this.nextId++;
-           this.waiting.set(uw, {
-             resolve: Pw,
-             reject: Uw
-           });
-           const jw = {
- ... (57 more removed lines; see GitHub link above)
+ 
+     function sD(OO, DO) {
+       return [OO[1] * DO[2] - OO[2] * DO[1], OO[2] * DO[0] - OO[0] * DO[2], OO[0] * DO[1] - OO[1] * DO[0]]
```

#### 31. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L568` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L906) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L568)

```diff
-   42382: (ww, Pw, Uw) => {
+   42106: (OO, DO, MO) => {
```

#### 32. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L570` → after: `L908-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L908-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L908-L917) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L570)

```diff
-       b: () => Dw
+       c: () => TO,
+       f: () => SO,
+       g: () => gO,
+       i: () => LO,
+       l: () => uO,
+       o: () => EO,
+       r: () => PO,
+       t: () => aO,
+       x: () => kO,
+       y: () => QO
```

#### 33. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L572` → after: `L919-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L919-L922) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L572)

```diff
-     var Fw = Uw(42384);
+     const TO = Math.PI / 2 - .001,
+       SO = .0066 * Math.PI / 180,
+       HO = 2 * Math.PI,
+       IO = 1e-9;
```

#### 34. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L574-L579` → after: `L924-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L924-L925) · [Before (L574-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L574-L579)

```diff
-     function Dw(ww) {
-       const Pw = (new TextEncoder).encode(ww);
-       return {
-         bytes: (0, Fw.c)(Pw),
-         inflatedBytes: Pw.byteLength
-       }
+     function uO(OO, DO) {
+       DO.heading = OO.heading, DO.pitch = OO.pitch
```

#### 35. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L589-L592` → after: `L928-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L928-L930) · [Before (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L589-L592)

```diff
-     function uw() {
-       const ww = performance.now(),
-         Pw = Date.now();
-       return Math.abs(Pw - (ww + Dw)) > Fw && (Dw = Pw - ww), ww + Dw
+     function kO(OO, DO) {
+       const MO = DO - OO;
+       return MO - HO * Math.floor((MO + Math.PI) / HO)
```

#### 36. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L603-L612` → after: `L933-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L933-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L933-L940) · [Before (L603-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L603-L612)

```diff
-     function jw() {
-       return {
-         segmentUploadUrl: `${uw.clientSideServerUrls.indexUrl}${Fw.k}`,
-         manifestUrl: `${uw.clientSideServerUrls.indexUrl}${Fw.i}`,
-         timeline: {
-           url: `${uw.clientSideServerUrls.indexUrl}${Dw.o}`,
-           maxEvents: Dw.g,
-           maxBodyBytes: Dw.c
-         }
-       }
+     function aO(OO) {
+       if (!Number.isFinite(OO)) return OO;
+       const DO = OO - HO * Math.floor(OO / HO);
+       return DO < HO ? DO : 0
+     }
+ 
+     function QO(OO, DO) {
+       return OO + kO(OO, DO)
```

#### 37. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L625` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L944) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L625)

```diff
-       return (new TextEncoder).encode(ww).byteLength
+       return Math.max(-TO, Math.min(TO, OO))
```

#### 38. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L627-L671` → after: `L946-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L946-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L946-L949) · [Before (L627-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L627-L671)

```diff
-     const jw = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(ww, Pw, Uw, Dw, uw) {
-         if (this.inFlightBytes + Uw > 49152) return await fetch(ww, Pw);
-         this.inFlightBytes += Uw, this.countLabel(Dw, 1), null === uw || void 0 === uw || uw(!0);
-         const jw = () => {
-           this.inFlightBytes -= Uw, this.countLabel(Dw, -1)
-         };
-         let pw;
-         try {
-           pw = await fetch(ww, {
-             ...Pw,
-             keepalive: !0
-           })
- ... (29 more removed lines; see GitHub link above)
+ 
+     function gO(OO, DO, MO) {
+       const TO = Math.cos(DO);
+       return MO[0] = TO * Math.sin(OO), MO[1] = -Math.sin(DO), MO[2] = TO * Math.cos(OO), MO
```

#### 39. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L673-L699` → after: `L951-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L951-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L951-L954) · [Before (L673-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L673-L699)

```diff
-   },
-   42431: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => jw
-     });
-     var Fw = Uw(42423),
-       Dw = Uw(1555);
-     const uw = 6e4;
-     async function jw(ww, Pw) {
-       const Uw = JSON.stringify(Pw);
-       try {
-         const Pw = await Fw.d.fetch(ww, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
- ... (11 more removed lines; see GitHub link above)
+ 
+     function zO(OO, DO, MO, TO) {
+       const SO = Math.sqrt(OO * OO + MO * MO);
+       return SO < IO && Math.abs(DO) < IO || (SO >= IO && (TO.heading = Math.atan2(OO, MO)), TO.pitch = LO(Math.atan2(-DO, SO) + 0)), TO
```

#### 40. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L713-L745` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L958) · [Before (L713-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L713-L745)

```diff
-       let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dw;
-       const {
-         domSegments: pw,
-         ...ow
-       } = ww.manifest, Lw = () => ({
-         ...ww,
-         manifest: {
-           ...ow,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), Kw = (0, Fw.h)(JSON.stringify(Lw())), tw = [];
-       let ew = {
-           request: Lw(),
- ... (17 more removed lines; see GitHub link above)
+       return zO(OO[0], OO[1], OO[2], DO)
```

#### 41. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L748-L773` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L961-L962) · [Before (L748-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L748-L773)

```diff
-     function ow(ww) {
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dw;
-       return pw(ww, function(ww) {
-         var Pw;
-         return [...ww.creatorGrants.map((ww => ({
-           list: "creatorGrants",
-           value: ww
-         }))), ...ww.manifest.games.map((ww => ({
-           list: "games",
-           value: ww
-         }))), ...ww.manifest.videoSegments.map((ww => ({
-           list: "videoSegments",
-           value: ww
-         }))), ...ww.manifest.telemetrySegments.map((ww => ({
-           list: "telemetrySegments",
-           value: ww
- ... (10 more removed lines; see GitHub link above)
+     function PO(OO, DO, MO) {
+       return zO(DO[0] - OO[0], DO[1] - OO[1], DO[2] - OO[2], MO)
```

#### 42. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L776` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L965) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L776)

```diff
-   42448: (ww, Pw, Uw) => {
+   43701: (OO, DO, MO) => {
```

#### 43. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L778` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L967) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L778)

```diff
-       e: () => Fw
+       c: () => IO
```

#### 44. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L780-L784` → after: `L969-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L969-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L969-L973) · [Before (L780-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L780-L784)

```diff
-     class Fw extends Error {
-       constructor(ww, Pw) {
-         let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(ww), this.status = Pw, this.storageCode = Uw
-       }
+     var TO = MO(4205),
+       SO = MO(4209);
+ 
+     function HO() {
+       document.pointerLockElement && document.exitPointerLock()
```

#### 45. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L814-L818` → after: `L976-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/334.js#L976-L978) · [Before (L814-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/334.js#L814-L818)

```diff
-     function jw(ww) {
-       return {
-         count: Math.ceil(ww.segmentDurationMs / ww.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * ww.bitrate / 8 * (ww.partDurationMs / 1e3)) + 32768
-       }
+     function IO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HO;
+       (0, SO.r)(TO.i.PointerLock, TO.k.Releasing, 0, 0, 0), OO()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L25` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/335.js#L4-L6) · [Before (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/335.js#L4-L25)

```diff
-   43840: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       A: () => kw,
-       B: () => iw,
-       D: () => wP,
-       G: () => Cw,
-       J: () => zw,
-       N: () => Gw,
-       O: () => xw,
-       R: () => Bw,
-       T: () => rw,
-       W: () => Vw,
-       X: () => Sw,
-       b: () => Iw,
-       d: () => Rw,
-       h: () => mw,
- ... (6 more removed lines; see GitHub link above)
+   42454: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => xO
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L27-L49` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/335.js#L8-L17) · [Before (L27-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/335.js#L27-L49)

```diff
-     var Fw = Uw(1869),
-       Dw = Uw(25),
-       uw = Uw(1632),
-       jw = Uw(4302),
-       pw = Uw(7651),
-       ow = Uw(7761),
-       Lw = Uw(6358);
-     let Kw, tw = !1,
-       ew = !1,
-       Qw = !1,
-       hw = !1;
-     const Ew = 1300,
-       Zw = 3e3;
-     let gw = 0,
-       Ww = !1,
-       nw = !1,
- ... (7 more removed lines; see GitHub link above)
+     MO(42446);
+     var TO = MO(63),
+       SO = MO(2037),
+       HO = MO(1489),
+       IO = MO(1804),
+       uO = MO(1487),
+       kO = MO(7290),
+       aO = MO(2005),
+       QO = MO(1564);
+     let LO;
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L56` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/335.js#L26) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/335.js#L56)

```diff
-       return nw
+       LO = null
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L60-L165` → after: `L32-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L32-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/335.js#L32-L56) · [Before (L60-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/335.js#L60-L165)

```diff
-       return dw
-     }
- 
-     function Bw() {
-       return (0, uw.A)() && !dw
-     }
- 
-     function zw(ww) {
-       let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (ww !== dw) {
-         dw = ww;
-         for (const ww of [...qw]) ww(dw);
-         Pw && Vw()
-       }
-     }
- 
- ... (90 more removed lines; see GitHub link above)
+       const {
+         t: OO
+       } = (0, HO.E)(), [DO] = (0, TO.useState)(gO);
+       return (0, TO.useEffect)((() => zO), []), (0, PO.jsxs)(kO.d, {
+         children: [(0, PO.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, PO.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, PO.jsx)("h1", {
+               className: "FullyFancyText",
+               children: OO("giftCard:heading")
+             })
+           }), (0, PO.jsx)(QO.b, {
+             level: 2,
+             surface: "panel",
+             className: "GiftCardRedeemPanel",
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L168-L406` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/335.js#L59) · [Before (L168-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/335.js#L168-L406)

```diff
-   42466: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => ew,
-       g: () => pw,
-       k: () => tw,
-       m: () => Lw,
-       q: () => jw,
-       r: () => Kw,
-       u: () => ow
-     });
-     let Fw = null,
-       Dw = null,
-       uw = null;
- 
-     function jw(ww) {
-       Fw = ww
- ... (223 more removed lines; see GitHub link above)
+   42446: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L4)

```diff
-   42493: (ww, Pw, Uw) => {
+   42559: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L6-L7)

```diff
-       b: () => nL,
-       e: () => JQ
+       d: () => aO
```

#### 3. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L9-L131` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L8-L9) · [Before (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L9-L131)

```diff
-     const Fw = "0.9.4",
-       Dw = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: Fw
-       };
-     var uw = Dw;
-     const jw = "$early_access_features",
-       pw = "$active_feature_flags",
-       ow = "$feature_flag_details",
-       Lw = "$feature_flag_errors",
-       Kw = "$feature_flag_evaluated_at",
-       tw = "$feature_flag_request_id",
-       ew = "$minimal_flag_called_events",
-       Qw = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     var TO = MO(7270);
+     const SO = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
```

#### 4. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L133-L134` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L11-L18) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L133-L134)

```diff
-     function QU(ww, Pw) {
-       return -1 !== ww.indexOf(Pw)
+     function HO(OO) {
+       return new Promise(((DO, MO) => {
+         OO.onsuccess = () => {
+           DO(OO.result)
+         }, OO.onerror = () => {
+           MO(OO.error)
+         }
+       }))
```

#### 5. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L144-L159` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L22-L29) · [Before (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L144-L159)

```diff
-       var Pw;
-       const Uw = [];
-       return null !== (Pw = JSON.stringify(ww, (function(ww, Pw) {
-         if ("bigint" == typeof Pw) return Pw.toString();
-         if ("function" != typeof Pw && "symbol" != typeof Pw) {
-           if (Pw instanceof Error) return {
-             name: Pw.name,
-             message: Pw.message,
-             stack: Pw.stack
-           };
-           if (Pw && "object" == typeof Pw) {
-             for (; Uw.length > 0 && Uw[Uw.length - 1] !== this;) Uw.pop();
-             if (Uw.includes(Pw)) return "[Circular]";
-             Uw.push(Pw)
-           }
-           return Pw
+       return new Promise(((DO, MO) => {
+         OO.oncomplete = () => {
+           DO()
+         }, OO.onerror = () => {
+           MO(OO.error)
+         }, OO.onabort = () => {
+           var DO;
+           MO(null !== (DO = OO.error) && void 0 !== DO ? DO : new Error("IndexedDB transaction aborted"))
```

#### 6. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L161` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L31) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L161)

```diff
-       }))) && void 0 !== Pw ? Pw : "null"
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L191` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L35) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L191)

```diff
-       return null === ww || "object" != typeof ww
+       return IDBKeyRange.bound([OO], [OO, []])
```

#### 8. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L195` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L39) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L195)

```diff
-       return {}.toString.call(ww) === `[object ${Pw}]`
+       return IDBKeyRange.bound([OO, DO], [OO, DO, []])
```

#### 9. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L197-L207` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L41-L43) · [Before (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L197-L207)

```diff
- 
-     function xU(ww) {
-       switch ({}.toString.call(ww)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return vU(ww, Error)
+     class aO {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 10. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L209-L219` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L45-L46) · [Before (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L209-L219)

```diff
-     }
- 
-     function GU(ww) {
-       return "u" > typeof Event && vU(ww, Event)
-     }
- 
-     function vU(ww, Pw) {
-       try {
-         return ww instanceof Pw
-       } catch (ww) {
-         return !1
+       get working() {
+         return !this.failed
```

#### 11. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L221-L231` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L48-L53) · [Before (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L221-L231)

```diff
-     }
-     const CU = [!0, "true", 1, "1", "yes"],
-       yU = ww => QU(CU, ww),
-       RU = [!1, "false", 0, "0", "no"];
- 
-     function OU(ww, Pw, Uw, Fw, Dw, uw, jw) {
-       try {
-         var pw = ww[uw](jw),
-           ow = pw.value
-       } catch (ww) {
-         return void Uw(ww)
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L233-L248` → after: `L55-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L55-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L55-L83) · [Before (L233-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L233-L248)

```diff
-       pw.done ? Pw(ow) : Promise.resolve(ow).then(Fw, Dw)
-     }
- 
-     function cU(ww) {
-       return function() {
-         var Pw = this,
-           Uw = arguments;
-         return new Promise((function(Fw, Dw) {
-           var uw = ww.apply(Pw, Uw);
- 
-           function jw(ww) {
-             OU(uw, Fw, Dw, jw, pw, "next", ww)
-           }
- 
-           function pw(ww) {
-             OU(uw, Fw, Dw, jw, pw, "throw", ww)
+       putRecording(OO) {
+         this.write(["recordings"], (DO => {
+           DO.objectStore("recordings").put(OO)
+         }))
+       }
+       putVideoSequence(OO, DO, MO) {
+         this.write(["recordings", "videoSequences"], (TO => {
+           TO.objectStore("recordings").put(OO), TO.objectStore("videoSequences").put({
+             recordingId: OO.recordingId,
+             segmentId: DO,
+             sequence: MO
+           })
+         }))
+       }
+       appendVideo(OO, DO) {
+         this.write(["videoHeaders", "videoChunks"], (MO => {
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L253-L279` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L87-L90) · [Before (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L253-L279)

```diff
-     }
-     const TU = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       JU = new Map,
-       VU = function(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!ww) return !1;
-         const Uw = function(ww, Pw) {
-             let Uw = "";
-             for (let Fw = 0; Pw.length > Fw; Fw++) {
-               const ww = Pw[Fw];
-               Uw += ww.length + ":" + ww
-             }
-             return ww.length + ":" + ww + "|" + Pw.length + ":" + Uw
-           }(ww, Pw),
-           Fw = JU.get(Uw);
-         if (void 0 !== Fw) return Fw;
- ... (11 more removed lines; see GitHub link above)
+       removeVideoChunks(OO, DO) {
+         this.write(["videoChunks"], (MO => {
+           MO.objectStore("videoChunks").delete(kO(OO, DO))
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L281-L283` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L92-L95) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L281-L283)

```diff
-       _applyRefill(ww, Pw) {
-         const Uw = Math.floor((Pw - ww.lastAccess) / this._refillInterval);
-         Uw > 0 && (ww.tokens = Math.min(ww.tokens + Uw * this._refillRate, this._bucketSize), ww.lastAccess = ww.lastAccess + Uw * this._refillInterval)
+       removeVideo(OO, DO) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (MO => {
+           MO.objectStore("videoHeaders").delete([OO, DO]), MO.objectStore("videoChunks").delete(kO(OO, DO)), MO.objectStore("videoSequences").delete([OO, DO]), MO.objectStore("videoProgress").delete([OO, DO])
+         }))
```

#### 15. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L285-L293` → after: `L97-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L97-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L97-L145) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L285-L293)

```diff
-       consumeRateLimit(ww) {
-         var Pw;
-         const Uw = Date.now(),
-           Fw = String(ww);
-         let Dw = this._buckets[Fw];
-         return Dw ? this._applyRefill(Dw, Uw) : (Dw = {
-           tokens: this._bucketSize,
-           lastAccess: Uw
-         }, this._buckets[Fw] = Dw), 0 === Dw.tokens || (Dw.tokens--, 0 === Dw.tokens && (null === (Pw = this._onBucketRateLimited) || void 0 === Pw || Pw.call(this, ww)), 0 === Dw.tokens)
+       putTelemetry(OO) {
+         this.write(["telemetry"], (DO => {
+           DO.objectStore("telemetry").put(OO)
+         }))
+       }
+       removeTelemetry(OO, DO) {
+         this.write(["telemetry"], (MO => {
+           MO.objectStore("telemetry").delete([OO, DO])
+         }))
+       }
+       putDom(OO) {
+         this.write(["dom"], (DO => {
+           DO.objectStore("dom").put(OO)
+         }))
+       }
+       queueDom(OO, DO, MO) {
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L295-L296` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L147-L149) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       async listRecordings() {
+         const OO = await this.open();
+         return await HO(OO.transaction("recordings", "readonly").objectStore("recordings").getAll())
```

#### 17. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L298-L404` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L151-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L151-L170) · [Before (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L298-L404)

```diff
-     };
-     const XU = "Mobile",
-       NU = "Android",
-       bU = "Tablet",
-       wF = "Android Tablet",
-       PF = "iPad",
-       UF = "Apple Watch",
-       FF = "Safari",
-       DF = "BlackBerry",
-       uF = "Samsung Internet",
-       jF = "Chrome",
-       pF = "Chrome iOS",
-       oF = "Internet Explorer",
-       LF = "Internet Explorer Mobile",
-       KF = "Opera",
-       tF = "Microsoft Edge",
- ... (91 more removed lines; see GitHub link above)
+       async read(OO) {
+         const DO = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           MO = uO(OO.recordingId),
+           TO = OO => HO(DO.objectStore(OO).getAll(MO)),
+           [SO, IO, kO, aO, QO, LO, gO, zO] = await Promise.all([TO("videoHeaders"), TO("videoChunks"), TO("videoSequences"), TO("videoProgress"), TO("telemetry"), TO("dom"), TO("domTail"), TO("timeline")]);
+         return {
+           recording: OO,
+           telemetry: QO,
+           dom: LO,
+           domTails: gO,
+           timeline: zO,
+           video: SO.map((OO => {
+             var DO, MO, TO;
+             return {
+               header: OO,
+               sequence: null !== (DO = null === (MO = kO.find((DO => DO.segmentId === OO.segmentId))) || void 0 === MO ? void 0 : MO.sequence) && void 0 !== DO ? DO : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L406-L419` → after: `L172-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L172-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L172-L203) · [Before (L406-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L406-L419)

```diff
-         return null
-       },
-       IF = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), ww => [ZF, ww && ww[1] || ""]],
-         [new RegExp(hF, "i"), [hF, ""]],
-         [new RegExp(EF, "i"), [EF, ""]],
-         [cF, [DF, ""]],
-         [new RegExp(nF, "i"), (ww, Pw) => {
-           if (/Phone/.test(Pw) || /WPDesktop/.test(Pw)) return [sF, ""];
-           if (new RegExp(XU).test(Pw) && !/IEMobile\b/.test(Pw)) return ["Windows Mobile", ""];
-           const Uw = /Windows NT ([0-9.]+)/i.exec(Pw);
-           if (Uw && Uw[1]) {
-             let ww = TF[Uw[1]] || "";
-             return /arm/i.test(Pw) && (ww = "RT"), [nF, ww]
+       }
+       async deleteRecording(OO) {
+         const DO = (await this.open()).transaction([...SO], "readwrite");
+         DO.objectStore("recordings").delete(OO);
+         for (const MO of SO.slice(1)) DO.objectStore(MO).delete(uO(OO));
+         await IO(DO)
+       }
+       async forgetSent(OO, DO) {
+         const MO = (await this.open()).transaction([...SO], "readwrite"),
+           {
+             recordingId: TO
+           } = OO;
+         MO.objectStore("recordings").put(OO);
+         for (const SO of DO.videoSegmentIds) MO.objectStore("videoHeaders").delete([TO, SO]), MO.objectStore("videoChunks").delete(kO(TO, SO)), MO.objectStore("videoSequences").delete([TO, SO]), MO.objectStore("videoProgress").delete([TO, SO]);
+         for (const SO of DO.telemetrySequences) MO.objectStore("telemetry").delete([TO, SO]);
+         for (const SO of DO.domSequences) MO.objectStore("dom").delete([TO, SO]);
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L421-L483` → after: `L205-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L205-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L205-L223) · [Before (L421-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L421-L483)

```diff
-           return [nF, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, ww => ww && ww[3] ? ["iOS", [ww[3], ww[4], ww[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, ww => {
-           let Pw = "";
-           return ww && ww.length >= 3 && (Pw = dU(ww[2]) ? ww[3] : ww[2]), ["watchOS", Pw]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), ww => ww && ww[2] ? [NU, [ww[2], ww[3], ww[4] || "0"].join(".")] : [NU, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, ww => {
-           const Pw = ["Mac OS X", ""];
-           return ww && ww[1] && (Pw[1] = [ww[1], ww[2], ww[3] || "0"].join(".")), Pw
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (47 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(TO, (OO => {
+           this.fail(OO)
+         })) : TO(this.db)
+       }
+       fail(OO) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", OO), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const OO = OO => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", OO)
+         };
+         try {
+           const DO = this.db.transaction(["domTail"], "readwrite");
+           for (const OO of this.tailRecordings) DO.objectStore("domTail").delete(uO(OO));
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L486` → after: `L226-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L226-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L226-L263) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L486)

```diff
-       return Pw
+       open() {
+         return this.opening ??= new Promise(((OO, DO) => {
+           const MO = indexedDB.open(TO.f, 5);
+           MO.onupgradeneeded = OO => {
+             const DO = MO.result;
+             OO.oldVersion < 1 && (DO.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), DO.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), DO.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), DO.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), DO.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), OO.oldVersion < 2 && DO.createObjectStore("videoProgress", {
+ ... (22 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L490-L495` → after: `L276-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L276-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L276-L283) · [Before (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L490-L495)

```diff
-       if (!Pw) return ww;
-       let Uw = [];
-       try {
-         Uw = Object.keys(Pw)
-       } catch (ww) {
-         Uw = []
+       return new Blob([SO.encode(`${JSON.stringify(OO)}\n`), DO], {
+         type: "text/plain"
+       })
+     }
+     class IO {
+       constructor(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = OO, this.relay = DO, this.nowMs = MO, this.refused = !1, this.skipUntilMs = 0
```

#### 22. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L497` → after: `L285-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L285-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L285-L299) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L497)

```diff
-       for (const Fw of Uw) {
+       async send(OO, DO, MO, SO, IO) {
+         if (this.goesDirect(DO, MO)) return null;
+         const uO = HO({
+             token: this.token,
+             contentType: MO,
+             target: OO
+           }, DO),
+           kO = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+             },
+             body: uO,
+             signal: SO
+           };
```

#### 23. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L500` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L302-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L302-L304) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L500)

```diff
-           Uw = Pw[Fw]
+           const OO = DO.byteLength <= TO.c ? await TO.f.fetch(this.relay.url, kO, uO.size, MO) : await fetch(this.relay.url, kO);
+           if (!OO.ok) throw new Error(`HTTP ${OO.status}`);
+           if (aO = await OO.json(), "refused" !== aO.outcome && ("forwarded" !== aO.outcome || !Number.isInteger(aO.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(aO)}`)
```

#### 24. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L502` → after: `L306-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L306-L307) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L502)

```diff
-           Uw = FD
+           if (!0 === (null === IO || void 0 === IO ? void 0 : IO.aborted)) throw QO;
+           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", QO), this.skipUntilMs = this.nowMs() + 12e4, null
```

#### 25. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L504-L530` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L309) · [Before (L504-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L504-L530)

```diff
-         Object.defineProperty(ww, Fw, {
-           value: Uw,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
-       }
-       return ww
-     }
-     Date, Date;
-     const jD = 3e5;
-     var pD = class {
-       record(ww) {
-         if ("too-large" === ww.kind) return;
-         if ("retry-later" !== ww.kind) return void this.reset();
-         if (!ww.retryAfterMs) return;
- ... (11 more removed lines; see GitHub link above)
+         return "refused" === aO.outcome ? (console.info(`Session replay's part joiner refused to relay (${aO.reason}); uploading straight to storage.`), this.refused = !0, null) : aO.status
```

#### 26. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L532-L536` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L311-L318) · [Before (L532-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L532-L536)

```diff
-       isOpen() {
-         return this.remainingMs() > 0
-       }
-       reset() {
-         this._until = 0, this._installedAt = 0
+       beacon(OO, DO, MO, TO) {
+         if (this.goesDirect(DO, MO)) return null;
+         const SO = HO({
+           token: this.token,
+           contentType: MO,
+           target: OO
+         }, DO);
+         return TO.sendUploadBeacon(this.relay.url, SO, SO.size)
```

#### 27. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L538-L539` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L320-L321) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       goesDirect(OO, DO) {
+         return this.refused || this.nowMs() < this.skipUntilMs || OO.byteLength > this.relay.maxBytes || "video/mp4" === DO
```

#### 28. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L563` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L326) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L563)

```diff
-       return ww ? ww.split("#")[0] : ww
+       return void 0 === (null === OO || void 0 === OO ? void 0 : OO.relay) ? null : new IO(OO.token, OO.relay)
```

#### 29. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L565-L570` → after: `L328-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L328-L334) · [Before (L565-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L565-L570)

```diff
- 
-     function eD(ww) {
-       try {
-         return ww()
-       } catch (ww) {
-         return
+     class kO {
+       constructor() {
+         this.relays = new Map
+       }
+       for (OO) {
+         let DO = this.relays.get(OO.recordingId);
+         return void 0 === DO && (DO = uO(OO.partJoiner), this.relays.set(OO.recordingId, DO)), DO
```

#### 30. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L573-L600` → after: `L337-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L337-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L337-L347) · [Before (L573-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L573-L600)

```diff
- 
-     function QD(ww, Pw) {
-       const Uw = setTimeout(ww, Pw);
-       return null != Uw && Uw.unref && (null == Uw || Uw.unref()), Uw
-     }
- 
-     function hD(ww, Pw, Uw) {
-       return ED.apply(this, arguments)
-     }
- 
-     function ED() {
-       return (ED = cU((function*(ww, Pw, Uw) {
-         let Fw;
-         try {
-           return yield Promise.race([ww, new Promise(((ww, Dw) => {
-             Fw = QD((() => {
- ... (12 more removed lines; see GitHub link above)
+   },
+   42534: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => EO,
+       e: () => zO,
+       f: () => kO
+     });
+     var TO = MO(42509),
+       SO = MO(1520),
+       HO = MO(42527);
+     const IO = 1024;
```

#### 31. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L603-L607` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L350) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L603-L607)

```diff
-       return ZD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ww) {
-         return typeof ww
-       } : function(ww) {
-         return ww && "function" == typeof Symbol && ww.constructor === Symbol && ww !== Symbol.prototype ? "symbol" : typeof ww
-       }, ZD(ww)
+       return 6e4 + Math.ceil(OO / 16384 * 1e3)
```

#### 32. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L611-L637` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L354-L361) · [Before (L611-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L611-L637)

```diff
-       return (Pw = function(ww) {
-         var Pw = function(ww) {
-           if ("object" != ZD(ww) || !ww) return ww;
-           var Pw = ww[Symbol.toPrimitive];
-           if (void 0 !== Pw) {
-             var Uw = Pw.call(ww, "string");
-             if ("object" != ZD(Uw)) return Uw;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(ww)
-         }(ww);
-         return "symbol" == ZD(Pw) ? Pw : Pw + ""
-       }(Pw)) in ww ? Object.defineProperty(ww, Pw, {
-         value: Uw,
-         enumerable: !0,
-         configurable: !0,
- ... (11 more removed lines; see GitHub link above)
+       const SO = new FormData;
+       let HO = DO.byteLength + IO;
+       for (const [IO, uO] of Object.entries(OO.fields)) SO.append(IO, uO), HO += (0, TO.i)(IO) + (0, TO.i)(uO);
+       return SO.append("file", new Blob([DO], {
+         type: MO
+       })), {
+         form: SO,
+         byteLength: HO
```

#### 33. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L642-L651` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L365-L366) · [Before (L642-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L642-L651)

```diff
-     function nD(ww) {
-       for (var Pw = 1; arguments.length > Pw; Pw++) {
-         var Uw = null != arguments[Pw] ? arguments[Pw] : {};
-         Pw % 2 ? WD(Object(Uw), !0).forEach((function(Pw) {
-           gD(ww, Pw, Uw[Pw])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ww, Object.getOwnPropertyDescriptors(Uw)) : WD(Object(Uw)).forEach((function(Pw) {
-           Object.defineProperty(ww, Pw, Object.getOwnPropertyDescriptor(Uw, Pw))
-         }))
-       }
-       return ww
+     function aO(OO, DO, MO) {
+       return new HO.d(`Segment ${OO} failed with ${DO}${null===MO?"":` (${MO})`}`, DO, MO)
```

#### 34. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L656-L684` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L370) · [Before (L656-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L656-L684)

```diff
-       var Pw;
-       const Uw = globalThis._posthogChunkIds,
-         Fw = globalThis._debugIds;
-       if (!Uw && !Fw) return;
-       const Dw = Uw ? Object.keys(Uw) : [],
-         uw = Fw ? Object.keys(Fw) : [];
-       if (lD && HD(Uw, Dw, aD) && HD(Fw, uw, AD)) return lD;
-       aD = Uw ? nD({}, Uw) : void 0, AD = Fw ? nD({}, Fw) : void 0, lD = {}, null !== (Pw = sD) && void 0 !== Pw || (sD = {});
-       const jw = (Pw, Uw) => {
-         for (const Dw of Pw) {
-           const Pw = Uw[Dw];
-           if (!Pw) continue;
-           const uw = null == sD ? void 0 : sD[Dw];
-           if (uw) {
-             lD[uw] = Pw;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       if (OO < 200 || OO > 299) throw aO("POST", OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 35. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L687-L688` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L373-L374) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L687-L688)

```diff
-     function HD(ww, Pw, Uw) {
-       return ww && Uw ? Pw.length === Object.keys(Uw).length && Pw.every((Pw => ww[Pw] === Uw[Pw])) : ww === Uw
+     function LO(OO, DO) {
+       if ((OO < 200 || OO > 299) && (!DO || 412 !== OO)) throw aO("PUT", OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 36. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L690-L693` → after: `L376-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L376-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L376-L383) · [Before (L690-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L690-L693)

```diff
-     var qD = class {
-       constructor(ww, Pw) {
-         let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = ww, this.stackParser = Pw, this.modifiers = Uw
+     async function gO(OO) {
+       var DO, MO;
+       if (OO.ok) return null;
+       let TO;
+       try {
+         TO = await OO.text()
+       } catch (SO) {
+         return console.warn("Session replay couldn't read storage's error answer", SO), null
```

#### 37. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L695` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L385-L389) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L695)

```diff
-       buildFromUnknown(ww) {
+       return null !== (DO = null === (MO = /<Code>([^<]+)<\/Code>/.exec(TO)) || void 0 === MO ? void 0 : MO[1]) && void 0 !== DO ? DO : null
+     }
+     class zO {
+       constructor(OO) {
+         var DO;
```

#### 38. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L697-L707` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L391) · [Before (L697-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L697-L707)

```diff
-         const Uw = Pw && Pw.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           Fw = this.buildCoercingContext(Uw, Pw, 0).apply(ww),
-           Dw = this.buildParsingContext(Pw),
-           uw = this.parseStacktrace(Fw, Dw);
-         return {
-           $exception_list: this.convertToExceptionList(uw, Uw),
-           $exception_level: "error"
-         }
+         this.segmentUploadUrl = OO, this.deadline = void 0, this.relay = void 0, this.deadline = MO.deadline, this.relay = null !== (DO = MO.relay) && void 0 !== DO ? DO : null
```

#### 39. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L709-L714` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L393-L394) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L709-L714)

```diff
-       modifyFrames(ww) {
-         var Pw = this;
-         return cU((function*() {
-           for (const Uw of ww) Uw.stacktrace && Uw.stacktrace.frames && sU(Uw.stacktrace.frames) && (Uw.stacktrace.frames = yield Pw.applyModifiers(Uw.stacktrace.frames));
-           return ww
-         }))()
+       requestPutUrl(OO) {
+         return this.presign(OO)
```

#### 40. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L716-L723` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L396-L397) · [Before (L716-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L716-L723)

```diff
-       coerceFallback(ww) {
-         var Pw;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (Pw = ww.syntheticException) || void 0 === Pw ? void 0 : Pw.stack,
-           synthetic: !0
-         }
+       requestPostTargets(OO) {
+         return this.presign(OO)
```

#### 41. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L725-L735` → after: `L399-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L399-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L399-L430) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L725-L735)

```diff
-       parseStacktrace(ww, Pw) {
-         var Uw;
-         let Fw, Dw;
-         if (null != ww.cause && (Fw = this.parseStacktrace(ww.cause, Pw)), "" != ww.stack && null != ww.stack) try {
-           Dw = this.applyChunkIds(this.stackParser(ww.stack, ww.synthetic ? Pw.skipFirstLines : 0), Pw.chunkIdMap)
-         } catch (ww) {}
-         return nD(nD({}, ww), {}, {
-           cause: Fw,
-           stack: Dw,
-           errors: null === (Uw = ww.errors) || void 0 === Uw ? void 0 : Uw.map((ww => this.parseStacktrace(ww, Pw)))
-         })
+       async presign(OO) {
+         const DO = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(OO),
+           signal: this.signal(6e4)
+         });
+         if (!DO.ok) throw new HO.d(`Segment presign failed with ${DO.status}`, DO.status);
+         return await DO.json()
+       }
+       async put(OO, DO, MO, SO) {
+         const HO = await this.sendThroughRelay({
+           method: "PUT",
+           url: OO,
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L737-L738` → after: `L432-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L432-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L432-L447) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L737-L738)

```diff
-       applyChunkIds(ww, Pw) {
-         return ww.map((ww => (ww.filename && Pw && (ww.chunk_id = Pw[ww.filename]), ww)))
+       async post(OO, DO, MO) {
+         const SO = await this.sendThroughRelay({
+           method: "POST",
+           url: OO.url,
+           fields: OO.fields
+         }, DO, MO);
+         if (null !== SO) return void QO(SO);
+         const {
+           form: HO,
+           byteLength: IO
+         } = kO(OO, DO, MO), aO = {
+           method: "POST",
+           body: HO,
+           signal: this.signal(uO(IO))
+         }, LO = IO <= TO.c ? await TO.f.fetch(OO.url, aO, IO, MO) : await fetch(OO.url, aO);
+         QO(LO.status, await gO(LO))
```

#### 43. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L740-L743` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/336.js#L449-L450) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/336.js#L740-L743)

```diff
-       applyCoercers(ww, Pw) {
-         for (const Uw of this.coercers)
-           if (Uw.match(ww)) return Uw.coerce(ww, Pw);
-         return this.coerceFallback(Pw)
+       async sendThroughRelay(OO, DO, MO) {
+         return null === this.relay ? null : await this.relay.send(OO, DO, MO, this.signal(uO(DO.byteLength)), this.deadline)
```
