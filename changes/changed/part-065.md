# Changed — Bundle Modifications Report (Part 065 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `65 / 127` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 064](part-064.md) · [Part 066 →](part-066.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 23. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L150-L151` → after: `L151-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L151-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L151-L171) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L150-L151)

```diff
-       Jae() {
-         return this.byteOffset / (0, ae.p)(this.type)
+       async read(tt) {
+         const pt = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           ht = Ut(tt.recordingId),
+           Lt = tt => At(pt.objectStore(tt).getAll(ht)),
+           [Rt, bt, Gt, et, kt, mt, Tt, Ot] = await Promise.all([Lt("videoHeaders"), Lt("videoChunks"), Lt("videoSequences"), Lt("videoProgress"), Lt("telemetry"), Lt("dom"), Lt("domTail"), Lt("timeline")]);
+         return {
+           recording: tt,
+           telemetry: kt,
+           dom: mt,
+           domTails: Tt,
+           timeline: Ot,
+           video: Rt.map((tt => {
+             var pt, ht, Lt;
+             return {
+               header: tt,
+               sequence: null !== (pt = null === (ht = Gt.find((pt => pt.segmentId === tt.segmentId))) || void 0 === ht ? void 0 : ht.sequence) && void 0 !== pt ? pt : null,
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L153-L154` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L173-L177) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L153-L154)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, ae.p)(this.type) : this._size
+       async deleteRecording(tt) {
+         const pt = (await this.open()).transaction([...Rt], "readwrite");
+         pt.objectStore("recordings").delete(tt);
+         for (const ht of Rt.slice(1)) pt.objectStore(ht).delete(Ut(tt));
+         await bt(pt)
```

#### 25. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L156-L157` → after: `L179-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L179-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L179-L208) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L156-L157)

```diff
-       getIsInstanced() {
-         return this._instanced
+       async forgetSent(tt, pt) {
+         const ht = (await this.open()).transaction([...Rt], "readwrite"),
+           {
+             recordingId: Lt
+           } = tt;
+         ht.objectStore("recordings").put(tt);
+         for (const Rt of pt.videoSegmentIds) ht.objectStore("videoHeaders").delete([Lt, Rt]), ht.objectStore("videoChunks").delete(Gt(Lt, Rt)), ht.objectStore("videoSequences").delete([Lt, Rt]), ht.objectStore("videoProgress").delete([Lt, Rt]);
+         for (const Rt of pt.telemetrySequences) ht.objectStore("telemetry").delete([Lt, Rt]);
+         for (const Rt of pt.domSequences) ht.objectStore("dom").delete([Lt, Rt]);
+         for (const Rt of pt.domTailChunks) ht.objectStore("domTail").delete(Gt(Lt, Rt));
+         for (const Rt of pt.timelineUuids) ht.objectStore("timeline").delete([Lt, Rt]);
+         await bt(ht)
+       }
+       write(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt => {
+           this.fail(tt)
+ ... (14 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L159-L160` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L210-L211) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L159-L160)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+       fail(tt) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", tt), this.dropTails())
```

#### 27. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L162-L163` → after: `L213-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L213-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L213-L224) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L162-L163)

```diff
-       create(ee) {
-         this._buffer.create(ee), this._alignBuffer()
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const tt = tt => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", tt)
+         };
+         try {
+           const pt = this.db.transaction(["domTail"], "readwrite");
+           for (const tt of this.tailRecordings) pt.objectStore("domTail").delete(Ut(tt));
+           bt(pt).catch(tt)
+         } catch (pt) {
+           tt(pt)
+         }
```

#### 28. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L165-L166` → after: `L226-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L226-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L226-L262) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L165-L166)

```diff
-       update(ee) {
-         this._buffer.update(ee), this._alignBuffer()
+       open() {
+         return this.opening ??= new Promise(((tt, pt) => {
+           const ht = indexedDB.open(Lt.m, 5);
+           ht.onupgradeneeded = tt => {
+             const pt = ht.result;
+             tt.oldVersion < 1 && (pt.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), pt.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), pt.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), pt.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), pt.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), tt.oldVersion < 2 && pt.createObjectStore("videoProgress", {
+ ... (21 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L168-L170` → after: `L264-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L264-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L264-L309) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L168-L170)

```diff
-       updateDirectly(ee, Qe) {
-         let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(ee, Qe, void 0, je), this._alignBuffer()
+     }
+   },
+   44321: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Gt,
+       c: () => At,
+       e: () => Ut
+     });
+     var Lt = ht(44301);
+     const Rt = new TextEncoder;
+ 
+     function At(tt, pt) {
+       return new Blob([Rt.encode(`${JSON.stringify(tt)}\n`), pt], {
+         type: "text/plain"
+       })
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L172-L173` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L311-L318) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L172-L173)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       beacon(tt, pt, ht, Lt) {
+         if (this.goesDirect(pt, ht)) return null;
+         const Rt = At({
+           token: this.token,
+           contentType: ht,
+           target: tt
+         }, pt);
+         return Lt.sendUploadBeacon(this.relay.url, Rt, Rt.size)
```

#### 31. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L175-L178` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L320-L321) · [Before (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L175-L178)

```diff
-       forEach(ee, Qe) {
-         (0, ae.i)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ee, this.normalized, ((ee, je) => {
-           for (let le = 0; le < this._size; le++) Qe(ee[le], je + le)
-         }))
+       goesDirect(tt, pt) {
+         return this.refused || this.nowMs() < this.skipUntilMs || tt.byteLength > this.relay.maxBytes || "video/mp4" === pt
```

#### 32. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L184-L204` → after: `L326-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L326-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L326-L334) · [Before (L184-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L184-L204)

```diff
-       switch (ee) {
-         case Ye.UVKind:
-         case Ye.UV2Kind:
-         case Ye.UV3Kind:
-         case Ye.UV4Kind:
-         case Ye.UV5Kind:
-         case Ye.UV6Kind:
-           return 2;
-         case Ye.NormalKind:
-         case Ye.PositionKind:
-           return 3;
-         case Ye.ColorKind:
-         case Ye.ColorInstanceKind:
-         case Ye.MatricesIndicesKind:
-         case Ye.MatricesIndicesExtraKind:
-         case Ye.MatricesWeightsKind:
- ... (5 more removed lines; see GitHub link above)
+       return void 0 === (null === tt || void 0 === tt ? void 0 : tt.relay) ? null : new bt(tt.token, tt.relay)
+     }
+     class Gt {
+       constructor() {
+         this.relays = new Map
+       }
+       for (tt) {
+         let pt = this.relays.get(tt.recordingId);
+         return void 0 === pt && (pt = Ut(tt.partJoiner), this.relays.set(tt.recordingId, pt)), pt
```

#### 33. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L209` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L350) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L209)

```diff
-       return ee instanceof Int8Array ? Ye.BYTE : ee instanceof Uint8Array ? Ye.UNSIGNED_BYTE : ee instanceof Int16Array ? Ye.SHORT : ee instanceof Uint16Array ? Ye.UNSIGNED_SHORT : ee instanceof Int32Array ? Ye.INT : ee instanceof Uint32Array ? Ye.UNSIGNED_INT : Ye.FLOAT
+       return 6e4 + Math.ceil(tt / 16384 * 1e3)
```

#### 34. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L212-L213` → after: `L353-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L353-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L353-L362) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L212-L213)

```diff
-     function Ke(ee) {
-       return (0, ae.p)(ee)
+     function Gt(tt, pt, ht) {
+       const Rt = new FormData;
+       let At = pt.byteLength + bt;
+       for (const [bt, Ut] of Object.entries(tt.fields)) Rt.append(bt, Ut), At += (0, Lt.i)(bt) + (0, Lt.i)(Ut);
+       return Rt.append("file", new Blob([pt], {
+         type: ht
+       })), {
+         form: Rt,
+         byteLength: At
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L216-L219` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L365-L366) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L216-L219)

```diff
-     function ie(ee, Qe, je, le, Me, Re, ne, Ye) {
-       (0, ae.i)(ee, Qe, je, le, Me, Re, ne, ((ee, Qe) => {
-         for (let je = 0; je < le; je++) Ye(ee[je], Qe + je)
-       }))
+     function et(tt, pt, ht) {
+       return new At.d(`Segment ${tt} failed with ${pt}${null===ht?"":` (${ht})`}`, pt, ht)
```

#### 36. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L222-L223` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L369-L370) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L222-L223)

```diff
-     function Ae(ee, Qe, je, le, Me, Re, ne, Ye) {
-       return (0, ae.n)(ee, Qe, je, le, Me, Re, ne, Ye)
+     function kt(tt) {
+       if (tt < 200 || tt > 299) throw et("POST", tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 37. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L228-L229` → after: `L373-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L373-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L373-L385) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L228-L229)

```diff
-     function fe() {
-       we || (we = !0, Ye.DeduceStride = re, Ye.GetDataType = oe, Ye.GetTypeByteLength = Ke, Ye.ForEach = ie, Ye.GetFloatData = Ae)
+     function mt(tt, pt) {
+       if ((tt < 200 || tt > 299) && (!pt || 412 !== tt)) throw et("PUT", tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }
+     async function Tt(tt) {
+       var pt, ht;
+       if (tt.ok) return null;
+       let Lt;
+       try {
+         Lt = await tt.text()
+       } catch (Rt) {
+         return console.warn("Session replay couldn't read storage's error answer", Rt), null
+       }
+       return null !== (pt = null === (ht = /<Code>([^<]+)<\/Code>/.exec(Lt)) || void 0 === ht ? void 0 : ht[1]) && void 0 !== pt ? pt : null
```

#### 38. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L237-L238` → after: `L388-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L388-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L388-L391) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L237-L238)

```diff
-       get underlyingResource() {
-         return null
+       constructor(tt) {
+         var pt;
+         let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this.segmentUploadUrl = tt, this.deadline = void 0, this.relay = void 0, this.deadline = ht.deadline, this.relay = null !== (pt = ht.relay) && void 0 !== pt ? pt : null
```

#### 39. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L240-L241` → after: `L393-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L393-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L393-L454) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L240-L241)

```diff
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = le._Counter++
+       requestPutUrl(tt) {
+         return this.presign(tt)
+       }
+       requestPostTargets(tt) {
+         return this.presign(tt)
+       }
+       async presign(tt) {
+         const pt = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(tt),
+           signal: this.signal(6e4)
+         });
+         if (!pt.ok) throw new At.d(`Segment presign failed with ${pt.status}`, pt.status);
+ ... (46 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L253-L278` → after: `L458-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L458-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L458-L461) · [Before (L253-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L253-L278)

```diff
-       constructor() {
-         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
-       }
-       getNormal() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!this.pickedMesh || Qe && !this.pickedMesh.isVerticesDataPresent(Me.m.NormalKind)) return null;
-         let je, ae = this.pickedMesh.xRe();
-         0 === ae?.length && (ae = null);
-         const Re = le.m.Qf[0],
-           ne = le.m.Qf[1],
-           Ye = le.m.Qf[2];
-         if (Qe) {
-           const ee = this.pickedMesh.getVerticesData(Me.m.NormalKind);
-           let Qe = ae ? le.q.FromArrayToRef(ee, 3 * ae[3 * this.faceId], Re) : Re.fle(ee[3 * this.faceId * 3], ee[3 * this.faceId * 3 + 1], ee[3 * this.faceId * 3 + 2]),
-             re = ae ? le.q.FromArrayToRef(ee, 3 * ae[3 * this.faceId + 1], ne) : ne.fle(ee[3 * (3 * this.faceId + 1)], ee[3 * (3 * this.faceId + 1) + 1], ee[3 * (3 * this.faceId + 1) + 2]),
- ... (10 more removed lines; see GitHub link above)
+       async requestPutUrl(tt) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
```

#### 41. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L280-L294` → after: `L463-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L463-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L463-L472) · [Before (L280-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L280-L294)

```diff
-         const re = (ee, Qe) => {
-           if (-1 !== this.thinInstanceIndex) {
-             const je = ee._thinInstanceDataStorage.matrixData,
-               Me = this.thinInstanceIndex << 4;
-             if (je && je.length > Me) {
-               const ee = le.m.Matrix[0];
-               le.b.FromArrayToRef(je, Me, ee), le.q.TransformNormalToRef(Qe, ee, Qe)
-             }
-           }
-           let je = ee.getWorldMatrix();
-           ee.nonUniformScaling && (le.m.Matrix[0].fC(je), je = le.m.Matrix[0], je.setTranslationFromFloats(0, 0, 0), je.invert(), je.transposeToRef(le.m.Matrix[1]), je = le.m.Matrix[1]), le.q.TransformNormalToRef(Qe, je, Qe)
-         };
-         if (ee && re(this.pickedMesh, je), this.ray) {
-           const Qe = le.m.Qf[0].fC(je);
-           ee || re(this.pickedMesh, Qe), le.q.Dot(Qe, this.ray.direction) > 0 && je.negateInPlace()
+       }
+       async requestPostTargets(tt) {
+         return {
+           targets: Array.from({
+             length: tt.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 42. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L298-L308` → after: `L475-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L475-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L475-L479) · [Before (L298-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L298-L308)

```diff
-       getTextureCoordinates() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Me.m.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(ee)) return null;
-         const Qe = this.pickedMesh.xRe();
-         if (!Qe) return null;
-         const je = this.pickedMesh.getVerticesData(ee);
-         if (!je) return null;
-         let ae = le.o.FromArray(je, 2 * Qe[3 * this.faceId]),
-           Re = le.o.FromArray(je, 2 * Qe[3 * this.faceId + 1]),
-           ne = le.o.FromArray(je, 2 * Qe[3 * this.faceId + 2]);
-         return ae = ae.scale(this.bu), Re = Re.scale(this.bv), ne = ne.scale(1 - this.bu - this.bv), new le.o(ae.x + Re.x + ne.x, ae.y + Re.y + ne.y)
+       put() {
+         return Promise.resolve()
+       }
+       post() {
+         return Promise.resolve()
```

#### 43. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L312` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L483) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L312)

```diff
-   44390: (ee, Qe, je) => {
+   44265: (tt, pt, ht) => {
```

#### 44. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L316-L317` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L487-L488) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L316-L317)

```diff
-     var le = je(44273);
-     let Me = !1;
+     var Lt = ht(39649),
+       Rt = ht.n(Lt);
```

#### 45. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L320-L327` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L491) · [Before (L320-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L320-L327)

```diff
-       Me || (Me = !0, le.ThinEngine.prototype.updateDynamicIndexBuffer = function(ee, Qe) {
-         let je;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ee), je = ee.is32Bits ? Qe instanceof Uint32Array ? Qe : new Uint32Array(Qe) : Qe instanceof Uint16Array ? Qe : new Uint16Array(Qe), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, je, … [truncated]
-       }, le.ThinEngine.prototype.updateDynamicVertexBuffer = function(ee, Qe, je, le) {
-         this.bindArrayBuffer(ee), void 0 === je && (je = 0);
-         const Me = Qe.byteLength || Qe.length;
-         void 0 === le || le >= Me && 0 === je ? Qe instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, je, new Float32Array(Qe)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, je, Qe) : Qe instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, je, new Floa … [truncated]
-       })
+       return Rt()('(()=>{var tt={12:(tt,pt,ht)=>{function Lt(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Rt(tt){return tt instanceof Uint8Array&&(!Lt()||!Buffer.isBuffer(tt))}function At(tt){return tt  … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L339-L346` → after: `L495-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L495-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L495-L513) · [Before (L339-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L339-L346)

```diff
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Qe = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = Qe, !ee && (ee = Qe.createTexture(), !ee)) throw new Error("Unable to create webGL texture");
-         this.set(ee)
-       }
-       setUsage() {}
-       set(ee) {
-         this._webGLTexture = ee
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = tt, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(tt) {
+         return new Promise(((pt, ht) => {
+           var Lt;
+           const Rt = null !== (Lt = this.worker) && void 0 !== Lt ? Lt : this.start();
+           if (null === Rt) return void ht(this.failure);
+           const At = this.nextId++;
+           this.waiting.set(At, {
+             resolve: pt,
+             reject: ht
+           });
+           const bt = {
+             id: At,
+             text: tt
+ ... (3 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L348-L349` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L515-L516) · [Before (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L348-L349)

```diff
-       reset() {
-         this._webGLTexture = null, this._MSAARenderBuffers = null
+       forgetWaiting() {
+         this.waiting.clear(), this.stopWatchdog()
```

#### 48. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L351-L352` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L518-L519) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L351-L352)

```diff
-       addMSAARenderBuffer(ee) {
-         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(ee)
+       close() {
+         this.fail(new Error("page recording packer closed"))
```

#### 49. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L354-L358` → after: `L521-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L521-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L521-L564) · [Before (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L354-L358)

```diff
-       releaseMSAARenderBuffers() {
-         if (this._MSAARenderBuffers) {
-           for (const ee of this._MSAARenderBuffers) this._context.deleteRenderbuffer(ee);
-           this._MSAARenderBuffers = null
-         }
+       start() {
+         if (null !== this.failure) return null;
+         try {
+           this.worker = new At
+         } catch (tt) {
+           return this.broke(`didn't start: ${String(tt)}`), null
+         }
+         return this.worker.onmessage = tt => {
+           const {
+             id: pt,
+             bytes: ht,
+             inflatedBytes: Lt
+           } = tt.data, Rt = this.waiting.get(pt);
+           this.waiting.delete(pt), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Rt || void 0 === Rt || Rt.resolve({
+             bytes: ht,
+             inflatedBytes: Lt
+ ... (28 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L360-L362` → after: `L566-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L566-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L566-L578) · [Before (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L360-L362)

```diff
-       getMSAARenderBuffer() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._MSAARenderBuffers?.[ee] ?? null
+     }
+   },
+   44247: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt
+     });
+     var Lt = ht(44250);
+ 
+     function Rt(tt) {
+       const pt = (new TextEncoder).encode(tt);
+       return {
+         bytes: (0, Lt.d)(pt),
+         inflatedBytes: pt.byteLength
```

#### 51. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L364-L365` → after: `L580-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L580-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L580-L611) · [Before (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L364-L365)

```diff
-       release() {
-         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+     }
+   },
+   44270: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => At
+     });
+     const Lt = 20;
+     let Rt = Date.now() - performance.now();
+ 
+     function At() {
+       const tt = performance.now(),
+         pt = Date.now();
+       return Math.abs(pt - (tt + Rt)) > Lt && (Rt = pt - tt), tt + Rt
+     }
+   },
+   44279: (tt, pt, ht) => {
+ ... (16 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L369` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L615) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L369)

```diff
-   44325: (ee, Qe, je) => {
+   44301: (tt, pt, ht) => {
```

#### 53. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L371` → after: `L617-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L617-L619) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L371)

```diff
-       c: () => me
+       d: () => Rt,
+       e: () => bt,
+       i: () => At
```

#### 54. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L373-L379` → after: `L621-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L621-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L621-L627) · [Before (L373-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L373-L379)

```diff
-     var le = je(40942),
-       Me = je(44281),
-       ae = je(40933),
-       Re = je(42668),
-       ne = je(40930),
-       Ye = je(44334);
-     class re {
+     var Lt = ht(2052);
+     const Rt = 32768;
+ 
+     function At(tt) {
+       return (new TextEncoder).encode(tt).byteLength
+     }
+     const bt = new class {
```

#### 55. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L381-L385` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L629) · [Before (L381-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L381-L385)

```diff
-         let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, ee && this.reset()
-       }
-       get isDirty() {
-         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 56. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L387-L424` → after: `L631-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L631-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L631-L648) · [Before (L387-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L387-L424)

```diff
-       get zOffset() {
-         return this._zOffset
-       }
-       set zOffset(ee) {
-         this._zOffset !== ee && (this._zOffset = ee, this._isZOffsetDirty = !0)
-       }
-       get zOffsetUnits() {
-         return this._zOffsetUnits
-       }
-       set zOffsetUnits(ee) {
-         this._zOffsetUnits !== ee && (this._zOffsetUnits = ee, this._isZOffsetDirty = !0)
-       }
-       get cullFace() {
-         return this._cullFace
-       }
-       set cullFace(ee) {
- ... (22 more removed lines; see GitHub link above)
+       async fetch(tt, pt, ht, Rt, At) {
+         if (this.inFlightBytes + ht > 49152) return await fetch(tt, pt);
+         this.inFlightBytes += ht, this.countLabel(Rt, 1), null === At || void 0 === At || At(!0);
+         const bt = () => {
+           this.inFlightBytes -= ht, this.countLabel(Rt, -1)
+         };
+         let Ut;
+         try {
+           Ut = await fetch(tt, {
+             ...pt,
+             keepalive: !0
+           })
+         } catch (et) {
+           var Gt;
+           if (bt(), null !== (Gt = pt.signal) && void 0 !== Gt && Gt.aborted || (0, Lt.c)()) throw et;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", et), null === At || void 0 === At || At(!1), await fetch(tt, pt)
+ ... (2 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L426-L427` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L650-L652) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L426-L427)

```diff
-       set depthTest(ee) {
-         this._depthTest !== ee && (this._depthTest = ee, this._isDepthTestDirty = !0)
+       isInFlight(tt) {
+         var pt;
+         return (null !== (pt = this.inFlightLabels.get(tt)) && void 0 !== pt ? pt : 0) > 0
```

#### 58. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L429-L430` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L654-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L654-L658) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L429-L430)

```diff
-       get frontFace() {
-         return this._frontFace
+       sendBeacon(tt, pt) {
+         const ht = At(pt);
+         return !(this.inFlightBytes + ht > 57344) && this.beaconSent(navigator.sendBeacon(tt, new Blob([pt], {
+           type: "text/plain"
+         })), ht)
```

#### 59. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L432-L433` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L660-L661) · [Before (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L432-L433)

```diff
-       set frontFace(ee) {
-         this._frontFace !== ee && (this._frontFace = ee, this._isFrontFaceDirty = !0)
+       sendUploadBeacon(tt, pt, ht) {
+         return !(this.inFlightBytes + ht > 40960) && this.beaconSent(navigator.sendBeacon(tt, pt), ht)
```

#### 60. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L435-L436` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L663-L665) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L435-L436)

```diff
-       reset() {
-         this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._is … [truncated]
+       countLabel(tt, pt) {
+         var ht;
+         void 0 !== tt && this.inFlightLabels.set(tt, (null !== (ht = this.inFlightLabels.get(tt)) && void 0 !== ht ? ht : 0) + pt)
```

#### 61. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L438-L439` → after: `L667-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L667-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L667-L670) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L438-L439)

```diff
-       apply(ee) {
-         this.isDirty && (this._isCullDirty && (this.cull ? ee.enable(ee.CULL_FACE) : ee.disable(ee.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (ee.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (ee.depthMask(this.depthMask), this … [truncated]
+       beaconSent(tt, pt) {
+         return tt && (this.inFlightBytes += pt, setTimeout((() => {
+           this.inFlightBytes -= pt
+         }), 1e4)), tt
```

#### 62. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L442-L528` → after: `L673-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L673-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L673-L698) · [Before (L442-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L442-L528)

```diff
-     class oe {
-       get isDirty() {
-         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
-       }
-       get func() {
-         return this._func
-       }
-       set func(ee) {
-         this._func !== ee && (this._func = ee, this._isStencilFuncDirty = !0)
-       }
-       get backFunc() {
-         return this._func
-       }
-       set backFunc(ee) {
-         this._backFunc !== ee && (this._backFunc = ee, this._isStencilFuncDirty = !0)
-       }
- ... (71 more removed lines; see GitHub link above)
+   },
+   44310: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => bt
+     });
+     var Lt = ht(44301),
+       Rt = ht(1434);
+     const At = 6e4;
+     async function bt(tt, pt) {
+       const ht = JSON.stringify(pt);
+       try {
+         const pt = await Lt.e.fetch(tt, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+ ... (10 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L531-L616` → after: `L701-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L701-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L701-L710) · [Before (L531-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L531-L616)

```diff
-     class Ke {
-       constructor() {
-         this.reset()
-       }
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = Ke.ALWAYS, this.opStencilFail = Ke.KEEP, this.opDepthFail = Ke.KEEP, this.opStencilDepthPass = Ke.REPLACE, this.backFunc = Ke.ALWAYS, this.backOpStencilFail = Ke.KEEP, this.backOpDepthF … [truncated]
-       }
-       get stencilFunc() {
-         return this.func
-       }
-       set stencilFunc(ee) {
-         this.func = ee
-       }
-       get stencilBackFunc() {
-         return this.backFunc
-       }
- ... (70 more removed lines; see GitHub link above)
+   },
+   44314: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Ut,
+       e: () => Gt
+     });
+     var Lt = ht(44301);
+     const Rt = 16384,
+       At = 100,
+       bt = (0, Lt.i)(',"domSegments":[]');
```

#### 64. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L619-L631` → after: `L713-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L713-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L713-L745) · [Before (L619-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L619-L631)

```diff
-       if (Qe) {
-         const {
-           requestAnimationFrame: je
-         } = Qe;
-         if ("function" === typeof je) return je(ee)
-       }
-       if ((0, fe.j)()) {
-         const {
-           requestAnimationFrame: je
-         } = Qe || window;
-         if ("function" === typeof je) return je(ee)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(ee);
-       return setTimeout(ee, 16)
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rt;
+       const {
+         domSegments: Ut,
+         ...Gt
+       } = tt.manifest, et = () => ({
+         ...tt,
+         manifest: {
+           ...Gt,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), kt = (0, Lt.i)(JSON.stringify(et())), mt = [];
+       let Tt = {
+           request: et(),
+ ... (17 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L633-L944` → after: `L747-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L747-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L747-L771) · [Before (L633-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L633-L944)

```diff
-     class me {
-       get frameId() {
-         return this._frameId
-       }
-       get isWebGPU() {
-         return this._isWebGPU
-       }
-       _getShaderProcessor(ee) {
-         return this._shaderProcessor
-       }
-       _resetAlphaMode() {
-         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
-       }
-       get shaderPlatformName() {
-         return this._shaderPlatformName
-       }
- ... (296 more removed lines; see GitHub link above)
+ 
+     function Gt(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt;
+       return Ut(tt, function(tt) {
+         var pt;
+         return [...tt.creatorGrants.map((tt => ({
+           list: "creatorGrants",
+           value: tt
+         }))), ...tt.manifest.games.map((tt => ({
+           list: "games",
+           value: tt
+         }))), ...tt.manifest.videoSegments.map((tt => ({
+           list: "videoSegments",
+           value: tt
+         }))), ...tt.manifest.telemetrySegments.map((tt => ({
+           list: "telemetrySegments",
+ ... (9 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L946-L1149` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L773) · [Before (L946-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L946-L1149)

```diff
-       }
-       _rebuildBuffers() {
-         for (const ee of this._uniformBuffers) ee._rebuildAfterContextLost()
-       }
-       get _shouldUseHighPrecisionShader() {
-         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
-       }
-       getHostDocument() {
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, fe.e)() ? document : null
-       }
-       getLoadedTexturesCache() {
-         return this._internalTexturesCache
-       }
-       clearInternalTexturesCache() {
-         this._internalTexturesCache.length = 0
-       }
- ... (188 more removed lines; see GitHub link above)
+       }))
```

#### 67. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1153` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L776) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L1153)

```diff
-   44284: (ee, Qe, je) => {
+   44325: (tt, pt, ht) => {
```

#### 68. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1157-L1165` → after: `L780-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L780-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L780-L783) · [Before (L1157-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L1157-L1165)

```diff
-     class le {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.ShadersRepository : le.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.ShadersStore : le.ShadersStoreWGSL
-       }
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.IncludesShadersStore : le.IncludesShadersStoreWGSL
+     class Lt extends Error {
+       constructor(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(tt), this.status = pt, this.storageCode = ht
```

#### 69. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1170` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L787) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L1170)

```diff
-   44297: (ee, Qe, je) => {
+   44293: (tt, pt, ht) => {
```

#### 70. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1172-L1174` → after: `L789-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L789-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L789-L791) · [Before (L1172-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L1172-L1174)

```diff
-       e: () => ie,
-       f: () => pe,
-       g: () => we,
+       d: () => Rt,
+       h: () => At,
+       j: () => bt,
```

#### 71. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1176-L1182` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L793) · [Before (L1176-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L1176-L1182)

```diff
-       m: () => fe,
-       p: () => me,
-       r: () => Ke,
-       u: () => re,
-       y: () => oe,
-       B: () => Ye,
-       C: () => ne
+       m: () => Lt
```

#### 72. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1184-L1372` → after: `L795-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L795-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L795-L812) · [Before (L1184-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L1184-L1372)

```diff
-     class le {
-       constructor() {
-         this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
-       }
-       get isAsync() {
-         return this.isParallelCompiled
-       }
-       get isReady() {
-         return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
-       }
-       _handlesSpectorRebuildCallback(ee) {
-         ee && this.program && ee(this.program)
-       }
-       setEngine(ee) {
-         this.engine = ee
-       }
- ... (173 more removed lines; see GitHub link above)
+     const Lt = "/index/replay/timeline",
+       Rt = 102400,
+       At = 100,
+       bt = 64,
+       Ut = 32768
+   },
+   44286: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Ut,
+       h: () => Gt,
+       k: () => Rt,
+       n: () => At,
+       o: () => Lt,
+       s: () => bt
+     });
+     const Lt = "/index/replay/segment-upload-url",
+ ... (2 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1375-L1383` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L815-L817) · [Before (L1375-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L1375-L1383)

```diff
-       let Qe = ae.get(ee);
-       if (!Qe) {
-         if (!ee) return Re;
-         Qe = {
-           _webGLVersion: ee.TEXTURE_BINDING_3D ? 2 : 1,
-           _context: ee,
-           parallelShaderCompile: ee.getExtension("KHR_parallel_shader_compile") || void 0,
-           cachedPipelines: {}
-         }, ae.set(ee, Qe)
+       return {
+         count: Math.ceil(tt.segmentDurationMs / tt.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * tt.bitrate / 8 * (tt.partDurationMs / 1e3)) + 32768
```

#### 74. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L9692` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/322.js#L820-L821) · [Before (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/322.js#L9692)

```diff
-     "function" === typeof SuppressedError && SuppressedError
+     const Ut = 24576,
+       Gt = (Math.ceil(Ut / 3), 432e5)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/323.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/323.js#L2)

```diff
- export const ids = [323, 715];
+ export const ids = [323];
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/323.js#L4)

```diff
-   44284: (ee, Qe, je) => {
+   44371: (tt, pt, ht) => {
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/323.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/323.js#L6)

```diff
-       d: () => le
+       b: () => ie,
+       f: () => HO
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L8-L10` → after: `L9-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L9-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/323.js#L9-L1922) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/323.js#L8-L10)

```diff
-     class le {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.ShadersRepository : le.ShadersRepositoryWGSL
+     const Lt = "0.9.4",
+       Rt = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: Lt
+       };
+     var At = Rt;
+     const bt = "$early_access_features",
+       Ut = "$active_feature_flags",
+       Gt = "$feature_flag_details",
+       et = "$feature_flag_errors",
+       kt = "$feature_flag_evaluated_at",
+       mt = "$feature_flag_request_id",
+       Tt = "$minimal_flag_called_events",
+       Ot = "$enabled_feature_flags",
+ ... (1898 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L12-L13` → after: `L1924-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1924-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/323.js#L1924-L2211) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/323.js#L12-L13)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.ShadersStore : le.ShadersStoreWGSL
+     };
+ 
+     function Xb() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function sb(tt, pt, ht, Lt) {
+       const Rt = Math.min(Math.max(0, pt - 1), 6),
+         At = tt * Math.pow(2, Rt);
+       return Math.round((void 0 === Lt ? At : Math.min(At, Math.max(Lt, tt))) * ht)
+     }
+     var db = class {
+       constructor(tt, pt, ht, Lt, Rt) {
+         let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           bt = arguments.length > 6 ? arguments[6] : void 0;
+         var Ut;
+ ... (272 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L15-L16` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/323.js#L2213-L2214) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/323.js#L15-L16)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.IncludesShadersStore : le.IncludesShadersStoreWGSL
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
```

#### 7. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L19-L23` → after: `L2426-L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2426-L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/323.js#L2426-L2469) · [Before (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/323.js#L19-L23)

```diff
-     le.ShadersRepository = "src/Shaders/", le.ShadersStore = {}, le.IncludesShadersStore = {}, le.ShadersRepositoryWGSL = "src/ShadersWGSL/", le.ShadersStoreWGSL = {}, le.IncludesShadersStoreWGSL = {}
-   },
-   68159: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       postprocessVertexShader: () => Re
+     const cb = ["herokuapp.com", "vercel.app", "netlify.app"];
+ 
+     function zb(tt) {
+       const pt = null == tt ? void 0 : tt.hostname;
+       if (!Ch(pt)) return !1;
+       const ht = pt.split(".").slice(-2).join(".");
+       for (const Lt of cb)
+         if (ht === Lt) return !1;
+       return !0
+     }
+ 
+     function ab(tt, pt, ht, Lt) {
+       const {
+         capture: Rt = !1,
+         passive: At = !0
+       } = null != Lt ? Lt : {};
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L25-L28` → after: `L2471-L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2471-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/323.js#L2471-L2624) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/323.js#L25-L28)

```diff
-     var le = je(44284);
-     const Me = "postprocessVertexShader",
-       ae = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     le.d.ShadersStore[Me] || (le.d.ShadersStore[Me] = ae);
+     var Jb = class tt {
+         constructor(tt) {
+           if (this.bytes = tt, 16 !== tt.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(pt, ht, Lt, Rt) {
+           if (!Number.isInteger(pt) || !Number.isInteger(ht) || !Number.isInteger(Lt) || !Number.isInteger(Rt) || 0 > pt || 0 > ht || 0 > Lt || 0 > Rt || pt > 0xffffffffffff || ht > 4095 || Lt > 1073741823 || Rt > 4294967295) throw new RangeError("invalid field value");
+           const At = new Uint8Array(16);
+           return At[0] = pt / Math.pow(2, 40), At[1] = pt / Math.pow(2, 32), At[2] = pt / Math.pow(2, 24), At[3] = pt / Math.pow(2, 16), At[4] = pt / 256, At[5] = pt, At[6] = 112 | ht >>> 8, At[7] = ht, At[8] = 128 | Lt >>> 24, At[9] = Lt >>> 16, At[10] = Lt >>> 8, At[11] = Lt, A … [truncated]
+         }
+         toString() {
+           let tt = "";
+           for (let pt = 0; this.bytes.length > pt; pt++) tt = tt + (this.bytes[pt] >>> 4).toString(16) + (15 & this.bytes[pt]).toString(16), 3 !== pt && 5 !== pt && 7 !== pt && 9 !== pt || (tt += "-");
+           if (36 !== tt.length) throw new Error("Invalid UUIDv7 was generated");
+           return tt
+         }
+         clone() {
+ ... (138 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L30-L31` → after: `L2626-L2847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2626-L2847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/323.js#L2626-L2847) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/323.js#L30-L31)

```diff
-       name: Me,
-       shader: ae
+         _is_supported() {
+           if (!lh(kU)) return kU;
+           let tt = !0;
+           if (Mh(Sp)) tt = !1;
+           else try {
+             const pt = "__mplssupport__";
+             mU._set(pt, "xyz"), '"xyz"' !== mU._get(pt) && (tt = !1), mU._remove(pt)
+           } catch (Rt) {
+             tt = !1
+           }
+           return tt || nb.error("localStorage unsupported; falling back to cookie store"), kU = tt, tt
+         },
+         _error(tt) {
+           nb.error("localStorage error: " + tt)
+         },
+         _get(tt) {
+ ... (206 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/324.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/324.js#L4-L12)

```diff
-   44487: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => ie,
-       g: () => Ke,
-       i: () => Ye,
-       m: () => Ae,
-       n: () => re,
-       p: () => ne,
-       q: () => oe
+   44650: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       playDocsSound: () => Gt
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L14-L46` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/324.js#L8-L12) · [Before (L14-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/324.js#L14-L46)

```diff
-     var le = je(42668),
-       Me = je(44495);
- 
-     function ae(ee, Qe, je, le) {
-       switch (Qe) {
-         case 5120: {
-           let Qe = ee.getInt8(je);
-           return le && (Qe = Math.max(Qe / 127, -1)), Qe
-         }
-         case 5121: {
-           let Qe = ee.getUint8(je);
-           return le && (Qe /= 255), Qe
-         }
-         case 5122: {
-           let Qe = ee.getInt16(je, !0);
-           return le && (Qe = Math.max(Qe / 32767, -1)), Qe
- ... (17 more removed lines; see GitHub link above)
+     var Lt = ht(7199),
+       Rt = ht(40308),
+       At = ht(1429),
+       bt = ht(40312);
+     const Ut = new Map;
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L49-L752` → after: `L15-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/324.js#L15-L32) · [Before (L49-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/324.js#L49-L752)

```diff
-       switch (Qe) {
-         case 5120:
-           le && (ae = Math.round(127 * ae)), ee.setInt8(je, ae);
-           break;
-         case 5121:
-           le && (ae = Math.round(255 * ae)), ee.setUint8(je, ae);
-           break;
-         case 5122:
-           le && (ae = Math.round(32767 * ae)), ee.setInt16(je, ae, !0);
-           break;
-         case 5123:
-           le && (ae = Math.round(65535 * ae)), ee.setUint16(je, ae, !0);
-           break;
-         case 5131:
-           ee.setUint16(je, (0, Me.k)(ae), !0);
-           break;
- ... (688 more removed lines; see GitHub link above)
+       let kt, mt = 0;
+       if (pt) kt = new Lt.Howl({
+         src: [`${At.clientSideServerUrls.staticUrl}/sounds/music/${tt}.mp3`],
+         html5: !0,
+         volume: ht
+       });
+       else {
+         const pt = (0, Rt.s)(tt);
+         mt = pt.ms / 1e3, kt = Ut.get(tt), kt || (kt = new Lt.Howl({
+           src: [...pt.src],
+           volume: 1
+         }), Ut.set(tt, kt))
+       }
+       const Tt = pt ? kt.play() : kt.play(bt.e);
+       kt.volume(ht, Tt), Gt > 0 && kt.seek(Gt, Tt);
+       const Ot = () => {
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L754-L770` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/324.js#L34-L36) · [Before (L754-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/324.js#L754-L770)

```diff
-       return le.__isSideEffectStub = !0, le
-     }
- 
-     function re(ee) {
-       return !!ee && !ee.__isSideEffectStub
-     }
- 
-     function oe(ee, Qe) {
-       return {
-         get() {},
-         set(ee) {
-           Object.defineProperty(this, Qe, {
-             value: ee,
-             writable: !0,
-             configurable: !0,
-             enumerable: !0
- ... (1 more removed lines; see GitHub link above)
+       let rt = !1;
+       const ft = tt => {
+           rt || (rt = !0, kt.off("play", Kt, Tt), kt.off("end", it, Tt), kt.off("loaderror", ot), kt.off("playerror", qt, Tt), pt && kt.unload(), et.onEnd(tt))
```

#### 5. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L772-L1177` → after: `L38-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L38-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/324.js#L38-L48) · [Before (L772-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/324.js#L772-L1177)

```diff
-         configurable: !0,
-         enumerable: !0
-       }
-     }
-   },
-   44295: (ee, Qe, je) => {
-     function le() {
-       return "undefined" !== typeof window
-     }
- 
-     function Me() {
-       return "undefined" !== typeof navigator
-     }
- 
-     function ae() {
-       return "undefined" !== typeof document
- ... (390 more removed lines; see GitHub link above)
+         Kt = () => {
+           et.onPlay(Ot())
+         },
+         it = () => {
+           ft(!1)
+         },
+         qt = (pt, ht) => {
+           console.error(`Could not play docs sound ${tt}`, ht), ft(!0)
+         },
+         ot = (ht, Lt) => {
+           pt || Ut.get(tt) !== kt || (Ut.delete(tt), kt.unload()), qt(ht, Lt)
```

#### 6. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1179-L1207` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/324.js#L50-L52) · [Before (L1179-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/324.js#L1179-L1207)

```diff
-         return {
-           match: !0,
-           type: Qe[0].replace("data:", "").replace(";base64,", "")
-         }
-       };
- 
-     function Le(ee) {
-       return (0, Ye.b)(ee.split(",")[1])
-     }
-     const Te = ee => (0, Ye.d)(ee.split(",")[1]);
-     let Ue;
-     const qe = (ee, Qe, je, le, Me, ae, Re, ne, Ye, re) => {
-       Ue = {
-         DecodeBase64UrlToBinary: ee,
-         DecodeBase64UrlToString: Qe,
-         DefaultRetryStrategy: je.DefaultRetryStrategy,
- ... (13 more removed lines; see GitHub link above)
+       return kt.on("play", Kt, Tt), kt.once("end", it, Tt), kt.once("loaderror", ot), kt.once("playerror", qt, Tt), {
+         pause: () => {
+           kt.pause(Tt)
```

#### 7. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1209-L1214` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/324.js#L54-L55) · [Before (L1209-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/324.js#L1209-L1214)

```diff
-         set: function(ee) {
-           je.DefaultRetryStrategy = ee
-         }
-       }), Object.defineProperty(Ue, "BaseUrl", {
-         get: function() {
-           return je.BaseUrl
+         resume: () => {
+           kt.play(Tt)
```

#### 8. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1216-L1221` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/324.js#L57-L60) · [Before (L1216-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/324.js#L1216-L1221)

```diff
-         set: function(ee) {
-           je.BaseUrl = ee
-         }
-       }), Object.defineProperty(Ue, "PreprocessUrl", {
-         get: function() {
-           return je.PreprocessUrl
+         seek: tt => {
+           const pt = Ot(),
+             ht = Math.max(tt, 0);
+           kt.seek(pt > 0 ? Math.min(ht, pt) : ht, Tt)
```

#### 9. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1223-L1228` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/324.js#L62-L64) · [Before (L1223-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/324.js#L1223-L1228)

```diff
-         set: function(ee) {
-           je.PreprocessUrl = ee
-         }
-       }), Object.defineProperty(Ue, "CorsBehavior", {
-         get: function() {
-           return je.CorsBehavior
+         EY: () => {
+           const tt = kt.seek(Tt);
+           return "number" === typeof tt ? Math.max(0, tt) : 0
```

#### 10. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L1230-L1416` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/324.js#L66-L71) · [Before (L1230-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/324.js#L1230-L1416)

```diff
-         set: function(ee) {
-           je.CorsBehavior = ee
-         }
-       })
-     };
-     let Je = !1;
- 
-     function We() {
-       Je || (Je = !0, qe(Le, Te, pe, Be, te, Ge, Se, he, Fe, ce), oe.c.loadFile = Ge, oe.c.loadImage = Se, Ke.n.loadFile = Ge)
-     }
-   },
-   44495: (ee, Qe, je) => {
-     je.d(Qe, {
-       d: () => ne,
-       g: () => ae,
-       k: () => Re
- ... (171 more removed lines; see GitHub link above)
+         getDuration: Ot,
+         setVolume: tt => {
+           kt.volume(tt, Tt)
+         },
+         stop: () => {
+           rt || (kt.stop(Tt), ft(!1))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (108 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4-L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4-L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4-L2655) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L4)

```diff
-   44529: (ee, Qe, je) => {
+   45044: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Kt,
+       g: () => ot
+     });
+     var Lt = ht(44827),
+       Rt = ht(44835),
+       At = ht(44943),
+       bt = ht(41258),
+       Ut = ht(41225),
+       Gt = ht(45047),
+       et = ht(42964),
+       kt = ht(41278),
+       mt = ht(44716),
+       Tt = ht(42300),
+       Ot = ht(41955),
+ ... (2636 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L8-L9` → after: `L2659-L3733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R2659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L2659-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L2659-L3733) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L8-L9)

```diff
-     var le = je(42668),
-       Me = je(40959);
+     var Lt, Rt, At = ht(41225);
+     ! function(tt) {
+       tt[tt.LOCAL = 0] = "LOCAL", tt[tt.WORLD = 1] = "WORLD", tt[tt.BONE = 2] = "BONE"
+     }(Lt || (Lt = {}));
+     class bt {}
+     bt.X = new At.s(1, 0, 0), bt.Y = new At.s(0, 1, 0), bt.Z = new At.s(0, 0, 1),
+       function(tt) {
+         tt[tt.X = 0] = "X", tt[tt.Y = 1] = "Y", tt[tt.Z = 2] = "Z"
+       }(Rt || (Rt = {}))
+   },
+   44818: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Gt,
+       f: () => et
+     });
+     var Lt = ht(41225);
+ ... (1059 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L11-L22` → after: `L3735-L4265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R3735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L3735-L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L3735-L4265) · [Before (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L11-L22)

```diff
-       static Instantiate(ee) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[ee]) return this.RegisteredExternalClasses[ee];
-         const Qe = (0, Me.c)(ee);
-         if (Qe) return Qe;
-         le.d.Warn(ee + " not found, you may have missed an import.");
-         const je = ee.split(".");
-         let ae = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let le = 0, Me = je.length; le < Me; le++) ae = ae[je[le]];
-         return "function" !== typeof ae ? null : ae
-       }
-     }
-     ae.RegisteredExternalClasses = {}
+       get boundingBias() {
+         return this._boundingBias
+       }
+       set boundingBias(tt) {
+         this._boundingBias ? this._boundingBias.Jw(tt) : this._boundingBias = tt.clone(), this._updateBoundingInfo(!0, null)
+       }
+       static CreateGeometryForMesh(tt) {
+         const pt = new it(it.RandomId(), tt.bJ());
+         return pt.applyToMesh(tt), pt
+       }
+       get meshes() {
+         return this._meshes
+       }
+       constructor(tt, pt, ht) {
+         let Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+ ... (515 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L24` → after: `L4267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4267) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L24)

```diff
-   44334: (ee, Qe, je) => {
+   45308: (tt, pt, ht) => {
```

#### 5. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L26` → after: `L4269-L4566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4269-L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4269-L4566) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L26)

```diff
-       d: () => Me
+       c: () => mt,
+       g: () => rt
+     });
+     var Lt = ht(41225),
+       Rt = ht(42964),
+       At = ht(45280),
+       bt = ht(45242),
+       Ut = ht(42956),
+       Gt = ht(45285),
+       et = ht(44980),
+       kt = ht(41278);
+     class mt extends At.e {
+       constructor(tt, pt) {
+         super(tt, pt.bJ()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, pt.ULt(this), this._sourceMesh = pt, this._unIndexed = pt._unIndexed, this.position.Jw(pt.position), this.rotation.Jw(pt.rotation), this.sm.Jw(pt.sm), pt.rotationQuaternion && (this … [truncated]
+         for (const ht of pt.getAnimationRanges()) null != ht && this.createAnimationRange(ht.name, ht.from, ht.to);
+         if (this.infiniteDistance = pt.infiniteDistance, this.setPivotMatrix(pt.getPivotMatrix()), pt.skeleton || pt.morphTargetManager || !pt.hasBoundingInfo) this.refreshBoundingInfo(!0, !0);
+ ... (282 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L28` → after: `L4568-L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4568-L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4568-L4591) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L28)

```diff
-     var le = je(44295);
+     var Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it = ht(41258),
+       qt = ht(44928),
+       ot = ht(44872),
+       It = ht(42956),
+       Qt = ht(44863),
+       Yt = ht(45249),
+       Bt = ht(45044),
+       Dt = ht(41225),
+       Mt = ht(41329),
+       Ct = ht(45047),
+       jt = ht(44980),
+       lt = ht(45254),
+       Xt = ht(45261),
+       st = ht(45280),
+       dt = ht(45129),
+       Wt = ht(45120),
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L30-L31` → after: `L4593-L4727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4593-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4593-L4727) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L30-L31)

```diff
-       static get Now() {
-         return (0, le.j)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
+       constructor(tt, pt) {
+         this.distanceOrScreenCoverage = tt, this.mesh = pt
+       }
+     }
+     class wt {}
+     class xt {
+       constructor() {
+         this.batchCache = new Vt(this), this.batchCacheReplacementModeInFrozenMode = new Vt(this), this.instancesBufferSize = 2048
+       }
+     }
+     class Ht {
+       constructor() {
+         this.renderPasses = {}
+       }
+     }
+     class Vt {
+ ... (119 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L33-L106` → after: `L4729-L4736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4729-L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4729-L4736) · [Before (L33-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L33-L106)

```diff
-     }
-   },
-   44362: (ee, Qe, je) => {
-     function le(ee) {
-       let Qe = 1;
-       do {
-         Qe *= 2
-       } while (Qe < ee);
-       return Qe === ee
-     }
- 
-     function Me(ee, Qe, je) {
-       return ee * (1 - je) + Qe * je
-     }
- 
-     function ae(ee) {
- ... (58 more removed lines; see GitHub link above)
+       get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
+         return this._instanceDataStorage.previousManualUpdate
+       }
+       set manualUpdateOfPreviousWorldMatrixInstancedBuffer(tt) {
+         this._instanceDataStorage.previousManualUpdate = tt
+       }
+       get forceWorldMatrixInstancedBufferUpdate() {
+         return this._instanceDataStorage.forceMatrixUpdates
```

#### 9. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L108-L109` → after: `L4738-L4739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4738-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4738-L4739) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L108-L109)

```diff
-       static set BaseUrl(ee) {
-         ie.f.BaseUrl = ee
+       set forceWorldMatrixInstancedBufferUpdate(tt) {
+         this._instanceDataStorage.forceMatrixUpdates = tt
```

#### 10. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L111-L112` → after: `L4741-L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4741-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4741-L4807) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L111-L112)

```diff
-       static get CleanUrl() {
-         return ie.f.CleanUrl
+       _copySource(tt, pt) {
+         let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const Rt = this.bJ();
+         if (tt._geometry && tt._geometry.applyToMesh(this), It.b.DeepCopy(tt, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "Vkt", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
+           const pt = tt._ranges;
+           for (const tt in pt) Object.prototype.hasOwnProperty.call(pt, tt) && pt[tt] && this.createAnimationRange(tt, pt[tt].from, pt[tt].to)
+         }
+         if (tt.metadata && tt.metadata.clone ? this.metadata = tt.metadata.clone() : this.metadata = tt.metadata, this._internalMetadata = tt._internalMetadata, this.meshBlendingTag = tt.meshBlendingTag, Qt.d && Qt.d.HasTags(tt) && Qt.d.AddTagsTo(this, Qt.d.GetTags(tt, !0)), this … [truncated]
+           const Rt = tt.getDescendants(!0);
+           for (let tt = 0; tt < Rt.length; tt++) {
+             const At = Rt[tt];
+             At._isMesh ? (Et.parent = this, Et.doNotCloneChildren = pt, Et.clonePhysicsImpostor = ht, Et.cloneThinInstances = Lt, At.clone(this.name + "." + At.name, Et)) : At.clone && At.clone(this.name + "." + At.name, this)
+           }
+         }
+         if (tt.morphTargetManager && (this.morphTargetManager = tt.morphTargetManager), (0, Zt.c)(Rt.getPhysicsEngine)) {
+ ... (51 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L114-L115` → after: `L4809-L4810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4809-L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4809-L4810) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L114-L115)

```diff
-       static set CleanUrl(ee) {
-         ie.f.CleanUrl = ee
+       get _isMesh() {
+         return !0
```

#### 12. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L117-L118` → after: `L4812-L4822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4812-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4812-L4822) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L117-L118)

```diff
-       static IsAbsoluteUrl(ee) {
-         return 0 === ee.indexOf("//") || -1 !== ee.indexOf("://") && (-1 !== ee.indexOf(".") && (-1 !== ee.indexOf("/") && (!(ee.indexOf(":") > ee.indexOf("/")) && (ee.indexOf("://") < ee.indexOf(".") || (0 === ee.indexOf("data:") || 0 === ee.indexOf("blob:"))))))
+       toString(tt) {
+         let pt = super.toString(tt);
+         if (pt += ", n vertices: " + this.getTotalVertices(), pt += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
+           for (let ht = 0; ht < this.animations.length; ht++) pt += ", animation[0]: " + this.animations[ht].toString(tt);
+         if (tt)
+           if (this._geometry) {
+             const tt = this.UUt(),
+               ht = this.getVerticesData(jt.l.PositionKind);
+             ht && tt && (pt += ", flat shading: " + (ht.length / 3 === tt.length ? "YES" : "NO"))
+           } else pt += ", flat shading: UNKNOWN";
+         return pt
```

#### 13. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L120-L121` → after: `L4824-L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4824-L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4824-L4826) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L120-L121)

```diff
-       static set ScriptBaseUrl(ee) {
-         ie.f.ScriptBaseUrl = ee
+       _unBindEffect() {
+         super._unBindEffect();
+         for (const tt of this.instances) tt._unBindEffect()
```

#### 14. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L123-L124` → after: `L4828-L4829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4828-L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4828-L4829) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L123-L124)

```diff
-       static get ScriptBaseUrl() {
-         return ie.f.ScriptBaseUrl
+       get hasLODLevels() {
+         return this._internalMeshDataInfo._LODLevels.length > 0
```

#### 15. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L126-L127` → after: `L4831-L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4831-L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4831-L4832) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L126-L127)

```diff
-       static set CDNBaseUrl(ee) {
-         le.ScriptBaseUrl = ee, le.AssetBaseUrl = ee
+       getLODLevels() {
+         return this._internalMeshDataInfo._LODLevels
```

#### 16. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L129-L130` → after: `L4834-L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4834-L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4834-L4836) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L129-L130)

```diff
-       static set ScriptPreprocessUrl(ee) {
-         ie.f.ScriptPreprocessUrl = ee
+       _sortLODLevels() {
+         const tt = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
+         this._internalMeshDataInfo._LODLevels.sort(((pt, ht) => pt.distanceOrScreenCoverage < ht.distanceOrScreenCoverage ? tt : pt.distanceOrScreenCoverage > ht.distanceOrScreenCoverage ? -tt : 0))
```

#### 17. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L132-L133` → after: `L4838-L4841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4838-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4838-L4841) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L132-L133)

```diff
-       static get ScriptPreprocessUrl() {
-         return ie.f.ScriptPreprocessUrl
+       addLODLevel(tt, pt) {
+         if (pt && pt._masterMesh) return nt.c.Warn("You cannot use a mesh as LOD level twice"), this;
+         const ht = new Nt(tt, pt);
+         return this._internalMeshDataInfo._LODLevels.push(ht), pt && (pt._masterMesh = this), this._sortLODLevels(), this
```

#### 18. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L135-L136` → after: `L4843-L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4843-L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4843-L4849) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L135-L136)

```diff
-       static get DefaultRetryStrategy() {
-         return ie.f.DefaultRetryStrategy
+       getLODLevelAtDistance(tt) {
+         const pt = this._internalMeshDataInfo;
+         for (let ht = 0; ht < pt._LODLevels.length; ht++) {
+           const Lt = pt._LODLevels[ht];
+           if (Lt.distanceOrScreenCoverage === tt) return Lt.mesh
+         }
+         return null
```

#### 19. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L138-L139` → after: `L4851-L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4851-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4851-L4854) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L138-L139)

```diff
-       static set DefaultRetryStrategy(ee) {
-         ie.f.DefaultRetryStrategy = ee
+       removeLODLevel(tt) {
+         const pt = this._internalMeshDataInfo;
+         for (let ht = 0; ht < pt._LODLevels.length; ht++) pt._LODLevels[ht].mesh === tt && (pt._LODLevels.splice(ht, 1), tt && (tt._masterMesh = null));
+         return this._sortLODLevels(), this
```

#### 20. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L141-L142` → after: `L4856-L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4856-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4856-L4880) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L141-L142)

```diff
-       static get CorsBehavior() {
-         return ie.f.CorsBehavior
+       getLOD(tt, pt) {
+         const ht = this._internalMeshDataInfo;
+         if (!ht._LODLevels || 0 === ht._LODLevels.length) return this;
+         const Lt = pt || this.I6().Dkt,
+           Rt = tt.mode === Bt.c.ORTHOGRAPHIC_CAMERA ? tt.minZ : Lt.centerWorld.subtract(tt.globalPosition).length();
+         let At = Rt,
+           bt = 1;
+         if (ht._useLODScreenCoverage) {
+           const pt = tt.screenArea;
+           let ht = Lt.radiusWorld * tt.minZ / Rt;
+           ht = ht * ht * Math.PI, At = ht / pt, bt = -1
+         }
+         if (bt * ht._LODLevels[ht._LODLevels.length - 1].distanceOrScreenCoverage > bt * At) return this.onLODLevelSelection && this.onLODLevelSelection(At, this, this), this;
+         for (let Ut = 0; Ut < ht._LODLevels.length; Ut++) {
+           const tt = ht._LODLevels[Ut];
+           if (bt * tt.distanceOrScreenCoverage < bt * At) {
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L144-L145` → after: `L4882-L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4882-L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4882-L4883) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L144-L145)

```diff
-       static set CorsBehavior(ee) {
-         ie.f.CorsBehavior = ee
+       get geometry() {
+         return this._geometry
```

#### 22. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L147-L148` → after: `L4885-L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4885-L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4885-L4886) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L147-L148)

```diff
-       static get UseFallbackTexture() {
-         return Ke.b.UseFallbackTexture
+       getTotalVertices() {
+         return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
```

#### 23. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L150-L151` → after: `L4888-L4891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4888-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4888-L4891) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L150-L151)

```diff
-       static set UseFallbackTexture(ee) {
-         Ke.b.UseFallbackTexture = ee
+       getVerticesData(tt, pt, ht, Lt) {
+         if (!this._geometry) return null;
+         let Rt = Lt ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[tt]?.getFloatData(this.instances.length + 1, ht || pt && 1 !== this._geometry.meshes.length);
+         return Rt || (Rt = this._geometry.getVerticesData(tt, pt, ht)), Rt
```

#### 24. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L153-L154` → after: `L4893-L4894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4893-L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4893-L4894) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L153-L154)

```diff
-       static get RegisteredExternalClasses() {
-         return we.b.RegisteredExternalClasses
+       copyVerticesData(tt, pt) {
+         this._geometry && this._geometry.copyVerticesData(tt, pt)
```

#### 25. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L156-L157` → after: `L4896-L4897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4896-L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4896-L4897) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L156-L157)

```diff
-       static set RegisteredExternalClasses(ee) {
-         we.b.RegisteredExternalClasses = ee
+       getVertexBuffer(tt, pt) {
+         return this._geometry ? (pt ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[tt]) ?? this._geometry.getVertexBuffer(tt) : null
```

#### 26. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L159-L160` → after: `L4899-L4900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4899-L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4899-L4900) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L159-L160)

```diff
-       static get fallbackTexture() {
-         return Ke.b.FallbackTexture
+       isVerticesDataPresent(tt, pt) {
+         return this._geometry ? !pt && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[tt] || this._geometry.isVerticesDataPresent(tt) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(tt)
```

#### 27. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L162-L163` → after: `L4902-L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4902-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4902-L4908) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L162-L163)

```diff
-       static set fallbackTexture(ee) {
-         Ke.b.FallbackTexture = ee
+       isVertexBufferUpdatable(tt, pt) {
+         if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(tt);
+         if (!pt) {
+           const pt = this._userInstancedBuffersStorage?.vertexBuffers[tt];
+           if (pt) return pt.isUpdatable()
+         }
+         return this._geometry.isVertexBufferUpdatable(tt)
```

#### 28. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L165-L167` → after: `L4910-L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4910-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4910-L4920) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L165-L167)

```diff
-       static FetchToRef(ee, Qe, je, le, Me, ae) {
-         const Re = 4 * ((Math.abs(ee) * je % je | 0) + (Math.abs(Qe) * le % le | 0) * je);
-         ae.r = Me[Re] / 255, ae.g = Me[Re + 1] / 255, ae.b = Me[Re + 2] / 255, ae.a = Me[Re + 3] / 255
+       getVerticesDataKinds(tt) {
+         if (!this._geometry) {
+           const tt = [];
+           if (this._delayInfo)
+             for (const pt of this._delayInfo) tt.push(pt);
+           return tt
+         }
+         const pt = this._geometry.getVerticesDataKinds();
+         if (!tt && this._userInstancedBuffersStorage)
+           for (const ht in this._userInstancedBuffersStorage.vertexBuffers) - 1 === pt.indexOf(ht) && pt.push(ht);
+         return pt
```

#### 29. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L169-L170` → after: `L4922-L4923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4922-L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4922-L4923) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L169-L170)

```diff
-       static Mix(ee, Qe, je) {
-         return 0
+       getTotalIndices() {
+         return this._geometry ? this._geometry.getTotalIndices() : 0
```

#### 30. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L172-L173` → after: `L4925-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4925-L4926) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L172-L173)

```diff
-       static Instantiate(ee) {
-         return we.b.Instantiate(ee)
+       UUt(tt, pt) {
+         return this._geometry ? this._geometry.UUt(tt, pt) : []
```

#### 31. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L175-L176` → after: `L4928-L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4928-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4928-L4929) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L175-L176)

```diff
-       static SetImmediate(ee) {
-         Ae.e.SetImmediate(ee)
+       get isBlocked() {
+         return null !== this._masterMesh && void 0 !== this._masterMesh
```

#### 32. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L178` → after: `L4931-L4971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4931-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4931-L4971) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L178)

```diff
-       static IsExponentOfTwo(ee) {
+       isReady() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (2 === this.delayLoadState) return !1;
+         if (!super.isReady(tt)) return !1;
+         if (!this.FX || 0 === this.FX.length) return !0;
+         if (!tt) return !0;
+         const ht = this.Vr(),
+           Lt = this.bJ(),
+           Rt = pt || ht.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
+         this.computeWorldMatrix();
+         const At = this.material || Lt.defaultMaterial;
+         if (At)
+           if (At._storeEffectOnSubMeshes)
+             for (const Ut of this.FX) {
+               const tt = Ut.Jr();
+ ... (25 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L181-L182` → after: `L4974-L4975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4974-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4974-L4975) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L181-L182)

```diff
-       static FloatRound(ee) {
-         return Math.fround(ee)
+       get areNormalsFrozen() {
+         return this._internalMeshDataInfo._areNormalsFrozen
```

#### 34. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L184-L186` → after: `L4977-L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4977-L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4977-L4978) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L184-L186)

```diff
-       static GetFilename(ee) {
-         const Qe = ee.lastIndexOf("/");
-         return Qe < 0 ? ee : ee.substring(Qe + 1)
+       tf() {
+         return this._internalMeshDataInfo._areNormalsFrozen = !0, this
```

#### 35. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L188-L191` → after: `L4980-L4990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4980-L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4980-L4990) · [Before (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L188-L191)

```diff
-       static GetFolderPath(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const je = ee.lastIndexOf("/");
-         return je < 0 ? Qe ? ee : "" : ee.substring(0, je + 1)
+       unfreezeNormals() {
+         return this._internalMeshDataInfo._areNormalsFrozen = !1, this
+       }
+       set overridenInstanceCount(tt) {
+         this._instanceDataStorage.overridenInstanceCount = tt
+       }
+       _getInstanceDataStorage() {
+         if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
+         const tt = this._instanceDataStorage.engine.currentRenderPassId;
+         let pt = this._instanceDataStorage.renderPasses[tt];
+         return pt || (pt = new xt, this._instanceDataStorage.renderPasses[tt] = pt), pt
```

#### 36. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L193-L194` → after: `L4992-L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4992-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4992-L4995) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L193-L194)

```diff
-       static ToDegrees(ee) {
-         return 180 * ee / Math.PI
+       _preActivate() {
+         const tt = this._internalMeshDataInfo,
+           pt = this.bJ().getRenderId();
+         return tt._preActivateId === pt || (tt._preActivateId = pt, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
```

#### 37. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L196-L197` → after: `L4997-L4999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4997-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L4997-L4999) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L196-L197)

```diff
-       static ToRadians(ee) {
-         return ee * Math.PI / 180
+       _preActivateForIntermediateRendering(tt) {
+         const pt = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
+         return pt.visibleInstances && (pt.visibleInstances.intermediateDefaultRenderId = tt), this
```

#### 38. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L199-L203` → after: `L5001-L5007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5001-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5001-L5007) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L199-L203)

```diff
-       static SmoothAngleChange(ee, Qe) {
-         let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
-         const le = this.ToRadians(ee),
-           Me = this.ToRadians(Qe);
-         return this.ToDegrees(Math.atan2((1 - je) * Math.sin(Me) + je * Math.sin(le), (1 - je) * Math.cos(Me) + je * Math.cos(le)))
+       _registerInstanceForRenderId(tt, pt) {
+         const ht = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
+         return ht.visibleInstances || (ht.visibleInstances = {
+           defaultRenderId: pt,
+           selfDefaultRenderId: this._renderId,
+           intermediateDefaultRenderId: -1
+         }), ht.visibleInstances[pt] || (void 0 === ht.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete ht.visibleInstances[ht.previousRenderId], ht.previousRenderId = pt, ht.visibleInstances[pt] = new Arra … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L205-L206` → after: `L5009-L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5009-L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5009-L5010) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L205-L206)

```diff
-       static MakeArray(ee, Qe) {
-         return !0 === Qe || void 0 !== ee && null != ee ? Array.isArray(ee) ? ee : [ee] : null
+       _afterComputeWorldMatrix() {
+         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.Sr || this.thinInstanceRefreshBoundingInfo(!1))
```

#### 40. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L208-L209` → after: `L5012-L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5012-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5012-L5048) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L208-L209)

```diff
-       static GetPointerPrefix(ee) {
-         return (0, ae.j)() && !window.PointerEvent ? "mouse" : "pointer"
+       _postActivate() {
+         this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
+       }
+       refreshBoundingInfo() {
+         let tt, pt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           ht = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.hasBoundingInfo && this.I6().isLocked) return this;
+         tt = "object" === typeof pt ? pt : {
+           applySkeleton: pt,
+           applyMorph: ht
+         };
+         const Lt = this.geometry ? this.geometry.boundingBias : null;
+         return this._refreshBoundingInfo(this._getData(tt, null, jt.l.PositionKind), Lt), this
+       }
+       _createGlobalSubMesh(tt) {
+         const pt = this.getTotalVertices();
+ ... (21 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L211-L212` → after: `L5050-L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5050-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5050-L5058) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L211-L212)

```diff
-       static SetCorsBehavior(ee, Qe) {
-         (0, ie.y)(ee, Qe)
+       subdivide(tt) {
+         if (tt < 1) return;
+         const pt = this.getTotalIndices();
+         let ht = pt / tt | 0,
+           Lt = 0;
+         for (; ht % 3 !== 0;) ht++;
+         this.releaseSubMeshes();
+         for (let Rt = 0; Rt < tt && !(Lt >= pt); Rt++) dt.d.CreateFromIndices(0, Lt, Lt + ht >= pt ? pt - Lt : ht, this, void 0, !1), Lt += ht;
+         this.refreshBoundingInfo(), this.synchronizeInstances()
```

#### 42. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L214-L215` → after: `L5060-L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5060-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5060-L5070) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L214-L215)

```diff
-       static SetReferrerPolicyBehavior(ee, Qe) {
-         Qe.referrerPolicy = ee
+       setVerticesData(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Lt = arguments.length > 3 ? arguments[3] : void 0;
+         if (this._geometry) this._geometry.setVerticesData(tt, pt, ht, Lt);
+         else {
+           const Lt = new lt.b;
+           Lt.set(pt, tt);
+           const Rt = this.bJ();
+           new Xt.c(Xt.c.RandomId(), Rt, Lt, ht, this)
+         }
+         return this
```

#### 43. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L217-L218` → after: `L5072-L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5072-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5072-L5073) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L217-L218)

```diff
-       static get PreprocessUrl() {
-         return ie.f.PreprocessUrl
+       removeVerticesData(tt) {
+         this._geometry && this._geometry.removeVerticesData(tt)
```

#### 44. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L220-L221` → after: `L5075-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5075-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5075-L5078) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L220-L221)

```diff
-       static set PreprocessUrl(ee) {
-         ie.f.PreprocessUrl = ee
+       markVerticesDataAsUpdatable(tt) {
+         let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const ht = this.getVertexBuffer(tt);
+         ht && ht.isUpdatable() !== pt && this.setVerticesData(tt, this.getVerticesData(tt), pt)
```

#### 45. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L223-L224` → after: `L5080-L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5080-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5080-L5083) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L223-L224)

```diff
-       static LoadImage(ee, Qe, je, le, Me, ae) {
-         return (0, ie.p)(ee, Qe, je, le, Me, ae)
+       setVerticesBuffer(tt) {
+         let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         return this._geometry || (this._geometry = Xt.c.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(tt, ht, pt), this
```

#### 46. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L226-L227` → after: `L5085-L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5085-L5086) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L226-L227)

```diff
-       static LoadFile(ee, Qe, je, le, Me, ae) {
-         return (0, ie.o)(ee, Qe, je, le, Me, ae)
+       updateVerticesData(tt, pt, ht, Lt) {
+         return this._geometry ? (Lt ? (this.makeGeometryUnique(), this.updateVerticesData(tt, pt, ht, !1)) : this._geometry.updateVerticesData(tt, pt, ht), this) : this
```

#### 47. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L229` → after: `L5088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5088) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L229)

```diff
-       static async LoadFileAsync(ee) {
+       updateMeshPositions(tt) {
```

#### 48. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L231-L237` → after: `L5090-L5098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5090-L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5090-L5098) · [Before (L231-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L231-L237)

```diff
-         return await new Promise(((je, le) => {
-           (0, ie.o)(ee, (ee => {
-             je(ee)
-           }), void 0, void 0, Qe, ((ee, Qe) => {
-             le(Qe)
-           }))
-         }))
+         const ht = this.getVerticesData(jt.l.PositionKind);
+         if (!ht) return this;
+         if (tt(ht), this.updateVerticesData(jt.l.PositionKind, ht, !1, !1), pt) {
+           const tt = this.UUt(),
+             pt = this.getVerticesData(jt.l.NormalKind);
+           if (!pt) return this;
+           lt.b.ComputeNormals(ht, tt, pt), this.updateVerticesData(jt.l.NormalKind, pt, !1, !1)
+         }
+         return this
```

#### 49. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L239-L243` → after: `L5100-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5100-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5100-L5121) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L239-L243)

```diff
-       static GetAssetUrl(ee) {
-         if (!ee) return "";
-         if (le.AssetBaseUrl && ee.startsWith(le._DefaultAssetsUrl)) {
-           const Qe = le.AssetBaseUrl.endsWith("/") ? le.AssetBaseUrl.slice(0, -1) : le.AssetBaseUrl;
-           return ee.replace(le._DefaultAssetsUrl, Qe)
+       makeGeometryUnique() {
+         if (!this._geometry) return this;
+         if (1 === this._geometry.meshes.length) return this;
+         const tt = this._geometry,
+           pt = this._geometry.copy(Xt.c.RandomId());
+         return tt.releaseForMesh(this, !0), pt.applyToMesh(this), this
+       }
+       setIndexBuffer(tt, pt, ht) {
+         let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           Rt = this._geometry;
+         Rt || (Rt = new Xt.c(Xt.c.RandomId(), this.bJ(), void 0, void 0, this)), Rt.setIndexBuffer(tt, pt, ht, Lt)
+       }
+       setIndices(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+ ... (6 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L245` → after: `L5123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5123) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L245)

```diff
-         return ee
+         return this
```

#### 51. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L247-L279` → after: `L5125-L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5125-L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5125-L5538) · [Before (L247-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L247-L279)

```diff
-       static GetBabylonScriptURL(ee, Qe) {
-         if (!ee) return "";
-         if (ee.startsWith(le._DefaultCdnUrl))
-           if (le.ScriptBaseUrl) {
-             const Qe = le.ScriptBaseUrl.endsWith("/") ? le.ScriptBaseUrl.slice(0, -1) : le.ScriptBaseUrl;
-             ee = ee.replace(le._DefaultCdnUrl, Qe)
-           } else if (le._CdnVersion) {
-           const Qe = `${le._DefaultCdnUrl}/v${le._CdnVersion}`;
-           ee.startsWith(Qe) || (ee = ee.replace(le._DefaultCdnUrl, Qe))
-         }
-         return ee = le.ScriptPreprocessUrl(ee), Qe && !le.IsAbsoluteUrl(ee) && (ee = le.GetAbsoluteUrl(ee)), ee
-       }
-       static LoadBabylonScript(ee, Qe, je, Me) {
-         ee = le.GetBabylonScriptURL(ee), le.LoadScript(ee, Qe, je)
-       }
-       static async LoadBabylonScriptAsync(ee) {
- ... (17 more removed lines; see GitHub link above)
+       updateIndices(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         return this._geometry ? (this._geometry.updateIndices(tt, pt, ht), this) : this
+       }
+       toLeftHanded() {
+         return this._geometry ? (this._geometry.toLeftHanded(), this) : this
+       }
+       _bind(tt, pt, ht) {
+         let Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         if (!this._geometry) return this;
+         const Rt = this.bJ().Vr();
+         let At;
+         if (this._unIndexed)
+           if (this._getRenderingFillMode(ht) === Wt.b.WireFrameFillMode) At = tt._getLinesIndexBuffer(this.UUt(), Rt);
+           else At = null;
+         else switch (this._getRenderingFillMode(ht)) {
+ ... (398 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L282-L284` → after: `L5541-L5548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5541-L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5541-L5548) · [Before (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L282-L284)

```diff
-       static _LoadScriptWeb(ee, Qe, je, le) {
-         let Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if ("function" === typeof importScripts) {
+       _checkDelayState() {
+         const tt = this.bJ();
+         return this._geometry ? this._geometry.load(tt) : 4 === this.delayLoadState && (this.delayLoadState = 2, this._queueLoad(tt)), this
+       }
+       _queueLoad(tt) {
+         tt.addPendingData(this);
+         const pt = -1 !== this.delayLoadingFile.indexOf(".babylonbinarymeshdata");
+         return (async () => {
```

#### 53. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L286` → after: `L5550-L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5550-L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5550-L5553) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L286)

```diff
-             importScripts(ee), Qe && Qe()
+             const ht = await tt._loadDelayedFileAsync(this.delayLoadingFile, pt, !0);
+             ht instanceof ArrayBuffer ? this._delayLoadingFunction(ht, this) : this._delayLoadingFunction(JSON.parse(ht), this);
+             for (const tt of this.instances) tt.refreshBoundingInfo(), tt._syncSubMeshes();
+             this.delayLoadState = 1, tt.removePendingData(this)
```

#### 54. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L288` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5555) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L288)

```diff
-             je?.(`Unable to load script '${ee}' in worker`, Ye)
+             tt.removePendingData(this), tt.mF || nt.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${ht}`)
```

#### 55. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L290` → after: `L5557-L5590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5557-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5557-L5590) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L290)

```diff
-           return
+         })(), this
+       }
+       isInFrustum(tt) {
+         return 2 !== this.delayLoadState && (!!super.isInFrustum(tt) && (this._checkDelayState(), !0))
+       }
+       setMaterialById(tt) {
+         const pt = this.bJ().materials;
+         let ht;
+         for (ht = pt.length - 1; ht > -1; ht--)
+           if (pt[ht].id === tt) return this.material = pt[ht], this;
+         const Lt = this.bJ().multiMaterials;
+         for (ht = Lt.length - 1; ht > -1; ht--)
+           if (Lt[ht].id === tt) return this.material = Lt[ht], this;
+         return this
+       }
+       getAnimatables() {
+ ... (18 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L292-L299` → after: `L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5592) · [Before (L292-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L292-L299)

```diff
-         if (!(0, ae.j)()) return void je?.(`Cannot load script '${ee}' outside of a window or a worker`);
-         const Re = document.getElementsByTagName("head")[0],
-           ne = document.createElement("script");
-         Me ? (ne.setAttribute("type", "module"), ne.innerText = ee) : (ne.setAttribute("type", "text/javascript"), ne.setAttribute("src", ee)), le && (ne.id = le), ne.onload = () => {
-           Qe && Qe()
-         }, ne.onerror = Qe => {
-           je && je(`Unable to load script '${ee}'`, Qe)
-         }, Re.appendChild(ne)
+         return tt.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.FX = pt, this
```

#### 57. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L301-L308` → after: `L5594-L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5594-L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5594-L5754) · [Before (L301-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L301-L308)

```diff
-       static async LoadScriptAsync(ee, Qe) {
-         return await new Promise(((je, le) => {
-           this.LoadScript(ee, (() => {
-             je()
-           }), ((ee, Qe) => {
-             le(Qe || new Error(ee))
-           }), Qe)
-         }))
+       bakeCurrentTransformIntoVertices() {
+         let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] && this.makeGeometryUnique(), this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)), this.resetLocalMatrix(tt), this
+       }
+       get _positions() {
+         return this._internalAbstractMeshDataInfo._positions || this._geometry && this._geometry._positions || null
+       }
+       _resetPointsArrayCache() {
+         return this._geometry && this._geometry._resetPointsArrayCache(), this
+       }
+       _generatePointsArray() {
+         return !!this._geometry && this._geometry._generatePointsArray()
+       }
+       clone() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+ ... (145 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L310-L314` → after: `L5756-L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5756-L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5756-L5943) · [Before (L310-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L310-L314)

```diff
-       static ReadFileAsDataURL(ee, Qe, je) {
-         const le = new FileReader,
-           ae = {
-             onCompleteObservable: new Me.e,
-             abort: () => le.abort()
+       increaseVertices() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         const pt = lt.b.ExtractFromMesh(this),
+           ht = pt.indices && !Array.isArray(pt.indices) && Array.from ? Array.from(pt.indices) : pt.indices,
+           Lt = pt.positions && !Array.isArray(pt.positions) && Array.from ? Array.from(pt.positions) : pt.positions,
+           Rt = pt.uvs && !Array.isArray(pt.uvs) && Array.from ? Array.from(pt.uvs) : pt.uvs,
+           At = pt.normals && !Array.isArray(pt.normals) && Array.from ? Array.from(pt.normals) : pt.normals;
+         if (ht && Lt) {
+           pt.indices = ht, pt.positions = Lt, Rt && (pt.uvs = Rt), At && (pt.normals = At);
+           const bt = tt + 1,
+             Ut = [];
+           for (let tt = 0; tt < bt + 1; tt++) Ut[tt] = [];
+           let Gt, et;
+           const kt = new Dt.s(0, 0, 0),
+             mt = new Dt.s(0, 0, 0),
+             Tt = new Dt.p(0, 0),
+ ... (172 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L316-L320` → after: `L5945-L6012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L5945-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L5945-L6012) · [Before (L316-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L316-L320)

```diff
-         return le.onloadend = () => {
-           ae.onCompleteObservable.notifyObservers(ae)
-         }, le.onload = ee => {
-           Qe(ee.target.result)
-         }, le.onprogress = je, le.readAsDataURL(ee), ae
+           for (const tt in this._userThinInstanceBuffersStorage.data) pt.data[tt] = Array.from(this._userThinInstanceBuffersStorage.data[tt]), pt.sizes[tt] = this._userThinInstanceBuffersStorage.sizes[tt], pt.strides[tt] = this._userThinInstanceBuffersStorage.strides[tt];
+           tt.thinInstances.userThinInstance = pt
+         }
+         return Ft.d.AppendSerializedAnimations(this, tt), tt.CK = this.serializeAnimationRanges(), tt.layerMask = this.layerMask, tt.alphaIndex = this.alphaIndex, tt.hasVertexAlpha = this.hasVertexAlpha, tt.overlayAlpha = this.overlayAlpha, tt.overlayColor = this.overlayColor.bUt … [truncated]
+       }
+       _syncGeometryWithMorphTargetManager() {
+         if (!this.geometry) return;
+         this._markSubMeshesAsAttributesDirty();
+         const tt = this._internalAbstractMeshDataInfo._morphTargetManager;
+         if (tt && tt.vertexCount) {
+           if (tt.vertexCount !== this.getTotalVertices()) return nt.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
+           if (tt.isUsingTextureForTargets) return;
+           for (let pt = 0; pt < tt.numInfluencers; pt++) {
+             const ht = tt.getActiveTarget(pt),
+               Lt = ht.getPositions();
+             if (!Lt) return void nt.c.Error("Invalid morph target. Target must have positions.");
+ ... (52 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L322-L323` → after: `L6014-L6021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6014-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6014-L6021) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L322-L323)

```diff
-       static ReadFile(ee, Qe, je, le, Me) {
-         return (0, ie.q)(ee, Qe, je, le, Me)
+       setPositionsForCPUSkinning() {
+         const tt = this._internalMeshDataInfo;
+         if (!tt._sourcePositions) {
+           const pt = this.getVerticesData(jt.l.PositionKind);
+           if (!pt) return tt._sourcePositions;
+           tt._sourcePositions = new Float32Array(pt), this.isVertexBufferUpdatable(jt.l.PositionKind) || this.setVerticesData(jt.l.PositionKind, pt, !0)
+         }
+         return tt._sourcePositions
```

#### 61. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L325-L327` → after: `L6023-L6030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6023-L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6023-L6030) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L325-L327)

```diff
-       static FileAsURL(ee) {
-         const Qe = new Blob([ee]);
-         return window.URL.createObjectURL(Qe)
+       setNormalsForCPUSkinning() {
+         const tt = this._internalMeshDataInfo;
+         if (!tt._sourceNormals) {
+           const pt = this.getVerticesData(jt.l.NormalKind);
+           if (!pt) return tt._sourceNormals;
+           tt._sourceNormals = new Float32Array(pt), this.isVertexBufferUpdatable(jt.l.NormalKind) || this.setVerticesData(jt.l.NormalKind, pt, !0)
+         }
+         return tt._sourceNormals
```

#### 62. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L329-L331` → after: `L6032-L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6032-L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6032-L6071) · [Before (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L329-L331)

```diff
-       static Format(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-         return ee.toFixed(Qe)
+       applySkeleton(tt) {
+         if (!this.geometry) return this;
+         if (this.geometry._softwareSkinningFrameId == this.bJ().getFrameId()) return this;
+         if (this.geometry._softwareSkinningFrameId = this.bJ().getFrameId(), !this.isVerticesDataPresent(jt.l.PositionKind)) return this;
+         if (!this.isVerticesDataPresent(jt.l.MatricesIndicesKind)) return this;
+         if (!this.isVerticesDataPresent(jt.l.MatricesWeightsKind)) return this;
+         const pt = this.isVerticesDataPresent(jt.l.NormalKind),
+           ht = this._internalMeshDataInfo;
+         if (!ht._sourcePositions) {
+           const tt = this.FX.slice();
+           this.setPositionsForCPUSkinning(), this.FX = tt
+         }
+         pt && !ht._sourceNormals && this.setNormalsForCPUSkinning();
+         let Lt = this.getVerticesData(jt.l.PositionKind);
+         if (!Lt) return this;
+         Lt instanceof Float32Array || (Lt = new Float32Array(Lt));
+ ... (24 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L333-L334` → after: `L6073-L6086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6073-L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6073-L6086) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L333-L334)

```diff
-       static DeepCopy(ee, Qe, je, le) {
-         ne.c.DeepCopy(ee, Qe, je, le)
+       static MinMax(tt) {
+         let pt = null,
+           ht = null;
+         for (const Lt of tt) {
+           const tt = Lt.I6().boundingBox;
+           pt && ht ? (pt.minimizeInPlace(tt.minimumWorld), ht.maximizeInPlace(tt.maximumWorld)) : (pt = tt.minimumWorld.clone(), ht = tt.maximumWorld.clone())
+         }
+         return pt && ht ? {
+           min: pt,
+           max: ht
+         } : {
+           min: Dt.s.Zero(),
+           max: Dt.s.Zero()
+         }
```

#### 64. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L336-L339` → after: `L6088-L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6088-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6088-L6090) · [Before (L336-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L336-L339)

```diff
-       static IsEmpty(ee) {
-         for (const Qe in ee)
-           if (Object.prototype.hasOwnProperty.call(ee, Qe)) return !1;
-         return !0
+       static Center(tt) {
+         const pt = tt instanceof Array ? St.MinMax(tt) : tt;
+         return Dt.s.Center(pt.min, pt.max)
```

#### 65. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L341-L342` → after: `L6092-L6127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6092-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6092-L6127) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L341-L342)

```diff
-       static RegisterTopRootEvents(ee, Qe) {
-         for (let le = 0; le < Qe.length; le++) {
+       static MergeMeshes(tt) {
+         let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           ht = arguments.length > 2 ? arguments[2] : void 0,
+           Lt = arguments.length > 3 ? arguments[3] : void 0,
+           Rt = arguments.length > 4 ? arguments[4] : void 0,
+           At = arguments.length > 5 ? arguments[5] : void 0;
+         return (0, Yt.p)(St._MergeMeshesCoroutine(tt, pt, ht, Lt, Rt, At, !1))
+       }
+       static async MergeMeshesAsync(tt) {
+         let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           ht = arguments.length > 2 ? arguments[2] : void 0,
+           Lt = arguments.length > 3 ? arguments[3] : void 0,
+           Rt = arguments.length > 4 ? arguments[4] : void 0,
+           At = arguments.length > 5 ? arguments[5] : void 0;
+         return await (0, Yt.l)(St._MergeMeshesCoroutine(tt, pt, ht, Lt, Rt, At, !0), (0, Yt.d)())
+       }
+ ... (20 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L344-L347` → after: `L6129-L6196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6129-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6129-L6196) · [Before (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L344-L347)

```diff
-           ee.addEventListener(Me.name, Me.handler, !1);
-           try {
-             window.parent && window.parent.addEventListener(Me.name, Me.handler, !1)
-           } catch (je) {}
+           if (ht.qJ) return nt.c.Warn("Cannot merge instance meshes."), null;
+           if (Tt !== ht.sideOrientation) return nt.c.Warn("Cannot merge meshes with different sideOrientation values."), null;
+           if (At || bt) {
+             const tt = mt.reduce(((tt, pt) => Math.max(tt, pt.start + pt.count)), 0);
+             if (bt)
+               if (ht.material) {
+                 const pt = ht.material;
+                 if (pt instanceof Pt.c) {
+                   for (let tt = 0; tt < pt.QLt.length; tt++) et.indexOf(pt.QLt[tt]) < 0 && et.push(pt.QLt[tt]);
+                   for (let Lt = 0; Lt < ht.FX.length; Lt++) kt.push(et.indexOf(pt.QLt[ht.FX[Lt].materialIndex])), mt.push({
+                     start: tt + ht.FX[Lt].indexStart,
+                     count: ht.FX[Lt].indexCount
+                   })
+                 } else {
+                   et.indexOf(pt) < 0 && et.push(pt);
+                   for (let Lt = 0; Lt < ht.FX.length; Lt++) kt.push(et.indexOf(pt)), mt.push({
+ ... (52 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L350-L356` → after: `L6206-L6216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6206-L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6206-L6216) · [Before (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L350-L356)

```diff
-       static UnregisterTopRootEvents(ee, Qe) {
-         for (let le = 0; le < Qe.length; le++) {
-           const Me = Qe[le];
-           ee.removeEventListener(Me.name, Me.handler);
-           try {
-             ee.parent && ee.parent.removeEventListener(Me.name, Me.handler)
-           } catch (je) {}
+       ULt(tt) {
+         tt._indexInSourceMeshInstanceArray = this.instances.length, this.instances.push(tt)
+       }
+       eLt(tt) {
+         const pt = tt._indexInSourceMeshInstanceArray;
+         if (-1 != pt) {
+           if (pt !== this.instances.length - 1) {
+             const tt = this.instances[this.instances.length - 1];
+             this.instances[pt] = tt, tt._indexInSourceMeshInstanceArray = pt
+           }
+           tt._indexInSourceMeshInstanceArray = -1, this.instances.pop()
```

#### 68. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L359-L360` → after: `L6219-L6220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6219-L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6219-L6220) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L359-L360)

```diff
-       static async DumpFramebuffer(ee, Qe, je, le) {
-         throw (0, re.m)("DumpTools")
+       _shouldConvertRHS() {
+         return this._scene.useRightHandedSystem && this.sideOrientation === Wt.b.CounterClockWiseSideOrientation
```

#### 69. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L362-L363` → after: `L6222-L6224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6222-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6222-L6224) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L362-L363)

```diff
-       static DumpData(ee, Qe, je, le) {
-         throw (0, re.m)("DumpTools")
+       _getRenderingFillMode(tt) {
+         const pt = this.bJ();
+         return pt.forcePointsCloud ? Wt.b.PointFillMode : pt.forceWireframe ? Wt.b.WireFrameFillMode : this.overrideRenderingFillMode ?? tt
```

#### 70. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L365-L366` → after: `L6226-L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6226-L6227) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L365-L366)

```diff
-       static async DumpDataAsync(ee, Qe, je) {
-         throw (0, re.m)("DumpTools")
+       setMaterialByID(tt) {
+         return this.setMaterialById(tt)
```

#### 71. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L368-L369` → after: `L6229-L6230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6229-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6229-L6230) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L368-L369)

```diff
-       static _IsOffScreenCanvas(ee) {
-         return void 0 !== ee.convertToBlob
+       static CreateRibbon(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 72. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L371-L387` → after: `L6232-L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6232-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6232-L6233) · [Before (L371-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L371-L387)

```diff
-       static ToBlob(ee, Qe) {
-         let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           Me = arguments.length > 3 ? arguments[3] : void 0;
-         le._IsOffScreenCanvas(ee) || ee.toBlob || (ee.toBlob = function(ee, Qe, je) {
-           setTimeout((() => {
-             const le = atob(this.toDataURL(Qe, je).split(",")[1]),
-               Me = le.length,
-               ae = new Uint8Array(Me);
-             for (let ee = 0; ee < Me; ee++) ae[ee] = le.charCodeAt(ee);
-             ee(new Blob([ae]))
-           }))
-         }), le._IsOffScreenCanvas(ee) ? ee.convertToBlob({
-           type: je,
-           quality: Me
-         }).then((ee => Qe(ee))) : ee.toBlob((function(ee) {
-           Qe(ee)
- ... (1 more removed lines; see GitHub link above)
+       static CreateDisc(tt, pt, ht, Lt, Rt, At) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 73. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L389-L404` → after: `L6235-L6236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6235-L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6235-L6236) · [Before (L389-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L389-L404)

```diff
-       static DownloadBlob(ee, Qe) {
-         if ("download" in document.createElement("a")) {
-           if (!Qe) {
-             const ee = new Date;
-             Qe = "screenshot_" + ((ee.getFullYear() + "-" + (ee.getMonth() + 1)).slice(2) + "-" + ee.getDate() + "_" + ee.getHours() + "-" + ("0" + ee.getMinutes()).slice(-2)) + ".png"
-           }
-           le.Download(ee, Qe)
-         } else if (ee && "undefined" !== typeof URL) {
-           const Qe = URL.createObjectURL(ee),
-             je = window.open("");
-           if (!je) return;
-           const le = je.document.createElement("img");
-           le.onload = function() {
-             URL.revokeObjectURL(Qe)
-           }, le.src = Qe, je.document.body.appendChild(le)
-         }
+       static CreateBox(tt, pt, ht, Lt, Rt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 74. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L406-L427` → after: `L6238-L6239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6238-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6238-L6239) · [Before (L406-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L406-L427)

```diff
-       static EncodeScreenshotCanvasData(ee, Qe) {
-         let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           Me = arguments.length > 3 ? arguments[3] : void 0,
-           ae = arguments.length > 4 ? arguments[4] : void 0;
-         if ("string" !== typeof Me && Qe) {
-           if (Qe) {
-             if (le._IsOffScreenCanvas(ee)) return void ee.convertToBlob({
-               type: je,
-               quality: ae
-             }).then((ee => {
-               const je = new FileReader;
-               je.readAsDataURL(ee), je.onloadend = () => {
-                 const ee = je.result;
-                 Qe(ee)
-               }
-             }));
- ... (6 more removed lines; see GitHub link above)
+       static CreateSphere(tt, pt, ht, Lt, Rt, At) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 75. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L429-L435` → after: `L6241-L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6241-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6241-L6242) · [Before (L429-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L429-L435)

```diff
-       static Download(ee, Qe) {
-         if ("undefined" === typeof URL) return;
-         const je = window.URL.createObjectURL(ee),
-           le = document.createElement("a");
-         document.body.appendChild(le), le.style.display = "none", le.href = je, le.download = Qe, le.addEventListener("click", (() => {
-           le.parentElement && le.parentElement.removeChild(le)
-         })), le.click(), window.URL.revokeObjectURL(je)
+       static CreateHemisphere(tt, pt, ht, Lt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 76. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L437-L438` → after: `L6244-L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6244-L6245) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L437-L438)

```diff
-       static BackCompatCameraNoPreventDefault(ee) {
-         return "boolean" === typeof ee[0] ? ee[0] : "boolean" === typeof ee[1] && ee[1]
+       static CreateCylinder(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 77. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L440-L441` → after: `L6247-L6248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6247-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6247-L6248) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L440-L441)

```diff
-       static CreateScreenshot(ee, Qe, je, le) {
-         throw (0, re.m)("ScreenshotTools")
+       static CreateTorus(tt, pt, ht, Lt, Rt, At, bt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 78. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L443-L444` → after: `L6250-L6251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6250-L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6250-L6251) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L443-L444)

```diff
-       static async CreateScreenshotAsync(ee, Qe, je) {
-         throw (0, re.m)("ScreenshotTools")
+       static CreateTorusKnot(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 79. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L446-L447` → after: `L6253-L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6253-L6254) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L446-L447)

```diff
-       static CreateScreenshotUsingRenderTarget(ee, Qe, je, le) {
-         throw (0, re.m)("ScreenshotTools")
+       static CreateLines(tt, pt, ht, Lt, Rt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 80. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L449-L450` → after: `L6256-L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6256-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6256-L6257) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L449-L450)

```diff
-       static async CreateScreenshotUsingRenderTargetAsync(ee, Qe, je) {
-         throw (0, re.m)("ScreenshotTools")
+       static CreateDashedLines(tt, pt, ht, Lt, Rt, At, bt, Ut) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 81. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L452-L453` → after: `L6259-L6260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6259-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6259-L6260) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L452-L453)

```diff
-       static RandomId() {
-         return (0, fe.d)()
+       static CreatePolygon(tt, pt, ht, Lt, Rt, At, bt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 82. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L455-L456` → after: `L6262-L6263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6262-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6262-L6263) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L455-L456)

```diff
-       static IsBase64(ee) {
-         return (0, ie.l)(ee)
+       static ExtrudePolygon(tt, pt, ht, Lt, Rt, At, bt, Ut) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 83. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L458-L459` → after: `L6265-L6266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6265-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6265-L6266) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L458-L459)

```diff
-       static DecodeBase64(ee) {
-         return (0, ie.b)(ee)
+       static ExtrudeShape(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 84. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L461-L462` → after: `L6268-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6268-L6269) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L461-L462)

```diff
-       static get errorsCount() {
-         return Re.d.errorsCount
+       static ExtrudeShapeCustom(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 85. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L464-L465` → after: `L6271-L6272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6271-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6271-L6272) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L464-L465)

```diff
-       static Log(ee) {
-         Re.d.Log(ee)
+       static CreateLathe(tt, pt, ht, Lt, Rt, At, bt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 86. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L467-L468` → after: `L6274-L6275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6274-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6274-L6275) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L467-L468)

```diff
-       static Warn(ee) {
-         Re.d.Warn(ee)
+       static CreatePlane(tt, pt, ht, Lt, Rt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 87. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L470-L471` → after: `L6277-L6278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6277-L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6277-L6278) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L470-L471)

```diff
-       static Error(ee) {
-         Re.d.Error(ee)
+       static CreateGround(tt, pt, ht, Lt, Rt, At) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 88. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L473-L474` → after: `L6280-L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6280-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6280-L6281) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L473-L474)

```diff
-       static get LogCache() {
-         return Re.d.LogCache
+       static CreateTiledGround(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 89. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L476-L477` → after: `L6283-L6284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6283-L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6283-L6284) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L476-L477)

```diff
-       static ClearLogCache() {
-         Re.d.ClearLogCache()
+       static CreateGroundFromHeightMap(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 90. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L479-L480` → after: `L6286-L6287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6286-L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6286-L6287) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L479-L480)

```diff
-       static set LogLevels(ee) {
-         Re.d.LogLevels = ee
+       static CreateTube(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 91. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L482-L483` → after: `L6289-L6290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6289-L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6289-L6290) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L482-L483)

```diff
-       static set PerformanceLogLevel(ee) {
-         (ee & le.PerformanceUserMarkLogLevel) !== le.PerformanceUserMarkLogLevel ? (ee & le.PerformanceConsoleLogLevel) !== le.PerformanceConsoleLogLevel ? (le.StartPerformanceCounter = le._StartPerformanceCounterDisabled, le.EndPerformanceCounter = le._EndPerformanceCounterDisab … [truncated]
+       static CreatePolyhedron(tt, pt, ht) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 92. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L485-L493` → after: `L6292-L6293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6292-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6292-L6293) · [Before (L485-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L485-L493)

```diff
-       static _StartPerformanceCounterDisabled(ee, Qe) {}
-       static _EndPerformanceCounterDisabled(ee, Qe) {}
-       static _StartUserMark(ee) {
-         let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!le._Performance) {
-           if (!(0, ae.j)()) return;
-           le._Performance = window.performance
-         }
-         Qe && le._Performance.mark && le._Performance.mark(ee + "-Begin")
+       static CreateIcoSphere(tt, pt, ht) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 93. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L495-L496` → after: `L6295-L6296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6295-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6295-L6296) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L495-L496)

```diff
-       static _EndUserMark(ee) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && le._Performance.mark && (le._Performance.mark(ee + "-End"), le._Performance.measure(ee, ee + "-Begin", ee + "-End"))
+       static CreateDecal(tt, pt, ht, Lt, Rt, At) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 94. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L498-L500` → after: `L6298-L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6298-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6298-L6299) · [Before (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L498-L500)

```diff
-       static _StartPerformanceConsole(ee) {
-         let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         Qe && (le._StartUserMark(ee, Qe), console.time && console.time(ee))
+       static CreateCapsule(tt, pt, ht) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 95. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L502-L504` → after: `L6301-L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6301-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6301-L6302) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L502-L504)

```diff
-       static _EndPerformanceConsole(ee) {
-         let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         Qe && (le._EndUserMark(ee, Qe), console.timeEnd(ee))
+       static ExtendToGoldberg(tt) {
+         throw new Error("Import MeshBuilder to populate this function")
```

#### 96. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L506-L511` → after: `L6304-L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6304-L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6304-L6394) · [Before (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L506-L511)

```diff
-       static _StartMarkNative(ee) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
-           if (le._NativePerformanceCounterHandles.has(ee)) le.Warn(`Performance counter with name ${ee} is already started.`);
-           else {
-             const Qe = _native.startPerformanceCounter(ee);
-             le._NativePerformanceCounterHandles.set(ee, Qe)
+     }
+     St.FRONTSIDE = lt.b.FRONTSIDE, St.BACKSIDE = lt.b.BACKSIDE, St.DOUBLESIDE = lt.b.DOUBLESIDE, St.DEFAULTSIDE = lt.b.DEFAULTSIDE, St.NO_CAP = 0, St.CAP_START = 1, St.CAP_END = 2, St.CAP_ALL = 3, St.NO_FLIP = 0, St.FLIP_TILE = 1, St.ROTATE_TILE = 2, St.FLIP_ROW = 3, St.ROTATE_RO … [truncated]
+       throw (0, Zt.k)("GroundMesh")
+     }, St._GoldbergMeshParser = (tt, pt) => {
+       throw (0, Zt.k)("GoldbergMesh")
+     }, St._LinesMeshParser = (tt, pt) => {
+       throw (0, Zt.k)("LinesMesh")
+     }, St._GreasedLineMeshParser = (tt, pt) => {
+       throw (0, Zt.k)("GreasedLineMesh")
+     }, St._GreasedLineRibbonMeshParser = (tt, pt) => {
+       throw (0, Zt.k)("GreasedLineRibbonMesh")
+     }, St._TrailMeshParser = (tt, pt) => {
+       throw (0, Zt.k)("TrailMesh")
+     }, St._GaussianSplattingMeshParser = (tt, pt) => {
+       throw (0, Zt.k)("GaussianSplattingMesh")
+     }, St._GaussianSplattingPartProxyMeshParser = (tt, pt) => {
+ ... (75 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L519-L529` → after: `L6397-L6418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6397-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6397-L6418) · [Before (L519-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L519-L529)

```diff
-       }
-       static get Now() {
-         return Ye.d.Now
-       }
-       static GetClassName(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           je = null;
-         if (!Qe && ee.getClassName) je = ee.getClassName();
-         else {
-           if (ee instanceof Object) {
-             je = (Qe ? ee : Object.getPrototypeOf(ee)).constructor.__bjsclassName__
+         applyToMesh(tt, pt) {
+           return this._applyTo(tt, pt, !1), this
+         }
+         applyToGeometry(tt, pt) {
+           return this._applyTo(tt, pt, !1), this
+         }
+         updateMesh(tt) {
+           return this._update(tt), this
+         }
+         updateGeometry(tt) {
+           return this._update(tt), this
+         }* _applyToCoroutine(tt) {
+           let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             ht = arguments.length > 2 ? arguments[2] : void 0;
+           if (this.positions && (tt.setVerticesData(At.l.PositionKind, this.positions, pt), ht && (yield)), this.normals && (tt.setVerticesData(At.l.NormalKind, this.normals, pt), ht && (yield)), this.tangents && (tt.setVerticesData(At.l.TangentKind, this.tangents, pt), ht && (yi … [truncated]
+             const Lt = this.positions && this.colors.length === this.positions.length ? 3 : 4;
+ ... (6 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L531` → after: `L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6420) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L531)

```diff
-           je || (je = typeof ee)
+           return this
```

#### 99. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L533-L548` → after: `L6422-L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6422-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6422-L6451) · [Before (L533-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L533-L548)

```diff
-         return je
-       }
-       static First(ee, Qe) {
-         for (const je of ee)
-           if (Qe(je)) return je;
-         return null
-       }
-       static getFullClassName(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           je = null,
-           le = null;
-         if (!Qe && ee.getClassName) je = ee.getClassName();
-         else {
-           if (ee instanceof Object) {
-             const Me = Qe ? ee : Object.getPrototypeOf(ee);
-             je = Me.constructor.__bjsclassName__, le = Me.constructor.__bjsmoduleName__
+         _update(tt, pt, ht) {
+           return this.positions && tt.updateVerticesData(At.l.PositionKind, this.positions, pt, ht), this.normals && tt.updateVerticesData(At.l.NormalKind, this.normals, pt, ht), this.tangents && tt.updateVerticesData(At.l.TangentKind, this.tangents, pt, ht), this.uvs && tt.updat … [truncated]
+         }
+         static _TransformVector3Coordinates(tt, pt) {
+           let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+             Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length;
+           const At = Rt.n.ar[0],
+             bt = Rt.n.ar[1];
+           for (let Ut = ht; Ut < ht + Lt; Ut += 3) Rt.s.FromArrayToRef(tt, Ut, At), Rt.s.TransformCoordinatesToRef(At, pt, bt), tt[Ut] = bt.x, tt[Ut + 1] = bt.y, tt[Ut + 2] = bt.z
+         }
+         static _TransformVector3Normals(tt, pt) {
+           let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+             Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length;
+           const At = Rt.n.ar[0],
+             bt = Rt.n.ar[1];
+           for (let Ut = ht; Ut < ht + Lt; Ut += 3) Rt.s.FromArrayToRef(tt, Ut, At), Rt.s.TransformNormalToRef(At, pt, bt), tt[Ut] = bt.x, tt[Ut + 1] = bt.y, tt[Ut + 2] = bt.z
+ ... (14 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L552-L563` → after: `L6454-L6878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6454-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6454-L6878) · [Before (L552-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L552-L563)

```diff
-         return je ? (null != le ? le + "." : "") + je : null
-       }
-       static async DelayAsync(ee) {
-         await new Promise((Qe => {
-           setTimeout((() => {
-             Qe()
-           }), ee)
-         }))
-       }
-       static IsSafari() {
-         return !!(0, ae.h)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
-       }
+         transform(pt) {
+           const ht = pt.determinant() < 0;
+           return this.positions && tt._TransformVector3Coordinates(this.positions, pt), this.normals && tt._TransformVector3Normals(this.normals, pt), this.tangents && tt._TransformVector4Normals(this.tangents, pt), ht && this.indices && tt._FlipFaces(this.indices), this
+         }
+         splitBasedOnMaterialID() {
+           if (!this.materialInfos || this.materialInfos.length < 2) return [this];
+           const pt = [];
+           for (const ht of this.materialInfos) {
+             const Lt = new tt;
+             if (this.positions && (Lt.positions = this.positions.slice(3 * ht.verticesStart, 3 * (ht.verticesCount + ht.verticesStart))), this.normals && (Lt.normals = this.normals.slice(3 * ht.verticesStart, 3 * (ht.verticesCount + ht.verticesStart))), this.tangents && (Lt.tange … [truncated]
+               Lt.indices = [];
+               for (let tt = ht.indexStart; tt < ht.indexStart + ht.indexCount; tt++) Lt.indices.push(this.indices[tt] - ht.verticesStart)
+             }
+             const Rt = new Ot;
+             Rt.indexStart = 0, Rt.indexCount = Lt.indices ? Lt.indices.length : 0, Rt.materialIndex = ht.materialIndex, Rt.verticesStart = 0, Rt.verticesCount = (Lt.positions ? Lt.positions.length : 0) / 3, Lt.materialInfos = [Rt], pt.push(Lt)
+           }
+ ... (409 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L566-L568` → after: `L6881-L6887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6881-L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6881-L6887) · [Before (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L566-L568)

```diff
-     function me(ee, Qe) {
-       return je => {
-         je.__bjsclassName__ = ee, je.__bjsmoduleName__ = null != Qe ? Qe : null
+     function kt(tt, pt, ht, Lt) {
+       ht.Eht(Number.POSITIVE_INFINITY), Lt.Eht(Number.NEGATIVE_INFINITY);
+       for (let Rt = 0; Rt < 3 * pt; Rt += 3) {
+         const pt = tt[Rt],
+           At = tt[Rt + 1],
+           bt = tt[Rt + 2];
+         pt < ht.x && (ht.x = pt), At < ht.y && (ht.y = At), bt < ht.z && (ht.z = bt), pt > Lt.x && (Lt.x = pt), At > Lt.y && (Lt.y = At), bt > Lt.z && (Lt.z = bt)
```

#### 102. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L571-L580` → after: `L6890-L6965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6890-L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6890-L6965) · [Before (L571-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L571-L580)

```diff
-     le = Pe, Pe.AssetBaseUrl = "", Pe.UseCustomRequestHeaders = !1, Pe.CustomRequestHeaders = oe.b.CustomRequestHeaders, Pe.GetDOMTextContent = ae.b, Pe._DefaultCdnUrl = "https://cdn.babylonjs.com", Pe._CdnVersion = "9.28.0", Pe._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
-       const Qe = document.createElement("a");
-       return Qe.href = ee, Qe.href
-     } : "function" === typeof URL && "object" === typeof location ? ee => new URL(ee, location.origin).href : () => {
-       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
-     }, Pe.NoneLogLevel = Re.d.NoneLogLevel, Pe.MessageLogLevel = Re.d.MessageLogLevel, Pe.WarningLogLevel = Re.d.WarningLogLevel, Pe.ErrorLogLevel = Re.d.ErrorLogLevel, Pe.AllLogLevel = Re.d.AllLogLevel, Pe.IsWindowObjectExist = ae.j, Pe.PerformanceNoneLogLevel = 0, Pe.Performanc … [truncated]
-     class pe {
-       constructor(ee, Qe, je) {
-         let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.iterations = ee, this.index = le - 1, this._done = !1, this._fn = Qe, this._successCallback = je
+ 
+     function mt(tt, pt, ht) {
+       ht && (tt.x -= tt.x * ht.x + ht.y, tt.y -= tt.y * ht.x + ht.y, tt.z -= tt.z * ht.x + ht.y, pt.x += pt.x * ht.x + ht.y, pt.y += pt.y * ht.x + ht.y, pt.z += pt.z * ht.x + ht.y)
+     }
+ 
+     function Tt(tt, pt, ht, Rt, At) {
+       const bt = Lt.n.ar[7],
+         Ut = Lt.n.ar[8];
+       for (let Gt = 0; Gt < 2; ++Gt)
+         for (let et = 0; et < 2; ++et)
+           for (let kt = 0; kt < 2; ++kt) bt.set(Gt ? pt.x : tt.x, et ? pt.y : tt.y, kt ? pt.z : tt.z), Lt.s.TransformCoordinatesToRef(bt, ht, Ut), Rt.minimizeInPlace(Ut), At.maximizeInPlace(Ut)
+     }
+ 
+     function Ot(tt, pt, ht, Rt, At) {
+       const bt = Lt.n.ar[7];
+       for (let Ut = 0; Ut < 3 * pt; Ut += 3) Lt.s.TransformCoordinatesFromFloatsToRef(tt[Ut], tt[Ut + 1], tt[Ut + 2], ht, bt), Rt.minimizeInPlace(bt), At.maximizeInPlace(bt)
+ ... (60 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L582-L583` → after: `L6967-L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6967-L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6967-L6972) · [Before (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L582-L583)

```diff
-       executeNext() {
-         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
+     }, bt.b.prototype.thinInstanceGetWorldMatrices = function() {
+       if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
+       const tt = this._thinInstanceDataStorage.matrixData;
+       if (!this._thinInstanceDataStorage.worldMatrices) {
+         this._thinInstanceDataStorage.worldMatrices = [];
+         for (let pt = 0; pt < this._thinInstanceDataStorage.instancesCount; ++pt) this._thinInstanceDataStorage.worldMatrices[pt] = Lt.c.FromArray(tt, 16 * pt)
```

#### 104. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L585-L586` → after: `L6974-L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6974-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L6974-L7027) · [Before (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L585-L586)

```diff
-       breakLoop() {
-         this._done = !0, this._successCallback()
+       return this._thinInstanceDataStorage.worldMatrices
+     }, bt.b.prototype.thinInstanceRefreshBoundingInfo = function() {
+       let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+         pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
+       const bt = this._thinInstanceDataStorage.boundingVectors;
+       if (tt || !this.rawBoundingInfo) {
+         if (bt.length = 0, Rt && function(tt, pt, ht) {
+             const Rt = tt._userThinInstanceBuffersStorage,
+               bt = Rt?.data[Gt],
+               rt = Rt?.strides[Gt];
+             if (!bt || !rt || rt < 4 || !et(tt)) return !1;
+             const ft = tt._thinInstanceDataStorage.matrixData;
+             if (!ft) return !1;
+ ... (38 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L588-L590` → after: `L7029-L7036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L7029-L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L7029-L7036) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L588-L590)

```diff
-       static Run(ee, Qe, je) {
-         const le = new pe(ee, Qe, je, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
-         return le.executeNext(), le
+       const rt = this.I6(),
+         ft = this._thinInstanceDataStorage.matrixData;
+       if (0 === bt.length)
+         for (let Lt = 0; Lt < rt.boundingBox.vectors.length; ++Lt) bt.push(rt.boundingBox.vectors[Lt].clone());
+       Lt.n.ar[0].Eht(Number.POSITIVE_INFINITY), Lt.n.ar[1].Eht(Number.NEGATIVE_INFINITY);
+       for (let At = 0; At < this._thinInstanceDataStorage.instancesCount; ++At) {
+         Lt.c.FromArrayToRef(ft, 16 * At, Lt.n.Matrix[0]);
+         for (let tt = 0; tt < bt.length; ++tt) Lt.s.TransformCoordinatesToRef(bt[tt], Lt.n.Matrix[0], Lt.n.ar[2]), Lt.n.ar[0].minimizeInPlace(Lt.n.ar[2]), Lt.n.ar[1].maximizeInPlace(Lt.n.ar[2])
```

#### 106. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L592-L601` → after: `L7038-L7477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R7038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L7038-L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L7038-L7477) · [Before (L592-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L592-L601)

```diff
-       static SyncAsyncForLoop(ee, Qe, je, le, Me) {
-         let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         return pe.Run(Math.ceil(ee / Qe), (le => {
-           Me && Me() ? le.breakLoop() : setTimeout((() => {
-             for (let ae = 0; ae < Qe; ++ae) {
-               const Re = le.index * Qe + ae;
-               if (Re >= ee) break;
-               if (je(Re), Me && Me()) {
-                 le.breakLoop();
-                 break
+       rt.reConstruct(Lt.n.ar[0], Lt.n.ar[1]), this._updateBoundingInfo()
+     }, bt.b.prototype._thinInstanceRecreateBuffer = function(tt) {
+       let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       "matrix" === tt ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, pt)) : "previousMatrix" === tt ? this._scene.needsPreviousWorldMatr … [truncated]
+     }, bt.b.prototype._thinInstanceUpdateBufferSize = function(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       tt === Ut.l.ColorKind && (tt = Ut.l.ColorInstanceKind);
+       const ht = "matrix" === tt;
+       if (!ht && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[tt])) return;
+       const Lt = ht ? 16 : this._userThinInstanceBuffersStorage.strides[tt],
+         Rt = ht ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[tt];
+       let At = ht ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[tt];
+       const bt = (this._thinInstanceDataStorage.instancesCount + pt) * Lt;
+       let Gt = Rt;
+       for (; Gt < bt;) Gt *= 2;
+       if (!At || Rt != Gt) {
+ ... (424 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L604-L606` → after: `L7480-L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R7480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L7480-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L7480-L7682) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L604-L606)

```diff
-             le.executeNext()
-           }), ae)
-         }), le)
+           }
+           this.sm.MLt(1, 1, 1), this.position.MLt(0, 0, 0), this.rotation.MLt(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = mt.g.Identity()), this._worldMatrix = mt.c.Identity()
+         }
+         _afterComputeWorldMatrix() {}
+         registerAfterWorldMatrixUpdate(tt) {
+           return this.onAfterWorldMatrixUpdateObservable.add(tt), this
+         }
+         unregisterAfterWorldMatrixUpdate(tt) {
+           return this.onAfterWorldMatrixUpdateObservable.removeCallback(tt), this
+         }
+         getPositionInCameraSpace() {
+           let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return tt || (tt = this.bJ().activeCamera), mt.s.TransformCoordinates(this.getAbsolutePosition(), tt.getViewMatrix())
+         }
+         getDistanceToCamera() {
+           let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+ ... (187 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L612` → after: `L7689-L7731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R7689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L7689-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/325.js#L7689-L7731) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/325.js#L612)

```diff
-       ce || (ce = !0, Pe.Mix = Ne.j, Pe.IsExponentOfTwo = Ne.i, Ke.b.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
+       it || (it = !0, ft.Parse = Kt)
+     }(Lt = ft.prototype).btt ?? (Lt.btt = (0, rt.j)("TransformNode", "btt")), (Rt = ft.prototype).applyImpulse ?? (Rt.applyImpulse = (0, rt.j)("TransformNode", "applyImpulse")), (At = ft.prototype).applyAngularImpulse ?? (At.applyAngularImpulse = (0, rt.j)("TransformNode", "apply … [truncated]
+   },
+   45249: (tt, pt, ht) => {
+     function Lt(tt, pt, ht) {
+       try {
+         const Lt = tt.next();
+         Lt.done ? pt(Lt) : Lt.value ? Lt.value.then((() => {
+           Lt.value = void 0, pt(Lt)
+         }), ht) : pt(Lt)
+       } catch (Lt) {
+         ht(Lt)
+       }
+     }
+ 
+     function Rt() {
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (114 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L4)

```diff
-   44871: (ee, Qe, je) => {
+   44980: (tt, pt, ht) => {
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L6-L12` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L6-L9) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L6-L12)

```diff
-       e: () => le
-     });
-     let le = !1
-   },
-   44410: (ee, Qe, je) => {
-     je.d(Qe, {
-       c: () => we
+       b: () => Ut,
+       e: () => ft,
+       i: () => et,
+       l: () => Gt
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L14-L20` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L11-L14) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L14-L20)

```diff
-     var le = je(44416),
-       Me = je(44419),
-       ae = je(40942),
-       Re = je(40916),
-       ne = je(40933),
-       Ye = je(41789),
-       re = je(44432);
+     var Lt = ht(44768),
+       Rt = ht(42964),
+       At = ht(44897),
+       bt = ht(44804);
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L22-L23` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L16-L17) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L22-L23)

```diff
-       get wrapU() {
-         return this._wrapU
+       get mF() {
+         return this._isDisposed
```

#### 5. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L25-L26` → after: `L19-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L19-L26) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L25-L26)

```diff
-       set wrapU(ee) {
-         this._wrapU = ee
+       constructor(tt, pt, ht) {
+         let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Ut = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           Gt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           et = arguments.length > 7 ? arguments[7] : void 0,
+           kt = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, bt.c)(), tt && tt.bJ ? this._engine = tt.bJ().Vr() : this._engine = tt, this._updatable = ht, this._instanced = Ut, this._divisor = et || 1, this._label = kt, pt instanceof Lt.d ? (this._data = null, this._buffer = pt) … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L28-L29` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L28-L33) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L28-L29)

```diff
-       get wrapV() {
-         return this._wrapV
+       createVertexBuffer(tt, pt, ht, Lt, Rt) {
+         let At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           bt = arguments.length > 6 ? arguments[6] : void 0;
+         const Ut = At ? pt : pt * Float32Array.BYTES_PER_ELEMENT,
+           et = Lt ? At ? Lt : Lt * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new Gt(this._engine, this, tt, this._updatable, !0, et, void 0 === Rt ? this._instanced : Rt, Ut, ht, void 0, void 0, !0, this._divisor || bt)
```

#### 7. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L31-L32` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L35-L36) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L31-L32)

```diff
-       set wrapV(ee) {
-         this._wrapV = ee
+       isUpdatable() {
+         return this._updatable
```

#### 8. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L34-L35` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L38-L39) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L34-L35)

```diff
-       get coordinatesMode() {
-         return 0
+       getData() {
+         return this._data
```

#### 9. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L37-L38` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L41-L42) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L37-L38)

```diff
-       get isCube() {
-         return !!this._texture && this._texture.isCube
+       getBuffer() {
+         return this._buffer
```

#### 10. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L40-L41` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L44-L45) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L40-L41)

```diff
-       set isCube(ee) {
-         this._texture && (this._texture.isCube = ee)
+       getStrideSize() {
+         return this.byteStride / Float32Array.BYTES_PER_ELEMENT
```

#### 11. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L43-L44` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L47-L49) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L43-L44)

```diff
-       get is3D() {
-         return !!this._texture && this._texture.is3D
+       create() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         !tt && this._buffer || (tt = tt || this._data, tt && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, tt), this._data = tt) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(tt, this._label), this._data = tt … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L46-L47` → after: `L51-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L51-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L51-L57) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L46-L47)

```diff
-       set is3D(ee) {
-         this._texture && (this._texture.is3D = ee)
+       _rebuild() {
+         if (this._data) this._buffer = null, this.create(this._data);
+         else {
+           if (!this._buffer) return;
+           if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
+           Rt.c.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L49-L50` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L59-L60) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L49-L50)

```diff
-       get is2DArray() {
-         return !!this._texture && this._texture.is2DArray
+       update(tt) {
+         this.create(tt)
```

#### 14. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L52-L53` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L62-L64) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L52-L53)

```diff
-       set is2DArray(ee) {
-         this._texture && (this._texture.is2DArray = ee)
+       updateDirectly(tt, pt, ht) {
+         let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, tt, Lt ? pt : pt * Float32Array.BYTES_PER_ELEMENT, ht ? ht * this.byteStride : void 0), this._data = 0 === pt && void 0 === ht ? tt : null)
```

#### 15. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L55-L56` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L66-L67) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L55-L56)

```diff
-       getClassName() {
-         return "ThinTexture"
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
```

#### 16. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L58-L59` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L69-L70) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L58-L59)

```diff
-       static _IsRenderTargetWrapper(ee) {
-         return void 0 !== ee?.shareDepth
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
```

#### 17. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L61-L62` → after: `L72-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L72-L75) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L61-L62)

```diff
-       constructor(ee) {
-         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = re.c.Zero(), this._cachedBaseSize = re.c.Zero(), this._initialSamplingMode = 2, this._texture = oe. … [truncated]
+     }
+     class Gt {
+       get mF() {
+         return this._isDisposed
```

#### 18. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L64-L65` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L77-L78) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L64-L65)

```diff
-       isReady() {
-         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
+       get instanceDivisor() {
+         return this._instanceDivisor
```

#### 19. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L67-L69` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L80-L82) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L67-L69)

```diff
-       delayLoad() {}
-       getInternalTexture() {
-         return this._texture
+       set instanceDivisor(tt) {
+         const pt = 0 != tt;
+         this._instanceDivisor = tt, pt !== this._instanced && (this._instanced = pt, this._computeHashCode())
```

#### 20. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L71-L74` → after: `L84-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L84-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L84-L119) · [Before (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L71-L74)

```diff
-       getSize() {
-         if (this._texture) {
-           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
-           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
+       get _maxVerticesCount() {
+         const tt = this.getData();
+         return tt ? Array.isArray(tt) ? tt.length / (this.byteStride / 4) - this.byteOffset / 4 : (tt.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(tt, pt, ht, Lt, Rt, bt, mt, Tt, Ot, rt) {
+         let ft, Kt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+           it = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
+           qt = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
+           ot = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
+         if (this._isDisposed = !1, this.engine = tt, "object" === typeof Lt && null !== Lt ? (ft = Lt.updatable ?? !1, Rt = Lt.postponeInternalCreation, bt = Lt.stride, mt = Lt.instanced, Tt = Lt.offset, Ot = Lt.size, rt = Lt.type, Kt = Lt.normalized ?? !1, it = Lt.useBytes ?? !1 … [truncated]
+           const tt = this.getData();
+           this.type = tt ? kt(tt) : Gt.FLOAT
+         } else this.type = rt;
+         const It = (0, At.p)(this.type);
+         it ? (this._size = Ot || (bt ? bt / It : et(ht)), this.byteStride = bt || this._buffer.byteStride || this._size * It, this.byteOffset = Tt || 0) : (this._size = Ot || bt || et(ht), this.byteStride = bt ? bt * It : this._buffer.byteStride || this._size * It, this.byteOffse … [truncated]
+       }
+ ... (20 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L78-L79` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L122-L123) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L78-L79)

```diff
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
+       _computeHashCode() {
+         this.hashCode = (Gt._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 22. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L81-L82` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L125-L126) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L81-L82)

```diff
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 23. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L84-L86` → after: `L128-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L128-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L128-L157) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L84-L86)

```diff
-       updateSamplingMode(ee) {
-         let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(ee, this._texture, this._texture.generateMipMaps && Qe)
+       getKind() {
+         return this._kind
+       }
+       isUpdatable() {
+         return this._buffer.isUpdatable()
+       }
+       getData() {
+         return this._buffer.getData()
+       }
+       getFloatData(tt, pt) {
+         const ht = this.getData();
+         return ht ? (0, At.m)(ht, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, tt, pt) : null
+       }
+       getBuffer() {
+         return this._buffer.getBuffer()
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L88-L89` → after: `L159-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L159-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L159-L170) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L88-L89)

```diff
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
+       getInstanceDivisor() {
+         return this._instanceDivisor
+       }
+       create(tt) {
+         this._buffer.create(tt), this._alignBuffer()
+       }
+       update(tt) {
+         this._buffer.update(tt), this._alignBuffer()
+       }
+       updateDirectly(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this._buffer.updateDirectly(tt, pt, void 0, ht), this._alignBuffer()
```

#### 25. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L92` → after: `L173-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L173-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L173-L178) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L92)

```diff
-         this._texture && (this.releaseInternalTexture(), this._engine = null)
+         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       }
+       forEach(tt, pt) {
+         (0, At.i)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, tt, this.normalized, ((tt, ht) => {
+           for (let Lt = 0; Lt < this._size; Lt++) pt(tt[Lt], ht + Lt)
+         }))
```

#### 26. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L95-L133` → after: `L182-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L182-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L182-L278) · [Before (L95-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L95-L133)

```diff
-     var Ke, ie = je(44441),
-       Ae = je(44307);
-     let we = (() => {
-       var ee;
-       let Qe, je, re, Ke, Ae, we, fe, Ne, Pe, me, pe, ce, ve, Se, he, Ge, Fe, ge, te, Be, ze, Le, Te, Ue, qe, Je = oe,
-         We = [],
-         Ce = [],
-         ye = [],
-         Ie = [],
-         He = [],
-         se = [],
-         be = [],
-         de = [],
-         ke = [],
-         Oe = [],
-         Xe = [],
- ... (23 more removed lines; see GitHub link above)
+ 
+     function et(tt) {
+       switch (tt) {
+         case Gt.UVKind:
+         case Gt.UV2Kind:
+         case Gt.UV3Kind:
+         case Gt.UV4Kind:
+         case Gt.UV5Kind:
+         case Gt.UV6Kind:
+           return 2;
+         case Gt.NormalKind:
+         case Gt.PositionKind:
+           return 3;
+         case Gt.ColorKind:
+         case Gt.ColorInstanceKind:
+         case Gt.MatricesIndicesKind:
+ ... (81 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L135-L136` → after: `L280-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L280-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L280-L294) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L135-L136)

```diff
-         get hasAlpha() {
-           return this._hasAlpha
+         const et = (tt, pt) => {
+           if (-1 !== this.thinInstanceIndex) {
+             const ht = tt._thinInstanceDataStorage.matrixData,
+               Rt = this.thinInstanceIndex << 4;
+             if (ht && ht.length > Rt) {
+               const tt = Lt.n.Matrix[0];
+               Lt.c.FromArrayToRef(ht, Rt, tt), Lt.s.TransformNormalToRef(pt, tt, pt)
+             }
+           }
+           let ht = tt.getWorldMatrix();
+           tt.nonUniformScaling && (Lt.n.Matrix[0].Jw(ht), ht = Lt.n.Matrix[0], ht.setTranslationFromFloats(0, 0, 0), ht.invert(), ht.transposeToRef(Lt.n.Matrix[1]), ht = Lt.n.Matrix[1]), Lt.s.TransformNormalToRef(pt, ht, pt)
+         };
+         if (tt && et(this.pickedMesh, ht), this.ray) {
+           const pt = Lt.n.ar[0].Jw(ht);
+           tt || et(this.pickedMesh, pt), Lt.s.Dot(pt, this.ray.direction) > 0 && ht.negateInPlace()
```

#### 28. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L138-L139` → after: `L296-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L296-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L296-L357) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L138-L139)

```diff
-         set getAlphaFromRGB(ee) {
-           this._getAlphaFromRGB !== ee && (this._getAlphaFromRGB = ee, this._scene && this._scene.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))))
+         return ht.normalize(), ht
+       }
+       getTextureCoordinates() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rt.l.UVKind;
+         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(tt)) return null;
+         const pt = this.pickedMesh.UUt();
+         if (!pt) return null;
+         const ht = this.pickedMesh.getVerticesData(tt);
+         if (!ht) return null;
+         let At = Lt.p.FromArray(ht, 2 * pt[3 * this.faceId]),
+           bt = Lt.p.FromArray(ht, 2 * pt[3 * this.faceId + 1]),
+           Ut = Lt.p.FromArray(ht, 2 * pt[3 * this.faceId + 2]);
+         return At = At.scale(this.bu), bt = bt.scale(this.bv), Ut = Ut.scale(1 - this.bu - this.bv), new Lt.p(At.x + bt.x + Ut.x, At.y + bt.y + Ut.y)
+       }
+     }
+   },
+ ... (46 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L141-L142` → after: `L359-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L359-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L359-L680) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L141-L142)

```diff
-         get getAlphaFromRGB() {
-           return this._getAlphaFromRGB
+       }
+       getMSAARenderBuffer() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._MSAARenderBuffers?.[tt] ?? null
+       }
+       release() {
+         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+       }
+     }
+   },
+   44738: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => qt
+     });
+     var Lt = ht(41258),
+       Rt = ht(44692),
+ ... (306 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L144-L145` → after: `L682-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L682-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L682-L694) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L144-L145)

```diff
-         set coordinatesIndex(ee) {
-           this._coordinatesIndex !== ee && (this._coordinatesIndex = ee, this._scene && this._scene.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))))
+       }
+       _rebuildInternalTextures() {
+         const tt = this._internalTexturesCache.slice();
+         for (const pt of tt) pt._rebuild()
+       }
+       _rebuildRenderTargetWrappers() {
+         const tt = this._renderTargetWrapperCache.slice();
+         for (const pt of tt) pt.textures?.some((tt => 15 === tt.source)) || pt._rebuild()
+       }
+       _rebuildEffects() {
+         for (const tt in this._compiledEffects) {
+           const pt = this._compiledEffects[tt];
+           pt._pipelineContext = null, pt._prepareEffect()
```

#### 31. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L147-L148` → after: `L696-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L696-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L696-L741) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L147-L148)

```diff
-         get coordinatesIndex() {
-           return this._coordinatesIndex
+         Rt.b.ResetCache()
+       }
+       _rebuildGraphicsResources() {
+         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
+       }
+       _flagContextRestored() {
+         bt.c.Warn(this.name + " context successfully restored."), this.Hr.notifyObservers(this), this._contextWasLost = !1
+       }
+       _restoreEngineAfterContextLost(tt) {
+         setTimeout((() => {
+           this._clearEmptyResources();
+           const pt = this._depthCullingState.depthTest,
+             ht = this._depthCullingState.depthFunc,
+             Lt = this._depthCullingState.depthMask,
+             Rt = this._stencilState.stencilTest;
+           tt(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = pt, this._depthCullingState.depthFunc = ht, this._depthCullingState.depthMask = Lt, this._stencilState.stencilTest = Rt, this._flagContextRestored()
+ ... (30 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L150-L151` → after: `L743-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L743-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L743-L773) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L150-L151)

```diff
-         set coordinatesMode(ee) {
-           this._coordinatesMode !== ee && (this._coordinatesMode = ee, this._scene && this._scene.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))))
+         return this._emptyCubeTexture
+       }
+       set framebufferDimensionsObject(tt) {
+         this._framebufferDimensionsObject = tt
+       }
+       get activeRenderLoops() {
+         return this._activeRenderLoops
+       }
+       stopRenderLoop(tt) {
+         if (!tt) return this._activeRenderLoops.length = 0, void this._cancelFrame();
+         const pt = this._activeRenderLoops.indexOf(tt);
+         pt >= 0 && (this._activeRenderLoops.splice(pt, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       }
+       _cancelFrame() {
+         if (this.customAnimationFrameRequester) {
+           if (0 !== this._frameHandler) {
+ ... (15 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L153-L154` → after: `L775-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L775-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L775-L796) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L153-L154)

```diff
-         get coordinatesMode() {
-           return this._coordinatesMode
+       }
+       gC() {
+         this.onBeginFrameObservable.notifyObservers(this)
+       }
+       Xm() {
+         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
+       }
+       get maxFPS() {
+         return this._maxFPS
+       }
+       set maxFPS(tt) {
+         this._maxFPS = tt, void 0 !== tt && (this._minFrameTime = tt <= 0 ? Number.MAX_VALUE : 1e3 / tt)
+       }
+       _isOverFrameTime(tt) {
+         if (!tt || void 0 === this._maxFPS) return !1;
+         const pt = tt - this._lastFrameTime;
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L156-L157` → after: `L798-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L798-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L798-L804) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L156-L157)

```diff
-         get wrapU() {
-           return this._wrapU
+       }
+       _renderLoop(tt) {
+         this._processFrame(tt), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
+       }
+       _renderFrame() {
+         for (let tt = 0; tt < this._activeRenderLoops.length; tt++) {
+           (0, this._activeRenderLoops[tt])()
```

#### 35. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L159-L184` → after: `L806-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L806-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L806-L943) · [Before (L159-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L159-L184)

```diff
-         set wrapU(ee) {
-           this._wrapU = ee
-         }
-         get wrapV() {
-           return this._wrapV
-         }
-         set wrapV(ee) {
-           this._wrapV = ee
-         }
-         get isCube() {
-           return this._texture ? this._texture.isCube : this._isCube
-         }
-         set isCube(ee) {
-           this._texture ? this._texture.isCube = ee : this._isCube = ee
-         }
-         get is3D() {
- ... (10 more removed lines; see GitHub link above)
+       }
+       _renderViews() {
+         return !1
+       }
+       _queueNewFrame(tt, pt) {
+         return it(tt, pt)
+       }
+       _queueNewFrameForRenderLoop() {
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Er = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.E … [truncated]
+       }
+       runRenderLoop(tt) {
+         -1 === this._activeRenderLoops.indexOf(tt) && (this._activeRenderLoops.push(tt), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
+       }
+       getDepthBuffer() {
+         return this._depthCullingState.depthTest
+       }
+ ... (122 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L186-L187` → after: `L945-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L945-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L945-L1026) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L186-L187)

```diff
-         get gammaSpace() {
-           return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
+         return Bt
+       }
+       _rebuildBuffers() {
+         for (const tt of this._uniformBuffers) tt._rebuildAfterContextLost()
+       }
+       get _shouldUseHighPrecisionShader() {
+         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
+       }
+       getHostDocument() {
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, ft.g)() ? document : null
+       }
+       getLoadedTexturesCache() {
+         return this._internalTexturesCache
+       }
+       clearInternalTexturesCache() {
+         this._internalTexturesCache.length = 0
+ ... (66 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L189-L195` → after: `L1028-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1028-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1028-L1045) · [Before (L189-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L189-L195)

```diff
-         set gammaSpace(ee) {
-           if (this._texture) {
-             if (this._texture._gammaSpace === ee) return;
-             this._texture._gammaSpace = ee
-           } else {
-             if (this._gammaSpace === ee) return;
-             this._gammaSpace = ee
+         if ((0, ft.l)() && (0, ft.g)())
+           if (this._renderingCanvas) {
+             const ht = this._renderingCanvas.getBoundingClientRect?.();
+             tt = this._renderingCanvas.clientWidth || ht?.width || this._renderingCanvas.width * this._hardwareScalingLevel || 100, pt = this._renderingCanvas.clientHeight || ht?.height || this._renderingCanvas.height * this._hardwareScalingLevel || 100
+           } else tt = window.innerWidth, pt = window.innerHeight;
+         else tt = this._renderingCanvas ? this._renderingCanvas.width : 100, pt = this._renderingCanvas ? this._renderingCanvas.height : 100;
+         this.setSize(tt / this._hardwareScalingLevel, pt / this._hardwareScalingLevel, ht)
+       }
+       setSize(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (!this._renderingCanvas) return !1;
+         if (tt |= 0, pt |= 0, !ht && this._renderingCanvas.width === tt && this._renderingCanvas.height === pt) return !1;
+         if (this._renderingCanvas.width = tt, this._renderingCanvas.height = pt, this.scenes) {
+           for (let tt = 0; tt < this.scenes.length; tt++) {
+             const pt = this.scenes[tt];
+             for (let tt = 0; tt < pt.cameras.length; tt++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L197-L209` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1047) · [Before (L197-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L197-L209)

```diff
-           this.yE()?.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this)))
-         }
-         get isRGBD() {
-           return null != this._texture && this._texture._isRGBD
-         }
-         set isRGBD(ee) {
-           ee !== this.isRGBD && (this._texture && (this._texture._isRGBD = ee), this.yE()?.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))))
-         }
-         get noMipmap() {
-           return !1
-         }
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
+           this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
```

#### 39. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L211-L212` → after: `L1049-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1049-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1049-L1144) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L211-L212)

```diff
-         set lodGenerationOffset(ee) {
-           this._texture && (this._texture._lodGenerationOffset = ee)
+         return !0
+       }
+       createRawTexture(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt) {
+         throw (0, Ot.k)("engine.rawTexture")
+       }
+       createRawCubeTexture(tt, pt, ht, Lt, Rt, At, bt, Ut) {
+         throw (0, Ot.k)("engine.rawTexture")
+       }
+       createRawTexture3D(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
+         throw (0, Ot.k)("engine.rawTexture")
+       }
+       createRawTexture2DArray(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt) {
+         throw (0, Ot.k)("engine.rawTexture")
+       }
+       _sharedInit(tt) {
+         this._renderingCanvas = tt
+ ... (80 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L214-L215` → after: `L1146-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1146-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1146-L1208) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L214-L215)

```diff
-         get lodGenerationScale() {
-           return this._texture ? this._texture._lodGenerationScale : 0
+       }
+       static GetCompatibleTextureLoader(tt, pt) {
+         return null
+       }
+     }
+     qt._RenderPassIdCounter = 0, qt._RescalePostProcessFactory = null, qt.CollisionsEpsilon = .001, qt.QueueNewFrame = it
+   },
+   44701: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt
+     });
+     class Lt {
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersRepository : Lt.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+ ... (47 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L217-L218` → after: `L1210-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1210-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1210-L1230) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L217-L218)

```diff
-         set lodGenerationScale(ee) {
-           this._texture && (this._texture._lodGenerationScale = ee)
+         Rt.forEach(((tt, pt) => {
+           At[tt] = pt
+         }));
+         for (const kt of Gt.getAttributes(this, bt)) Ut.push(kt)
+       }
+       dispose() {
+         this._uniforms = {}, this._isDisposed = !0
+       }
+       _cacheMatrix(tt, pt) {
+         const ht = this._valueCache[tt],
+           Lt = pt.updateFlag;
+         if (void 0 !== ht && ht === Lt) return !1;
+         const Rt = pt.bUt();
+         let At = this._matrixValueCache[tt];
+         if (void 0 !== ht && null !== ht && void 0 !== At) {
+           let pt = !0;
+ ... (5 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L220-L221` → after: `L1232-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1232-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1232-L1435) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L220-L221)

```diff
-         get linearSpecularLOD() {
-           return !!this._texture && this._texture._linearSpecularLOD
+         return void 0 === At && (At = this._matrixValueCache[tt] = new Float32Array(16)), At.set(Rt), this._valueCache[tt] = Lt, !0
+       }
+       _cacheFloat2(tt, pt, ht) {
+         let Lt = this._valueCache[tt];
+         if (!Lt || 2 !== Lt.length) return Lt = [pt, ht], this._valueCache[tt] = Lt, !0;
+         let Rt = !1;
+         return Lt[0] !== pt && (Lt[0] = pt, Rt = !0), Lt[1] !== ht && (Lt[1] = ht, Rt = !0), Rt
+       }
+       _cacheFloat3(tt, pt, ht, Lt) {
+         let Rt = this._valueCache[tt];
+         if (!Rt || 3 !== Rt.length) return Rt = [pt, ht, Lt], this._valueCache[tt] = Rt, !0;
+         let At = !1;
+         return Rt[0] !== pt && (Rt[0] = pt, At = !0), Rt[1] !== ht && (Rt[1] = ht, At = !0), Rt[2] !== Lt && (Rt[2] = Lt, At = !0), At
+       }
+       _cacheFloat4(tt, pt, ht, Lt, Rt) {
+         let At = this._valueCache[tt];
+ ... (188 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L223-L224` → after: `L1437-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1437-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1437-L1439) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L223-L224)

```diff
-         set linearSpecularLOD(ee) {
-           this._texture && (this._texture._linearSpecularLOD = ee)
+         if (!pt.getShaderParameter(At, pt.COMPILE_STATUS)) {
+           const ht = pt.getShaderInfoLog(At);
+           if (ht) throw tt.fragmentCompilationError = ht, new Error("FRAGMENT SHADER " + ht)
```

#### 44. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L226-L227` → after: `L1441-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1441-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1441-L1448) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L226-L227)

```diff
-         get irradianceTexture() {
-           return this._texture ? this._texture._irradianceTexture : null
+         const ht = Lt.getProgramInfoLog(bt);
+         if (ht) throw tt.programLinkError = ht, new Error(ht)
+       }
+       if (ht) {
+         Lt.validateProgram(bt);
+         if (!Lt.getProgramParameter(bt, Lt.VALIDATE_STATUS)) {
+           const pt = Lt.getProgramInfoLog(bt);
+           if (pt) throw tt.programValidationError = pt, new Error(pt)
```

#### 45. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L229-L230` → after: `L1450-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1450-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1450-L1509) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L229-L230)

```diff
-         set irradianceTexture(ee) {
-           this._texture && (this._texture._irradianceTexture = ee)
+       }
+       Lt.deleteShader(Rt), Lt.deleteShader(At), tt.vertexShader = void 0, tt.fragmentShader = void 0, tt.onCompiled && (tt.onCompiled(), tt.onCompiled = void 0)
+     }
+ 
+     function ft(tt, pt, ht, Lt, Rt, At, bt, Gt, mt) {
+       let Tt = arguments.length > 10 ? arguments[10] : void 0,
+         Ot = arguments.length > 11 ? arguments[11] : void 0,
+         rt = arguments.length > 12 ? arguments[12] : void 0;
+       const ft = Ut(tt.context);
+       Ot || (Ot = ft.createRawShaderProgramInjection ?? et), rt || (rt = ft.createShaderProgramInjection ?? kt);
+       const Kt = tt;
+       Kt.program = Lt ? Ot(Kt, pt, ht, Kt.context, mt) : rt(Kt, pt, ht, Gt, Kt.context, mt), Kt.program.__SPECTOR_rebuildProgram = bt, Tt()
+     }
+ 
+     function Kt(tt, pt, ht, Lt, At, bt) {
+       return it((0, Rt.e)(tt, ht, Lt), pt, At, bt)
+ ... (44 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L232-L233` → after: `L1511-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1511-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1511-L1537) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L232-L233)

```diff
-         get uid() {
-           return this._uid || (this._uid = (0, Ye.d)()), this._uid
+         return tt
+       }
+     }
+     const kt = /(flat\s)?\s*varying\s*.*/;
+     class mt {
+       constructor() {
+         this.shaderLanguage = 0
+       }
+       attributeProcessor(tt) {
+         return tt.replace("attribute", "in")
+       }
+       varyingCheck(tt, pt) {
+         return kt.test(tt)
+       }
+       varyingProcessor(tt, pt) {
+         return tt.replace("varying", pt ? "in" : "out")
+ ... (11 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L235-L236` → after: `L1539-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1539-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1539-L1637) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L235-L236)

```diff
-         toString() {
-           return this.name
+         return tt
+       }
+     }
+     var Tt = ht(44762),
+       Ot = ht(44771),
+       rt = ht(44773),
+       ft = ht(44681),
+       Kt = ht(44714),
+       it = ht(44704),
+       qt = ht(44782),
+       ot = ht(44750);
+     class It {}
+     class Qt extends At.b {
+       get name() {
+         return this._name
+       }
+ ... (83 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L238-L239` → after: `L1639-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1639-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1639-L1655) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L238-L239)

```diff
-         getClassName() {
-           return "BaseTexture"
+         this._sharedInit(At), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== ht.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = ht.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
+         for (let Rt = 0; Rt < this._caps.maxVertexAttribs; Rt++) this._currentBufferPointers[Rt] = new It;
+         this._shaderProcessor = this.Mf > 1 ? new mt : new et;
+         const bt = `Babylon.js v${Qt.Version}`;
+         Ut.c.Log(bt + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", bt);
+         const Gt = (0, Rt.y)(this._gl);
+         Gt.validateShaderPrograms = this.validateShaderPrograms, Gt.parallelShaderCompile = this._caps.parallelShaderCompile
+       }
+       _clearEmptyResources() {
+         this._dummyFramebuffer = null, super._clearEmptyResources()
+       }
+       _getShaderProcessingContext(tt) {
+         return null
+       }
+       areAllEffectsReady() {
+         for (const tt in this._compiledEffects) {
+ ... (1 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L241-L242` → after: `L1657-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1657-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1657-L1733) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L241-L242)

```diff
-         set onDispose(ee) {
-           this._onDisposeObserver && this.sE.remove(this._onDisposeObserver), this._onDisposeObserver = this.sE.add(ee)
+         return !0
+       }
+       _initGLContext() {
+         this._caps = {
+           maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
+           maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
+           maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
+           maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
+           maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
+           maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
+           maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
+           maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
+           maxVaryingVectors: this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),
+           maxFragmentUniformVectors: this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),
+           maxVertexUniformVectors: this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),
+           shaderFloatPrecision: 0,
+ ... (61 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L244-L245` → after: `L1735-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1735-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1735-L1738) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L244-L245)

```diff
-         get isBlocking() {
-           return !0
+         if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
+         else {
+           const tt = this._gl.getExtension("WEBGL_depth_texture");
+           null != tt && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = tt.UNSIGNED_INT_24_8_WEBGL)
```

#### 51. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L247-L248` → after: `L1740-L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1740-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1740-L1744) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L247-L248)

```diff
-         get loadingError() {
-           return this._loadingError
+         if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
+         else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
+         else {
+           const tt = this._gl.getExtension("OES_vertex_array_object");
+           null != tt && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = tt.createVertexArrayOES.bind(tt), this._gl.bindVertexArray = tt.bindVertexArrayOES.bind(tt), this._gl.deleteVertexArray = tt.deleteVertexArrayOES.bind(tt))
```

#### 52. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L250-L251` → after: `L1746-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1746-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1746-L1749) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L250-L251)

```diff
-         get errorObject() {
-           return this._errorObject
+         if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
+         else {
+           const tt = this._gl.getExtension("ANGLE_instanced_arrays");
+           null != tt ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = tt.drawArraysInstancedANGLE.bind(tt), this._gl.drawElementsInstanced = tt.drawElementsInstancedANGLE.bind(tt), this._gl.vertexAttribDivisor = tt.vertexAttribDivisorANGLE.bind(tt)) : this._caps … [truncated]
```

#### 53. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L253-L255` → after: `L1751-L1759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1751-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1751-L1759) · [Before (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L253-L255)

```diff
-         constructor(Qe) {
-           let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           super(null), this.uniqueId = ((0, le.k)(this, We), (0, le.k)(this, Ce, void 0)), this.name = ((0, le.k)(this, ye), (0, le.k)(this, Ie, void 0)), this.displayName = ((0, le.k)(this, He), (0, le.k)(this, se, void 0)), this.metadata = ((0, le.k)(this, be), (0, le.k)(this,  … [truncated]
+         if (this._gl.getShaderPrecisionFormat) {
+           const tt = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
+             pt = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
+           if (tt && pt && (this._caps.highPrecisionShaderSupported = 0 !== tt.precision && 0 !== pt.precision, this._caps.shaderFloatPrecision = Math.min(tt.precision, pt.precision)), !this._shouldUseHighPrecisionShader) {
+             const tt = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
+               pt = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
+             tt && pt && (this._caps.shaderFloatPrecision = Math.min(tt.precision, pt.precision))
+           }
+           this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
```

#### 54. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L257-L258` → after: `L1761-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1761-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1761-L1764) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L257-L258)

```diff
-         yE() {
-           return this._scene
+         if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
+         else {
+           const tt = this._gl.getExtension("EXT_blend_minmax");
+           null != tt && (this._caps.blendMinMax = !0, this._gl.MAX = tt.MAX_EXT, this._gl.MIN = tt.MIN_EXT)
```

#### 55. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L260-L261` → after: `L1766-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1766-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1766-L1783) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L260-L261)

```diff
-         _getEngine() {
-           return this._engine
+         if (!this._caps.supportSRGBBuffers) {
+           if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
+             SRGB: WebGL2RenderingContext.SRGB,
+             SRGB8: WebGL2RenderingContext.SRGB8,
+             SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
+           };
+           else {
+             const tt = this._gl.getExtension("EXT_sRGB");
+             null != tt && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
+               SRGB: tt.SRGB_EXT,
+               SRGB8: tt.SRGB_ALPHA_EXT,
+               SRGB8_ALPHA8: tt.SRGB_ALPHA_EXT
+             })
+           }
+           if (this._creationOptions) {
+             const tt = this._creationOptions.forceSRGBBufferSupportState;
+ ... (2 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L263-L264` → after: `L1785-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1785-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1785-L1816) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L263-L264)

```diff
-         getTextureMatrix() {
-           return Re.b.IdentityReadOnly
+         this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
+         for (let ht = 0; ht < this._maxSimultaneousTextures; ht++) this._nextFreeTextureSlots.push(ht);
+         "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
+       }
+       _initFeatures() {
+         this._features = {
+           forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
+           supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
+           supportDepthStencilTexture: 1 !== this._webGLVersion,
+           supportShadowSamplers: 1 !== this._webGLVersion,
+           uniformBufferHardCheckMatrix: !1,
+           allowTexturePrefiltering: 1 !== this._webGLVersion,
+           trackUbosInFrame: !1,
+           checkUbosContentBeforeUpload: !1,
+           supportCSM: 1 !== this._webGLVersion,
+           basisNeedsPOT: 1 === this._webGLVersion,
+ ... (16 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L266-L267` → after: `L1818-L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1818-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1818-L1838) · [Before (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L266-L267)

```diff
-         getReflectionTextureMatrix() {
-           return Re.b.IdentityReadOnly
+       }
+       get Mf() {
+         return this._webGLVersion
+       }
+       getClassName() {
+         return "ThinEngine"
+       }
+       _prepareWorkingCanvas() {
+         if (this._workingCanvas) return;
+         this._workingCanvas = this.createCanvas(1, 1);
+         const tt = this._workingCanvas.getContext("2d");
+         tt && (this._workingContext = tt)
+       }
+       getInfo() {
+         return this.getGlInfo()
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L269-L270` → after: `L1840-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1840-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1840-L1866) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L269-L270)

```diff
-         getRefractionTextureMatrix() {
-           return this.getReflectionTextureMatrix()
+       }
+       extractDriverInfo() {
+         const tt = this.getGlInfo();
+         return tt && tt.renderer ? tt.renderer : ""
+       }
+       getRenderWidth() {
+         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
+       }
+       getRenderHeight() {
+         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
+       }
+       clear(tt, pt, ht) {
+         let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         const At = this.stencilStateComposer.useStencilGlobalOnly;
+         this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = At;
+ ... (11 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L272-L273` → after: `L1868-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1868-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1868-L1874) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L272-L273)

```diff
-         isReadyOrNotBlocking() {
-           return !this.isBlocking || this.isReady() || this.loadingError
+         ht && (this.RUt ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), bt |= this._gl.DEPTH_BUFFER_BIT), Lt && (this._gl.clearStencil(Rt), bt |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(bt)
+       }
+       _clearColorAttachment(tt, pt, ht, Lt) {
+         if ((0, qt.g)(ht)) {
+           const ht = (0, qt.h)(Lt),
+             Rt = ht ? Qt._TempClearColorUint32 : Qt._TempClearColorInt32;
+           return Rt[0] = pt.r, Rt[1] = pt.g, Rt[2] = pt.b, Rt[3] = pt.a, void(ht ? this._gl.clearBufferuiv(this._gl.COLOR, tt, Rt) : this._gl.clearBufferiv(this._gl.COLOR, tt, Rt))
```

#### 60. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L275-L277` → after: `L1876-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1876-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1876-L1902) · [Before (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L275-L277)

```diff
-         scale(ee) {}
-         get canRescale() {
-           return !1
+         Qt._TempClearColorFloat32[0] = pt.r, Qt._TempClearColorFloat32[1] = pt.g, Qt._TempClearColorFloat32[2] = pt.b, Qt._TempClearColorFloat32[3] = pt.a, this._gl.clearBufferfv(this._gl.COLOR, tt, Qt._TempClearColorFloat32)
+       }
+       _viewport(tt, pt, ht, Lt) {
+         tt === this._viewportCached.x && pt === this._viewportCached.y && ht === this._viewportCached.z && Lt === this._viewportCached.w || (this._viewportCached.x = tt, this._viewportCached.y = pt, this._viewportCached.z = ht, this._viewportCached.w = Lt, this._gl.viewport(tt, p … [truncated]
+       }
+       Xm() {
+         super.Xm(), this._badOS && this.flushFramebuffer()
+       }
+       get performanceMonitor() {
+         throw new Error("Not Supported by ThinEngine")
+       }
+       bindFramebuffer(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           ht = arguments.length > 2 ? arguments[2] : void 0,
+           Lt = arguments.length > 3 ? arguments[3] : void 0,
+           Rt = arguments.length > 4 ? arguments[4] : void 0,
+ ... (11 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L279-L288` → after: `L1904-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1904-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1904-L1987) · [Before (L279-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L279-L288)

```diff
-         _getFromCache(ee, Qe, je, le, Me, ae) {
-           const Re = this._getEngine();
-           if (!Re) return null;
-           const ne = Re._getUseSRGBBuffer(!!Me, Qe),
-             Ye = Re.getLoadedTexturesCache();
-           for (let re = 0; re < Ye.length; re++) {
-             const Re = Ye[re];
-             if ((void 0 === Me || ne === Re._useSRGBBuffer) && (void 0 === le || le === Re.invertY) && Re.url === ee && Re.generateMipMaps === !Qe && (!je || je === Re.samplingMode) && (void 0 === ae || ae === Re.isCube)) return Re.incrementReferences(), Re
-           }
-           return null
+         Gt._MSAAFramebuffer && this._bindUnboundFramebuffer(Gt._MSAAFramebuffer), this._cachedViewport && !Rt ? this.setViewport(this._cachedViewport, ht, Lt) : (ht || (ht = tt.width, At && (ht /= Math.pow(2, At))), Lt || (Lt = tt.height, At && (Lt /= Math.pow(2, At))), this._vie … [truncated]
+       }
+       setStateCullFaceType(tt, pt) {
+         const ht = this.cullBackFaces ?? tt ?? 1 ? this._gl.BACK : this._gl.FRONT;
+         (this._depthCullingState.cullFace !== ht || pt) && (this._depthCullingState.cullFace = ht)
+       }
+       setState(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           ht = arguments.length > 2 ? arguments[2] : void 0,
+           Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           Rt = arguments.length > 4 ? arguments[4] : void 0,
+           At = arguments.length > 5 ? arguments[5] : void 0,
+           bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         (this._depthCullingState.cull !== tt || ht) && (this._depthCullingState.cull = tt), this.setStateCullFaceType(Rt, ht), this.setZOffset(pt), this.setZOffsetUnits(bt);
+         const Ut = Lt ? this._gl.CW : this._gl.CCW;
+         (this._depthCullingState.frontFace !== Ut || ht) && (this._depthCullingState.frontFace = Ut), this._stencilStateComposer.stencilMaterial = At
+ ... (68 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L290-L343` → after: `L1989-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1989-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L1989-L2028) · [Before (L290-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L290-L343)

```diff
-         _rebuild() {}
-         clone() {
-           return null
-         }
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const ee = this.yE();
-           ee && ee.markAllMaterialsAsDirty(1)
-         }
-         readPixels() {
-           let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (38 more removed lines; see GitHub link above)
+         return new Uint16Array(tt)
+       }
+       bindArrayBuffer(tt) {
+         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(tt, this._gl.ARRAY_BUFFER)
+       }
+       bindUniformBlock(tt, pt, ht) {
+         const Lt = tt.program,
+           Rt = this._gl.getUniformBlockIndex(Lt, pt);
+         this._gl.uniformBlockBinding(Lt, Rt, ht)
+       }
+       bindIndexBuffer(tt) {
+         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(tt, this._gl.ELEMENT_ARRAY_BUFFER)
+       }
+       _bindBuffer(tt, pt) {
+         (this._vaoRecordInProgress || this._currentBoundBuffer[pt] !== tt) && (this._gl.bindBuffer(pt, tt ? tt.underlyingResource : null), this._currentBoundBuffer[pt] = tt)
+       }
+ ... (24 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L346-L347` → after: `L2031-L2097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2031-L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L2031-L2097) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L346-L347)

```diff
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
+       }
+       recordVertexArrayObject(tt, pt, ht, Lt) {
+         const Rt = this._gl.createVertexArray();
+         if (!Rt) throw new Error("Unable to create VAO");
+         return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(Rt), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(tt, ht, Lt), this.bindIndexBuffer(pt), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), Rt
+       }
+       bindVertexArrayObject(tt, pt) {
+         this._cachedVertexArrayObject !== tt && (this._cachedVertexArrayObject = tt, this._gl.bindVertexArray(tt), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != pt && pt.is32Bits, this._mustWipeVertexAttributes = !0)
+       }
+       bindBuffersDirectly(tt, pt, ht, Lt, Rt) {
+         if (this._cachedVertexBuffers !== tt || this._cachedEffectForVertexBuffers !== Rt) {
+           this._cachedVertexBuffers = tt, this._cachedEffectForVertexBuffers = Rt;
+           const pt = Rt.getAttributesCount();
+           this._unbindVertexArrayObject(), this.unbindAllAttributes();
+           let At = 0;
+           for (let bt = 0; bt < pt; bt++)
+ ... (51 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L349-L350` → after: `L2099-L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2099-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L2099-L2152) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L349-L350)

```diff
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
+       }
+       disableInstanceAttributeByName(tt) {
+         if (!this._currentEffect) return;
+         const pt = this._currentEffect.getAttributeLocationByName(tt);
+         this.disableInstanceAttribute(pt)
+       }
+       disableInstanceAttribute(tt) {
+         let pt, ht = !1;
+         for (; - 1 !== (pt = this._currentInstanceLocations.indexOf(tt));) this._currentInstanceLocations.splice(pt, 1), this._currentInstanceBuffers.splice(pt, 1), ht = !0;
+         ht && (this._gl.vertexAttribDivisor(tt, 0), this.disableAttributeByIndex(tt))
+       }
+       disableAttributeByIndex(tt) {
+         this._gl.disableVertexAttribArray(tt), this._vertexAttribArraysEnabled[tt] = !1, this._currentBufferPointers[tt].active = !1
+       }
+       draw(tt, pt, ht, Lt) {
+         this.drawElementsType(tt ? 0 : 1, pt, ht, Lt)
+ ... (38 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L352-L353` → after: `L2154-L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2154-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L2154-L2179) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L352-L353)

```diff
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
+       }
+       _releaseEffect(tt) {
+         this._compiledEffects[tt._key] && delete this._compiledEffects[tt._key];
+         const pt = tt.getPipelineContext();
+         pt && this._deletePipelineContext(pt)
+       }
+       _deletePipelineContext(tt) {
+         const pt = tt;
+         pt && pt.program && (pt.program.__SPECTOR_rebuildProgram = null, (0, it.g)(pt), this._gl && (this._currentProgram === pt.program && this._setProgram(null), this._gl.deleteProgram(pt.program)))
+       }
+       _getGlobalDefines(tt) {
+         return (0, Kt.f)(tt, this.isNDCHalfZRange, this.RUt, this.useExactSrgbConversions)
+       }
+       createEffect(tt, pt, ht, At, bt, Ut, Gt, et, kt) {
+         let mt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
+           Tt = arguments.length > 10 ? arguments[10] : void 0;
+ ... (10 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L355-L362` → after: `L2181-L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2181-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L2181-L2467) · [Before (L355-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L355-L362)

```diff
-         dispose() {
-           if (this._scene) {
-             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
-             const ee = this._scene.textures.indexOf(this);
-             if (ee >= 0 && this._scene.textures.splice(ee, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
-               const ee = this._parentContainer.textures.indexOf(this);
-               ee > -1 && this._parentContainer.textures.splice(ee, 1), this._parentContainer = null
-             }
+         this._gl && (0, Rt.y)(this._gl);
+         const ot = new Lt.b(tt, pt, Kt ? this : ht, At, this, bt, Ut, Gt, et, kt, qt, pt.shaderLanguage ?? mt, pt.extraInitializationsAsync ?? Tt);
+         return this._compiledEffects[qt] = ot, ot
+       }
+       _getShaderSource(tt) {
+         return this._gl.getShaderSource(tt)
+       }
+       createRawShaderProgram(tt, pt, ht, Lt) {
+         let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+         const bt = (0, Rt.y)(this._gl);
+         return bt._contextWasLost = this._contextWasLost, bt.validateShaderPrograms = this.validateShaderPrograms, (0, Rt.u)(tt, pt, ht, Lt || this._gl, At)
+       }
+       createShaderProgram(tt, pt, ht, Lt, At) {
+         let bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+         const Ut = (0, Rt.y)(this._gl);
+         return Ut._contextWasLost = this._contextWasLost, Ut.validateShaderPrograms = this.validateShaderPrograms, (0, Rt.v)(tt, pt, ht, Lt, At || this._gl, bt)
+ ... (271 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L364` → after: `L2469-L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2469-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L2469-L2477) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L364)

```diff
-           this.sE.notifyObservers(this), this.sE.clear(), this.metadata = null, super.dispose()
+           return !0
+         }), Gt, et, kt, mt, Tt, Ot, Kt)
+       }
+       _getTexImageParametersForCreateTexture(tt, pt) {
+         let ht, Lt;
+         return 1 === this.Mf ? (ht = this._getInternalFormat(tt, pt), Lt = ht) : (ht = this._getInternalFormat(tt, !1), Lt = this._getRGBABufferInternalSizedFormat(0, tt, pt)), {
+           internalFormat: Lt,
+           format: ht,
+           type: this._gl.UNSIGNED_BYTE
```

#### 68. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L366-L384` → after: `L2479-L2571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2479-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L2479-L2571) · [Before (L366-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L366-L384)

```diff
-         serialize() {
-           let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !ee) return null;
-           const Qe = ie.c.Serialize(this);
-           return ie.c.AppendSerializedAnimations(this, Qe), Qe
-         }
-         static WhenAllReady(ee, Qe) {
-           let je = ee.length;
-           if (0 !== je)
-             for (let le = 0; le < ee.length; le++) {
-               const Me = ee[le];
-               if (Me.isReady()) 0 === --je && Qe();
-               else {
-                 const ee = Me.onLoadObservable;
-                 ee ? ee.addOnce((() => {
-                   0 === --je && Qe()
- ... (3 more removed lines; see GitHub link above)
+       }
+       _rescaleTexture(tt, pt, ht, Lt, Rt) {}
+       _unpackFlipY(tt) {
+         this._unpackFlipYCached !== tt && (this._gl.pixelStorei(this._gl.UNPACK_FLIP_Y_WEBGL, tt ? 1 : 0), this.enableUnpackFlipYCached && (this._unpackFlipYCached = tt))
+       }
+       _getUnpackAlignement() {
+         return this._gl.getParameter(this._gl.UNPACK_ALIGNMENT)
+       }
+       _getTextureTarget(tt) {
+         return tt.isCube ? this._gl.TEXTURE_CUBE_MAP : tt.is3D ? this._gl.TEXTURE_3D : tt.is2DArray || tt.isMultiview ? this._gl.TEXTURE_2D_ARRAY : this._gl.TEXTURE_2D
+       }
+       updateTextureSamplingMode(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const Lt = this._getTextureTarget(pt),
+           Rt = this._getSamplingParameters(tt, pt.useMipMaps || ht);
+         this._setTextureParameterInteger(Lt, this._gl.TEXTURE_MAG_FILTER, Rt.mag, pt), this._setTextureParameterInteger(Lt, this._gl.TEXTURE_MIN_FILTER, Rt.min), ht && Rt.hasMipMaps && (pt.generateMipMaps = !0, this._gl.generateMipmap(Lt)), this._bindTextureDirectly(Lt, null), pt … [truncated]
+ ... (77 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L386-L387` → after: `L2573-L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2573-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L2573-L2676) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L386-L387)

```diff
-         static _IsScene(ee) {
-           return "Scene" === ee.getClassName()
+         if (tt.generateMipMaps) {
+           const At = tt._hardwareTexture;
+           At.memoryAllocated || (Ut.texStorage2D(tt.isCube ? Ut.TEXTURE_CUBE_MAP : Ut.TEXTURE_2D, Math.floor(Math.log2(Math.max(ht, Lt))) + 1, pt, tt.width, tt.height), At.memoryAllocated = !0), this._gl.compressedTexSubImage2D(Gt, bt, 0, 0, ht, Lt, pt, Rt)
+         } else this._gl.compressedTexImage2D(Gt, bt, pt, ht, Lt, 0, Rt)
+       }
+       _uploadDataToTextureDirectly(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Rt = arguments.length > 4 ? arguments[4] : void 0,
+           At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         const bt = this._gl,
+           Ut = this._getWebGLTextureType(tt.type),
+           Gt = this._getInternalFormat(tt.format),
+           et = void 0 === Rt ? this._getRGBABufferInternalSizedFormat(tt.type, tt.format, tt._useSRGBBuffer) : this._getInternalFormat(Rt, tt._useSRGBBuffer);
+         this._unpackFlipY(tt.invertY);
+         let kt = bt.TEXTURE_2D;
+ ... (88 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L389-L500` → after: `L2678-L2948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2678-L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L2678-L2948) · [Before (L389-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L389-L500)

```diff
-       }, (() => {
-         const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(Je[Symbol.metadata] ?? null) : void 0;
-         Qe = [(0, Me.J)()], je = [(0, Me.J)()], re = [(0, Me.J)()], Ke = [(0, Me.J)()], Ae = [(0, Me.J)("hasAlpha")], we = [(0, Me.J)("getAlphaFromRGB")], fe = [(0, Me.J)()], Ne = [(0, Me.J)("coordinatesIndex")], Pe = [(0, Me.J)()], me = [(0, Me.J)("coordinatesMode")], pe = [(0,  … [truncated]
-           kind: "getter",
-           name: "wrapU",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "wrapU" in ee,
-             get: ee => ee.wrapU
-           },
-           metadata: ae
-         }, null, We), (0, le.h)(ee, null, ce, {
-           kind: "getter",
-           name: "wrapV",
-           static: !1,
- ... (96 more removed lines; see GitHub link above)
+         this._currentEffect = null
+       }
+       _activateCurrentTexture() {
+         this._currentTextureChannel !== this._activeChannel && (this._gl.activeTexture(this._gl.TEXTURE0 + this._activeChannel), this._currentTextureChannel = this._activeChannel)
+       }
+       _bindTextureDirectly(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           Rt = !1;
+         const At = pt && pt._associatedChannel > -1;
+         ht && At && (this._activeChannel = pt._associatedChannel);
+         if (this._boundTexturesCache[this._activeChannel] !== pt || Lt) {
+           if (this._activateCurrentTexture(), pt && pt.isMultiview) throw Ut.c.Error(["_bindTextureDirectly called with a multiview texture!", tt, pt]), "_bindTextureDirectly called with a multiview texture!";
+           this._gl.bindTexture(tt, pt?._hardwareTexture?.underlyingResource ?? null), this._boundTexturesCache[this._activeChannel] = pt, pt && (pt._associatedChannel = this._activeChannel)
+         } else ht && (Rt = !0, this._activateCurrentTexture());
+         return At && !ht && this._bindSamplerUniformToChannel(pt._associatedChannel, this._activeChannel), Rt
+ ... (255 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L502-L513` → after: `L2950-L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2950-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L2950-L2975) · [Before (L502-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L502-L513)

```diff
-           },
-           metadata: ae
-         }, Ce, ye), (0, le.h)(null, null, je, {
-           kind: "field",
-           name: "name",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "name" in ee,
-             get: ee => ee.name,
-             set: (ee, Qe) => {
-               ee.name = Qe
+           case 0:
+             switch (pt) {
+               case 6:
+                 return this._gl.R8;
+               case 7:
+                 return this._gl.RG8;
+               case 4:
+                 return ht ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
+               case 5:
+                 return ht ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
+               case 8:
+                 return this._gl.R8UI;
+               case 9:
+                 return this._gl.RG8UI;
+               case 10:
+                 return this._gl.RGB8UI;
+ ... (10 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L515-L604` → after: `L2977-L2994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2977-L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L2977-L2994) · [Before (L515-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L515-L604)

```diff
-           },
-           metadata: ae
-         }, Ie, He), (0, le.h)(null, null, re, {
-           kind: "field",
-           name: "displayName",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "displayName" in ee,
-             get: ee => ee.displayName,
-             set: (ee, Qe) => {
-               ee.displayName = Qe
-             }
-           },
-           metadata: ae
-         }, se, be), (0, le.h)(null, null, Ke, {
- ... (74 more removed lines; see GitHub link above)
+           case 4:
+             switch (pt) {
+               case 8:
+                 return this._gl.R16I;
+               case 36760:
+                 return this._gl.R16_SNORM_EXT;
+               case 36761:
+                 return this._gl.RG16_SNORM_EXT;
+               case 36762:
+                 return this._gl.RGB16_SNORM_EXT;
+               case 36763:
+                 return this._gl.RGBA16_SNORM_EXT;
+               case 9:
+                 return this._gl.RG16I;
+               case 10:
+                 return this._gl.RGB16I;
+ ... (2 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L606-L617` → after: `L2996-L3013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR2996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L2996-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L2996-L3013) · [Before (L606-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L606-L617)

```diff
-           },
-           metadata: ae
-         }, eQ, QQ), (0, le.h)(null, null, me, {
-           kind: "field",
-           name: "_coordinatesMode",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "_coordinatesMode" in ee,
-             get: ee => ee._coordinatesMode,
-             set: (ee, Qe) => {
-               ee._coordinatesMode = Qe
+           case 5:
+             switch (pt) {
+               case 8:
+                 return this._gl.R16UI;
+               case 33322:
+                 return this._gl.R16_EXT;
+               case 33324:
+                 return this._gl.RG16_EXT;
+               case 32852:
+                 return this._gl.RGB16_EXT;
+               case 32859:
+                 return this._gl.RGBA16_EXT;
+               case 9:
+                 return this._gl.RG16UI;
+               case 10:
+                 return this._gl.RGB16UI;
+ ... (2 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L619-L630` → after: `L3015-L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR3015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L3015-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L3015-L3024) · [Before (L619-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L619-L630)

```diff
-           },
-           metadata: ae
-         }, jQ, lQ), (0, le.h)(null, null, ve, {
-           kind: "field",
-           name: "wrapR",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "wrapR" in ee,
-             get: ee => ee.wrapR,
-             set: (ee, Qe) => {
-               ee.wrapR = Qe
+           case 6:
+             switch (pt) {
+               case 8:
+                 return this._gl.R32I;
+               case 9:
+                 return this._gl.RG32I;
+               case 10:
+                 return this._gl.RGB32I;
+               default:
+                 return this._gl.RGBA32I
```

#### 75. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L632-L643` → after: `L3026-L3035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR3026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L3026-L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L3026-L3035) · [Before (L632-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L632-L643)

```diff
-           },
-           metadata: ae
-         }, MQ, aQ), (0, le.h)(null, null, Se, {
-           kind: "field",
-           name: "anisotropicFilteringLevel",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "anisotropicFilteringLevel" in ee,
-             get: ee => ee.anisotropicFilteringLevel,
-             set: (ee, Qe) => {
-               ee.anisotropicFilteringLevel = Qe
+           case 7:
+             switch (pt) {
+               case 8:
+                 return this._gl.R32UI;
+               case 9:
+                 return this._gl.RG32UI;
+               case 10:
+                 return this._gl.RGB32UI;
+               default:
+                 return this._gl.RGBA32UI
```

#### 76. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L645-L656` → after: `L3037-L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR3037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L3037-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L3037-L3046) · [Before (L645-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L645-L656)

```diff
-           },
-           metadata: ae
-         }, RQ, nQ), (0, le.h)(null, null, te, {
-           kind: "field",
-           name: "invertZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "invertZ" in ee,
-             get: ee => ee.invertZ,
-             set: (ee, Qe) => {
-               ee.invertZ = Qe
+           case 1:
+             switch (pt) {
+               case 6:
+                 return this._gl.R32F;
+               case 7:
+                 return this._gl.RG32F;
+               case 4:
+                 return this._gl.RGB32F;
+               default:
+                 return this._gl.RGBA32F
```

#### 77. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L658-L669` → after: `L3048-L3057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR3048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L3048-L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L3048-L3057) · [Before (L658-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L658-L669)

```diff
-           },
-           metadata: ae
-         }, YQ, rQ), (0, le.h)(null, null, Be, {
-           kind: "field",
-           name: "lodLevelInAlpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "lodLevelInAlpha" in ee,
-             get: ee => ee.lodLevelInAlpha,
-             set: (ee, Qe) => {
-               ee.lodLevelInAlpha = Qe
+           case 2:
+             switch (pt) {
+               case 6:
+                 return this._gl.R16F;
+               case 7:
+                 return this._gl.RG16F;
+               case 4:
+                 return this._gl.RGB16F;
+               default:
+                 return this._gl.RGBA16F
```

#### 78. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L671-L682` → after: `L3059-L3075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR3059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L3059-L3075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L3059-L3075) · [Before (L671-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L671-L682)

```diff
-           },
-           metadata: ae
-         }, oQ, KQ), (0, le.h)(null, null, qe, {
-           kind: "field",
-           name: "isRenderTarget",
-           static: !1,
-           private: !1,
-           access: {
-             has: ee => "isRenderTarget" in ee,
-             get: ee => ee.isRenderTarget,
-             set: (ee, Qe) => {
-               ee.isRenderTarget = Qe
+           case 10:
+             return this._gl.RGB565;
+           case 13:
+             return this._gl.R11F_G11F_B10F;
+           case 14:
+             return this._gl.RGB9_E5;
+           case 8:
+             return this._gl.RGBA4;
+           case 9:
+             return this._gl.RGB5_A1;
+           case 11:
+             switch (pt) {
+               case 5:
+               default:
+                 return this._gl.RGB10_A2;
+               case 11:
+ ... (1 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L684-L694` → after: `L3077-L3184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR3077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L3077-L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L3077-L3184) · [Before (L684-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L684-L694)

```diff
-           },
-           metadata: ae
-         }, iQ, AQ), ae && Object.defineProperty(ee, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: ae
-         })
-       })(), ee.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, ee
-     })();
-     (Ke = we.prototype).forceSphericalPolynomialsRecompute ?? (Ke.forceSphericalPolynomialsRecompute = (0, Ae.k)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(we.prototype, "sphericalPolynomial") || Object.defineProperty(we.prototype, "sph … [truncated]
+         }
+         return ht ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
+       }
+       readPixels(tt, pt, ht, Lt) {
+         let Rt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
+         const Gt = Rt ? 4 : 3,
+           et = Rt ? this._gl.RGBA : this._gl.RGB,
+           kt = ht * Lt * Gt;
+         if (bt) {
+           if (bt.length < kt) return Ut.c.Error(`Data buffer is too small to store the read pixels (${bt.length} should be more than ${kt})`), Promise.resolve(bt)
+         } else bt = new Uint8Array(kt);
+         return At && this.flushFramebuffer(), this._gl.readPixels(tt, pt, ht, Lt, et, this._gl.UNSIGNED_BYTE, bt), Promise.resolve(bt)
+       }
+       static get IsSupportedAsync() {
+ ... (92 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L696` → after: `L3186-L3222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR3186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L3186-L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L3186-L3222) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L696)

```diff
-   44912: (ee, Qe, je) => {
+   45023: (tt, pt, ht) => {
+     var Lt;
+     ht.d(pt, {
+         c: () => Rt
+       }),
+       function(tt) {
+         tt[tt.PointerMove = 0] = "PointerMove", tt[tt.PointerDown = 1] = "PointerDown", tt[tt.PointerUp = 2] = "PointerUp"
+       }(Lt || (Lt = {}));
+     class Rt {}
+     Rt.DOM_DELTA_PIXEL = 0, Rt.DOM_DELTA_LINE = 1, Rt.DOM_DELTA_PAGE = 2
+   },
+   45017: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt,
+       e: () => At,
+       f: () => Rt
+ ... (21 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L701-L711` → after: `L3269-L3375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR3269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L3269-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L3269-L3375) · [Before (L701-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L701-L711)

```diff
-     var le = je(44416),
-       Me = je(44419),
-       ae = je(40942),
-       Re = je(40916),
-       ne = je(44410),
-       Ye = je(40959),
-       re = je(44307),
-       oe = je(44319),
-       Ke = je(44529),
-       ie = je(41618),
-       Ae = je(44479);
+     var Lt, Rt = ht(41258),
+       At = ht(44684);
+     ! function(tt) {
+       tt[tt.Unknown = 0] = "Unknown", tt[tt.Url = 1] = "Url", tt[tt.Temp = 2] = "Temp", tt[tt.Raw = 3] = "Raw", tt[tt.Dynamic = 4] = "Dynamic", tt[tt.RenderTarget = 5] = "RenderTarget", tt[tt.MultiRenderTarget = 6] = "MultiRenderTarget", tt[tt.Cube = 7] = "Cube", tt[tt.CubeRaw =  … [truncated]
+     }(Lt || (Lt = {}));
+     class bt extends At.b {
+       get useMipMaps() {
+         return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
+       }
+       set useMipMaps(tt) {
+         this._useMipMaps = tt
+       }
+       get uniqueId() {
+         return this._uniqueId
+       }
+       _setUniqueId(tt) {
+ ... (91 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L713-L735` → after: `L3377-L3496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR3377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L3377-L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L3377-L3496) · [Before (L713-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L713-L735)

```diff
-     function we(ee, Qe) {
-       let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const le = Qe.width,
-         Me = Qe.height;
-       if (ee instanceof Float32Array) {
-         let Qe = ee.byteLength / ee.BYTES_PER_ELEMENT;
-         const je = new Uint8Array(Qe);
-         for (; --Qe >= 0;) {
-           let le = ee[Qe];
-           le < 0 ? le = 0 : le > 1 && (le = 1), je[Qe] = 255 * le
-         }
-         ee = je
-       }
-       const ae = document.createElement("canvas");
-       ae.width = le, ae.height = Me;
-       const Re = ae.getContext("2d");
- ... (7 more removed lines; see GitHub link above)
+     function Rt(tt) {
+       return 8 === tt || 9 === tt || 10 === tt || 11 === tt
+     }
+ 
+     function At(tt) {
+       return 0 === tt || 5 === tt || 7 === tt || 11 === tt
+     }
+ 
+     function bt(tt) {
+       return 13 === tt || 17 === tt || 18 === tt || 19 === tt
+     }
+     ht.d(pt, {
+       b: () => bt,
+       d: () => Lt,
+       g: () => Rt,
+       h: () => At
+ ... (104 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L737` → after: `L3498-L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR3498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L3498-L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L3498-L3515) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L737)

```diff
-       return ae.toDataURL("image/png")
+     }
+   },
+   44704: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => mt,
+       e: () => Ot,
+       f: () => et,
+       g: () => kt
+     });
+     var Lt = ht(44708),
+       Rt = ht(44710),
+       At = ht(44701),
+       bt = ht(42964),
+       Ut = ht(44725),
+       Gt = ht(44714);
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L741-L768` → after: `L3519-L4636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR3519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L3519-L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L3519-L4636) · [Before (L741-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L741-L768)

```diff
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const le = ee.getInternalTexture();
-       if (!le) return null;
-       const Me = ee._readPixelsSync(Qe, je);
-       return Me ? we(Me, ee.getSize(), le.invertY) : null
-     }
-     async function Ne(ee) {
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const le = ee.getInternalTexture();
-       if (!le) return null;
-       const Me = await ee.readPixels(Qe, je);
-       return Me ? we(Me, ee.getSize(), le.invertY) : null
-     }
-     var Pe = je(44871),
- ... (12 more removed lines; see GitHub link above)
+       const pt = tt._name,
+         ht = tt.context;
+       if (pt && ht) {
+         const tt = (0, Rt.y)(ht),
+           Lt = tt.cachedPipelines[pt];
+         Lt?.dispose(), delete tt.cachedPipelines[pt]
+       }
+     }
+ 
+     function mt(tt, pt, ht, Rt, At, bt, Gt) {
+       let et, kt;
+       const mt = (0, Lt.l)() ? bt?.getHostDocument() : null;
+       et = "string" === typeof pt ? pt : "string" === typeof pt.vertexSource ? "source:" + pt.vertexSource : "string" === typeof pt.vertexElement ? mt?.getElementById(pt.vertexElement) || pt.vertexElement : pt.vertex || pt, kt = "string" === typeof pt ? pt : "string" === typeof p … [truncated]
+       const Ot = [void 0, void 0],
+         rt = () => {
+           if (Ot[0] && Ot[1]) {
+ ... (1102 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L786-L819` → after: `L4654-L8896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4654-L8896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L4654-L8896) · [Before (L786-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L786-L819)

```diff
-         return ee = class extends ze {
-           static _CreateVideoTexture(Qe, je, le) {
-             arguments.length > 5 && void 0 !== arguments[5] || ee.TRILINEAR_SAMPLINGMODE;
-             throw (0, re.m)("VideoTexture")
-           }
-           get noMipmap() {
-             return this._noMipmap
-           }
-           get mimeType() {
-             return this._mimeType
-           }
-           set isBlocking(ee) {
-             this._isBlocking = ee
-           }
-           get isBlocking() {
-             return this._isBlocking
- ... (18 more removed lines; see GitHub link above)
+         return tt = class {
+           constructor() {
+             this.colorCurves = (0, Lt.l)(this, zt, new Bt), this._colorCurvesEnabled = ((0, Lt.l)(this, Et), (0, Lt.l)(this, St, !1)), this._colorGradingTexture = ((0, Lt.l)(this, Jt), (0, Lt.l)(this, tp, void 0)), this._colorGradingEnabled = ((0, Lt.l)(this, pp), (0, Lt.l)(this, … [truncated]
+           }
+           get colorCurvesEnabled() {
+             return this._colorCurvesEnabled
+           }
+           set colorCurvesEnabled(tt) {
+             this._colorCurvesEnabled !== tt && (this._colorCurvesEnabled = tt, this._updateParameters())
+           }
+           get colorGradingTexture() {
+             return this._colorGradingTexture
+           }
+           set colorGradingTexture(tt) {
+             this._colorGradingTexture !== tt && (this._colorGradingTexture = tt, this._updateParameters())
+           }
+ ... (4227 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L821-L842` → after: `L8898-L8971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR8898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L8898-L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L8898-L8971) · [Before (L821-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L821-L842)

```diff
-             "object" === typeof Me && null !== Me ? (ne = Me.noMipmap ?? !1, Re = Me.invertY ?? !Pe.e, Ye = Me.samplingMode ?? ee.TRILINEAR_SAMPLINGMODE, re = Me.onLoad ?? null, Ke = Me.onError ?? null, ie = Me.buffer ?? null, Ae = Me.deleteBuffer ?? !1, we = Me.format, fe = Me.m … [truncated]
-             const he = this.yE(),
-               Ge = this._getEngine();
-             if (!Ge) return;
-             Ge.onBeforeTextureInitObservable.notifyObservers(this);
-             const Fe = () => {
-                 this._texture && (this._texture._invertVScale && (this.vScale *= -1, this.vOffset += 1), null !== this._texture._cachedWrapU && (this.wrapU = this._texture._cachedWrapU, this._texture._cachedWrapU = null), null !== this._texture._cachedWrapV && (this.wrapV = this. … [truncated]
-               },
-               ge = (Qe, je) => {
-                 this._loadingError = !0, this._errorObject = {
-                   message: Qe,
-                   exception: je
-                 }, Ke && Ke(Qe, je), ee.OnTextureLoadErrorObservable.notifyObservers(this)
-               };
-             if (!this.url && !ve) return this._delayedOnLoad = Fe, void(this._delayedOnError = ge);
-             if (this._texture = ve ?? this._getFromCache(this.url, ne, Ye, this._invertY, ce, this.isCube), this._texture)
- ... (6 more removed lines; see GitHub link above)
+             for (const ht of bt) tt && (tt = ht.objectRenderer._isFrozen), pt && (pt = null !== ht.objectRenderer._freezeActiveMeshesCancel);
+             if (tt) return !0;
+             if (!pt) throw new Error("Freezing active meshes was cancelled");
+             return !1
+           }), (() => {
+             this._freezeActiveMeshesCancel = null, this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = At, this._skipEvaluateActiveMeshesCompletely = tt, pt?.()
+           }), ((tt, pt) => {
+             if (this._freezeActiveMeshesCancel = null, this.unfreezeActiveMeshes(), pt) {
+               const pt = "Scene: Timeout while waiting for meshes to be frozen.";
+               ht ? ht(pt) : (hh.c.Error(pt), tt && hh.c.Error(tt))
+             } else {
+               const pt = "Scene: An unexpected error occurred while trying to freeze active meshes.";
+               ht ? ht(pt) : (hh.c.Error(pt), tt && (hh.c.Error(tt), tt.stack && hh.c.Error(tt.stack)))
+             }
+           })), this
+         }
+ ... (58 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L844-L849` → after: `L8973-L9185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR8973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L8973-L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L8973-L9185) · [Before (L844-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L844-L849)

```diff
-             else if (he && he.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Fe, this._delayedOnError = ge;
-             else {
-               try {
-                 this._texture = Ge.createTexture(this.url, ne, this._invertY, he, Ye, Fe, ge, this._buffer, void 0, this._format, this._forcedExtension, fe, Ne, me, ce)
-               } catch (te) {
-                 throw ge("error loading", te), te
+               pt._activate(this._renderId, !1) && (pt.qJ ? pt._internalAbstractMeshDataInfo._actAsRegularMesh && (Ut = pt) : Ut._internalAbstractMeshDataInfo._onlyForInstances = !1, Ut._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(pt, Ut)), pt._postActivate()
+             }
+           }
+         }
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let tt = 0; tt < this.eW.length; tt++) {
+             const pt = this.eW[tt];
+             if (!pt.isStarted() || !pt.emitter) continue;
+             const ht = pt.emitter;
+             ht.position && !ht.isEnabled() || (this._activeParticleSystems.push(pt), pt.animate(), this._renderingManager.dispatchParticles(pt))
+           }
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         }
+       }
+       _prepareSkeleton(tt) {
+ ... (197 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L851` → after: `L9187-L9189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9187-L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9187-L9189) · [Before (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L851)

```diff
-               Ae && (this._buffer = null)
+             if (this.particlesEnabled) {
+               const tt = this._activeParticleSystems.length;
+               for (let pt = 0; pt < tt; pt++) this._activeParticleSystems.data[pt].animate()
```

#### 89. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L853-L888` → after: `L9191-L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9191-L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9191-L9195) · [Before (L853-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L853-L888)

```diff
-           }
-           updateURL(ee) {
-             let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               je = arguments.length > 2 ? arguments[2] : void 0,
-               le = arguments.length > 3 ? arguments[3] : void 0;
-             this.url && (this.releaseInternalTexture(), this.yE().markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ee), this.url = ee, this._buffer = Qe, this._forcedExtension = le, this.delayLoadState = 4;
-             const Me = this._delayedOnLoad;
-             this._delayedOnLoad = () => {
-               Me ? Me() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), je && je()
-             }, this.delayLoad()
-           }
-           delayLoad() {
-             if (4 !== this.delayLoadState) return;
-             const ee = this.yE();
-             if (!ee) return;
-             let Qe = this.url;
- ... (20 more removed lines; see GitHub link above)
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+             for (let Lt = 0; Lt < ht; Lt++) {
+               const ht = pt.data[Lt];
+               ht._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, ht.isBlocked || (this._totalVertices.addCount(ht.getTotalVertices(), !1), ht.isReady() && ht.isEnabled() && !ht.sm.hasAZeroComponent && (ht.computeWorldMatrix(tt), ht.actionManager && ht.actionManager.hasSpe … [truncated]
```

#### 90. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L890-L900` → after: `L9197-L9202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9197-L9202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9197-L9202) · [Before (L890-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L890-L900)

```diff
-             this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Re.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Re.b.Zero());
-             const je = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
-             switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMo … [truncated]
-               case ee.PLANAR_MODE:
-                 Re.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = t … [truncated]
-                 break;
-               case ee.PROJECTION_MODE: {
-                 Re.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
-                 const ee = Qe.getProjectionMatrix();
-                 this._cachedReflectionProjectionMatrixId = ee.updateFlag, ee.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
-                 break
+             if (this.particlesEnabled)
+               for (let tt = 0; tt < this.eW.length; tt++) {
+                 const pt = this.eW[tt];
+                 if (!pt.isStarted() || !pt.emitter) continue;
+                 const ht = pt.emitter;
+                 ht.position && !ht.isEnabled() || (this._activeParticleSystems.push(pt), pt.animate())
```

#### 91. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L902-L903` → after: `L9204-L9252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9204-L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9204-L9252) · [Before (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L902-L903)

```diff
-               default:
-                 Re.b.IdentityToRef(this._cachedReflectionTextureMatrix)
+           }
+         }
+         this.frameGraph?.execute()
+       }
+       _renderRenderTarget(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, tt._shouldRender()) {
+           if (this._renderId++, this.activeCamera = pt, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), tt.render(ht, Lt)
+         }
+         this._intermediateRendering = !1
+       }
+       render() {
+         let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (33 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L905` → after: `L9254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9254) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L905)

```diff
-             return je && Qe.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))), this._cachedReflectionTextureMatrix
+             Lt.j.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
```

#### 93. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L907-L922` → after: `L9256-L9258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9256-L9258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9256-L9258) · [Before (L907-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L907-L922)

```diff
-           clone() {
-             const Qe = {
-               noMipmap: this._noMipmap,
-               invertY: this._invertY,
-               samplingMode: this.samplingMode,
-               onLoad: void 0,
-               onError: void 0,
-               buffer: this._texture ? this._texture._buffer : void 0,
-               deleteBuffer: this._deleteBuffer,
-               format: this.textureFormat,
-               mimeType: this.mimeType,
-               loaderOptions: this._loaderOptions,
-               creationFlags: this._creationFlags,
-               useSRGBBuffer: this._useSRGBBuffer
-             };
-             return me.c.Clone((() => new ee(this._texture ? this._texture.url : null, this.yE(), Qe)), this)
+           this._engine.currentRenderPassId = tt?.renderPassId ?? 0, this.activeCamera = tt, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
+           for (let pt = 0, ht = this._beforeClearStage; pt < ht.length; pt++) {
+             ht[pt].action()
```

#### 94. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L924-L935` → after: `L9260-L9262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9260-L9262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9260-L9262) · [Before (L924-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L924-L935)

```diff
-           serialize() {
-             const Qe = this.name;
-             ee.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
-             const je = super.serialize(ee._SerializeInternalTextureUniqueId);
-             if (!je) return null;
-             if (ee.SerializeBuffers || ee.ForceSerializeBuffers)
-               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) je.base64String = this._buffer, je.name = je.name.replace("data:", "");
-               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
-               const ee = this.mimeType || "image/png";
-               je.base64String = `data:${ee};base64,${(0,Ae.h)(this._buffer)}`
-             } else(ee.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (je.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? fe(this) : Ne(this));
-             return je.invertY = this._invertY, je.samplingMode = this.samplingMode, je._creationFlags = this._creationFlags, je._useSRGBBuffer = this._useSRGBBuffer, ee._SerializeInternalTextureUniqueId && (je.internalTextureUniqueId = this._texture?.uniqueId), je.internalTexture … [truncated]
+           this._clearFrameBuffer(this.activeCamera);
+           for (let pt = 0, ht = this._gatherRenderTargetsStage; pt < ht.length; pt++) {
+             ht[pt].action(this._renderTargets)
```

#### 95. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L937-L938` → after: `L9264-L9268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9264-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9264-L9268) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L937-L938)

```diff
-           getClassName() {
-             return "Texture"
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let pt = 0; pt < this.activeCameras.length; pt++) this._processSubCameras(this.activeCameras[pt], pt > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
```

#### 96. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L940-L941` → after: `L9270-L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9270-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9270-L9278) · [Before (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L940-L941)

```diff
-           dispose() {
-             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
+         }
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+         for (let ht = 0, Lt = this._afterRenderStage; ht < Lt.length; ht++) {
+           Lt[ht].action()
+         }
+         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
+           for (let tt = 0; tt < this._toBeDisposed.length; tt++) {
+             const pt = this._toBeDisposed[tt];
+             pt && pt.dispose()
```

#### 97. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L943-L958` → after: `L9280-L9320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9280-L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9280-L9320) · [Before (L943-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L943-L958)

```diff
-           static Parse(Qe, je, le) {
-             if (Qe.customType) {
-               const ee = Ke.b.Instantiate(Qe.customType).Parse(Qe, je, le);
-               return Qe.samplingMode && ee.updateSamplingMode && ee._samplingMode && ee._samplingMode !== Qe.samplingMode && ee.updateSamplingMode(Qe.samplingMode), ee
-             }
-             if (Qe.isCube && !Qe.isRenderTarget) return ee._CubeTextureParser(Qe, je, le);
-             const Me = void 0 !== Qe.internalTextureUniqueId;
-             if (!Qe.name && !Qe.isRenderTarget && !Me) return null;
-             let ae;
-             if (Me) {
-               const ee = je.Dw().getLoadedTexturesCache();
-               for (const je of ee)
-                 if (je.uniqueId === Qe.internalTextureUniqueId) {
-                   ae = je;
-                   break
-                 }
+           this._toBeDisposed.length = 0
+         }
+         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
+       }
+       freezeMaterials() {
+         for (let tt = 0; tt < this.materials.length; tt++) this.materials[tt].freeze()
+       }
+       unfreezeMaterials() {
+         for (let tt = 0; tt < this.materials.length; tt++) this.materials[tt].unfreeze()
+       }
+       dispose() {
+         if (this.mF) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const tt of this._activeAnimatables) tt.onAnimationEndObservable.clear(), tt.onAnimationEnd = null;
+           this.stopAllAnimations()
+         }
+ ... (25 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L960-L1044` → after: `L9322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9322) · [Before (L960-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L960-L1044)

```diff
-             const Re = ee => {
-               if (ee && ee._texture && (ee._texture._cachedWrapU = null, ee._texture._cachedWrapV = null, ee._texture._cachedWrapR = null), Qe.samplingMode) {
-                 const je = Qe.samplingMode;
-                 ee && ee.samplingMode !== je && ee.updateSamplingMode(je)
-               }
-               if (ee && Qe.animations)
-                 for (let je = 0; je < Qe.animations.length; je++) {
-                   const le = Qe.animations[je],
-                     Me = (0, Ye.c)("BABYLON.Animation");
-                   Me && ee.animations.push(Me.Parse(le))
-                 }
-               ee && ee._texture && (Me && !ae && ee._texture._setUniqueId(Qe.internalTextureUniqueId), ee._texture.label = Qe.internalTextureLabel)
-             };
-             return me.c.Parse((() => {
-               let Me = !0;
-               if (Qe.noMipmap && (Me = !1), Qe.mirrorPlane) {
- ... (69 more removed lines; see GitHub link above)
+             tt--
```

#### 99. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1046-L1240` → after: `L9324-L9325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9324-L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9324-L9325) · [Before (L1046-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1046-L1240)

```diff
-         }, (() => {
-           const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(ze[Symbol.metadata] ?? null) : void 0;
-           Qe = [(0, Me.J)()], je = [(0, Me.J)()], we = [(0, Me.J)()], pe = [(0, Me.J)()], ce = [(0, Me.J)()], ve = [(0, Me.J)()], Se = [(0, Me.J)()], he = [(0, Me.J)()], Ge = [(0, Me.J)()], Fe = [(0, Me.J)()], ge = [(0, Me.J)()], te = [(0, Me.J)()], Be = [(0, Me.J)()], (0, le.h)( … [truncated]
-             kind: "getter",
-             name: "isBlocking",
-             static: !1,
-             private: !1,
-             access: {
-               has: ee => "isBlocking" in ee,
-               get: ee => ee.isBlocking
-             },
-             metadata: ae
-           }, null, Le), (0, le.h)(null, null, Qe, {
-             kind: "field",
-             name: "url",
-             static: !1,
- ... (179 more removed lines; see GitHub link above)
+         }
+         Lt = this._engine._virtualScenes.indexOf(this), Lt > -1 && this._engine._virtualScenes.splice(Lt, 1), this._engine.wipeCaches(!0), this.iJ.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
```

#### 100. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1242-L1243` → after: `L9327-L9331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9327-L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9327-L9331) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1242-L1243)

```diff
-       toString() {
-         return `{W: ${this.width}, H: ${this.height}}`
+       _disposeList(tt, pt) {
+         const ht = tt.slice(0);
+         pt = pt ?? (tt => tt.dispose());
+         for (const Lt of ht) pt(Lt);
+         tt.length = 0
```

#### 101. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1245-L1246` → after: `L9333-L9340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9333-L9340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9333-L9340) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1245-L1246)

```diff
-       getClassName() {
-         return "Size"
+       get mF() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let tt = 0; tt < this.meshes.length; tt++) {
+           const pt = this.meshes[tt].geometry;
+           pt && pt.clearCachedData()
+         }
```

#### 102. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1248-L1250` → after: `L9342-L9345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9342-L9345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9342-L9345) · [Before (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1248-L1250)

```diff
-       getHashCode() {
-         let ee = 0 | this.width;
-         return ee = 397 * ee ^ this.height, ee
+       cleanCachedTextureBuffer() {
+         for (const tt of this.textures) {
+           tt._buffer && (tt._buffer = null)
+         }
```

#### 103. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1252-L1253` → after: `L9347-L9365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9347-L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9347-L9365) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1252-L1253)

```diff
-       fC(ee) {
-         this.width = ee.width, this.height = ee.height
+       getWorldExtends(tt) {
+         const pt = new kt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           ht = new kt.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         tt = tt || (() => !0);
+         const Lt = this.meshes.filter(tt);
+         for (const Rt of Lt) {
+           if (Rt.computeWorldMatrix(!0), !Rt.FX || 0 === Rt.FX.length || Rt.infiniteDistance) continue;
+           const tt = Rt.I6(),
+             Lt = tt.boundingBox.minimumWorld,
+             At = tt.boundingBox.maximumWorld;
+           kt.s.CheckExtends(Lt, pt, ht), kt.s.CheckExtends(At, pt, ht)
+         }
+         return pt.x === Number.MAX_VALUE ? {
+           min: kt.s.Zero(),
+           max: kt.s.Zero()
+         } : {
+ ... (3 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1255-L1256` → after: `L9367-L9368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9367-L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9367-L9368) · [Before (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1255-L1256)

```diff
-       fle(ee, Qe) {
-         return this.width = ee, this.height = Qe, this
+       createPickingRay(tt, pt, ht, Lt) {
+         throw (0, Qt.k)("Ray")
```

#### 105. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1258-L1259` → after: `L9370-L9409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9370-L9409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9370-L9409) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1258-L1259)

```diff
-       set(ee, Qe) {
-         return this.fle(ee, Qe)
+       createPickingRayToRef(tt, pt, ht, Lt, Rt) {
+         throw (0, Qt.k)("Ray")
+       }
+       createPickingRayInCameraSpace(tt, pt, ht) {
+         throw (0, Qt.k)("Ray")
+       }
+       createPickingRayInCameraSpaceToRef(tt, pt, ht, Lt) {
+         throw (0, Qt.k)("Ray")
+       }
+       BO(tt, pt, ht, Lt, Rt, At) {
+         const bt = (0, Qt.k)("Ray", !0);
+         return bt && hh.c.Warn(bt), new Ot.c
+       }
+       pickWithBoundingInfo(tt, pt, ht, Lt, Rt) {
+         const At = (0, Qt.k)("Ray", !0);
+         return At && hh.c.Warn(At), new Ot.c
+ ... (24 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1261-L1262` → after: `L9411-L9413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9411-L9413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9411-L9413) · [Before (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1261-L1262)

```diff
-       multiplyByFloats(ee, Qe) {
-         return new le(this.width * ee, this.height * Qe)
+       _rebuildTextures() {
+         for (const tt of this.textures) tt._rebuild(!0);
+         this.markAllMaterialsAsDirty(1)
```

#### 107. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1264-L1265` → after: `L9415-L9558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9415-L9558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9415-L9558) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1264-L1265)

```diff
-       clone() {
-         return new le(this.width, this.height)
+       _getByTags(tt, pt, ht) {
+         if (void 0 === pt) return tt;
+         const Lt = [];
+         for (const Rt in tt) {
+           const At = tt[Rt];
+           et.d && et.d.MatchesQuery(At, pt) && (!ht || ht(At)) && Lt.push(At)
+         }
+         return Lt
+       }
+       getMeshesByTags(tt, pt) {
+         return this._getByTags(this.meshes, tt, pt)
+       }
+       getCamerasByTags(tt, pt) {
+         return this._getByTags(this.cameras, tt, pt)
+       }
+       getLightsByTags(tt, pt) {
+ ... (128 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1267-L1268` → after: `L9560-L9561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9560-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9560-L9561) · [Before (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1267-L1268)

```diff
-       equals(ee) {
-         return !!ee && (this.width === ee.width && this.height === ee.height)
+       getGeometryByID(tt) {
+         return this.getGeometryById(tt)
```

#### 109. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1270-L1271` → after: `L9563-L9564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9563-L9564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9563-L9564) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1270-L1271)

```diff
-       get surface() {
-         return this.width * this.height
+       getMeshByID(tt) {
+         return this.getMeshById(tt)
```

#### 110. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1273-L1274` → after: `L9566-L9567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9566-L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9566-L9567) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1273-L1274)

```diff
-       static Zero() {
-         return new le(0, 0)
+       getMeshByUniqueID(tt) {
+         return this.getMeshByUniqueId(tt)
```

#### 111. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1276-L1277` → after: `L9569-L9570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9569-L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9569-L9570) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1276-L1277)

```diff
-       add(ee) {
-         return new le(this.width + ee.width, this.height + ee.height)
+       getLastMeshByID(tt) {
+         return this.getLastMeshById(tt)
```

#### 112. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1279-L1280` → after: `L9572-L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9572-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9572-L9573) · [Before (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1279-L1280)

```diff
-       subtract(ee) {
-         return new le(this.width - ee.width, this.height - ee.height)
+       getMeshesByID(tt) {
+         return this.getMeshesById(tt)
```

#### 113. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1282-L1283` → after: `L9575-L9576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9575-L9576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9575-L9576) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1282-L1283)

```diff
-       scale(ee) {
-         return new le(this.width * ee, this.height * ee)
+       getTransformNodeByID(tt) {
+         return this.getTransformNodeById(tt)
```

#### 114. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L1285-L1288` → after: `L9578-L9579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR9578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L9578-L9579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/326.js#L9578-L9579) · [Before (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/326.js#L1285-L1288)

```diff
-       static Lerp(ee, Qe, je) {
-         const Me = ee.width + (Qe.width - ee.width) * je,
-           ae = ee.height + (Qe.height - ee.height) * je;
-         return new le(Me, ae)
+       getTransformNodeByUniqueID(tt) {
+         return this.getTransformNodeByUniqueId(tt)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/327.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/327.js#L2)

```diff
- export const ids = [327];
+ export const ids = [327, 719];
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/327.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/327.js#L4)

```diff
-   44665: (ee, Qe, je) => {
+   44701: (tt, pt, ht) => {
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/327.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/327.js#L6-L7)

```diff
-       b: () => Re,
-       e: () => ne
+       d: () => Lt
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L14-L15` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/327.js#L9-L10) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/327.js#L14-L15)

```diff
-       constructor(ee) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = ee, this.checkInputs = () => {}
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersRepository : Lt.ShadersRepositoryWGSL
```
