# Changed — Bundle Modifications Report (Part 018 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `18 / 82` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (93 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L55-L58` → after: `L15521-L15522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15521-L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15521-L15522) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L55-L58)

```diff
-       putRecording(ss) {
-         this.write(["recordings"], (Cs => {
-           Cs.objectStore("recordings").put(ss)
-         }))
+       dispose(bb) {
+         this.clear(bb), this.shownKey = ""
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L60-L67` → after: `L15524-L15534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15524-L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15524-L15534) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L60-L67)

```diff
-       putVideoSequence(ss, Cs, ts) {
-         this.write(["recordings", "videoSequences"], (ks => {
-           ks.objectStore("recordings").put(ss), ks.objectStore("videoSequences").put({
-             recordingId: ss.recordingId,
-             segmentId: Cs,
-             sequence: ts
-           })
-         }))
+       check(bb, Lb) {
+         const Qb = Nk(bb),
+           Yb = [];
+         for (const {
+             entry: Hb
+           }
+           of this.store.colliders()) {
+           Hb.focus.every(((bb, Qb) => Math.abs(bb + .5 - Lb[Qb]) <= nQ.GHOST_REACH)) && Yb.push(xf(Hb, Qb))
+         }
+         const Vb = sk(Yb);
+         Vb !== this.shownKey && this.show(bb, Vb, Yb)
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L69-L74` → after: `L15536-L15562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15536-L15562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15536-L15562) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L69-L74)

```diff
-       appendVideo(ss, Cs) {
-         this.write(["videoHeaders", "videoChunks"], (ts => {
-           ts.objectStore("videoHeaders").put(ss);
-           const ks = ts.objectStore("videoChunks");
-           for (const ss of Cs) ks.put(ss)
-         }))
+       preview(bb, Lb) {
+         const Qb = bb.getTargetedBlock(),
+           Yb = Qb ? [Qb.fk[0], Qb.fk[1], Qb.fk[2]] : null,
+           Vb = null !== Yb && Yb.every(((bb, Qb) => Math.abs(bb + .5 - Lb[Qb]) <= 8)),
+           Hb = this.store.site(),
+           Sb = Vb && Hb ? function(bb, Lb, Qb) {
+             const Yb = VY(bb);
+             if (!Yb.every(Lb)) return null;
+             const Vb = mY(bb, Qb);
+             return {
+               column: Yb,
+               spots: xf({
+                 focus: Yb[1],
+                 lasers: [!1, !1, !1, !1],
+                 open: Vb,
+                 live: [!1, !1, !1, !1],
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L76-L83` → after: `L15564-L15572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15564-L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15564-L15572) · [Before (L76-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L76-L83)

```diff
-       putVideoProgress(ss, Cs) {
-         this.write(["videoProgress", "videoChunks"], (ts => {
-           if (ts.objectStore("videoProgress").put(ss), Cs > 0) {
-             const {
-               recordingId: ks,
-               segmentId: os
-             } = ss;
-             ts.objectStore("videoChunks").delete(IDBKeyRange.bound([ks, os, 0], [ks, os, Cs], !1, !0))
+       show(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
+           Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+         this.clear(bb), this.shownKey = Lb, Yb.length > 0 && this.meshes.push(xk(bb, Yb, Sk(Vb ? ik : kk)));
+         for (const {
+             free: Hb,
+             blocked: Sb,
+             gaps: rb,
+             supports: fb
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L85` → after: `L15574-L15585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15574-L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15574-L15585) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L85)

```diff
-         }))
+           of Qb) {
+           for (const [Lb, Qb, Yb] of Hb) {
+             const Vb = {
+               positions: [],
+               indices: []
+             };
+             lk(Vb, 0, 0, 0);
+             const Hb = bb.createGameMesh(Vb, Sk(Gk), [Lb + .5, Qb + .5, Yb + .5]);
+             this.meshes.push(Hb), this.pulses.push(Hb)
+           }
+           Sb.length > 0 && this.meshes.push(xk(bb, Sb, Sk(Tk))), rb.length > 0 && this.meshes.push(xk(bb, rb, Sk(kk), 1.06, .07)), fb.length > 0 && this.meshes.push(xk(bb, fb, Sk(ak)))
+         }
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L87-L90` → after: `L15587-L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15587-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15587-L15589) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L87-L90)

```diff
-       removeVideoChunks(ss, Cs) {
-         this.write(["videoChunks"], (ts => {
-           ts.objectStore("videoChunks").delete(zs(ss, Cs))
-         }))
+       clear(bb) {
+         for (const Lb of this.meshes) bb.disposeGameMesh(Lb);
+         this.meshes = [], this.pulses = []
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L92-L95` → after: `L15591-L15594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15591-L15594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15591-L15594) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L92-L95)

```diff
-       removeVideo(ss, Cs) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (ts => {
-           ts.objectStore("videoHeaders").delete([ss, Cs]), ts.objectStore("videoChunks").delete(zs(ss, Cs)), ts.objectStore("videoSequences").delete([ss, Cs]), ts.objectStore("videoProgress").delete([ss, Cs])
-         }))
+     }
+     class Pk {
+       constructor() {
+         this.stored = new Map, this.zA = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L97-L100` → after: `L15596-L15605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15596-L15605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15596-L15605) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L97-L100)

```diff
-       putTelemetry(ss) {
-         this.write(["telemetry"], (Cs => {
-           Cs.objectStore("telemetry").put(ss)
-         }))
+       apply(bb) {
+         if (!bb.baf2TermOpen) return !1;
+         bb.baf2TermReset && (this.stored.clear(), this.pending = []);
+         for (const [Lb, Qb] of bb.baf2TermItems) Qb > 0 ? this.stored.set(Lb, Qb) : this.stored.delete(Lb);
+         if (bb.baf2TermHeld && (this.zA = new Map(bb.baf2TermHeld)), this.pending = this.pending.filter((Lb => Lb.seq > bb.baf2TermAcked)), this.silos = bb.baf2TermSilos, this.readOnly = bb.baf2TermReadOnly, this.pocket = !0 === bb.baf2TermPocket, bb.baf2TermReset) this.resort();
+         else {
+           const bb = new Set(this.order);
+           for (const Lb of this.stored.keys()) bb.has(Lb) || this.order.push(Lb)
+         }
+         return this.changed(), !0
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L102-L105` → after: `L15607-L15608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15607-L15608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15607-L15608) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L102-L105)

```diff
-       removeTelemetry(ss, Cs) {
-         this.write(["telemetry"], (ts => {
-           ts.objectStore("telemetry").delete([ss, Cs])
-         }))
+       resort() {
+         this.order = [...this.stored.keys()].sort(((bb, Lb) => this.amount(Lb) - this.amount(bb) || bb.localeCompare(Lb))), this.changed()
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L107-L110` → after: `L15610-L15622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15610-L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15610-L15622) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L107-L110)

```diff
-       putDom(ss) {
-         this.write(["dom"], (Cs => {
-           Cs.objectStore("dom").put(ss)
-         }))
+       take(bb, Lb) {
+         const Qb = rL(bb, this.amount(Lb));
+         return this.seq++, this.pending.push({
+           seq: this.seq,
+           item: Lb,
+           amount: Qb,
+           put: !1
+         }), this.recents = [Lb, ...this.recents.filter((bb => bb !== Lb))].slice(0, 6), this.changed(), {
+           baf2TerminalAction: "takeOut",
+           baf2TerminalSeq: this.seq,
+           baf2TerminalTake: bb,
+           baf2TerminalItem: Lb
+         }
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L112-L119` → after: `L15624-L15635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15624-L15635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15624-L15635) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L112-L119)

```diff
-       queueDom(ss, Cs, ts) {
-         this.write(["recordings", "dom", "domTail"], (ks => {
-           ks.objectStore("recordings").put(ss), ks.objectStore("dom").put(Cs), ks.objectStore("domTail").delete(zs(Cs.recordingId, ts))
-         }), (ks => {
-           console.warn(`Session replay couldn't journal page recording chunk ${Cs.sequence}; a closing tab may lose it.`, ks), this.write(["recordings", "domTail"], (ks => {
-             ks.objectStore("recordings").put(ss), ks.objectStore("domTail").delete(zs(Cs.recordingId, ts))
-           }))
-         }))
+       put(bb, Lb) {
+         return this.seq++, this.pending.push({
+           seq: this.seq,
+           item: Lb,
+           amount: rL(bb, this.heldAmount(Lb)),
+           put: !0
+         }), this.changed(), {
+           baf2TerminalAction: "put",
+           baf2TerminalSeq: this.seq,
+           baf2TerminalTake: bb,
+           baf2TerminalItem: Lb
+         }
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L121-L124` → after: `L15637-L15648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15637-L15648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15637-L15648) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L121-L124)

```diff
-       putDomTail(ss) {
-         this.tailRecordings.add(ss.recordingId), this.write(["domTail"], (Cs => {
-           Cs.objectStore("domTail").put(ss)
-         }))
+       putAll() {
+         this.seq++;
+         for (const bb of this.heldItems()) this.pending.push({
+           seq: this.seq,
+           item: bb,
+           amount: this.heldAmount(bb),
+           put: !0
+         });
+         return this.changed(), {
+           baf2TerminalAction: "putAll",
+           baf2TerminalSeq: this.seq
+         }
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L126-L129` → after: `L15650-L15654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15650-L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15650-L15654) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L126-L129)

```diff
-       removeDomTail(ss, Cs) {
-         this.write(["domTail"], (ts => {
-           ts.objectStore("domTail").delete(zs(ss, Cs))
-         }))
+       amount(bb) {
+         var Lb;
+         let Qb = null !== (Lb = this.stored.get(bb)) && void 0 !== Lb ? Lb : 0;
+         for (const Yb of this.pending) Yb.item === bb && (Qb += Yb.put ? Yb.amount : -Yb.amount);
+         return Math.max(0, Qb)
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L131-L134` → after: `L15656-L15660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15656-L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15656-L15660) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L131-L134)

```diff
-       removeDom(ss, Cs) {
-         this.write(["dom"], (ts => {
-           ts.objectStore("dom").delete([ss, Cs])
-         }))
+       heldAmount(bb) {
+         var Lb;
+         let Qb = null !== (Lb = this.zA.get(bb)) && void 0 !== Lb ? Lb : 0;
+         for (const Yb of this.pending) Yb.put && Yb.item === bb && (Qb -= Yb.amount);
+         return Math.max(0, Qb)
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L136-L138` → after: `L15662-L15664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15662-L15664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15662-L15664) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L136-L138)

```diff
-       async listRecordings() {
-         const ss = await this.open();
-         return await Es(ss.transaction("recordings", "readonly").objectStore("recordings").getAll())
+       heldItems() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         return this.order.filter((Lb => Lb === bb || this.heldAmount(Lb) > 0))
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L140-L159` → after: `L15666-L15667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15666-L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15666-L15667) · [Before (L140-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L140-L159)

```diff
-       async read(ss) {
-         const Cs = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
-           ts = Os(ss.recordingId),
-           ks = ss => Es(Cs.objectStore(ss).getAll(ts)),
-           [os, Ps, zs, hs, ps, xs, Ds] = await Promise.all([ks("videoHeaders"), ks("videoChunks"), ks("videoSequences"), ks("videoProgress"), ks("telemetry"), ks("dom"), ks("domTail")]);
-         return {
-           recording: ss,
-           telemetry: ps,
-           dom: xs,
-           domTails: Ds,
-           video: os.map((ss => {
-             var Cs, ts, ks;
-             return {
-               header: ss,
-               sequence: null !== (Cs = null === (ts = zs.find((Cs => Cs.segmentId === ss.segmentId))) || void 0 === ts ? void 0 : ts.sequence) && void 0 !== Cs ? Cs : null,
-               progress: null !== (ks = hs.find((Cs => Cs.segmentId === ss.segmentId))) && void 0 !== ks ? ks : null,
- ... (4 more removed lines; see GitHub link above)
+       items() {
+         return this.order.filter((bb => this.amount(bb) > 0))
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L161-L165` → after: `L15669-L15670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15669-L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15669-L15670) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L161-L165)

```diff
-       async deleteRecording(ss) {
-         const Cs = (await this.open()).transaction([...os], "readwrite");
-         Cs.objectStore("recordings").delete(ss);
-         for (const ts of os.slice(1)) Cs.objectStore(ts).delete(Os(ss));
-         await Ps(Cs)
+       recent() {
+         return this.recents.filter((bb => this.amount(bb) > 0))
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L167-L195` → after: `L15672-L15673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15672-L15673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15672-L15673) · [Before (L167-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L167-L195)

```diff
-       async forgetSent(ss, Cs) {
-         const ts = (await this.open()).transaction([...os], "readwrite"),
-           {
-             recordingId: ks
-           } = ss;
-         ts.objectStore("recordings").put(ss);
-         for (const os of Cs.videoSegmentIds) ts.objectStore("videoHeaders").delete([ks, os]), ts.objectStore("videoChunks").delete(zs(ks, os)), ts.objectStore("videoSequences").delete([ks, os]), ts.objectStore("videoProgress").delete([ks, os]);
-         for (const os of Cs.telemetrySequences) ts.objectStore("telemetry").delete([ks, os]);
-         for (const os of Cs.domSequences) ts.objectStore("dom").delete([ks, os]);
-         for (const os of Cs.domTailChunks) ts.objectStore("domTail").delete(zs(ks, os));
-         await Ps(ts)
-       }
-       write(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss => {
-           this.fail(ss)
-         };
- ... (13 more removed lines; see GitHub link above)
+       siloCount() {
+         return this.silos
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L197-L198` → after: `L15675-L15676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15675-L15676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15675-L15676) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L197-L198)

```diff
-       fail(ss) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", ss), this.dropTails())
+       isReadOnly() {
+         return this.readOnly
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L200-L210` → after: `L15678-L15683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15678-L15683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15678-L15683) · [Before (L200-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L200-L210)

```diff
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const ss = ss => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", ss)
-         };
-         try {
-           const Cs = this.db.transaction(["domTail"], "readwrite");
-           for (const ss of this.tailRecordings) Cs.objectStore("domTail").delete(Os(ss));
-           Ps(Cs).catch(ss)
-         } catch (Cs) {
-           ss(Cs)
+       isPocket() {
+         return this.pocket
+       }
+       subscribe(bb) {
+         return this.listeners.add(bb), () => {
+           this.listeners.delete(bb)
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L213-L247` → after: `L15686-L15688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15686-L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15686-L15688) · [Before (L213-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L213-L247)

```diff
-       open() {
-         return this.opening ??= new Promise(((ss, Cs) => {
-           const ts = indexedDB.open(ks.k, 4);
-           ts.onupgradeneeded = ss => {
-             const Cs = ts.result;
-             ss.oldVersion < 1 && (Cs.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), Cs.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), Cs.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), Cs.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), Cs.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
-             })), ss.oldVersion < 2 && Cs.createObjectStore("videoProgress", {
- ... (19 more removed lines; see GitHub link above)
+       changed() {
+         this.version++;
+         for (const bb of this.listeners) bb()
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L250-L258` → after: `L15691-L15734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15691-L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15691-L15734) · [Before (L250-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L250-L258)

```diff
-   },
-   43085: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => zs,
-       f: () => Es,
-       g: () => Os
-     });
-     var ks = ts(43068);
-     const os = new TextEncoder;
+     var gk = Qb(41995);
+     const Jk = {
+       isBlock: bb => void 0 !== eb.f[bb],
+       harvestType: bb => {
+         var Lb;
+         return null === (Lb = eb.f[bb]) || void 0 === Lb ? void 0 : Lb.harvestType
+       },
+       harvestLevel: bb => {
+         var Lb;
+         return null === (Lb = eb.f[bb]) || void 0 === Lb ? void 0 : Lb.harvestLevel
+       },
+       dropsNothing: bb => {
+         var Lb;
+         return null === (null === (Lb = eb.f[bb]) || void 0 === Lb ? void 0 : Lb.drops)
+       },
+       displayName: bb => {
+ ... (28 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L261-L263` → after: `L15737-L15752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15737-L15752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15737-L15752) · [Before (L261-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L261-L263)

```diff
-       return new Blob([os.encode(`${JSON.stringify(ss)}\n`), Cs], {
-         type: "text/plain"
-       })
+       return function(bb, Lb, Qb) {
+         if (Lb === TY[0]) return [(0, ub._d)({
+           translationKey: "buildAFactory2Game:toolNeededAny"
+         }, ub.G.whiteUiText)];
+         const Yb = Qb.split("|")[0],
+           Vb = bb.isBlock(Yb) ? bb.displayName(Yb) : void 0,
+           Hb = "string" === typeof Vb ? Vb : Vb && "translationKey" in Vb ? `$t(${Vb.translationKey})` : Yb;
+         return [(0, ub._d)({
+           translationKey: "buildAFactory2Game:toolNeeded",
+           params: {
+             block: Hb
+           }
+         }, ub.G.whiteUiText), (0, ub._d)({
+           translationKey: `item:${(0,ub.xe)(Lb)}`
+         }, ub.G.yellowUiText)]
+       }(Jk, bb, Lb)
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L266-L283` → after: `L15792-L15844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15792-L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15792-L15844) · [Before (L266-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L266-L283)

```diff
-       constructor(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = ss, this.relay = Cs, this.nowMs = ts, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(ss, Cs, ts, os, Ps) {
-         if (this.goesDirect(Cs, ts)) return null;
-         const Os = Es({
-             token: this.token,
-             contentType: ts,
-             target: ss
-           }, Cs),
-           zs = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
-             },
- ... (2 more removed lines; see GitHub link above)
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
+           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
+         this.live = bb, this.planAt = Lb, this.tierOf = Qb, this.wA = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.zA = null, this.express = !1, this.crouching = !1, this … [truncated]
+       }
+       onAfterRender(bb, Lb, Qb) {
+         var Yb, Vb, Hb;
+         let Sb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const rb = null !== (Yb = null === (Vb = bb.UHb(Lb)) || void 0 === Vb ? void 0 : Vb.name) && void 0 !== Yb ? Yb : null,
+           fb = bb.isPlayerCrouching(Lb),
+           mb = 0 === Qb ? null : this.resolve(bb, Qb),
+           Ab = null !== mb && null !== Sb && hk.has(mb.rootName) && function(bb, Lb) {
+             return tk.some((Qb => {
+               let [Yb, Vb] = Qb;
+               const Hb = bb.getBlockId(Lb[0] + Yb, Lb[1], Lb[2] + Vb);
+ ... (37 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L285-L292` → after: `L15846-L15914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15846-L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15846-L15914) · [Before (L285-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L285-L292)

```diff
-         let hs;
-         try {
-           const ss = Cs.byteLength <= ks.d ? await ks.e.fetch(this.relay.url, zs, Os.size, ts) : await fetch(this.relay.url, zs);
-           if (!ss.ok) throw new Error(`HTTP ${ss.status}`);
-           if (hs = await ss.json(), "refused" !== hs.outcome && ("forwarded" !== hs.outcome || !Number.isInteger(hs.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(hs)}`)
-         } catch (ps) {
-           if (!0 === (null === Ps || void 0 === Ps ? void 0 : Ps.aborted)) throw ps;
-           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", ps), this.skipUntilMs = this.nowMs() + 12e4, null
+           return {
+             key: rb === TY[0] ? `${Bk}lookNeedAnyPickaxe` : `${Bk}lookNeedPickaxe${Ab}`,
+             zA: null,
+             needed: mb
+           }
+         }(mb.rootName, rb) : null;
+         this.targetsLive = !0 === (null === mb || void 0 === mb ? void 0 : mb.live) && null !== Sb;
+         let ab = null;
+         this.targetsLive && mb && Sb && this.live && (this.livePos[0] = Sb[0], this.livePos[1] = Sb[1], this.livePos[2] = Sb[2], this.liveVersion = this.live.version(), ab = this.live.line(mb.rootName, Sb));
+         const lb = null === kb ? Ik : function(bb, Lb, Qb) {
+             const Yb = function(bb, Lb, Qb) {
+               const Yb = xQ(bb);
+               if (null === Yb) return null;
+               const Vb = `${pk}lookPortMode_${Yb}`,
+                 Hb = KY(Lb);
+               if (Hb && Qb) return {
+ ... (53 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L296-L303` → after: `L15917-L16009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15917-L16009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L15917-L16009) · [Before (L296-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L296-L303)

```diff
-       beacon(ss, Cs, ts, ks) {
-         if (this.goesDirect(Cs, ts)) return null;
-         const os = Es({
-           token: this.token,
-           contentType: ts,
-           target: ss
-         }, Cs);
-         return ks.sendUploadBeacon(this.relay.url, os, os.size)
+       dispose() {
+         this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Ok, this.wA = 0, this.zA = null, this.expr … [truncated]
+       }
+       readAfloat(bb, Lb, Qb) {
+         if (null === Qb || 0 === Lb || !rb() || !jk(this.resolve(bb, Lb).rootName)) return !1;
+         const Yb = `${Qb[0]},${Qb[1]},${Qb[2]},${Lb}`,
+           Vb = performance.now();
+         return Yb === this.afloatKey && Vb - this.afloatAt < qk ? this.afloat : (this.afloatKey = Yb, this.afloatAt = Vb, function(bb, Lb) {
+           for (const [Qb, Yb, Vb] of Mk) {
+             const Hb = Lb(bb[0] + Qb, bb[1] + Yb, bb[2] + Vb);
+             if (void 0 === Hb || null !== Hb && !jk(Hb)) return !1
+           }
+           return !0
+         }(Qb, ((Lb, Qb, Yb) => function(bb, Lb, Qb, Yb) {
+           if (!bb.isBlockInLoadedChunk(Lb, Qb, Yb)) return;
+           const Vb = bb.getBlockId(Lb, Qb, Yb);
+ ... (77 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L305-L306` → after: `L16011-L16030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16011-L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16011-L16030) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L305-L306)

```diff
-       goesDirect(ss, Cs) {
-         return this.refused || this.nowMs() < this.skipUntilMs || ss.byteLength > this.relay.maxBytes || "video/mp4" === Cs
+       resolve(bb, Lb) {
+         const {
+           rootId: Qb,
+           rootName: Yb
+         } = bb.getMetaInfo(Lb), Vb = (0, VQ.k)(Yb) ? Lb : Qb;
+         let Hb = this.byRootId.get(Vb);
+         const Sb = rb();
+         if (void 0 === Hb || Hb.nuclear !== Sb) {
+           var fb;
+           const Qb = function(bb) {
+             return zY(Jk, bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb)
+           }(Yb, bb.blockIdToBlockName(Lb));
+           Hb = {
+             info: Qb,
+             rootName: Yb,
+             live: null !== Qb && !0 === (null === (fb = this.live) || void 0 === fb ? void 0 : fb.handles(Yb)),
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L311` → after: `L16136-L16150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16136-L16150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16136-L16150) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L311)

```diff
-       return void 0 === (null === ss || void 0 === ss ? void 0 : ss.relay) ? null : new Ps(ss.token, ss.relay)
+       const Lb = bb.split("|")[0];
+       if (!dL(Lb)) return ck;
+       const Qb = zL[Lb];
+       if (yL(Qb)) return yk;
+       const Yb = DT(bb);
+       return WL(Qb) ? [
+         [-Yb[0], -Yb[1], -Yb[2]]
+       ] : fV(Qb) ? function(bb, Lb) {
+         const Qb = bb[0] - 2 * Lb[0],
+           Yb = bb[2] - 2 * Lb[2],
+           Vb = [];
+         for (let Hb = -1; Hb <= 1; Hb++)
+           for (let Lb = -1; Lb <= 1; Lb++) Vb.push([Qb + Hb, bb[1], Yb + Lb]);
+         return Vb
+       }([0, 0, 0], Yb) : ck
```

#### 39. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L315` → after: `L16157-L16263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16157-L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16157-L16263) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L315)

```diff
-         this.relays = new Map
+         this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
+       }
+       index(bb) {
+         this.indexed = !0;
+         for (const Lb of iL)
+           for (const Qb of Wk(Lb)) {
+             const Lb = bb.blockNameToBlockId(Qb, !0),
+               Yb = Zk(Qb);
+             null !== Lb && Yb.length > 0 && (this.offsetsList.push(Yb), this.offsetsIndexById[Lb] = this.offsetsList.length)
+           }
+       }
+       onAfterRender(bb, Lb) {
+         this.indexed || this.index(bb);
+         const Qb = performance.now();
+         if (Qb - this.lastCheckMs < 100) return;
+         this.lastCheckMs = Qb, this.checks++;
+ ... (91 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L317-L319` → after: `L16265-L16301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16265-L16301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16265-L16301) · [Before (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L317-L319)

```diff
-       for (ss) {
-         let Cs = this.relays.get(ss.recordingId);
-         return void 0 === Cs && (Cs = Os(ss.partJoiner), this.relays.set(ss.recordingId, Cs)), Cs
+       refresh(bb) {
+         const Lb = function(bb, Lb) {
+             const Qb = new Set,
+               Yb = [];
+             for (const {
+                 pos: Vb,
+                 offsets: Hb
+               }
+               of bb)
+               for (const [bb, Sb, rb] of Hb) {
+                 const Hb = Vb[0] + bb,
+                   fb = Vb[1] + Sb,
+                   mb = Vb[2] + rb,
+                   Ab = `${Hb},${fb},${mb}`;
+                 Qb.has(Ab) || (Qb.add(Ab), Lb(Hb, fb, mb) && Yb.push([Hb, fb, mb]))
+               }
+ ... (21 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L322-L335` → after: `L16304-L16413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16304-L16413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16304-L16413) · [Before (L322-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L322-L335)

```diff
-   },
-   43103: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => fs,
-       g: () => qs,
-       k: () => zs
-     });
-     var ks = ts(43068),
-       os = ts(1444),
-       Es = ts(43094);
-     const Ps = 1024;
- 
-     function Os(ss) {
-       return 6e4 + Math.ceil(ss / 16384 * 1e3)
+     const bi = 1 / .6,
+       Li = 200,
+       Qi = {
+         colours: [
+           [127, 233, 255],
+           [180, 140, 255]
+         ],
+         life: [.12, .22],
+         size: [.12, .2],
+         perBlock: 3
+       },
+       Yi = {
+         colours: [
+           [120, 255, 150],
+           [200, 255, 120]
+         ],
+ ... (94 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L339-L346` → after: `L16418-L16537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16418-L16537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16418-L16537) · [Before (L339-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L339-L346)

```diff
-       const os = new FormData;
-       let Es = Cs.byteLength + Ps;
-       for (const [Ps, Os] of Object.entries(ss.fields)) os.append(Ps, Os), Es += (0, ks.h)(Ps) + (0, ks.h)(Os);
-       return os.append("file", new Blob([Cs], {
-         type: ts
-       })), {
-         form: os,
-         byteLength: Es
+       const Yb = bb.split("|")[0];
+       return "Air" !== Lb || Qb || ! function(bb) {
+         const Lb = bb.split("|")[0];
+         return void 0 !== nL[Lb] || Si.has(Lb)
+       }(Yb) ? null : bb
+     }
+     class fi {
+       constructor() {
+         this.lastTapAt = -1 / 0
+       }
+       isNewPress(bb) {
+         const Lb = bb - this.lastTapAt >= 300;
+         return this.lastTapAt = bb, Lb
+       }
+     }
+     class mi {
+ ... (104 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L355` → after: `L16542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16542) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L355)

```diff
-       if (ss < 200 || ss > 299) throw hs("POST", ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+       return "Reactor Frame" === DQ("reactor", bb)
```

#### 44. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L358-L359` → after: `L16545-L16546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16545-L16546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16545-L16546) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L358-L359)

```diff
-     function xs(ss, Cs) {
-       if ((ss < 200 || ss > 299) && (!Cs || 412 !== ss)) throw hs("PUT", ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     function Ti(bb) {
+       return eQ("reactor", bb) && !Gi(bb) && (bb.startsWith("Reactor Glass") || bb.startsWith("Reactor Port"))
```

#### 45. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L361-L368` → after: `L16548-L16589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16548-L16589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16548-L16589) · [Before (L361-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L361-L368)

```diff
-     async function Ds(ss) {
-       var Cs, ts;
-       if (ss.ok) return null;
-       let ks;
-       try {
-         ks = await ss.text()
-       } catch (os) {
-         return console.warn("Session replay couldn't read storage's error answer", os), null
+     const ki = "baf2Goal";
+     class ii {
+       constructor() {
+         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [iV.i.subscribe("setDirectionArrow", (bb => {
+           let {
+             id: Lb,
+             position: Qb
+           } = bb;
+           Lb === ki && (this.goal = Qb, this.checkedAt = -1 / 0)
+         })), iV.i.subscribe("clearDirectionArrow", (bb => {
+           let {
+             id: Lb
+           } = bb;
+           null !== Lb && Lb !== ki || (this.goal = null, this.open = null)
+         }))]
+       }
+ ... (26 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L373` → after: `L16593-L16604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16593-L16604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16593-L16604) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L373)

```diff
-       constructor(ss) {
+       constructor() {
+         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
+           this.boxStale = !0
+         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.xJ = () => {
+           this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
+         }, this.sizes = new ResizeObserver((bb => {
+           for (const Lb of bb) Lb.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Lb.target, Lb.borderBoxSize[0].inlineSize / 2)
+         })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
+           this.queued = !1, this.lG || this.clear()
+         }, window.addEventListener("resize", this.xJ)
+       }
+       onAfterRender(bb, Lb) {
```

#### 47. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L375-L376` → after: `L16606-L16613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16606-L16613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16606-L16613) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L375-L376)

```diff
-         let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = ss, this.deadline = void 0, this.relay = void 0, this.deadline = ts.deadline, this.relay = null !== (Cs = ts.relay) && void 0 !== Cs ? Cs : null
+         this.api = bb, this.project = null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.projectWorldPosToScreenPos) && void 0 !== Qb ? Qb : null, this.queued || this.lG || (this.queued = !0, queueMicrotask(this.run))
+       }
+       dispose() {
+         this.lG = !0;
+         for (const bb of this.moved.keys()) bb.style.transform = "";
+         this.moved.clear();
+         for (const bb of this.sideLabels.keys()) bb.style.transform = "";
+         this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.xJ)
```

#### 48. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L378-L379` → after: `L16615-L16636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16615-L16636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16615-L16636) · [Before (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L378-L379)

```diff
-       requestPutUrl(ss) {
-         return this.presign(ss)
+       clear() {
+         for (const Hb of this.moved.keys()) Hb.isConnected || this.moved.delete(Hb);
+         for (const Hb of this.sideLabels.keys()) Hb.isConnected || this.sideLabels.delete(Hb);
+         if (0 === this.arrows.length) return;
+         const bb = performance.now(),
+           Lb = bb - this.refreshedAt > 1e3;
+         Lb && (this.refreshedAt = bb, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
+         const Qb = this.trackerBox(),
+           Yb = this.barsBox(),
+           Vb = this.toastBox(Lb);
+         (Qb || Yb || Vb) && Lb && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
+         for (let Hb = 0; Hb < this.arrows.length; Hb++) {
+           const Lb = this.arrows[Hb];
+           this.labelOffsets.set(Lb, this.runLabelAside(Lb, bb));
+           const Sb = (Qb ? this.shiftLeftOf(Lb, Qb) : 0) || this.shiftOnScreen(Lb),
+             rb = Math.min(Yb ? this.liftAbove(Lb, Yb, Sb) : 0, Vb ? this.liftAbove(Lb, Vb, Sb) : 0),
+ ... (6 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L381-L382` → after: `L16638-L16655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16638-L16655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16638-L16655) · [Before (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L381-L382)

```diff
-       requestPostTargets(ss) {
-         return this.presign(ss)
+       trackerBox() {
+         var bb, Lb;
+         const Qb = null !== (bb = this.tracker) && void 0 !== bb && bb.isConnected ? this.tracker : null !== (Lb = this.trackers[0]) && void 0 !== Lb ? Lb : null;
+         if (Qb !== this.tracker && this.watch(Qb), this.boxStale && Qb) {
+           var Yb, Vb, Hb;
+           this.boxStale = !1;
+           const bb = Qb.closest(".NoRoom") ? null : Qb.getBoundingClientRect(),
+             Lb = bb && bb.width > 0 ? null === (Yb = this.hud) || void 0 === Yb ? void 0 : Yb.getBoundingClientRect() : void 0,
+             Sb = bb && Lb ? Math.max(bb.top, Lb.top) : null !== (Vb = null === bb || void 0 === bb ? void 0 : bb.top) && void 0 !== Vb ? Vb : 0,
+             rb = bb && Lb ? Math.min(bb.bottom, Lb.bottom) : null !== (Hb = null === bb || void 0 === bb ? void 0 : bb.bottom) && void 0 !== Hb ? Hb : 0;
+           this.box = bb && bb.width > 0 && rb > Sb ? {
+             left: bb.left,
+             top: Sb,
+             right: bb.right,
+             bottom: rb
+           } : null
+ ... (2 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L384-L423` → after: `L16657-L16710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16657-L16710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16657-L16710) · [Before (L384-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L384-L423)

```diff
-       async presign(ss) {
-         const Cs = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(ss),
-           signal: this.signal(6e4)
-         });
-         if (!Cs.ok) throw new Es.c(`Segment presign failed with ${Cs.status}`, Cs.status);
-         return await Cs.json()
-       }
-       async put(ss, Cs, ts, os) {
-         const Es = await this.sendThroughRelay({
-           method: "PUT",
-           url: ss,
- ... (24 more removed lines; see GitHub link above)
+       barsBox() {
+         if (this.barsStale) {
+           var bb;
+           this.barsStale = !1;
+           const Lb = null === (bb = this.statBars[0]) || void 0 === bb ? void 0 : bb.getBoundingClientRect();
+           this.bars = Lb && Lb.width > 0 && Lb.height > 0 ? {
+             left: Lb.left,
+             top: Lb.top,
+             right: Lb.right,
+             bottom: Lb.bottom
+           } : null
+         }
+         return this.bars
+       }
+       toastBox(bb) {
+         var Lb;
+ ... (38 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L425-L432` → after: `L16712-L16717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16712-L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16712-L16717) · [Before (L425-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L425-L432)

```diff
-           form: Es,
-           byteLength: Ps
-         } = zs(ss, Cs, ts), hs = {
-           method: "POST",
-           body: Es,
-           signal: this.signal(Os(Ps))
-         }, xs = Ps <= ks.d ? await ks.e.fetch(ss.url, hs, Ps, ts) : await fetch(ss.url, hs);
-         ps(xs.status, await Ds(xs))
+           y: Vb
+         } = Yb, Hb = Yb.x + (null !== (Qb = this.labelOffsets.get(bb)) && void 0 !== Qb ? Qb : 0), Sb = this.em, {
+           halfWidth: rb,
+           labelled: fb
+         } = this.extentOf(bb), mb = Vb - Sb, Ab = Hb + rb;
+         return Vb + Sb * (fb ? 6.2 : 3) < Lb.top || mb > Lb.bottom || Ab < Lb.left - 6 || Hb - rb > Lb.right ? 0 : Math.max(Lb.left - 6 - Ab, 6 - (Hb - rb))
```

#### 52. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L434-L435` → after: `L16719-L16726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16719-L16726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16719-L16726) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L434-L435)

```diff
-       async sendThroughRelay(ss, Cs, ts) {
-         return null === this.relay ? null : await this.relay.send(ss, Cs, ts, this.signal(Os(Cs.byteLength)), this.deadline)
+       shiftOnScreen(bb) {
+         var Lb;
+         const Qb = this.anchorOf(bb);
+         if (!Qb) return 0;
+         const {
+           halfWidth: Yb
+         } = this.extentOf(bb), Vb = Qb.x + (null !== (Lb = this.labelOffsets.get(bb)) && void 0 !== Lb ? Lb : 0), Hb = Vb + Yb - (this.innerWidth - 6);
+         return Hb > 0 ? -Hb : Math.max(0, 6 - (Vb - Yb))
```

#### 53. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L437-L439` → after: `L16728-L16738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16728-L16738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16728-L16738) · [Before (L437-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L437-L439)

```diff
-       signal(ss) {
-         const Cs = (0, os.A)(ss);
-         return void 0 === this.deadline ? Cs : (0, os.n)([this.deadline, Cs])
+       runLabelAside(bb, Lb) {
+         var Qb;
+         let Yb = null;
+         for (let Sb = 0; Sb < bb.children.length; Sb++) bb.children[Sb].classList.contains("DirectionArrowLabel") && (Yb = bb.children[Sb]);
+         if (!Yb) return 0;
+         const Vb = bb.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(bb) : null,
+           Hb = (Vb && this.api ? this.side.sideOf(this.api, {
+             x: Vb.x / this.innerWidth * 100,
+             y: Vb.y / this.innerHeight * 100
+           }, Lb, this.project) : 0) * this.halfWidthOf(Yb);
+         return Hb !== (null !== (Qb = this.sideLabels.get(Yb)) && void 0 !== Qb ? Qb : 0) && (Yb.style.transform = 0 === Hb ? "" : `translateX(-50%) translateX(${Hb}px)`, 0 === Hb ? this.sideLabels.delete(Yb) : this.sideLabels.set(Yb, Hb)), Hb
```

#### 54. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L441-L446` → after: `L16740-L16746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16740-L16746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16740-L16746) · [Before (L441-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L441-L446)

```diff
-     }
-     class fs {
-       async requestPutUrl(ss) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
+       extentOf(bb) {
+         let Lb = this.em,
+           Qb = !1;
+         for (let Yb = 0; Yb < bb.children.length; Yb++) {
+           const Vb = bb.children[Yb],
+             Hb = Vb.classList.contains("DirectionArrowLabel");
+           Qb ||= Hb, (Hb || Vb.classList.contains("DirectionArrowDistance")) && (Lb = Math.max(Lb, this.halfWidthOf(Vb)))
```

#### 55. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L451-L457` → after: `L16749-L16750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16749-L16750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16749-L16750) · [Before (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L451-L457)

```diff
-           targets: Array.from({
-             length: ss.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+           halfWidth: Lb,
+           labelled: Qb
```

#### 56. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L460-L461` → after: `L16753-L16755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16753-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16753-L16755) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L460-L461)

```diff
-       put() {
-         return Promise.resolve()
+       halfWidthOf(bb) {
+         let Lb = this.halfWidths.get(bb);
+         return void 0 === Lb && (Lb = bb.offsetWidth / 2, this.halfWidths.set(bb, Lb), this.sizes.observe(bb), this.labels.add(bb)), Lb
```

#### 57. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L463-L464` → after: `L16757-L16773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16757-L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16757-L16773) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L463-L464)

```diff
-       post() {
-         return Promise.resolve()
+       forgetGoneLabels() {
+         for (const bb of this.labels) bb.isConnected || (this.sizes.unobserve(bb), this.halfWidths.delete(bb), this.labels.delete(bb))
+       }
+       anchorOf(bb) {
+         const Lb = bb.style.translate,
+           Qb = this.anchors.get(bb);
+         if (Qb && Qb.translate === Lb && Qb.innerWidth === this.innerWidth && Qb.innerHeight === this.innerHeight) return Qb;
+         const Yb = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Lb);
+         if (!Yb) return null;
+         const Vb = {
+           translate: Lb,
+           x: parseFloat(Yb[1]) / 100 * this.innerWidth,
+           y: parseFloat(Yb[2]) / 100 * this.innerHeight,
+           innerWidth: this.innerWidth,
+           innerHeight: this.innerHeight
+         };
+ ... (1 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L467-L473` → after: `L16776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16776) · [Before (L467-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L467-L473)

```diff
-   },
-   43040: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Ps
-     });
-     var ks = ts(38790),
-       os = ts.n(ks);
+     const li = "Baf2ArrowText";
```

#### 59. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L475-L476` → after: `L16778-L16780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16778-L16780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16778-L16780) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L475-L476)

```diff
-     function Es() {
-       return os()('(()=>{var ss={10:(ss,Cs,ts)=>{function ks(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function os(ss){return ss instanceof Uint8Array&&(!ks()||!Buffer.isBuffer(ss))}function Es(ss){return ss  … [truncated]
+     function Ni(bb, Lb) {
+       const Qb = bb.rows.find((bb => bb.current));
+       return pb(bb.tutorial) && null !== Qb && void 0 !== Qb && Qb.item && KV(Qb) && gb(Qb.item).includes(Lb) ? Qb.item : null
```

#### 60. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L478-L481` → after: `L16782-L16784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16782-L16784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16782-L16784) · [Before (L478-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L478-L481)

```diff
-     class Ps {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = ss, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+     const si = new class {
+       constructor(bb) {
+         this.select = bb, this.picks = new Map
```

#### 61. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L483-L498` → after: `L16786-L16788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16786-L16788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16786-L16788) · [Before (L483-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L483-L498)

```diff
-       pack(ss) {
-         return new Promise(((Cs, ts) => {
-           var ks;
-           const os = null !== (ks = this.worker) && void 0 !== ks ? ks : this.start();
-           if (null === os) return void ts(this.failure);
-           const Es = this.nextId++;
-           this.waiting.set(Es, {
-             resolve: Cs,
-             reject: ts
-           });
-           const Ps = {
-             id: Es,
-             text: ss
-           };
-           os.postMessage(Ps), this.watchdog ??= this.startWatchdog()
-         }))
+       open(bb, Lb, Qb) {
+         const Yb = Ni(Lb, bb);
+         null !== Yb && this.wX(bb, Yb, Qb)
```

#### 62. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L500-L501` → after: `L16790-L16798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16790-L16798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16790-L16798) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L500-L501)

```diff
-       forgetWaiting() {
-         this.waiting.clear(), this.stopWatchdog()
+       follow(bb, Lb) {
+         if (rb())
+           for (const [Qb, {
+               item: Yb,
+               had: Vb
+             }] of this.picks) {
+             const Hb = Ni(bb, Qb);
+             Hb !== Yb && (null !== Hb && Lb(Yb) > Vb ? this.wX(Qb, Hb, Lb) : this.picks.delete(Qb))
+           } else this.picks.clear()
```

#### 63. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L503-L504` → after: `L16800-L16801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16800-L16801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16800-L16801) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L503-L504)

```diff
-       close() {
-         this.fail(new Error("page recording packer closed"))
+       clear() {
+         this.picks.clear()
```

#### 64. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L506-L511` → after: `L16803-L16835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16803-L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16803-L16835) · [Before (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L506-L511)

```diff
-       start() {
-         if (null !== this.failure) return null;
-         try {
-           this.worker = new Es
-         } catch (ss) {
-           return this.broke(`didn't start: ${String(ss)}`), null
+       wX(bb, Lb, Qb) {
+         this.picks.set(bb, {
+           item: Lb,
+           had: Qb(Lb)
+         }), this.select(bb, Lb)
+       }
+     }(aV.t);
+ 
+     function xi(bb) {
+       return Lb => {
+         let Qb = 0;
+         for (const Yb of bb.getInventoryItems())(null === Yb || void 0 === Yb ? void 0 : Yb.name) === Lb && (Qb += null === Yb.amount ? 1 : Math.max(Yb.amount, 0));
+         return Qb
+       }
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L513-L534` → after: `L16837-L16864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16837-L16864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16837-L16864) · [Before (L513-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L513-L534)

```diff
-         return this.worker.onmessage = ss => {
-           const {
-             id: Cs,
-             bytes: ts,
-             inflatedBytes: ks
-           } = ss.data, os = this.waiting.get(Cs);
-           this.waiting.delete(Cs), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === os || void 0 === os || os.resolve({
-             bytes: ts,
-             inflatedBytes: ks
-           })
-         }, this.worker.onerror = ss => {
-           this.broke(ss.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
-       }
- ... (6 more removed lines; see GitHub link above)
+         return Qb
+       }(bb, Lb)))
+     }
+ 
+     function ei() {
+       return (0, aV.B)(zH(Object.keys(Pb), aH)), () => {
+         (0, aV.B)([])
+       }
+     }
+ 
+     function Ki(bb, Lb, Qb) {
+       var Yb, Vb;
+       const Hb = bb.getTargetedBlock();
+       if (!Hb || ! function(bb, Lb, Qb) {
+           if ("Chest" !== Lb) return !1;
+           const Yb = bb.split("|")[0];
+ ... (12 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L536-L537` → after: `L16866-L16884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16866-L16884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16866-L16884) · [Before (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L536-L537)

```diff
-       stopWatchdog() {
-         this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
+       onAltAction(bb, Lb, Qb) {
+         const Yb = bb.getTargetedBlock();
+         if (!Yb || function(bb) {
+             const Lb = bb.split("|")[0];
+             return dL(Lb) || null !== XY(Lb) || xb(Lb) || HQ.d.includes(Lb)
+           }(Qb) && !oi.has(Qb.split("|")[0])) return;
+         const Vb = bb.UHb(Lb);
+         if (!Vb || !oi.has(Vb.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
+         const Hb = Vb.typeObj.id,
+           [Sb, rb, fb] = Yb.fk,
+           mb = bb.getBlockId(Sb, rb, fb),
+           Ab = eb.f[mb];
+         (0 === mb || null !== Ab && void 0 !== Ab && Ab.lX || null !== Ab && void 0 !== Ab && Ab.canBePlacedOver) && bb.isSolidToPlayerBlockId(Hb) && bb.canModifyBlockAt(Sb, rb, fb) && bb.GHb(Sb, rb, fb, Hb) && !bb.GHb(Sb, rb, fb, Hb, Lb) && (this.lastAt = Date.now(), this.toasts … [truncated]
+           baf2ToastText: [(0, ub._d)({
+             translationKey: "buildAFactory2Game:beltStepBack"
+           }, ub.G.whiteUiText)],
+ ... (3 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L539-L540` → after: `L16886-L16889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16886-L16889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16886-L16889) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L539-L540)

```diff
-       broke(ss) {
-         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${ss}`), this.fail(new Error(`page recording worker failed: ${ss}`))
+     }
+     class Ii {
+       constructor(bb) {
+         this.show = bb, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
```

#### 68. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L542` → after: `L16891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16891) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L542)

```diff
-       fail(ss) {
+       onMining(bb, Lb, Qb) {
```

#### 69. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L544-L549` → after: `L16893-L16906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16893-L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16893-L16906) · [Before (L544-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L544-L549)

```diff
-         this.failure ??= ss, this.stopWatchdog(), null === (Cs = this.worker) || void 0 === Cs || Cs.terminate(), this.worker = null;
-         for (const {
-             reject: ts
-           }
-           of this.waiting.values()) ts(ss);
-         this.waiting.clear()
+         if (!Lb) return this.started = null, void this.gatedThisHold.clear();
+         if (!bb) return void(this.started = null);
+         const Vb = `${bb.x},${bb.y},${bb.z},${bb.zA}`;
+         if (Vb === this.started) return;
+         this.started = Vb;
+         const Hb = PY(bb.y) ? ek(bb.block, bb.zA, bb.level) : null;
+         if (null === Hb || this.gatedThisHold.has(Vb)) return;
+         this.gatedThisHold.add(Vb);
+         const Sb = bb.block.split("|")[0];
+         Qb - (null !== (Yb = this.hintedAt.get(Sb)) && void 0 !== Yb ? Yb : -1 / 0) < 5e3 || (this.hintedAt.set(Sb, Qb), this.show({
+           baf2ToastText: Kk(Hb, bb.block),
+           baf2ToastMs: 2500,
+           baf2ToastStyle: "baf2ToastWarn"
+         }))
```

#### 70. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L552-L557` → after: `L16909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16909) · [Before (L552-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L552-L557)

```diff
-   },
-   43018: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => os
-     });
-     var ks = ts(43021);
+     var Ei = Qb(40);
```

#### 71. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L559-L560` → after: `L16911-L16929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16911-L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16911-L16929) · [Before (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L559-L560)

```diff
-     function os(ss) {
-       const Cs = (new TextEncoder).encode(ss);
+     function Oi(bb, Lb) {
+       const Qb = [...bb.baf2CoreBankPaused];
+       for (const [Vb] of bb.baf2CoreBanked) Qb.push(Vb);
+       for (const Sb of Vb) {
+         for (const {
+             item: bb
+           }
+           of Sb.cost) Qb.push(bb);
+         for (const bb of Sb.newDeposits) Qb.push(bb.block);
+         for (const bb of Sb.unlocks) Qb.push(bb, Jb(bb));
+         Sb.reward && Qb.push(Sb.reward);
+         for (const {
+             item: bb
+           }
+           of null !== (Yb = null === (Hb = Sb.charge) || void 0 === Hb ? void 0 : Hb.items) && void 0 !== Yb ? Yb : []) {
+           var Yb, Hb;
+ ... (3 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L562-L563` → after: `L16931-L16932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16931-L16932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16931-L16932) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L562-L563)

```diff
-         bytes: (0, ks.d)(Cs),
-         inflatedBytes: Cs.byteLength
+         message: bb,
+         itemNames: Lb([...new Set(Qb)])
```

#### 73. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L566-L572` → after: `L16935-L17060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR16935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L16935-L17060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L16935-L17060) · [Before (L566-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L566-L572)

```diff
-   },
-   43043: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Es
-     });
-     const ks = 20;
-     let os = Date.now() - performance.now();
+     const Bi = "baf2MultiblockGuide";
+     const ti = new Map;
+     const Ci = function(bb, Lb, Qb, Vb) {
+       let {
+         localPlayerId: Hb
+       } = Vb;
+       const Sb = new yS,
+         rb = new Mw,
+         mb = new hw,
+         Ab = new Ow(mb),
+         Fb = (bb, Lb) => {
+           Lb ? Ab.observe(bb) : Ab.unobserve(bb)
+         },
+         wb = new Ew,
+         Xb = new Cw(Fb),
+         Gb = bb => Xb.covers(bb),
+ ... (110 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L574-L585` → after: `L17062-L17083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17062-L17083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17062-L17083) · [Before (L574-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L574-L585)

```diff
-     function Es() {
-       const ss = performance.now(),
-         Cs = Date.now();
-       return Math.abs(Cs - (ss + os)) > ks && (os = Cs - ss), ss + os
-     }
-   },
-   43052: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Es
-     });
-     var ks = ts(43060),
-       os = ts(1438);
+       function JL(bb) {
+         var Lb, Qb, Yb, Vb, Hb, Sb, fb;
+         "core" === (null === (Lb = rb.get()) || void 0 === Lb ? void 0 : Lb.kind) && "core" !== (null === bb || void 0 === bb ? void 0 : bb.kind) && ib.send(lb, {
+           baf2CoreAction: "close"
+         }), "power" === (null === (Qb = rb.get()) || void 0 === Qb ? void 0 : Qb.kind) && "power" !== (null === bb || void 0 === bb ? void 0 : bb.kind) && ib.send("baf2PowerClose", null), "water" === (null === (Yb = rb.get()) || void 0 === Yb ? void 0 : Yb.kind) && "water" !== (n … [truncated]
+           baf2WaterAction: "close"
+         }), "terminal" === (null === (Vb = rb.get()) || void 0 === Vb ? void 0 : Vb.kind) && "terminal" !== (null === bb || void 0 === bb ? void 0 : bb.kind) && ib.send(SL, {
+           baf2TerminalAction: "close"
+         }), "islands" === (null === (Hb = rb.get()) || void 0 === Hb ? void 0 : Hb.kind) && "islands" !== (null === bb || void 0 === bb ? void 0 : bb.kind) && PL();
+         const mb = QL.getStatus();
+         "collider" === (null === (Sb = rb.get()) || void 0 === Sb ? void 0 : Sb.kind) && "collider" !== (null === bb || void 0 === bb ? void 0 : bb.kind) && mb && ib.send(FL, {
+           baf2ColAt: mb.baf2ColAt,
+           baf2ColAction: "close"
+         });
+         const Ab = bb => "reactor" === bb || "battery" === bb;
+         if (Ab(null === (fb = rb.get()) || void 0 === fb ? void 0 : fb.kind) && !Ab(null === bb || void 0 === bb ? void 0 : bb.kind)) {
+ ... (6 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L587-L590` → after: `L17085-L17086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17085-L17086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17085-L17086) · [Before (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L587-L590)

```diff
-     function Es() {
-       return {
-         segmentUploadUrl: `${os.clientSideServerUrls.indexUrl}${ks.m}`,
-         manifestUrl: `${os.clientSideServerUrls.indexUrl}${ks.j}`
+       function eL() {
+         (0, YV.m)(), JL(null)
```

#### 76. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L594` → after: `L17518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17518) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L594)

```diff
-   43068: (ss, Cs, ts) => {
+   42091: (bb, Lb, Qb) => {
```

#### 77. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L597-L598` → after: `L17521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17521) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L597-L598)

```diff
-       e: () => Ps,
-       h: () => Es
+       g: () => rb
```

#### 78. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L600-L601` → after: `L17523-L17525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17523-L17525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17523-L17525) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L600-L601)

```diff
-     var ks = ts(2004);
-     const os = 32768;
+     var Yb = Qb(445),
+       Vb = Qb(36829),
+       Hb = Qb(5354);
```

#### 79. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L604` → after: `L17528-L17529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17528-L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17528-L17529) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L604)

```diff
-       return (new TextEncoder).encode(ss).byteLength
+       const Lb = (0, Hb.c)(bb);
+       return (0, Yb.ec)(bb, void 0 === Lb ? void 0 : (0, Vb.displayNameOf)(Lb))
```

#### 80. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L606-L649` → after: `L17531-L17568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17531-L17568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17531-L17568) · [Before (L606-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L606-L649)

```diff
-     const Ps = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(ss, Cs, ts, os) {
-         if (this.inFlightBytes + ts > 49152) return await fetch(ss, Cs);
-         this.inFlightBytes += ts, this.countLabel(os, 1);
-         const Es = () => {
-           this.inFlightBytes -= ts, this.countLabel(os, -1)
-         };
-         let Ps;
-         try {
-           Ps = await fetch(ss, {
-             ...Cs,
-             keepalive: !0
-           })
- ... (28 more removed lines; see GitHub link above)
+ 
+     function rb(bb, Lb) {
+       return bb(Sb(Lb))
+     }
+   },
+   42131: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb) {
+       const Yb = new Set,
+         Vb = new ResizeObserver(Qb),
+         Hb = () => {
+           const Lb = new Set(document.querySelectorAll(bb));
+           let Hb = !1;
+           for (const bb of Yb) Lb.has(bb) || (Vb.unobserve(bb), Yb.delete(bb), Hb = !0);
+           for (const bb of Lb) Yb.has(bb) || (Vb.observe(bb), Sb.observe(bb, {
+             attributes: !0,
+             attributeFilter: ["class", "style"]
+ ... (22 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L653` → after: `L17575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17575) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L653)

```diff
-   43073: (ss, Cs, ts) => {
+   42105: (bb, Lb, Qb) => {
```

#### 82. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L655` → after: `L17577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17577) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L655)

```diff
-       c: () => Ps
+       b: () => rb
```

#### 83. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L657-L678` → after: `L17579-L17594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17579-L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17579-L17594) · [Before (L657-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L657-L678)

```diff
-     var ks = ts(43068),
-       os = ts(1444);
-     const Es = 6e4;
-     async function Ps(ss, Cs) {
-       const ts = JSON.stringify(Cs);
-       try {
-         const Cs = await ks.e.fetch(ss, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
-           body: ts,
-           signal: (0, os.A)(Es)
-         }, (0, ks.h)(ts));
-         return await async function(ss) {
-           if (!ss.ok) return 413 === ss.status ? "refused" : "retryLater";
- ... (6 more removed lines; see GitHub link above)
+     var Yb = Qb(42103);
+     const Vb = 5,
+       Hb = [0, 0, 0],
+       Sb = {
+         x: 0,
+         y: 0,
+         distSq: 0
+       };
+ 
+     function rb(bb, Lb, Qb, rb, fb, mb) {
+       let [Ab, Fb, wb] = rb;
+       const Xb = (Ab + .5 - Qb[0]) ** 2 + (Fb - Qb[1]) ** 2 + (wb + .5 - Qb[2]) ** 2;
+       let Gb = null;
+       Xb <= mb ** 2 && (Hb[0] = Ab + .5, Hb[1] = Fb + fb, Hb[2] = wb + .5, Gb = Lb.projectWorldPosToViewport(Hb));
+       const Tb = null !== Gb && Gb.x > -Vb && Gb.x < 100 + Vb && Gb.y > -Vb && Gb.y < 100 + Vb;
+       return (0, Yb.h)(bb, !Tb), Tb ? (Sb.x = Gb.x, Sb.y = Gb.y, Sb.distSq = Xb, Sb) : null
```

#### 84. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L681` → after: `L17597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17597) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L681)

```diff
-   43079: (ss, Cs, ts) => {
+   42097: (bb, Lb, Qb) => {
```

#### 85. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L684` → after: `L17600-L17601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17600-L17601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17600-L17601) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L684)

```diff
-       d: () => zs
+       d: () => rb,
+       f: () => Sb
```

#### 86. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L686-L689` → after: `L17603-L17604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17603-L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17603-L17604) · [Before (L686-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L686-L689)

```diff
-     var ks = ts(43068);
-     const os = 16384,
-       Es = 100,
-       Ps = (0, ks.h)(',"domSegments":[]');
+     var Yb = Qb(1243);
+     const Vb = "(max-height: 420px), (max-width: 650px)";
```

#### 87. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L691-L724` → after: `L17606-L17607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17606-L17607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17606-L17607) · [Before (L691-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L691-L724)

```diff
-     function Os(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : os;
-       const {
-         domSegments: Os,
-         ...zs
-       } = ss.manifest, hs = () => ({
-         ...ss,
-         manifest: {
-           ...zs,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), ps = (0, ks.h)(JSON.stringify(hs())), xs = [];
-       let Ds = {
- ... (18 more removed lines; see GitHub link above)
+     function Hb() {
+       return (0, Yb.c)(Vb)
```

#### 88. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L728-L752` → after: `L17611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17611) · [Before (L728-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L728-L752)

```diff
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os;
-       return Os(ss, function(ss) {
-         var Cs;
-         return [...ss.creatorGrants.map((ss => ({
-           list: "creatorGrants",
-           value: ss
-         }))), ...ss.manifest.games.map((ss => ({
-           list: "games",
-           value: ss
-         }))), ...ss.manifest.videoSegments.map((ss => ({
-           list: "videoSegments",
-           value: ss
-         }))), ...ss.manifest.telemetrySegments.map((ss => ({
-           list: "telemetrySegments",
-           value: ss
-         }))), ...(null !== (Cs = ss.manifest.domSegments) && void 0 !== Cs ? Cs : []).map((ss => ({
- ... (9 more removed lines; see GitHub link above)
+       return (0, Yb.h)(Vb, bb)
```

#### 89. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L754-L763` → after: `L17613-L17615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17613-L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17613-L17615) · [Before (L754-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L754-L763)

```diff
-   },
-   43094: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => ks
-     });
-     class ks extends Error {
-       constructor(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(ss), this.status = Cs, this.storageCode = ts
-       }
+ 
+     function rb() {
+       return (0, Yb.g)(Vb)
```

#### 90. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L766` → after: `L17618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17618) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L766)

```diff
-   43060: (ss, Cs, ts) => {
+   42103: (bb, Lb, Qb) => {
```

#### 91. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L768-L773` → after: `L17620-L17621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17620-L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17620-L17621) · [Before (L768-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L768-L773)

```diff
-       e: () => Os,
-       i: () => zs,
-       j: () => os,
-       l: () => Es,
-       m: () => ks,
-       q: () => Ps
+       d: () => Sb,
+       h: () => Hb
```

#### 92. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L775-L777` → after: `L17623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17623) · [Before (L775-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L775-L777)

```diff
-     const ks = "/index/replay/segment-upload-url",
-       os = "/index/replay/manifest";
-     const Es = 65536;
+     const Yb = new WeakMap;
```

#### 93. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L780-L783` → after: `L17626-L17641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17626-L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/308.js#L17626-L17641) · [Before (L780-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/308.js#L780-L783)

```diff
-       return {
-         count: Math.ceil(ss.segmentDurationMs / ss.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * ss.bitrate / 8 * (ss.partDurationMs / 1e3)) + 32768
-       }
+       let Lb = Yb.get(bb);
+       return Lb || (Lb = {
+         hidden: bb.hidden,
+         x: NaN,
+         y: NaN
+       }, Yb.set(bb, Lb)), Lb
+     }
+ 
+     function Hb(bb, Lb) {
+       const Qb = Vb(bb);
+       Qb.hidden !== Lb && (Qb.hidden = Lb, bb.hidden = Lb)
+     }
+ 
+     function Sb(bb, Lb, Qb) {
+       const Yb = Vb(bb);
+       Yb.x === Lb && Yb.y === Qb || (Yb.x = Lb, Yb.y = Qb, bb.style.translate = `${Lb}vw ${Qb}vh`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/309.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/309.js#L4-L7)

```diff
-   43149: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Sh,
-       h: () => dq
+   56751: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       PostMatchWinners: () => Gb
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L9-L600` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/309.js#L8-L17) · [Before (L9-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/309.js#L9-L600)

```diff
-     const ks = "0.9.4",
-       os = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: ks
-       };
-     var Es = os;
-     const Ps = "$early_access_features",
-       Os = "$active_feature_flags",
-       zs = "$feature_flag_details",
-       hs = "$feature_flag_errors",
-       ps = "$feature_flag_evaluated_at",
-       xs = "$feature_flag_request_id",
-       Ds = "$minimal_flag_called_events",
-       qs = "$enabled_feature_flags",
- ... (576 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(36881),
+       rb = Qb(56758),
+       fb = Qb(56767),
+       mb = Qb(2476),
+       Ab = Qb(40178),
+       Fb = Qb(40183),
+       wb = Qb(1569);
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L603-L607` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/309.js#L20) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/309.js#L603-L607)

```diff
-       return Xo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
-         return typeof ss
-       } : function(ss) {
-         return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
-       }, Xo(ss)
+       return Sb.e.openMobLineup(bb)
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L611-L629` → after: `L81-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L81-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/309.js#L81-L105) · [Before (L611-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/309.js#L611-L629)

```diff
-       return (Cs = function(ss) {
-         var Cs = function(ss) {
-           if ("object" != Xo(ss) || !ss) return ss;
-           var Cs = ss[Symbol.toPrimitive];
-           if (void 0 !== Cs) {
-             var ts = Cs.call(ss, "string");
-             if ("object" != Xo(ts)) return ts;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(ss)
-         }(ss);
-         return "symbol" == Xo(Cs) ? Cs : Cs + ""
-       }(Cs)) in ss ? Object.defineProperty(ss, Cs, {
-         value: ts,
-         enumerable: !0,
-         configurable: !0,
- ... (3 more removed lines; see GitHub link above)
+       const Hb = (0, Yb.useRef)(null),
+         {
+           width: Sb,
+           height: rb
+         } = (0, Vb.c)(bb);
+       (0, Yb.useEffect)((() => {
+         const Qb = Lb(bb.current);
+         return Hb.current = Qb, () => {
+           Qb.close(), Hb.current = null
+         }
+       }), [bb, Lb]), (0, Yb.useEffect)((() => {
+         Sb <= 0 || rb <= 0 || Hb.current.resize(Sb, rb)
+       }), [Sb, rb]), (0, Yb.useEffect)((() => {
+         Hb.current.show(Qb)
+       }), [Qb])
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L632-L681` → after: `L108-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L108-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/309.js#L108-L113) · [Before (L632-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/309.js#L632-L681)

```diff
-       var ts = Object.keys(ss);
-       if (Object.getOwnPropertySymbols) {
-         var ks = Object.getOwnPropertySymbols(ss);
-         Cs && (ks = ks.filter((function(Cs) {
-           return Object.getOwnPropertyDescriptor(ss, Cs).enumerable
-         }))), ts.push.apply(ts, ks)
-       }
-       return ts
-     }
- 
-     function uo(ss) {
-       for (var Cs = 1; arguments.length > Cs; Cs++) {
-         var ts = null != arguments[Cs] ? arguments[Cs] : {};
-         Cs % 2 ? So(Object(ts), !0).forEach((function(Cs) {
-           Ao(ss, Cs, ts[Cs])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(ts)) : So(Object(ts)).forEach((function(Cs) {
- ... (34 more removed lines; see GitHub link above)
+       let [Qb, Yb, Vb] = bb;
+       return [0, .5, 1].map((bb => ({
+         timeFraction: bb,
+         rotation: {
+           AV: "catmull-rom-spline",
+           point: [Qb, Yb, Vb + (.5 === bb ? Lb : 0)]
```

#### 6. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L683-L684` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/309.js#L115) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/309.js#L683-L684)

```diff
-       };
-       return ks && Ps(Es, ks), ts && Ps(os, ts), Go
+       })))
```

#### 7. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L688-L803` → after: `L119-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L119-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/309.js#L119-L128) · [Before (L688-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/309.js#L688-L803)

```diff
-       return ss && ts ? Cs.length === Object.keys(ts).length && Cs.every((Cs => ss[Cs] === ts[Cs])) : ss === ts
-     }
-     var Bo = class {
-       constructor(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = ss, this.stackParser = Cs, this.modifiers = ts
-       }
-       buildFromUnknown(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const ts = Cs && Cs.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           ks = this.buildCoercingContext(ts, Cs, 0).apply(ss),
-           os = this.buildParsingContext(Cs),
-           Es = this.parseStacktrace(ks, os);
- ... (100 more removed lines; see GitHub link above)
+       return {
+         HV: 3200,
+         loop: !0,
+         rV: {
+           Root: {
+             timeline: [0, .5, 1].map((bb => ({
+               timeFraction: bb,
+               position: {
+                 AV: "catmull-rom-spline",
+                 point: [0, .5 === bb ? .18 : 0, 0]
```

#### 8. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L805-L858` → after: `L130-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L130-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/309.js#L130-L137) · [Before (L805-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/309.js#L805-L858)

```diff
-               ts = Object.getPrototypeOf(ts)
-             }
-           }
-         } catch (ss) {}
-       }
-       buildCoercingContext(ss, Cs) {
-         var ts = this;
-         let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           os = 0,
-           Es = 0,
-           Ps = !1;
-         const Os = new Set,
-           zs = [],
-           hs = {},
-           ps = function(ss, Cs) {
-             let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
- ... (38 more removed lines; see GitHub link above)
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((bb => ({
+               timeFraction: bb,
+               rotation: {
+                 AV: "catmull-rom-spline",
+                 point: [0, .25 === bb ? .12 : .75 === bb ? -.12 : 0, 0]
```

#### 9. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L860-L864` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/309.js#L139) · [Before (L860-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/309.js#L860-L864)

```diff
-               ks && Ms.push(ks)
-             }
-             return uo(uo({}, Hs), {}, {
-               errors: Ms
-             })
+             })))
```

#### 10. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L866-L877` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/309.js#L141-L142) · [Before (L866-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/309.js#L866-L877)

```diff
-           xs = function(ts) {
-             let ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-             return uo(uo({}, Cs), {}, {
-               syntheticException: 0 == ts ? Cs.syntheticException : void 0,
-               mechanism: 0 == ts ? ss : {},
-               apply(ss) {
-                 const Cs = ps(ss, ts, ks + 1);
-                 if (!Cs) throw hs;
-                 return Cs
-               },
-               next: ss => ps(ss, ts + 1)
-             })
+           ArmLeftMesh: {
+             timeline: Hb(bb, Qb)
```

#### 11. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L879-L963` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/309.js#L144-L145) · [Before (L879-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/309.js#L879-L963)

```diff
-           Ds = xs(ks);
-         return uo(uo({}, Ds), {}, {
-           apply: ss => {
-             var Cs;
-             return null !== (Cs = ps(ss, ks)) && void 0 !== Cs ? Cs : this.coerceFallback(Ds)
-           }
-         })
-       }
-     };
-     const bo = /^([a-z][a-z0-9.+-]+):/i,
-       co = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
- 
-     function Ko(ss) {
-       if (!ss || "<anonymous>" === ss) return !1;
-       const Cs = bo.exec(ss);
-       return !Cs || co.includes(Cs[1].toLowerCase())
- ... (69 more removed lines; see GitHub link above)
+           ArmRightMesh: {
+             timeline: Hb(Lb, -Qb)
```

#### 12. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L970-L1122` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/309.js#L165) · [Before (L970-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/309.js#L970-L1122)

```diff
-       const ts = Cs.start + Cs.length,
-         ks = No(ss, Cs);
-       ks && ss.splice(ts + ks === ss.length ? ts : Cs.start, ks)
-     }
- 
-     function eo(ss, Cs) {
-       let ts = Cs.start;
-       for (; ts > 0 && Jo(ss[ts - 1], ss[ts - 1 + Cs.length]);) ts--;
-       return Cs.start - ts
-     }
- 
-     function No(ss, Cs) {
-       const ts = Cs.start + Cs.length;
-       let ks = ts;
-       for (; ss.length > ks && Jo(ss[ks], ss[ks - Cs.length]);) ks++;
-       return ks - ts
- ... (137 more removed lines; see GitHub link above)
+       return Yb.set(bb, Lb), bb
```

#### 13. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1249-L1414` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/309.js#L170) · [Before (L1249-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/309.js#L1249-L1414)

```diff
-       return ss ? {
-         enabled: null !== (Cs = ss.enabled) && void 0 !== Cs ? Cs : fE.enabled,
-         max_bytes: ME(ss.max_bytes, fE.max_bytes)
-       } : uo({}, fE)
-     }
-     var TE = class {
-       constructor(ss) {
-         this._entries = [], this._totalBytes = 0, this._config = HE(ss)
-       }
-       setConfig(ss) {
-         this._config = HE(ss), this._trimToMaxBytes()
-       }
-       add(ss) {
-         const Cs = function(ss) {
-           let Cs;
-           try {
- ... (150 more removed lines; see GitHub link above)
+       return null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L6` → after: `L4-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/310.js#L4-L235) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/310.js#L4-L6)

```diff
-   43391: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       playDocsSound: () => zs
+   57234: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb
+     });
+     var Yb = Qb(44306),
+       Vb = Qb(57241);
+     class Hb {
+       constructor(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = Qb, this.pAb = [], this._maxBlockCapacity = Lb || 64, this._selectionContent = new Yb.e(1024), this._creationFunc = bb
+       }
+       update(bb, Lb, Qb) {
+         Vb.d._CreateBlocks(bb, Lb, Qb, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       Mrb(bb) {
+         for (let Lb = 0; Lb < this.blocks.length; Lb++) {
+ ... (216 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8-L12` → after: `L237-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L237-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/310.js#L237-L432) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/310.js#L8-L12)

```diff
-     var ks = ts(6727),
-       os = ts(39381),
-       Es = ts(1438),
-       Ps = ts(39390);
-     const Os = new Map;
+     var Yb = Qb(40630),
+       Vb = Qb(40628),
+       Hb = Qb(40638),
+       Sb = Qb(44487),
+       rb = Qb(44333),
+       fb = Qb(40647),
+       mb = Qb(44393);
+     const Ab = {
+       internalPickerForMesh: void 0
+     };
+     class Fb {
+       constructor(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Yb.b;
+         this.origin = bb, this.direction = Lb, this.length = Qb, this.epsilon = Vb
+       }
+ ... (180 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L15-L32` → after: `L435-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L435-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/310.js#L435-L496) · [Before (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/310.js#L15-L32)

```diff
-       let ps, xs = 0;
-       if (Cs) ps = new ks.Howl({
-         src: [`${Es.clientSideServerUrls.staticUrl}/sounds/music/${ss}.mp3`],
-         html5: !0,
-         volume: ts
-       });
-       else {
-         const Cs = (0, os.q)(ss);
-         xs = Cs.ms / 1e3, ps = Os.get(ss), ps || (ps = new ks.Howl({
-           src: [...Cs.src],
-           volume: 1
-         }), Os.set(ss, ps))
-       }
-       const Ds = Cs ? ps.play() : ps.play(Ps.b);
-       ps.volume(ts, Ds), zs > 0 && ps.seek(zs, Ds);
-       const qs = () => {
- ... (2 more removed lines; see GitHub link above)
+       let Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const Sb = Fb.Zero();
+       return Xb(bb, Lb, Qb, Yb, Sb, Vb, Hb), Sb
+     }
+ 
+     function Xb(bb, Lb, Qb, Yb, Hb, Sb) {
+       let rb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         fb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const mb = bb.MG();
+       if (!Sb && !(Sb = bb.activeCamera) && !(Sb = bb.cameraToUseForPointers)) return bb;
+       const Ab = Sb.viewport,
+         Fb = mb.getRenderHeight(),
+         {
+           x: wb,
+           y: Xb,
+           width: Gb,
+ ... (46 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L34-L71` → after: `L498-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L498-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/310.js#L498-L943) · [Before (L34-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/310.js#L34-L71)

```diff
-       let fs = !1;
-       const Hs = ss => {
-           fs || (fs = !0, ps.off("play", Ts, Ds), ps.off("end", Ms, Ds), ps.off("loaderror", Xs), ps.off("playerror", ws, Ds), Cs && ps.unload(), hs.onEnd(ss))
-         },
-         Ts = () => {
-           hs.onPlay(qs())
-         },
-         Ms = () => {
-           Hs(!1)
-         },
-         ws = (Cs, ts) => {
-           console.error(`Could not play docs sound ${ss}`, ts), Hs(!0)
-         },
-         Xs = (ts, ks) => {
-           Cs || Os.get(ss) !== ps || (Os.delete(ss), ps.unload()), ws(ts, ks)
-         };
- ... (22 more removed lines; see GitHub link above)
+       const Qb = bb.rawBoundingInfo;
+       return {
+         rawBoundingInfo: Qb,
+         intersectionThreshold: Qb ? ab(Lb, bb) : 0
+       }
+     }
+ 
+     function Nb(bb, Lb, Qb, Yb, Vb) {
+       const Hb = bb(Qb, Lb.enableDistantPicking);
+       return Hb.intersectsSphere(Yb.tAb, Vb) && Hb.intersectsBox(Yb.boundingBox, Vb) ? Hb : null
+     }
+ 
+     function sb(bb, Lb, Qb, Yb, Hb, Sb) {
+       let fb = null;
+       const mb = !!(bb.activeCameras && bb.activeCameras.length > 1 && bb.cameraToUseForPointers !== bb.activeCamera),
+         Fb = bb.cameraToUseForPointers || bb.activeCamera,
+ ... (430 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/311.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/311.js#L4-L6)

```diff
-   43403: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       default: () => ds
+   45192: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb,
+       f: () => Ab,
+       j: () => mb
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L249` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/311.js#L10-L24) · [Before (L8-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/311.js#L8-L249)

```diff
-     ts(8363);
-     var ks = ts(49),
-       os = ts(43406),
-       Es = ts(43675),
-       Ps = ts(43773),
-       Os = ts(43803),
-       zs = ts(43819),
-       hs = ts(40275),
-       ps = ts(40163),
-       xs = ts(43947),
-       Ds = ts(44009),
-       qs = (ts(44041), ts(380)),
-       fs = ts(831),
-       Hs = ts(1428),
-       Ts = ts(12),
-       Ms = ts(4499),
- ... (226 more removed lines; see GitHub link above)
+     var Yb, Vb = Qb(40659),
+       Hb = Qb(40628);
+     ! function(bb) {
+       bb[bb.CW = 0] = "CW", bb[bb.CCW = 1] = "CCW"
+     }(Yb || (Yb = {}));
+     class Sb {
+       static Interpolate(bb, Lb, Qb, Yb, Vb) {
+         if (0 === bb) return 0;
+         const Hb = 1 - 3 * Yb + 3 * Lb,
+           Sb = 3 * Yb - 6 * Lb,
+           rb = 3 * Lb;
+         let fb = bb;
+         for (let mb = 0; mb < 5; mb++) {
+           const Lb = fb * fb;
+           fb -= (Hb * (Lb * fb) + Sb * Lb + rb * fb - bb) * (1 / (3 * Hb * Lb + 2 * Sb * fb + rb)), fb = Math.min(1, Math.max(0, fb))
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L251-L255` → after: `L26-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L26-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/311.js#L26-L97) · [Before (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/311.js#L251-L255)

```diff
-         return DC.current = Cs, Cs.engine.runRenderLoop((() => {
-           const ss = Cs.camera;
-           ss.fov !== Cs.targetFieldOfView && (ss.fov += (Cs.targetFieldOfView - ss.fov) * (ss.fov > Cs.targetFieldOfView ? .3 : .2), Math.abs(Cs.targetFieldOfView - ss.fov) < 5e-4 && (ss.fov = Cs.targetFieldOfView), Cs.needsRender = !0), Cs.needsRender && (Cs.fT.render(), Cs.need … [truncated]
-         })), () => {
-           DC.current = null, Cs.engine.dispose()
+         return 3 * Math.pow(1 - fb, 2) * fb * Qb + 3 * (1 - fb) * Math.pow(fb, 2) * Vb + Math.pow(fb, 3)
+       }
+     }
+     class rb {
+       constructor(bb) {
+         this._radians = bb, this._radians < 0 && (this._radians += 2 * Math.PI)
+       }
+       degrees() {
+         return 180 * this._radians / Math.PI
+       }
+       radians() {
+         return this._radians
+       }
+       static BetweenTwoPoints(bb, Lb) {
+         const Qb = Lb.subtract(bb),
+           Yb = Math.atan2(Qb.y, Qb.x);
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L257-L280` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/311.js#L99-L110) · [Before (L257-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/311.js#L257-L280)

```diff
-       }), []), (0, ks.useEffect)((() => {
-         const ss = xC.current;
-         if (!ss) return;
-         const Cs = () => {
-             AC.current = !1, MC(document.pointerLockElement === ss)
-           },
-           ts = () => {
-             AC.current && (AC.current = !1, XC(!1))
-           },
-           ks = Cs => {
-             const ts = !iC.current.canLock && document.activeElement === ss && 0 !== (1 & Cs.buttons);
-             if (document.pointerLockElement !== ss && !ts) return;
-             const ks = iC.current.mouseSensitivity * Vs;
-             FC((ss => function(ss, Cs, ts) {
-               const ks = 2 * Math.PI;
-               return {
- ... (8 more removed lines; see GitHub link above)
+         return this
+       }
+       addQuadraticCurveTo(bb, Lb, Qb, Yb) {
+         let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const Hb = (bb, Lb, Qb, Yb) => (1 - bb) * (1 - bb) * Lb + 2 * bb * (1 - bb) * Qb + bb * bb * Yb,
+           Sb = this._points[this._points.length - 1];
+         for (let rb = 0; rb <= Vb; rb++) {
+           const fb = rb / Vb,
+             mb = Hb(fb, Sb.x, bb, Qb),
+             Ab = Hb(fb, Sb.y, Lb, Yb);
+           this.addLineTo(mb, Ab)
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L282-L326` → after: `L112-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L112-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/311.js#L112-L142) · [Before (L282-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/311.js#L282-L326)

```diff
-       }), []), (0, ks.useEffect)((() => {
-         const ss = DC.current;
-         null !== ss && 0 !== qC.width && 0 !== qC.height && (ss.engine.resize(), ss.needsRender = !0)
-       }), [qC.width, qC.height]), (0, ks.useEffect)((() => {
-         const ss = DC.current;
-         null !== ss && (ss.targetFieldOfView = LC * (vC ? ls : 1))
-       }), [LC, vC]), (0, ks.useEffect)((() => {
-         const ss = DC.current;
-         null !== ss && function(ss, Cs, ts, ks) {
-           const os = [],
-             Es = [],
-             Ps = [],
-             Os = [];
-           for (let zs = 0; zs < Cs.count; zs++) {
-             const ss = Cs.values[zs],
-               hs = (0, As.y)(ss, ts, ks);
- ... (29 more removed lines; see GitHub link above)
+         return this
+       }
+       addBezierCurveTo(bb, Lb, Qb, Yb, Vb, Hb) {
+         let Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
+         if (this.closed) return this;
+         const rb = (bb, Lb, Qb, Yb, Vb) => (1 - bb) * (1 - bb) * (1 - bb) * Lb + 3 * bb * (1 - bb) * (1 - bb) * Qb + 3 * bb * bb * (1 - bb) * Yb + bb * bb * bb * Vb,
+           fb = this._points[this._points.length - 1];
+         for (let mb = 0; mb <= Sb; mb++) {
+           const Ab = mb / Sb,
+             Fb = rb(Ab, fb.x, bb, Qb, Vb),
+             wb = rb(Ab, fb.y, Lb, Yb, Hb);
+           this.addLineTo(Fb, wb)
+         }
+         return this
+       }
+       isPointInside(bb) {
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L576-L590` → after: `L150-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L150-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/311.js#L150-L158) · [Before (L576-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/311.js#L576-L590)

```diff
-       })), Ts = -os[1], Ms = [];
-       for (const hs of Hs) Ms.push([new ps.pH(qs[0], Ts, hs), new ps.pH(qs[qs.length - 1], Ts, hs)]);
-       for (const hs of qs) Ms.push([new ps.pH(hs, Ts, Hs[0]), new ps.pH(hs, Ts, Hs[Hs.length - 1])]);
-       const ws = (0, Ds.c)("Heatmap3DChunkGrid", {
-         lines: Ms
-       }, ss.fT);
-       ws.color = new hs.Color3(.45, .6, .78), ws.TT = !1, ws.isVisible = xs, ss.chunkGrid = ws, ss.chunkGridCentre = Os, ss.needsRender = !0
-     }
- 
-     function ms(ss, Cs, ts, ks) {
-       ss.vks("matrix", function(ss, Cs) {
-         const ts = new Float32Array(16 * Cs);
-         for (let ks = 0; ks < Cs; ks++) {
-           const Cs = 16 * ks;
-           ts[Cs] = 1, ts[Cs + 5] = 1, ts[Cs + 10] = 1, ts[Cs + 12] = ss[3 * ks], ts[Cs + 13] = ss[3 * ks + 1], ts[Cs + 14] = ss[3 * ks + 2], ts[Cs + 15] = 1
+       }
+       close() {
+         return this.closed = !0, this
+       }
+       length() {
+         let bb = this._length;
+         if (this.closed) {
+           const Lb = this._points[this._points.length - 1];
+           bb += this._points[0].subtract(Lb).length()
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L593-L652` → after: `L161-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L161-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/311.js#L161-L183) · [Before (L593-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/311.js#L593-L652)

```diff
-       }(Cs, ks), 16, !0), ss.vks("color", ts, 4, !0), ss.isVisible = ks > 0
-     }
- 
-     function sC(ss) {
-       const {
-         camera: Cs,
-         translucent: ts
-       } = ss, ks = [Cs.position.x, Cs.position.y, Cs.position.z], os = ss.translucentSortedFrom;
-       if (null !== os && Math.hypot(ks[0] - os[0], ks[1] - os[1], ks[2] - os[2]) < cs) return;
-       ss.translucentSortedFrom = ks;
-       const Es = new Float64Array(ts.count),
-         Ps = new Uint32Array(ts.count);
-       for (let hs = 0; hs < ts.count; hs++) {
-         const ss = ts.FT[3 * hs] - ks[0],
-           Cs = ts.FT[3 * hs + 1] - ks[1],
-           os = ts.FT[3 * hs + 2] - ks[2];
- ... (44 more removed lines; see GitHub link above)
+       }
+       area() {
+         const bb = this._points.length;
+         let Lb = 0;
+         for (let Qb = bb - 1, Yb = 0; Yb < bb; Qb = Yb++) Lb += this._points[Qb].x * this._points[Yb].y - this._points[Yb].x * this._points[Qb].y;
+         return .5 * Lb
+       }
+       getPoints() {
+         return this._points
+       }
+       getPointAtLengthPosition(bb) {
+         if (bb < 0 || bb > 1) return Hb.i.Zero();
+         const Lb = bb * this.length();
+         let Qb = 0;
+         for (let Yb = 0; Yb < this._points.length; Yb++) {
+           const bb = (Yb + 1) % this._points.length,
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L654-L657` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/311.js#L185-L187) · [Before (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/311.js#L654-L657)

```diff
-       return {
-         position: zC([ss.min[0] + os[0] / 2, ss.min[1] + os[1] / 2, ss.min[2] + os[2] / 2], hC(Es, -ps * Ws)),
-         heading: ks.heading,
-         pitch: ks.pitch
+           Qb = rb
+         }
+         return Hb.i.Zero()
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L659-L669` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/311.js#L189-L190) · [Before (L659-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/311.js#L659-L669)

```diff
-     }
- 
-     function EC(ss, Cs, ts) {
-       const ks = OC(ss),
-         os = OC(ts),
-         Es = zC(ss.position, hC(Cs, -1)),
-         Ps = [0, 1, 2].reduce(((ss, Cs) => zC(ss, hC(os[Cs], pC(Es, ks[Cs])))), [0, 0, 0]);
-       return {
-         position: zC(Cs, Ps),
-         heading: ts.heading,
-         pitch: ts.pitch
+       static StartingAt(bb, Lb) {
+         return new mb(bb, Lb)
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L672-L688` → after: `L193-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L193-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/311.js#L193-L293) · [Before (L672-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/311.js#L672-L688)

```diff
- 
-     function PC(ss) {
-       return hC(zC(ss.min, ss.max), .5)
-     }
- 
-     function OC(ss) {
-       const Cs = tC(ss),
-         ts = kC(ss.heading);
-       return [Cs, ts, xC(Cs, ts)]
-     }
- 
-     function zC(ss, Cs) {
-       return [ss[0] + Cs[0], ss[1] + Cs[1], ss[2] + Cs[2]]
-     }
- 
-     function hC(ss, Cs) {
- ... (1 more removed lines; see GitHub link above)
+     class Ab {
+       static CreateQuadraticBezier(bb, Lb, Qb, Yb) {
+         Yb = Yb > 2 ? Yb : 3;
+         const Vb = [],
+           Sb = (bb, Lb, Qb, Yb) => (1 - bb) * (1 - bb) * Lb + 2 * bb * (1 - bb) * Qb + bb * bb * Yb;
+         for (let rb = 0; rb <= Yb; rb++) Vb.push(new Hb.l(Sb(rb / Yb, bb.x, Lb.x, Qb.x), Sb(rb / Yb, bb.y, Lb.y, Qb.y), Sb(rb / Yb, bb.z, Lb.z, Qb.z)));
+         return new Ab(Vb)
+       }
+       static CreateCubicBezier(bb, Lb, Qb, Yb, Vb) {
+         Vb = Vb > 3 ? Vb : 4;
+         const Sb = [],
+           rb = (bb, Lb, Qb, Yb, Vb) => (1 - bb) * (1 - bb) * (1 - bb) * Lb + 3 * bb * (1 - bb) * (1 - bb) * Qb + 3 * bb * bb * (1 - bb) * Yb + bb * bb * bb * Vb;
+         for (let fb = 0; fb <= Vb; fb++) Sb.push(new Hb.l(rb(fb / Vb, bb.x, Lb.x, Qb.x, Yb.x), rb(fb / Vb, bb.y, Lb.y, Qb.y, Yb.y), rb(fb / Vb, bb.z, Lb.z, Qb.z, Yb.z)));
+         return new Ab(Sb)
+       }
+       static CreateHermiteSpline(bb, Lb, Qb, Yb, Vb) {
+ ... (85 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L690-L692` → after: `L295-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L295-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/311.js#L295-L336) · [Before (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/311.js#L690-L692)

```diff
- 
-     function pC(ss, Cs) {
-       return ss[0] * Cs[0] + ss[1] * Cs[1] + ss[2] * Cs[2]
+   },
+   42357: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb
+     });
+     var Yb = Qb(42366);
+     const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
+       ...bb
+     } : null : bb.clone(Lb) : null;
+     class Hb {
+       static DeepCopy(bb, Lb, Qb, Hb) {
+         let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const rb = function(bb) {
+           const Lb = [];
+           do {
+             const Qb = Object.getOwnPropertyNames(bb);
+ ... (26 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L694-L696` → after: `L338-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L338-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/311.js#L338-L394) · [Before (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/311.js#L694-L696)

```diff
- 
-     function xC(ss, Cs) {
-       return [ss[1] * Cs[2] - ss[2] * Cs[1], ss[2] * Cs[0] - ss[0] * Cs[2], ss[0] * Cs[1] - ss[1] * Cs[0]]
+   },
+   42366: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Yb
+     });
+     class Yb {
+       static _CheckLimit(bb, Lb) {
+         let Qb = Yb._LogLimitOutputs[bb];
+         return Qb ? Qb.current++ : (Qb = {
+           limit: Lb,
+           current: 1
+         }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
+       }
+       static _GenerateLimitMessage(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const Qb = Yb._LogLimitOutputs[bb];
+ ... (41 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L614` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L4-L18) · [Before (L4-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L4-L614)

```diff
-   43782: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Ts,
-       f: () => Xs
-     });
-     var ks = ts(43585),
-       os = ts(43588),
-       Es = ts(43692),
-       Ps = ts(40199),
-       Os = ts(40170),
-       zs = ts(43787),
-       hs = ts(41872),
-       ps = ts(40220),
-       xs = ts(43468),
-       Ds = ts(41185),
-       qs = ts(40833),
- ... (595 more removed lines; see GitHub link above)
+   42485: (bb, Lb, Qb) => {
+     var Yb = {
+       "./cape_cow_cream.png": 30143,
+       "./cape_cow_normal.png": 30148,
+       "./cape_creator_level1.png": 30154,
+       "./cape_creator_level2.png": 30156,
+       "./cape_creator_level3.png": 30162,
+       "./cape_gift.png": 30169,
+       "./cape_none.png": 30171,
+       "./cape_pig.png": 30180,
+       "./cape_sheep.png": 30185,
+       "./cape_super.png": 30190,
+       "./cape_super_inverted.png": 30199,
+       "./cape_youtuber.png": 30202
+     };
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L616-L632` → after: `L20-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L20-L28) · [Before (L616-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L616-L632)

```diff
-     function Ms(ss, Cs) {
-       const ts = ss.type,
-         ks = Ts.GetConstructorFromName(ts, ss.name, Cs, ss.interaxial_distance, ss.isStereoscopicSideBySide),
-         os = Hs.c.Parse(ks, ss, Cs);
-       if (void 0 !== ss.parentId && (os._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (os._waitingParentInstanceIndex = ss.parentInstanceIndex), os.inputs && (os.inputs.parse(ss), os._setupInputs()), ss.upVector && (os.upVector = Os.r.FromArray(ss.upVector … [truncated]
-         const Cs = ss.interaxial_distance ? {
-           interaxialDistance: ss.interaxial_distance
-         } : {};
-         os.setCameraRigMode(ss.cameraRigMode, Cs)
-       }
-       if (ss.animations) {
-         for (let Cs = 0; Cs < ss.animations.length; Cs++) {
-           const ts = ss.animations[Cs],
-             ks = (0, ps.e)("BABYLON.Animation");
-           ks && os.animations.push(ks.Parse(ts))
-         }
- ... (1 more removed lines; see GitHub link above)
+     function Vb(bb) {
+       var Lb = Hb(bb);
+       return Qb(Lb)
+     }
+ 
+     function Hb(bb) {
+       if (!Qb.o(Yb, bb)) {
+         var Lb = new Error("Cannot find module '" + bb + "'");
+         throw Lb.code = "MODULE_NOT_FOUND", Lb
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L634` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L30-L38) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L634)

```diff
-       return ss.autoAnimate && Cs.beginAnimation(os, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), void 0 !== ss.isEnabled && os.wG(ss.isEnabled), os
+       return Yb[bb]
+     }
+     Vb.keys = function() {
+       return Object.keys(Yb)
+     }, Vb.resolve = Hb, bb.exports = Vb, Vb.id = 42485
+   },
+   42849: (bb, Lb, Qb) => {
+     function Yb(bb) {
+       return void 0 === bb ? void 0 : [bb[0], bb[1], bb[2]]
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L638-L639` → after: `L41-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L41-L61) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L638-L639)

```diff
-     function Xs() {
-       ws || (ws = !0, Ts.Parse = Ms)
+     function Vb(bb) {
+       const Lb = bb.particles;
+       return {
+         opts: {
+           texture: Lb.texture,
+           capacity: Lb.capacity,
+           minLifeTime: Lb.minLifeTime,
+           maxLifeTime: Lb.maxLifeTime,
+           minSize: Lb.minSize,
+           maxSize: Lb.maxSize,
+           minEmitPower: Lb.minEmitPower,
+           maxEmitPower: Lb.maxEmitPower,
+           emitRate: Lb.emitRate,
+           gravity: Yb(Lb.gravity),
+           dir1: Yb(Lb.dir1),
+           dir2: Yb(Lb.dir2),
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L642` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L67) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L642)

```diff
-   43792: (ss, Cs, ts) => {
+   42845: (bb, Lb, Qb) => {
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L644` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L69-L70) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L644)

```diff
-       b: () => os
+       d: () => Vb,
+       g: () => Yb
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L646-L694` → after: `L72-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L72-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L72-L225) · [Before (L646-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L646-L694)

```diff
-     var ks = ts(40170);
-     class os {
-       constructor(ss, Cs, ts) {
-         this._cameraPosition = Cs, this._behavior = ts, this.activeInput = !1, this.speed = 1, this.Wss = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const ss = this._scene.zH().getDeltaTime(),
-           Cs = this._getEffectiveDeltaMs(ss);
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.tks(0), this.rotationDeltaCurrentFrame.tks(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.Bks(this._calculateCurrentVelocity(this._p … [truncated]
-       }
-       resetRotationVelocity() {
-         this._rotationVelocity.tks(0), this.rotationAccumulatedPixels.tks(0)
-       }
-       resetPanVelocity() {
- ... (33 more removed lines; see GitHub link above)
+     const Yb = 130,
+       Vb = {
+         hat: {
+           hat_0_0: 141,
+           hat_0_1: 141,
+           hat_0_2: 141,
+           hat_0_3: 141,
+           hat_0_4: 141,
+           hat_0_5: 141,
+           hat_0_6: 141,
+           hat_13_0: 148,
+           hat_13_1: 148,
+           hat_13_2: 148,
+           hat_13_3: 148,
+           hat_13_4: 148,
+           hat_13_5: 148,
+ ... (138 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L698` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L228) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L698)

```diff
-   43797: (ss, Cs, ts) => {
+   42837: (bb, Lb, Qb) => {
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L700` → after: `L230-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L230-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L230-L233) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L700)

```diff
-       e: () => ks
+       c: () => rb,
+       e: () => mb,
+       h: () => fb,
+       l: () => Fb
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L703-L766` → after: `L240-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L240-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L240-L280) · [Before (L703-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L703-L766)

```diff
-       constructor(ss, Cs) {
-         this.inputMap = [], this.handlers = ss, this._createDefaultEntries = Cs, this.resetInputMap()
-       }
-       resolveInteraction(ss, Cs) {
-         for (const ts of this.inputMap)
-           if (ts.source === ss && this._entryMatches(ts, Cs)) return ts;
-         return null
-       }
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
-       }
-       getEntry(ss, Cs, ts) {
-         const ks = this.inputMap;
-         for (let os = 0; os < ks.length; os++) {
-           const Es = ks[os];
-           if (Es.source === ss && Es.interaction === Cs && this._entryConditionsMatch(Es, ts)) return Es
- ... (48 more removed lines; see GitHub link above)
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+         this.random = bb, this.pose = {
+           pos: [0, 0, 0],
+           yaw: 0,
+           mode: "flying",
+           seated: !1,
+           moving: !1,
+           clip: void 0
+         }, this.Xk = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+       }
+       step(bb) {
+         var Lb;
+         const {
+           feet: Qb,
+           heading: Yb,
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L768` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L282-L284) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L768)

```diff
-         return ks
+         const ib = Yb + Vb.yawOffset;
+         var ab;
+         return this.started ? Sb.yaw += ((ab = ib - Sb.yaw) - 2 * Math.PI * Math.round(ab / (2 * Math.PI))) * Math.min(8 * Hb, 1) : Sb.yaw = ib, this.started = !0, Sb.seated = "perched" === wb && this.perchLocked, Sb.clip = null === (Lb = Vb.clips) || void 0 === Lb ? void 0 : Lb[ … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L770-L780` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L286-L287) · [Before (L770-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L770-L780)

```diff
-       _entryMatches(ss, Cs) {
-         switch (ss.source) {
-           case "pointer":
-             return (void 0 === ss.button || ss.button === Cs?.button) && this._matchModifiers(ss.modifiers, Cs?.modifiers);
-           case "wheel":
-             return this._matchModifiers(ss.modifiers, Cs?.modifiers);
-           case "touch":
-             return void 0 === ss.touchCount || ss.touchCount === Cs?.touchCount;
-           case "keyboard":
-             return (void 0 === ss.key || (Array.isArray(ss.key) ? -1 !== ss.key.indexOf(Cs?.key ?? -1) : ss.key === Cs?.key)) && this._matchModifiers(ss.modifiers, Cs?.modifiers)
-         }
+       reset() {
+         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
```

#### 13. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L782-L797` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L289-L290) · [Before (L782-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L782-L797)

```diff
-       _entryConditionsMatch(ss, Cs) {
-         if (!Cs) return !0;
-         switch (ss.source) {
-           case "pointer":
-             return (!("button" in Cs) || ss.button === Cs.button) && (!("modifiers" in Cs) || this._entryModifiersMatch(ss.modifiers, Cs.modifiers));
-           case "wheel":
-             return !("modifiers" in Cs) || this._entryModifiersMatch(ss.modifiers, Cs.modifiers);
-           case "touch":
-             return !("touchCount" in Cs) || ss.touchCount === Cs.touchCount;
-           case "keyboard":
-             if ("key" in Cs) {
-               if (void 0 === ss.key) return void 0 === Cs.key;
-               if (void 0 === Cs.key || (Array.isArray(ss.key) ? -1 === ss.key.indexOf(Cs.key) : ss.key !== Cs.key)) return !1
-             }
-             return !("modifiers" in Cs) || this._entryModifiersMatch(ss.modifiers, Cs.modifiers)
-         }
+       tricking(bb) {
+         return void 0 !== bb.trick && this.trickS < bb.trick.lengthS
```

#### 14. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L799-L801` → after: `L292-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L292-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L292-L298) · [Before (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L799-L801)

```diff
-       _entrySpecificity(ss) {
-         let Cs = 0;
-         return "button" in ss && void 0 !== ss.button && Cs++, "key" in ss && void 0 !== ss.key && Cs++, "touchCount" in ss && void 0 !== ss.touchCount && Cs++, "modifiers" in ss && ss.modifiers && Cs++, Cs
+       stepTrick(bb, Lb, Qb) {
+         var Yb;
+         this.trickS += Qb;
+         const {
+           trick: Vb
+         } = bb;
+         Vb && void 0 !== (null === (Yb = bb.clips) || void 0 === Yb ? void 0 : Yb.trick) && Lb && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Vb)), this.untilTrickS -= Qb, this.untilTrickS <= 0 && !this.tricking(bb) && (this.trickS = 0, this.untilTrickS = … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L803-L804` → after: `L300-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L300-L305) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L803-L804)

```diff
-       _matchModifiers(ss, Cs) {
-         return !ss || (void 0 === ss.ctrl || ss.ctrl === (Cs?.ctrl ?? !1)) && ((void 0 === ss.shift || ss.shift === (Cs?.shift ?? !1)) && (void 0 === ss.alt || ss.alt === (Cs?.alt ?? !1)))
+       trickGap(bb) {
+         let {
+           minGapS: Lb,
+           maxGapS: Qb
+         } = bb;
+         return Lb + (Qb - Lb) * this.random()
```

#### 16. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L806-L808` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L307-L308) · [Before (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L806-L808)

```diff
-       _entryModifiersMatch(ss, Cs) {
-         if (!Cs) return !ss;
-         return void 0 !== Cs.ctrl || void 0 !== Cs.shift || void 0 !== Cs.alt ? (void 0 === Cs.ctrl || ss?.ctrl === Cs.ctrl) && ((void 0 === Cs.shift || ss?.shift === Cs.shift) && (void 0 === Cs.alt || ss?.alt === Cs.alt)) : !ss || void 0 === ss.ctrl && void 0 === ss.shift && voi … [truncated]
+       QV(bb, Lb) {
+         return "perched" === bb ? this.perchLocked ? "perch" : "land" : this.tricking(Lb) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
```

#### 17. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L811-L854` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L311-L313) · [Before (L811-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L811-L854)

```diff
-   },
-   43779: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ms,
-       h: () => Hs
-     });
-     var ks = ts(43585),
-       os = ts(43588),
-       Es = ts(43782),
-       Ps = ts(40170),
-       Os = ts(40179),
-       zs = ts(43789),
-       hs = ts(43787),
-       ps = ts(43792),
-       xs = ts(43797);
-     class Ds extends ps.b {
- ... (28 more removed lines; see GitHub link above)
+ 
+     function fb(bb, Lb) {
+       return bb.bobAmplitude * Math.sin(2 * Math.PI * bb.bobHz * Lb)
```

#### 18. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1070-L1071` → after: `L316-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L316-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L316-L338) · [Before (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1070-L1071)

```diff
-     function Ms() {
-       Ts || (Ts = !0, hs.e.AddNodeConstructor("TargetCamera", ((ss, Cs) => () => new Hs(ss, Ps.r.Zero(), Cs))))
+     function mb(bb, Lb) {
+       let Qb = Hb.g;
+       for (const rb of Sb) {
+         const Sb = bb[rb];
+         if (void 0 === Sb) continue;
+         const fb = (0, Yb.b)(Hb.d[rb], Sb);
+         void 0 !== fb && fb > Qb && !Ab((0, Yb.b)(Vb.e[rb], Sb), Lb) && (Qb = fb)
+       }
+       return (Qb - Hb.g) / 64
+     }
+ 
+     function Ab(bb, Lb) {
+       var Qb;
+       const Yb = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.attachments) && void 0 !== Qb ? Qb : [];
+       return Yb.length > 0 && Yb.every((bb => {
+         var Qb, Yb;
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1074` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L341) · [Before (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1074)

```diff
-   43541: (ss, Cs, ts) => {
+   42545: (bb, Lb, Qb) => {
```

#### 20. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1076` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L343) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1076)

```diff
-       b: () => Es
+       c: () => Sb
```

#### 21. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1078-L1079` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L345-L347) · [Before (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1078-L1079)

```diff
-     var ks = ts(43484);
-     let os = !1;
+     var Yb = Qb(453),
+       Vb = Qb.n(Yb);
+     const Hb = [0, 0, 0];
```

#### 22. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1081-L1096` → after: `L349-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L349-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L349-L351) · [Before (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1081-L1096)

```diff
-     function Es() {
-       os || (os = !0, ks.d.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, ks.d.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, ks.d.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, ks.d.prototype.getAspectRatio = function(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const ts = ss.viewport;
-         return this.getRenderWidth(Cs) * ts.width / (this.getRenderHeight(Cs) * ts.height)
-       }, ks.d.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, ks.d.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+     function Sb(bb, Lb, Qb, Yb, Sb, rb) {
+       const fb = Yb ? bb.cameraRotationOffset : Vb().ZERO;
+       Vb().set(Hb, Sb[0], Sb[1], 0), Vb().Qk(Hb, Hb, Vb().ZERO, bb.TF + bb.rk[2] + fb[2]), Vb().bk(Hb, Hb, Vb().ZERO, Qb + bb.rk[0] + fb[0]), Vb().Lk(Hb, Hb, Vb().ZERO, Lb + bb.rk[1] + fb[1]), Vb().add(rb, rb, Hb)
```

#### 23. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1099-L1116` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L354) · [Before (L1099-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1099-L1116)

```diff
-   43626: (ss, Cs, ts) => {
-     var ks = ts(43484),
-       os = ts(43632);
-     let Es = !1;
-     Es || (Es = !0, (0, os.u)(), ks.d.prototype._loadFileAsync = async function(ss, Cs, ts) {
-       return await new Promise(((ks, os) => {
-         this._loadFile(ss, (ss => {
-           ks(ss)
-         }), void 0, Cs, ts, ((ss, Cs) => {
-           os(Cs)
-         }))
-       }))
-     })
-   },
-   43619: (ss, Cs, ts) => {
-     (0, ts(43543).b)()
- ... (2 more removed lines; see GitHub link above)
+   42829: (bb, Lb, Qb) => {
```

#### 24. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1118` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L356) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1118)

```diff
-       b: () => Es
+       c: () => Hb
```

#### 25. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1120-L1121` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L358-L359) · [Before (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1120-L1121)

```diff
-     var ks = ts(43484);
-     let os = !1;
+     var Yb = Qb(40620),
+       Vb = Qb(41460);
```

#### 26. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1123-L1144` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L361-L366) · [Before (L1123-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1123-L1144)

```diff
-     function Es() {
-       os || (os = !0, ks.d.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, ks.d.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, ks.d.prototype.createRenderPassId = function(ss) {
-         const Cs = ++ks.d._RenderPassIdCounter;
-         return this._renderPassNames[Cs] = ss ?? "NONAME", Cs
-       }, ks.d.prototype.releaseRenderPassId = function(ss) {
-         this._renderPassNames[ss] = void 0;
-         for (let Cs = 0; Cs < this.scenes.length; ++Cs) {
-           const ts = this.scenes[Cs];
-           for (let Cs = 0; Cs < ts.meshes.length; ++Cs) {
-             const ks = ts.meshes[Cs];
-             if (ks._releaseRenderPassId(ss), ks.sK)
-               for (let Cs = 0; Cs < ks.sK.length; ++Cs) {
- ... (6 more removed lines; see GitHub link above)
+     function Hb(bb, Lb) {
+       var Qb;
+       bb.blendMode = Lb.blendMode, bb.minLifeTime = Lb.minLifeTime, bb.maxLifeTime = Lb.maxLifeTime, bb.minSize = Lb.minSize, bb.maxSize = Lb.maxSize, bb.minEmitPower = Lb.minEmitPower, bb.maxEmitPower = Lb.maxEmitPower;
+       const Hb = null !== (Qb = Lb.gravity) && void 0 !== Qb ? Qb : [0, 0, 0];
+       bb.gravity = new Yb.jG(Hb[0], Hb[1], Hb[2]);
+       for (const Yb of Lb.colorGradients) bb.addColorGradient(Yb.timeFraction, (0, Vb.j)(Yb.minColor), Yb.maxColor ? (0, Vb.j)(Yb.maxColor) : void 0)
```

#### 27. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1147-L1153` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L369) · [Before (L1147-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1147-L1153)

```diff
-   43666: (ss, Cs, ts) => {
-     var ks = ts(43671),
-       os = ts(43484);
-     let Es = !1;
-     Es || (Es = !0, os.d.GetCompatibleTextureLoader = ks.c)
-   },
-   43546: (ss, Cs, ts) => {
+   42404: (bb, Lb, Qb) => {
```

#### 28. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1155` → after: `L371-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L371-L376) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1155)

```diff
-       b: () => Es
+       d: () => Nb,
+       f: () => zb,
+       j: () => xb,
+       k: () => gb,
+       n: () => Jb,
+       o: () => lb
```

#### 29. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1157-L1158` → after: `L378-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L378-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L378-L396) · [Before (L1157-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1157-L1158)

```diff
-     var ks = ts(43433);
-     let os = !1;
+     var Yb = Qb(430),
+       Vb = Qb(42424),
+       Hb = Qb(4832),
+       Sb = Qb(4839),
+       rb = Qb(42411),
+       fb = Qb(42419),
+       mb = Qb(23),
+       Ab = Qb(116),
+       Fb = Qb(4991),
+       wb = Qb(111),
+       Xb = Qb(802),
+       Gb = Qb(40),
+       Tb = Qb(1005),
+       kb = Qb(5622),
+       ib = Qb(789);
+     const ab = {
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1160-L1173` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L398-L401) · [Before (L1160-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1160-L1173)

```diff
-     function Es() {
-       os || (os = !0, ks.ThinEngine.prototype.setAlphaMode = function(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[ts] === ss) {
-           if (!Cs) {
-             const Cs = 0 === ss;
-             this.depthCullingState.depthMask !== Cs && (this.depthCullingState.depthMask = Cs)
-           }
-           return
-         }
-         const ks = 0 === ss;
-         this._alphaState.setAlphaBlend(!ks, ts), this._alphaState.setAlphaMode(ss, ts), Cs || (this.depthCullingState.depthMask = ks), this._alphaMode[ts] = ss
-       })
+     function lb(bb) {
+       var Lb;
+       const Qb = null !== (Lb = Ab.currentUrl.getSearchParam(bb)) && void 0 !== Lb ? Lb : Gb.j.getItem(bb);
+       return null === Qb || void 0 === Qb || "" === Qb ? null : "0" !== Qb && "false" !== Qb && !1 !== Qb && 0 !== Qb
```

#### 31. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1175-L1283` → after: `L403-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L403-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L403-L453) · [Before (L1175-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1175-L1283)

```diff
-   },
-   43558: (ss, Cs, ts) => {
-     var ks = ts(43417),
-       os = ts(41872),
-       Es = ts(43433),
-       Ps = ts(43566),
-       Os = ts(43531);
-     class zs extends Ps.c {
-       setDepthStencilTexture(ss) {
-         let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(ss, Cs), !ss) return;
-         const ts = this._engine,
-           ks = this._context,
-           os = ss._hardwareTexture;
-         if (os && ss._autoMSAAManagement && this._MSAAFramebuffer) {
-           const Cs = ts._currentFramebuffer;
- ... (93 more removed lines; see GitHub link above)
+     async function Nb(bb, Lb) {
+       (0, Hb.D)(null);
+       const Qb = (0, Sb.k)((0, Sb.g)(Lb.useWebGpu, !0));
+       (0, wb.setWebGpuRequested)("lite" === Qb.requested && (0, wb.getWebGpuSupported)());
+       const rb = (0, Sb.d)(Qb.source);
+       null !== rb && console.info(`Renderer: ${Qb.requested} from ${rb}`), null !== Qb.fallbackReason && console.warn(`Renderer: ${Qb.fallbackReason}`);
+       let Ab = Qb.fallbackReason;
+       if ("webgl2" !== Qb.choice) {
+         const rb = await async function(bb, Lb, Qb, Sb) {
+           const rb = await (0, wb.probeWebGpuAdapter)();
+           if ("usable" !== rb) return (0, wb.setWebGpuFallbackReason)(rb), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
+           if (Qb && !0 !== Gb.j.getItem(Yb.qc)) {
+             if (!0 === Gb.j.getItem(ib.S)) return (0, wb.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), ib.h;
+             if (!Lb.packForcesWebGpu && !0 === Gb.j.getItem(ib.H)) return (0, wb.setWebGpuFallbackReason)(ib.c), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), ib.d;
+             if (await (0, Tb.l)(), (0, Tb.f)()) return (0, wb.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), Tb.c
+           }
+ ... (35 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1420-L1883` → after: `L457-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L457-L458) · [Before (L1420-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1420-L1883)

```diff
-       function ts(ss) {
-         return function(Cs, ts, ks, os) {
-           let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const Os = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             zs = this._getWebGLTextureType(Ps),
-             hs = this._getInternalFormat(ks),
-             ps = this._getRGBABufferInternalSizedFormat(Ps, ks);
-           this._bindTextureDirectly(Os, Cs, !0), this._unpackFlipY(void 0 === os || !!os), this._doNotHandleContextLost || (Cs._bufferView = ts, Cs.format = ks, Cs.invertY = os, Cs._compression = Es), Cs.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Es && … [truncated]
-         }
-       }
-       hs || (hs = !0, os.ThinEngine.prototype.updateRawTexture = function(ss, Cs, ts, ks) {
-         let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (!ss) return;
- ... (448 more removed lines; see GitHub link above)
+     function sb() {
+       return Promise.all([Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(348), Qb.e(331), Qb.e(325), Qb.e(326), Qb.e(310), Qb.e(0)]).then((() => Qb(57184)))
```

#### 33. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1885-L1911` → after: `L460-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L460-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L460-L468) · [Before (L1885-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1885-L1911)

```diff
-     class zs {
-       constructor(ss) {
-         this._samples = new Array(ss), this.reset()
-       }
-       add(ss) {
-         let Cs;
-         if (this.isSaturated()) {
-           const ss = this._samples[this._pos];
-           Cs = ss - this.average, this.average -= Cs / (this._sampleCount - 1), this._m2 -= Cs * (ss - this.average)
-         } else this._sampleCount++;
-         Cs = ss - this.average, this.average += Cs / this._sampleCount, this._m2 += Cs * (ss - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = ss, this._pos++, this._pos %= this._samples.length
-       }
-       history(ss) {
-         if (ss >= this._sampleCount || ss >= this._samples.length) return 0;
-         const Cs = this._wrapPosition(this._pos - 1);
-         return this._samples[this._wrapPosition(Cs - ss)]
- ... (11 more removed lines; see GitHub link above)
+     async function xb() {
+       return (await sb()).createSceneParticleSystem
+     }
+     async function zb() {
+       Promise.all([Qb.e(322), Qb.e(664)]).then((() => Qb(57264))).then((bb => {
+         bb.installImageBitmapTextureLoader()
+       })).catch((() => {}));
+       const [bb, Lb] = await Promise.all([sb(), Promise.all([Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(348), Qb.e(331), Qb.e(325), Qb.e(326), Qb.e(310), Qb.e(0)]).then((() => Qb(57271))), Promise.all([Qb.e(322), Qb.e(3 … [truncated]
+       return (0, rb.d)(Lb.SkyMaterial), bb.default
```

#### 34. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1920-L1977` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L472) · [Before (L1920-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1920-L1977)

```diff
-       const Cs = function(ss) {
-         if (!(0, qs.d)() || !document.body) return null;
-         const Cs = document.createElement("span");
-         Cs.textContent = "Hg", Cs.style.font = ss;
-         const ts = document.createElement("div");
-         ts.style.display = "inline-block", ts.style.width = "1px", ts.style.height = "0px", ts.style.verticalAlign = "bottom";
-         const ks = document.createElement("div");
-         let os, Es;
-         ks.style.whiteSpace = "nowrap", ks.appendChild(Cs), ks.appendChild(ts), document.body.appendChild(ks);
-         try {
-           Es = ts.getBoundingClientRect().top - Cs.getBoundingClientRect().top, ts.style.verticalAlign = "baseline", os = ts.getBoundingClientRect().top - Cs.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(ks)
-         }
-         const Ps = {
-           ascent: os,
- ... (42 more removed lines; see GitHub link above)
+       return "lite" === (0, Sb.k)((0, Sb.g)(bb, !1)).choice && (0, wb.getWebGpuSupported)() && !Gb.j.getItem(ib.x)
```

#### 35. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1981` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L476-L478) · [Before (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1981)

```diff
-       return Number.isFinite(ss.ascent) && Number.isFinite(ss.height) && Number.isFinite(ss.descent) && ss.height > 0
+       Pb(bb) || zb().catch((bb => {
+         console.warn("Failed to prefetch noa's Babylon backend.", bb)
+       }))
```

#### 36. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1985-L2277` → after: `L482-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L482-L486) · [Before (L1985-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L1985-L2277)

```diff
-       if (ss.requestPointerLock) {
-         const Cs = ss.requestPointerLock();
-         Cs instanceof Promise ? Cs.then((() => {
-           ss.focus()
-         })).catch((() => {})) : ss.focus()
-       }
-     }
-     var Ms = ts(43538),
-       ws = ts(43478),
-       Xs = ts(43541),
-       As = ts(43543);
-     class Ss extends Es.ThinEngine {
-       static get NpmPackage() {
-         return Ds.d.NpmPackage
-       }
-       static get Version() {
- ... (277 more removed lines; see GitHub link above)
+       (0, kb.g)((() => {
+         Pb(bb) ? (0, Hb.n)().load().catch((bb => {
+           console.warn("Failed to prefetch the Lite renderer.", bb)
+         })) : gb(bb)
+       }))
```

#### 37. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2281` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L489) · [Before (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2281)

```diff
-   43566: (ss, Cs, ts) => {
+   42419: (bb, Lb, Qb) => {
```

#### 38. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2283` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L491-L492) · [Before (L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2283)

```diff
-       c: () => os
+       b: () => rb,
+       d: () => Sb
```

#### 39. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2285-L2494` → after: `L494-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L494-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L494-L507) · [Before (L2285-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2285-L2494)

```diff
-     var ks = ts(43531);
-     class os {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
-       }
-       setDepthStencilTexture(ss) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ss, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, s … [truncated]
-       }
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
-       }
-       get isCube() {
-         return this._isCube
-       }
-       get isMulti() {
-         return this._isMulti
- ... (194 more removed lines; see GitHub link above)
+     var Yb = Qb(23),
+       Vb = Qb(36726),
+       Hb = Qb(4991);
+ 
+     function Sb(bb) {
+       var Lb;
+       return null !== (Lb = bb.parentElement) && void 0 !== Lb ? Lb : bb
+     }
+ 
+     function rb(bb, Lb) {
+       if (bb.clientWidth <= 0 || bb.clientHeight <= 0 || Vb.b.isHeld()) return null;
+       const Qb = (0, Hb.l)(),
+         [Sb, rb] = Lb.size(Qb);
+       return (0, Hb.o)(Sb, rb, Qb, Yb.c.get("clientEscMenuOptions").pixelScale)
```

#### 40. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2497` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L510) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2497)

```diff
-   43984: (ss, Cs, ts) => {
+   42558: (bb, Lb, Qb) => {
```

#### 41. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2499` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L512-L513) · [Before (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2499)

```diff
-       d: () => ks
+       d: () => Yb,
+       g: () => Vb
```

#### 42. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2501-L2525` → after: `L515-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L515-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L515-L519) · [Before (L2501-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2501-L2525)

```diff
-     class ks {
-       static get ForceFullSceneLoadingForIncremental() {
-         return ks._ForceFullSceneLoadingForIncremental
-       }
-       static set ForceFullSceneLoadingForIncremental(ss) {
-         ks._ForceFullSceneLoadingForIncremental = ss
-       }
-       static get ShowLoadingScreen() {
-         return ks._ShowLoadingScreen
-       }
-       static set ShowLoadingScreen(ss) {
-         ks._ShowLoadingScreen = ss
-       }
-       static get loggingLevel() {
-         return ks._LoggingLevel
-       }
- ... (9 more removed lines; see GitHub link above)
+     const Yb = 2.2;
+ 
+     function Vb(bb) {
+       let Lb = 0;
+       return bb > 5 && (Lb = .12 * Math.min(bb - 5, 15), bb > 20 && (Lb += .01 * (bb - 20))), 1.4 + Lb
```

#### 43. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2529` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L522) · [Before (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2529)

```diff
-   43671: (ss, Cs, ts) => {
+   42538: (bb, Lb, Qb) => {
```

#### 44. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2531` → after: `L524-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L524-L532) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2531)

```diff
-       c: () => Ps
+       c: () => rb,
+       d: () => fb,
+       f: () => Sb,
+       h: () => kb,
+       i: () => Gb,
+       k: () => mb,
+       l: () => Fb,
+       o: () => Ab,
+       q: () => Tb
```

#### 45. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2533-L2534` → after: `L534-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L534-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L534-L543) · [Before (L2533-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2533-L2534)

```diff
-     var ks = ts(41872);
-     const os = new Map;
+     var Yb = Qb(40620),
+       Vb = Qb(40893),
+       Hb = Qb(42545);
+     const Sb = 0,
+       rb = 1,
+       fb = 18;
+ 
+     function mb(bb) {
+       return !1 !== bb && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
+     }
```

#### 46. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2537-L2539` → after: `L546-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L546-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L546-L609) · [Before (L2537-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2537-L2539)

```diff
-       (function(ss) {
-         return os.delete(ss)
-       })(ss) && ks.e.Warn(`Extension with the name '${ss}' already exists`), os.set(ss, Cs)
+       return null !== bb && void 0 !== bb ? bb : Lb
+     }
+ 
+     function Fb(bb, Lb, Qb) {
+       return Lb && !Qb ? Math.max(1, bb / fb) : 1
+     }
+     const wb = new WeakMap,
+       Xb = [0, 0, 0];
+ 
+     function Gb(bb) {
+       const Lb = bb.camera,
+         Qb = Math.min(Lb.oLb, Lb.qLb),
+         Yb = 0 !== Qb ? Lb.ULb() : bb.OE.pLb(Lb.eLb).ZLb,
+         Vb = Qb * bb.bloxd.vLb(bb.i_),
+         Sb = Lb.HQb();
+       for (let Hb = 0; Hb < 3; Hb++) Xb[Hb] = Yb[Hb] - Sb[Hb] * Vb;
+ ... (48 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2543-L2545` → after: `L613-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L613-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L613-L617) · [Before (L2543-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2543-L2545)

```diff
-       "image/ktx" !== Cs && "image/ktx2" !== Cs || (ss = ".ktx"), os.has(ss) || (ss.endsWith(".ies") && Es(".ies", (async () => await ts.e(661).then((() => ts(56657))).then((ss => new ss._IESTextureLoader)))), ss.endsWith(".dds") && Es(".dds", (async () => await ts.e(659).then((( … [truncated]
-       const ks = os.get(ss);
-       return ks ? Promise.resolve(ks(Cs)) : null
+       const {
+         mesh: Qb,
+         offset: Yb
+       } = bb.OE.iHb(Lb), Hb = bb.OE.pLb(Lb).ZLb, Sb = Hb[0] + Yb[0], rb = Hb[1] + Yb[1], fb = Hb[2] + Yb[2];
+       (0, Vb.q)(Qb, Sb, rb, fb)
```

#### 48. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2548` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L620) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2548)

```diff
-   44e3: (ss, Cs, ts) => {
+   42478: (bb, Lb, Qb) => {
```

#### 49. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2550-L2551` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L622) · [Before (L2550-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2550-L2551)

```diff
-       e: () => Ps,
-       g: () => hs
+       b: () => wb
```

#### 50. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2553-L2580` → after: `L624-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L624-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L624-L659) · [Before (L2553-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2553-L2580)

```diff
-     var ks = ts(43845),
-       os = ts(43616),
-       Es = ts(40220);
-     class Ps extends ks.e {
-       get Vks() {
-         return this._subMaterials
-       }
-       set Vks(ss) {
-         this._subMaterials = ss, this._hookArray(ss)
-       }
-       getChildren() {
-         return this.Vks
-       }
-       constructor(ss, Cs) {
-         super(ss, Cs, !0), this._waitingSubMaterialsUniqueIds = [], this.JY().addMultiMaterial(this), this.Vks = [], this._storeEffectOnSubMeshes = !0
-       }
- ... (12 more removed lines; see GitHub link above)
+     var Yb = Qb(40758),
+       Vb = Qb(40863),
+       Hb = Qb(40848),
+       Sb = Qb(40775),
+       rb = Qb(40765);
+ 
+     function fb(bb) {
+       return `\n\t\t\t\t${(0,rb.y)(bb,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, rb.A)(bb, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, rb.A)(bb, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, rb.p)(bb, "mat2", "c", "s", "-s", "c")
+ ... (20 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2582-L6502` → after: `L661-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L661-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L661-L672) · [Before (L2582-L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L2582-L6502)

```diff
-       }
-       getSubMaterial(ss) {
-         return ss < 0 || ss >= this.Vks.length ? this.JY().defaultMaterial : this.Vks[ss]
-       }
-       getActiveTextures() {
-         return super.getActiveTextures().concat(...this.Vks.map((ss => ss ? ss.getActiveTextures() : [])))
-       }
-       hasTexture(ss) {
-         if (super.hasTexture(ss)) return !0;
-         for (let Cs = 0; Cs < this.Vks.length; Cs++)
-           if (this.Vks[Cs]?.hasTexture(ss)) return !0;
-         return !1
-       }
-       getClassName() {
-         return "MultiMaterial"
-       }
- ... (3905 more removed lines; see GitHub link above)
+       },
+       wb = {
+         name: "Cape",
+         className: "CapeMaterialPlugin",
+         priority: 200,
+         defines: (bb, Lb) => ({
+           ...(0, Yb.d)("CAPE"),
+           BLOXD_CAPE_BONES: `${bb}`,
+           BLOXD_CAPE_MAX_Y: (0, Vb.zb)(Lb)
+         }),
+         getUniforms(bb) {
+           return (0, Hb.b)(function(bb) {
```

#### 52. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6504-L6506` → after: `L674-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L674-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L674-L676) · [Before (L6504-L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6504-L6506)

```diff
-             for (const ts of this.splitBasedOnMaterialID()) Os.push({
-               vertexData: ts,
-               transform: Cs
+             for (let Qb = 0; Qb < bb; Qb++) Lb.push({
+               name: `skele${Qb}`,
+               type: "highp vec3"
```

#### 53. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6568-L6764` → after: `L679-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L679-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L679-L691) · [Before (L6568-L6764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6568-L6764)

```diff
-           } {
-             const ss = new Array(Os);
-             for (let ks = 0; ks < ts.length; ks++) ss[ks] = ts[ks];
-             ks && zs(ss, ks, 0, ts.length);
-             let Cs = ts.length;
-             for (const [ts, ks] of Ps) {
-               for (let ks = 0; ks < ts.length; ks++) ss[Cs + ks] = ts[ks];
-               ks && zs(ss, ks, Cs, ts.length), Cs += ts.length
-             }
-             return ss
-           }
-         }
-         _validate() {
-           if (!this.positions) throw new xs.k("Positions are required", xs.g.MeshInvalidPositionsError);
-           const ss = (ss, Cs) => {
-               const ts = (0, Es.k)(ss);
- ... (181 more removed lines; see GitHub link above)
+           }(this.skeleLen), "vertex", bb)
+         },
+         bind(bb) {
+           for (let Lb = 0; Lb < this.skeleLen; Lb++) bb.updateVector3(`skele${Lb}`, Fb.HF(this.skele, 3 * Lb))
+         },
+         uniformsVersion() {
+           return this.bonesVersion
+         },
+         getCustomCode(bb, Lb) {
+           return "vertex" !== bb ? null : {
+             CUSTOM_VERTEX_DEFINITIONS: fb(Lb),
+             CUSTOM_VERTEX_UPDATE_POSITION: mb(Lb, this.skeleLen),
+             CUSTOM_VERTEX_UPDATE_NORMAL: Ab(Lb)
```

#### 54. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6767-L6801` → after: `L694-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L694-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L694-L734) · [Before (L6767-L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6767-L6801)

```diff
-         static Parse(Cs) {
-           const ts = new ss,
-             ks = Cs.positions;
-           ks && ts.set(ks, Es.m.PositionKind);
-           const os = Cs.normals;
-           os && ts.set(os, Es.m.NormalKind);
-           const Ps = Cs.tangents;
-           Ps && ts.set(Ps, Es.m.TangentKind);
-           const zs = Cs.uvs;
-           zs && ts.set(zs, Es.m.UVKind);
-           const hs = Cs.uvs2;
-           hs && ts.set(hs, Es.m.UV2Kind);
-           const ps = Cs.uvs3;
-           ps && ts.set(ps, Es.m.UV3Kind);
-           const xs = Cs.uvs4;
-           xs && ts.set(xs, Es.m.UV4Kind);
- ... (19 more removed lines; see GitHub link above)
+       };
+     (0, Sb.n)(wb)
+   },
+   42371: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Ab,
+       f: () => Fb
+     });
+     var Yb = Qb(40758),
+       Vb = Qb(40848),
+       Hb = Qb(40765),
+       Sb = Qb(40775);
+     const rb = "bloxdTextLodBias",
+       fb = [{
+         name: rb,
+         type: "float"
+ ... (25 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6805-L6866` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L737-L738) · [Before (L6805-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6805-L6866)

```diff
-         static ImportVertexData(Cs, ts) {
-           const ks = ss.Parse(Cs);
-           ts.setAllVerticesData(ks, Cs.updatable)
-         }
-       }, (() => {
-         const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Cs = [hs.d.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], ts = [hs.d.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], fs = [hs.d.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], Hs = [hs.d.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], (0, ks.h)(ss, null, Cs, {
-           kind: "method",
- ... (46 more removed lines; see GitHub link above)
+       };
+     (0, Sb.n)(Fb)
```

#### 56. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6868-L6874` → after: `L740-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L740-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L740-L749) · [Before (L6868-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6868-L6874)

```diff
-   44041: (ss, Cs, ts) => {
-     var ks = ts(40170),
-       os = ts(41872),
-       Es = ts(43860),
-       Ps = ts(43954),
-       Os = ts(43716);
-     const zs = "bakedVertexAnimationSettingsInstanced";
+   42411: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => mb,
+       d: () => rb,
+       h: () => fb
+     });
+     var Yb = Qb(40886),
+       Vb = Qb(40792);
+     const Hb = new Set;
+     let Sb = null;
```

#### 57. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6877-L6878` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L752) · [Before (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6877-L6878)

```diff
-       const Cs = ss.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
-       return Cs instanceof Float32Array || Cs instanceof Uint16Array
+       Sb = bb
```

#### 58. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6881-L6888` → after: `L755-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L755-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L755-L757) · [Before (L6881-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6881-L6888)

```diff
-     function ps(ss, Cs, ts, ks) {
-       ts.tks(Number.POSITIVE_INFINITY), ks.tks(Number.NEGATIVE_INFINITY);
-       for (let os = 0; os < 3 * Cs; os += 3) {
-         const Cs = ss[os],
-           Es = ss[os + 1],
-           Ps = ss[os + 2];
-         Cs < ts.x && (ts.x = Cs), Es < ts.y && (ts.y = Es), Ps < ts.z && (ts.z = Ps), Cs > ks.x && (ks.x = Cs), Es > ks.y && (ks.y = Es), Ps > ks.z && (ks.z = Ps)
-       }
+     function fb(bb) {
+       if (!Sb) throw new Error("No SkyMaterial: WebGL2's backend installs it");
+       return new Sb("sky", bb)
```

#### 59. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6892` → after: `L761-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L761-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L761-L768) · [Before (L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6892)

```diff
-       ts && (ss.x -= ss.x * ts.x + ts.y, ss.y -= ss.y * ts.x + ts.y, ss.z -= ss.z * ts.x + ts.y, Cs.x += Cs.x * ts.x + ts.y, Cs.y += Cs.y * ts.x + ts.y, Cs.z += Cs.z * ts.x + ts.y)
+       if (!(0, Yb.c)(bb)) return void bb.material.forceCompilation(bb, Lb);
+       const Sb = () => {
+         if (bb.nC()) return void Hb.delete(bb);
+         const Yb = (0, Vb.cb)(bb.material);
+         if (![null === Yb || void 0 === Yb ? void 0 : Yb.diffuseTexture, null === Yb || void 0 === Yb ? void 0 : Yb.opacityTexture, null === Yb || void 0 === Yb ? void 0 : Yb.emissiveTexture, null === Yb || void 0 === Yb ? void 0 : Yb.reflectionTexture].every((bb => !bb || Qb.pre … [truncated]
+         Hb.delete(bb), Lb()
+       };
+       Sb()
```

#### 60. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6895-L6900` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L817-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L817-L820) · [Before (L6895-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6895-L6900)

```diff
-     function Ds(ss, Cs, ts, os, Es) {
-       const Ps = ks.j.pH[7],
-         Os = ks.j.pH[8];
-       for (let zs = 0; zs < 2; ++zs)
-         for (let hs = 0; hs < 2; ++hs)
-           for (let ps = 0; ps < 2; ++ps) Ps.set(zs ? Cs.x : ss.x, hs ? Cs.y : ss.y, ps ? Cs.z : ss.z), ks.r.TransformCoordinatesToRef(Ps, ts, Os), os.minimizeInPlace(Os), Es.maximizeInPlace(Os)
+     function Eb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
+       for (const fb of [-1, 1])
+         for (const Hb of [-1, 1]) Ob(bb, Lb, Qb + rb * fb, Yb + rb * Hb, Vb, Sb);
+       Ob(bb, Lb, Qb, Yb, Vb, Hb)
```

#### 61. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6903-L6905` → after: `L823-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L823-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L823-L824) · [Before (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6903-L6905)

```diff
-     function qs(ss, Cs, ts, os, Es) {
-       const Ps = ks.j.pH[7];
-       for (let Os = 0; Os < 3 * Cs; Os += 3) ks.r.TransformCoordinatesFromFloatsToRef(ss[Os], ss[Os + 1], ss[Os + 2], ts, Ps), os.minimizeInPlace(Ps), Es.maximizeInPlace(Ps)
+     function Ob(bb, Lb, Qb, Yb, Vb, Hb) {
+       bb.save(), bb.translate(Qb, Yb), bb.scale(Vb, Vb), bb.fillStyle = Hb, bb.fill(Lb), bb.restore()
```

#### 62. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6907-L6932` → after: `L826-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L826-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L826-L840) · [Before (L6907-L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6907-L6932)

```diff
-     let fs = !1;
-     fs || (fs = !0, Ps.b.prototype.thinInstanceAdd = function(ss) {
-       let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (!this.JY().zH().getCaps().instancedArrays) return os.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
-       this._thinInstanceUpdateBufferSize("matrix", Array.isArray(ss) ? ss.length : 1);
-       const ts = this._thinInstanceDataStorage.instancesCount;
-       if (Array.isArray(ss))
-         for (let ks = 0; ks < ss.length; ++ks) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ss[ks], ks === ss.length - 1 && Cs);
-       else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, ss, Cs);
-       return ts
-     }, Ps.b.prototype.thinInstanceAddSelf = function() {
-       let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       return this.thinInstanceAdd(ks.b.IdentityReadOnly, ss)
-     }, Ps.b.prototype.thinInstanceRegisterAttribute = function(ss, Cs) {
-       ss === Os.m.ColorKind && (ss = Os.m.ColorInstanceKind), this.removeVerticesData(ss), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[ss] = Cs, this._userThinInstanceBuffersStorage.sizes[ss] = Cs * Math.max(32, this._thinInstanceDataSt … [truncated]
-     }, Ps.b.prototype.thinInstanceSetMatrixAt = function(ss, Cs) {
- ... (10 more removed lines; see GitHub link above)
+     var Bb = Qb(39211),
+       hb = Qb(39218);
+     const tb = Object.create(null),
+       Cb = Object.create(null),
+       qb = {
+         DEFAULT_FONT_SIZE: 47,
+         DEFAULT_SUBTITLE_FONT_SIZE: 30,
+         HORIZONTAL_PADDING: 30,
+         VERTICAL_PADDING: 22,
+         TEXT_SHADOW_WIDTH: 2,
+         TEXT_PLANE_RATIO: .2 / 64,
+         LINE_SPACING: 8,
+         ICON_PADDING: 6,
+         ANIMATE_IN_DELAY: 40,
+         EFFECT_ICON_SIZE: 70
```

#### 63. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6934-L6936` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L842-L843) · [Before (L6934-L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6934-L6936)

```diff
-       set: function(ss) {
-         const Cs = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
-         ss <= (Cs ? Cs.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = ss)
+       ub = {
+         text: bb => `bolder ${bb}px 'Jetbrains Mono'`
```

#### 64. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6938-L6965` → after: `L845-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L845-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L845-L905) · [Before (L6938-L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6938-L6965)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Ps.b.prototype._thinInstanceCreateMatrixBuffer = function(ss, Cs) {
-       let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       const ks = new Os.e(this.zH(), Cs, !ts, 16, !1, !0);
-       for (let os = 0; os < 4; os++) this.setVerticesBuffer(ks.createVertexBuffer(ss + os, 4 * os, 4));
-       return ks
-     }, Ps.b.prototype.vks = function(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       if (ts = ts || 16, "matrix" === ss) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = Cs ? Cs.length : 32 * ts, this._thinInstanceDataStorage.matrixData = Cs, this._thin … [truncated]
-       else if ("previousMatrix" === ss) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = Cs, null !== Cs && (this._thinInstanceDataStorage.previousMatrixBuf … [truncated]
-       else if ("splatIndex" === ss && Cs) {
-         this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = Cs.length / ts, this._userThinInstanceBuffersStorage.data[ss] = Cs, this._userThinInstanceBuffersStorage.strides[ss] = ts, this._userThinInstanceBuffersStorage.sizes[ss] = Cs.length;
-         const ks = new Os.e(this.zH(), Cs, !0, 16, !1, !0);
-         this._thinInstanceDataStorage.matrixBuffer = ks;
- ... (12 more removed lines; see GitHub link above)
+       cb = 41;
+ 
+     function yb(bb, Lb) {
+       return bb.flatMap((bb => {
+         var Qb;
+         if ("object" === typeof bb && "chatTag" in bb) return [bb];
+         if (Ub(bb)) return [bb];
+         if ((0, Hb.zb)(bb)) return [{
+           str: ""
+         }];
+         if ((0, Hb.yb)(bb)) {
+           const Qb = (0, Mb.e)(bb.action);
+           if (Qb) {
+             var Sb;
+             const Yb = bb.style;
+             return [{
+ ... (45 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6967-L6972` → after: `L907-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L907-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L907-L957) · [Before (L6967-L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6967-L6972)

```diff
-     }, Ps.b.prototype.thinInstanceGetWorldMatrices = function() {
-       if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
-       const ss = this._thinInstanceDataStorage.matrixData;
-       if (!this._thinInstanceDataStorage.worldMatrices) {
-         this._thinInstanceDataStorage.worldMatrices = [];
-         for (let Cs = 0; Cs < this._thinInstanceDataStorage.instancesCount; ++Cs) this._thinInstanceDataStorage.worldMatrices[Cs] = ks.b.FromArray(ss, 16 * Cs)
+     }
+ 
+     function Db(bb) {
+       return bb && void 0 !== bb.str
+     }
+ 
+     function Ub(bb) {
+       return bb && "object" === typeof bb && "icon" in bb && !("mainRGB" in bb)
+     }
+ 
+     function Zb(bb) {
+       return bb && "object" === typeof bb && "mainRGB" in bb
+     }
+ 
+     function nb(bb) {
+       var Lb, Qb;
+ ... (35 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6974-L7027` → after: `L959-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L959-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L959-L969) · [Before (L6974-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L6974-L7027)

```diff
-       return this._thinInstanceDataStorage.worldMatrices
-     }, Ps.b.prototype.thinInstanceRefreshBoundingInfo = function() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-         Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
-       const Ps = this._thinInstanceDataStorage.boundingVectors;
-       if (ss || !this.rawBoundingInfo) {
-         if (Ps.length = 0, os && function(ss, Cs, ts) {
-             const os = ss._userThinInstanceBuffersStorage,
-               Ps = os?.data[zs],
-               fs = os?.strides[zs];
-             if (!Ps || !fs || fs < 4 || !hs(ss)) return !1;
-             const Hs = ss._thinInstanceDataStorage.matrixData;
-             if (!Hs) return !1;
- ... (38 more removed lines; see GitHub link above)
+       const Yb = Qb + qb.VERTICAL_PADDING,
+         Vb = [];
+       let Hb = 0;
+       Hb += YL(void 0, bb[0]);
+       for (let Sb = 0; Sb < bb.length; Sb++) {
+         const Qb = bb[Sb],
+           Yb = {
+             x: Hb,
+             width: 0
+           };
+         Hb += LL(Qb, Lb), Hb += YL(Qb, bb[Sb + 1]), Yb.width = Hb - Yb.x, Vb.push(Yb)
```

#### 67. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7029-L7036` → after: `L971-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L971-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L971-L974) · [Before (L7029-L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7029-L7036)

```diff
-       const fs = this.P_(),
-         Hs = this._thinInstanceDataStorage.matrixData;
-       if (0 === Ps.length)
-         for (let ks = 0; ks < fs.boundingBox.vectors.length; ++ks) Ps.push(fs.boundingBox.vectors[ks].clone());
-       ks.j.pH[0].tks(Number.POSITIVE_INFINITY), ks.j.pH[1].tks(Number.NEGATIVE_INFINITY);
-       for (let Es = 0; Es < this._thinInstanceDataStorage.instancesCount; ++Es) {
-         ks.b.FromArrayToRef(Hs, 16 * Es, ks.j.Matrix[0]);
-         for (let ss = 0; ss < Ps.length; ++ss) ks.r.TransformCoordinatesToRef(Ps[ss], ks.j.Matrix[0], ks.j.pH[2]), ks.j.pH[0].minimizeInPlace(ks.j.pH[2]), ks.j.pH[1].maximizeInPlace(ks.j.pH[2])
+       return {
+         width: Hb,
+         height: Yb,
+         sizeCache: Vb
```

#### 68. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7038-L7058` → after: `L976-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L976-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L976-L1014) · [Before (L7038-L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7038-L7058)

```diff
-       fs.reConstruct(ks.j.pH[0], ks.j.pH[1]), this._updateBoundingInfo()
-     }, Ps.b.prototype._thinInstanceRecreateBuffer = function(ss) {
-       let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       "matrix" === ss ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, Cs)) : "previousMatrix" === ss ? this._scene.needsPreviousWorldMatr … [truncated]
-     }, Ps.b.prototype._thinInstanceUpdateBufferSize = function(ss) {
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       ss === Os.m.ColorKind && (ss = Os.m.ColorInstanceKind);
-       const ts = "matrix" === ss;
-       if (!ts && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[ss])) return;
-       const ks = ts ? 16 : this._userThinInstanceBuffersStorage.strides[ss],
-         os = ts ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[ss];
-       let Es = ts ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[ss];
-       const Ps = (this._thinInstanceDataStorage.instancesCount + Cs) * ks;
-       let zs = os;
-       for (; zs < Ps;) zs *= 2;
-       if (!Es || os != zs) {
- ... (5 more removed lines; see GitHub link above)
+     }
+ 
+     function LL(bb, Lb) {
+       if (Ub(bb)) return FL(bb);
+       if (Zb(bb)) return bb.icon === Sb.m ? rb.d + qb.HORIZONTAL_PADDING : function(bb) {
+         const Lb = vb(bb);
+         if (!Lb) return cb;
+         const [Qb, Yb] = Lb.icon;
+         return cb * (Qb / Yb)
+       }(bb.icon) + qb.HORIZONTAL_PADDING;
+       const Qb = nb(bb);
+       return function(bb, Lb, Qb) {
+         return Qb.font = Lb, Qb.measureText(bb).width
+       }(db(bb), Qb, Lb)
+     }
+ 
+ ... (23 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7060-L7084` → after: `L1016-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1016-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1016-L1018) · [Before (L7060-L7084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7060-L7084)

```diff
-     }, Ps.b.prototype._thinInstanceInitializeUserStorage = function() {
-       this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
-         data: {},
-         sizes: {},
-         vertexBuffers: {},
-         strides: {}
-       })
-     }, Ps.b.prototype._disposeThinInstanceSpecificData = function() {
-       this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), th … [truncated]
-     })
-   },
-   43997: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => ws,
-       f: () => Hs
-     });
- ... (9 more removed lines; see GitHub link above)
+     }
+ 
+     function fL(bb, Lb, Qb, Yb, Vb, fb) {
```

#### 70. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7086-L7477` → after: `L1020-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1020-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1020-L1085) · [Before (L7086-L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7086-L7477)

```diff
-       let Cs, ts, ks, os, Es, Ps, qs, fs, Hs, Ts = Ds.e,
-         Ms = [],
-         ws = [],
-         Xs = [],
-         As = [],
-         Ss = [],
-         us = [],
-         ns = [],
-         vs = [],
-         ls = [],
-         Vs = [],
-         Gs = [],
-         as = [],
-         Fs = [],
-         Bs = [],
-         bs = [],
- ... (376 more removed lines; see GitHub link above)
+       let Gb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : SL;
+       if (Ub(bb)) {
+         const Yb = FL(bb);
+         return function(bb, Lb, Qb, Yb, Vb) {
+           var Sb;
+           let rb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SL;
+           const fb = (0, wb.h)(Vb);
+           Qb += qb.VERTICAL_PADDING / 2;
+           const Xb = rb(),
+             Gb = (0, Mb.k)(bb.icon),
+             Tb = (0, Bb.e)(bb.icon);
+           if (Tb) {
+             var kb;
+             const Vb = null !== (kb = (0, Hb.fc)(bb.style)) && void 0 !== kb ? kb : "white";
+             return void
+             function(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+ ... (50 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7479-L7505` → after: `L1087-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1087-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1087-L1095) · [Before (L7479-L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7479-L7505)

```diff
-             }
-           }
-           this.jx.Bks(1, 1, 1), this.position.Bks(0, 0, 0), this.rotation.Bks(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = xs.d.Identity()), this._worldMatrix = xs.b.Identity()
-         }
-         _afterComputeWorldMatrix() {}
-         registerAfterWorldMatrixUpdate(ss) {
-           return this.onAfterWorldMatrixUpdateObservable.add(ss), this
-         }
-         unregisterAfterWorldMatrixUpdate(ss) {
-           return this.onAfterWorldMatrixUpdateObservable.removeCallback(ss), this
-         }
-         getPositionInCameraSpace() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return ss || (ss = this.JY().activeCamera), xs.r.TransformCoordinates(this.getAbsolutePosition(), ss.getViewMatrix())
-         }
-         getDistanceToCamera() {
- ... (11 more removed lines; see GitHub link above)
+             }(bb.icon),
+             sb = lb.tint;
+           let xb = lb.url;
+           if ((0, jb.d)(null === (Sb = Fb.j.itemsClient[bb.icon]) || void 0 === Sb ? void 0 : Sb.type)) {
+             const Lb = bb.icon;
+             if (!Fb.j.itemsClient[Lb].itemTexture) return void(0, ob.h)(Lb, Yb).then((bb => {
+               ib(bb), (0, Nb.i)(Vb)
+             }), (() => {}));
+             xb = (0, Ib.f)(Lb)
```

#### 72. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7507-L7521` → after: `L1097-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1097-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1097-L1113) · [Before (L7507-L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7507-L7521)

```diff
-           return os
-         }
-         serialize(ss) {
-           const Cs = hs.c.Serialize(this, ss);
-           return Cs.type = this.getClassName(), Cs.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(Cs), Cs.localMatrix = this.getPivotMatrix().xOs(), Cs.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (Cs.hN = !0), hs.c.AppendSerializedAnimation … [truncated]
-         }
-         getChildTransformNodes(Cs, ts) {
-           const ks = [];
-           return this._getDescendants(ks, Cs, (Cs => (!ts || ts(Cs)) && Cs instanceof ss)), ks
-         }
-         dispose(ss) {
-           let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this.JY().stopAnimation(this), this.JY().removeTransformNode(this), this._parentContainer) {
-             const ss = this._parentContainer.transformNodes.indexOf(this);
-             ss > -1 && this._parentContainer.transformNodes.splice(ss, 1), this._parentContainer = null
+           if (!xb) return;
+           const zb = new Image;
+           Gb && (zb.crossOrigin = "anonymous");
+           if (zb.src = xb, sb) return void(zb.onload = () => {
+             const Lb = function(bb, Lb) {
+               let [Qb, Yb, Vb] = Lb;
+               const Hb = document.createElement("canvas");
+               Hb.width = bb.naturalWidth, Hb.height = bb.naturalHeight;
+               const Sb = Hb.getContext("2d", {
+                 willReadFrequently: !0
+               });
+               return Sb.drawImage(bb, 0, 0), Sb.globalCompositeOperation = "multiply", Sb.fillStyle = `rgb(${Qb}, ${Yb}, ${Vb})`, Sb.fillRect(0, 0, Hb.width, Hb.height), Sb.globalCompositeOperation = "destination-in", Sb.drawImage(bb, 0, 0), Hb
+             }(zb, sb);
+             Cb[bb.icon] = Lb, ib(Lb), (0, Nb.i)(Vb)
+           });
+           tb[bb.icon] = zb, zb.onload = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7523-L7525` → after: `L1115-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1115-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1115-L1126) · [Before (L7523-L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7523-L7525)

```diff
-           if (this.onAfterWorldMatrixUpdateObservable.clear(), ss) {
-             const ss = this.getChildTransformNodes(!0);
-             for (const Cs of ss) Cs.parent = null, Cs.computeWorldMatrix(!0)
+         }(bb, Lb, Qb, Yb, Vb, Gb), Yb
+       }
+       const Tb = (0, wb.h)(Vb);
+       if (Zb(bb)) {
+         const Vb = null !== fb && void 0 !== fb ? fb : LL(bb, Tb);
+         return function(bb, Lb, Qb, Yb, Vb, Hb) {
+           var fb, mb;
+           if (bb.icon === Sb.m) {
+             const bb = Hb;
+             return void(0, rb.f)(bb, Lb, Qb, Yb, Vb, ((Lb, Qb, Yb, Vb, Hb, Sb) => {
+               Eb(bb, Lb, Qb, Yb, Vb, Hb, Sb, qb.TEXT_SHADOW_WIDTH)
+             }))
```

#### 74. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7527-L7672` → after: `L1128-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1128-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1128-L1156) · [Before (L7527-L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7527-L7672)

```diff
-           super.dispose(ss, Cs)
-         }
-         normalizeToUnitCube() {
-           let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-             Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             ts = arguments.length > 2 ? arguments[2] : void 0,
-             ks = null,
-             os = null;
-           Cs && (this.rotationQuaternion ? (os = this.rotationQuaternion.clone(), this.rotationQuaternion.Bks(0, 0, 0, 1)) : this.rotation && (ks = this.rotation.clone(), this.rotation.Bks(0, 0, 0)));
-           const Es = this.getHierarchyBoundingVectors(ss, ts),
-             Ps = Es.max.subtract(Es.min),
-             Os = Math.max(Ps.x, Ps.y, Ps.z);
-           if (0 === Os) return this;
-           const zs = 1 / Os;
-           return this.jx.scaleInPlace(zs), Cs && (this.rotationQuaternion && os ? this.rotationQuaternion.UW(os) : this.rotation && ks && this.rotation.UW(ks)), this
-         }
- ... (130 more removed lines; see GitHub link above)
+           Hb.fillStyle = bb.mainRGB, Hb.fillRect(Lb, Qb, Yb, Vb);
+           const Ab = vb(bb.icon);
+           if (!Ab) return;
+           const Fb = (null === (fb = bb.nameTag) || void 0 === fb ? void 0 : fb.iconRGB) || "white",
+             wb = (null === (mb = bb.nameTag) || void 0 === mb ? void 0 : mb.iconShadowRGB) || "black",
+             [Xb, Gb, , , Tb] = Ab.icon,
+             kb = "string" === typeof Tb ? Tb : Tb.join(" "),
+             ib = cb / Gb,
+             ab = Lb + (Yb - Xb * ib) / 2,
+             lb = Qb + (Vb - cb) / 2,
+             Nb = Hb;
+           Eb(Nb, new Path2D(kb), ab, lb, ib, Fb, wb, qb.TEXT_SHADOW_WIDTH)
+         }(bb, Lb, Qb, Vb, Yb, Tb), Vb
+       }
+       const kb = db(bb);
+       if (0 === kb.length) return 0;
+ ... (13 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7674-L7682` → after: `L1158-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1158-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1158-L1167) · [Before (L7674-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7674-L7682)

```diff
-     function Ts(ss, Cs, ts) {
-       const ks = hs.c.Parse((() => new Hs(ss.name, Cs)), ss, Cs, ts);
-       if (ss.localMatrix ? ks.setPreTransformMatrix(xs.b.FromArray(ss.localMatrix)) : ss.pivotMatrix && ks.setPivotMatrix(xs.b.FromArray(ss.pivotMatrix)), ks.wG(ss.isEnabled), ks._waitingParsedUniqueId = ss.uniqueId, void 0 !== ss.parentId && (ks._waitingParentId = ss.parentId),  … [truncated]
-         for (let Cs = 0; Cs < ss.animations.length; Cs++) {
-           const ts = ss.animations[Cs],
-             os = (0, qs.e)("BABYLON.Animation");
-           os && ks.animations.push(os.Parse(ts))
-         }
-         Ds.e.ParseAnimationRanges(ks, ss, Cs)
+     function mL(bb, Lb, Qb, Yb, Vb, Hb) {
+       bb.font = Vb, bb.fillStyle = Hb, bb.fillText(Lb, Qb, Yb)
+     }
+     const AL = ["Gun"];
+ 
+     function FL(bb) {
+       if (Db(bb) || Ub(bb)) {
+         var Lb, Qb;
+         const Yb = null !== (Lb = null === (Qb = bb.style) || void 0 === Qb ? void 0 : Qb.fontSize) && void 0 !== Lb ? Lb : `${qb.DEFAULT_FONT_SIZE}px`;
+         return Number(Yb.replace("px", "")) || qb.DEFAULT_FONT_SIZE
```

#### 76. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7684` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1169) · [Before (L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7684)

```diff
-       return ss.autoAnimate && Cs.beginAnimation(ks, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), ks
+       return qb.DEFAULT_FONT_SIZE
```

#### 77. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7694-L7700` → after: `L1173-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1173-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1173-L1219) · [Before (L7694-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7694-L7700)

```diff
-       try {
-         const ks = ss.next();
-         ks.done ? Cs(ks) : ks.value ? ks.value.then((() => {
-           ks.value = void 0, Cs(ks)
-         }), ts) : Cs(ks)
-       } catch (ks) {
-         ts(ks)
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const Sb = bb.eF.N_(),
+         rb = (0, Nb.f)(bb, `${Qb}Tex`, Yb, Vb, {
+           mipped: Xb.k.nearestLinearMipLinear,
+           unmipped: Xb.k.nearestLinearMipNearest
+         }),
+         fb = (0, Gb.r)(bb.eF, Qb, (0, Tb.j)({
+           width: 1,
+           height: 1
+         }));
+       fb.metadata = new bb.eF.qT, fb.metadata[kb.y] = !0, fb.billboardMode = ib.b.BILLBOARDMODE_ALL, fb.renderingGroupId = ab.c;
+       const mb = bb.OE.add([0, 0, 0], 1, 1, fb, [0, 0, 0]);
+       let Ab;
+       bb.OE.R_(mb, bb.OE.names.lE, {
+ ... (31 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7704-L7711` → after: `L1223-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1223-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1223-L1227) · [Before (L7704-L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7704-L7711)

```diff
-     function os() {
-       let ss, Cs = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
-       return (ts, os, Es) => {
-         const Ps = performance.now();
-         void 0 === ss || Ps - ss > Cs ? (ss = Ps, setTimeout((() => {
-           ks(ts, os, Es)
-         }), 0)) : ks(ts, os, Es)
-       }
+     function XL(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const Vb = (0, ab.k)(Lb, Qb, Yb);
+       return bb.renderingGroupId = Vb ? ab.c : ab.f, Vb
```

#### 79. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7715-L7724` → after: `L1242-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1242-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1242-L1252) · [Before (L7715-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7715-L7724)

```diff
-       const Es = () => {
-         let Ps;
-         const Os = ss => {
-           ss.done ? ts(ss.value) : void 0 === Ps ? Ps = !0 : Es()
-         };
-         do {
-           Ps = void 0, os && os.aborted ? ks(new Error("Aborted")) : Cs(ss, Os, ks), void 0 === Ps && (Ps = !1)
-         } while (Ps)
-       };
-       Es()
+       const Sb = function(bb) {
+           return !bb.eF.engine.needPOTTextures
+         }(bb),
+         rb = Sb ? Hb.mipped : Hb.unmipped;
+       return (0, Yb.k)(bb.eF.N_(), Lb, {
+         width: Qb,
+         height: Vb,
+         mipmaps: Sb,
+         samplingMode: rb,
+         hasAlpha: !0
+       })
```

#### 80. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7727-L7731` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1255-L1256) · [Before (L7727-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7727-L7731)

```diff
-     function Ps(ss, Cs) {
-       let ts;
-       return Es(ss, ks, (ss => ts = ss), (ss => {
-         throw ss
-       }), Cs), ts
+     function rb(bb) {
+       (0, Yb.N)(bb, !0, !bb.sampler.noMipmap)
```

#### 81. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7733-L7736` → after: `L1258-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1258-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1258-L1267) · [Before (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7733-L7736)

```diff
-     async function Os(ss, Cs, ts) {
-       return await new Promise(((ks, os) => {
-         Es(ss, Cs, ks, os, ts)
-       }))
+ 
+     function fb(bb) {
+       return {
+         diffuseTexture: bb,
+         useAlphaFromDiffuseTexture: !0,
+         transparencyMode: Vb.t.alphaTestAndBlend,
+         alphaCutOff: .05,
+         alphaMode: Vb.e.premultiplied,
+         forceDepthWrite: !0
+       }
```

#### 82. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7740-L7742` → after: `L1271-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1271-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1271-L1284) · [Before (L7740-L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7740-L7742)

```diff
-       return function() {
-         return Ps(ss(...arguments), Cs)
-       }
+       bb.diffuseTexture.sampler.noMipmap || (0, Vb.v)(bb, Hb.f, {
+         lodBias: Hb.e[Lb]
+       })
+     }
+   },
+   42424: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       return "object" === typeof bb && null !== bb ? Object.assign(bb, {
+         startStep: Lb
+       }) : bb
+     }
+ 
+     function Vb(bb) {
+       return "object" === typeof bb && null !== bb && "startStep" in bb ? bb.startStep : null
```

#### 83. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7745-L7748` → after: `L1287-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1287-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/312.js#L1287-L1288) · [Before (L7745-L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/312.js#L7745-L7748)

```diff
-       d: () => os,
-       g: () => zs,
-       i: () => Os,
-       l: () => Ps
+       c: () => Vb,
+       d: () => Yb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (91 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L4-L9)

```diff
-   43716: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Os,
-       g: () => Hs,
-       k: () => hs,
-       m: () => zs
+   43423: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => uQ
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L11-L14` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L8-L51) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L11-L14)

```diff
-     var ks = ts(43519),
-       os = ts(41872),
-       Es = ts(43659),
-       Ps = ts(43550);
+     const Yb = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
+     var Vb = Qb(73),
+       Hb = Qb(3852),
+       Sb = Qb(1385),
+       rb = Qb.n(Sb),
+       fb = Qb(23),
+       mb = Qb(1744),
+       Ab = Qb(40),
+       Fb = Qb(1477),
+       wb = Qb(39963),
+       Xb = Qb(1804),
+       Gb = Qb(30);
+     var Tb = Qb(42160),
+       kb = Qb(42156);
+     const ib = 2 * Math.PI * 17;
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L16-L36` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L53-L54) · [Before (L16-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L16-L36)

```diff
-       get gR() {
-         return this._isDisposed
-       }
-       constructor(ss, Cs, ts) {
-         let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Os = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           zs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           hs = arguments.length > 7 ? arguments[7] : void 0,
-           ps = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Ps.e)(), ss && ss.JY ? this._engine = ss.JY().zH() : this._engine = ss, this._updatable = ts, this._instanced = Os, this._divisor = hs || 1, this._label = ps, Cs instanceof ks.b ? (this._data = null, this._buffer = Cs) … [truncated]
-       }
-       createVertexBuffer(ss, Cs, ts, ks, os) {
-         let Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Ps = arguments.length > 6 ? arguments[6] : void 0;
-         const Os = Es ? Cs : Cs * Float32Array.BYTES_PER_ELEMENT,
- ... (5 more removed lines; see GitHub link above)
+       constructor() {
+         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L38-L39` → after: `L56-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L56-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L56-L91) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L38-L39)

```diff
-       getData() {
-         return this._data
+       reset() {
+         this.here = -1, this.bannerAt = [], this.setBanner(null)
+       }
+       unbind() {
+         this.drawnHere = -1, this.drawnCell = null
+       }
+       getBanner() {
+         return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
+       }
+       update(bb, Lb, Qb, Yb, Vb) {
+         const Hb = performance.now(),
+           Sb = 100 / bb.santaMarketSize,
+           rb = 4 + .008 * Math.min(1e3, Hb - this.lastAt),
+           fb = Math.hypot(Lb - this.lastLeft, Qb - this.lastTop) > rb * Sb;
+         this.lastLeft = Lb, this.lastTop = Qb, this.lastAt = Hb;
+         const mb = fb ? -1 : this.here,
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L41-L42` → after: `L93-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L93-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L93-L115) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L41-L42)

```diff
-       getBuffer() {
-         return this._buffer
+       dispose() {
+         this.unbind(), this.reset()
+       }
+       setBanner(bb) {
+         null === bb && null === this.banner || (this.banner = bb, Gb.i.YF(sb, bb))
+       }
+     }
+     const Pb = {
+         blend: "person-walking",
+         clues: "magnifying-glass",
+         bells: "bells",
+         tree: "tree-christmas",
+         coal: "coins",
+         caught: "eyes",
+         coaled: "user-secret",
+         give: "gift"
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L44-L45` → after: `L117-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L117-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L117-L136) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L44-L45)

```diff
-       getStrideSize() {
-         return this.byteStride / Float32Array.BYTES_PER_ELEMENT
+       JF(bb) {
+         this.clearTimers(), this.FQ = setTimeout((() => {
+           var Lb;
+           this.FQ = null;
+           const {
+             tip: Qb,
+             next: Yb
+           } = function(bb, Lb) {
+             if ("caught" === bb || "coaled" === bb) return {
+               tip: bb,
+               next: Lb
+             };
+             const Qb = Lb % gb.length;
+             return {
+               tip: gb[Qb],
+               next: Qb + 1
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L47-L49` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L138-L139) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L47-L49)

```diff
-       create() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         !ss && this._buffer || (ss = ss || this._data, ss && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ss), this._data = ss) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(ss, this._label), this._data = ss … [truncated]
+       show(bb) {
+         this.clearTimers(), this.showNow(bb)
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L51-L57` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L141-L142) · [Before (L51-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L51-L57)

```diff
-       _rebuild() {
-         if (this._data) this._buffer = null, this.create(this._data);
-         else {
-           if (!this._buffer) return;
-           if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
-           os.e.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
-         }
+       clear() {
+         this.clearTimers(), this.set(null)
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L59-L60` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L144-L150) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L59-L60)

```diff
-       update(ss) {
-         this.create(ss)
+       showNow(bb) {
+         this.set({
+           tip: bb,
+           id: ++this.count
+         }), this.hideTimer = setTimeout((() => {
+           this.hideTimer = null, this.set(null)
+         }), 6e3)
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L62-L64` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L152-L153) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L62-L64)

```diff
-       updateDirectly(ss, Cs, ts) {
-         let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ss, ks ? Cs : Cs * Float32Array.BYTES_PER_ELEMENT, ts ? ts * this.byteStride : void 0), this._data = 0 === Cs && void 0 === ts ? ss : null)
+       getShown() {
+         return this.shown
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L66-L67` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L155-L156) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L66-L67)

```diff
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       set(bb) {
+         bb !== this.shown && (this.shown = bb, Gb.i.YF(eb, bb))
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L69-L70` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L158-L159) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L69-L70)

```diff
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
+       clearTimers() {
+         this.FQ && (clearTimeout(this.FQ), this.FQ = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L74-L75` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L163-L165) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L74-L75)

```diff
-       get gR() {
-         return this._isDisposed
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.at = bb, this.minSpanMs = Lb, this.element = null, this.animation = null
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L77-L78` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L167-L168) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L77-L78)

```diff
-       get instanceDivisor() {
-         return this._instanceDivisor
+       bind(bb, Lb, Qb) {
+         this.element = bb, this.run(Lb, Qb)
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L80-L82` → after: `L170-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L170-L180) · [Before (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L80-L82)

```diff
-       set instanceDivisor(ss) {
-         const Cs = 0 != ss;
-         this._instanceDivisor = ss, Cs !== this._instanced && (this._instanced = Cs, this._computeHashCode())
+       run(bb) {
+         var Lb;
+         let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
+         if (null === (Lb = this.animation) || void 0 === Lb || Lb.cancel(), this.animation = null, !this.element || null === bb) return;
+         const Yb = Math.max(1, Qb, this.minSpanMs),
+           Vb = Yb - Qb,
+           Hb = bb => Math.max(0, Math.min(1, bb / Yb));
+         this.animation = this.element.animate([this.at(Hb(Math.max(0, bb) + Vb)), this.at(Hb(Vb))], {
+           duration: Math.max(1, bb),
+           fill: "forwards"
+         })
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L84-L86` → after: `L182-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L182-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L182-L210) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L84-L86)

```diff
-       get _maxVerticesCount() {
-         const ss = this.getData();
-         return ss ? Array.isArray(ss) ? ss.length / (this.byteStride / 4) - this.byteOffset / 4 : (ss.byteLength - this.byteOffset) / this.byteStride : 0
+     }
+ 
+     function Mb() {
+       return new pb((bb => ({
+         opacity: .5 + .5 * bb
+       })), 5e3)
+     }
+     class ob {
+       constructor() {
+         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
+       }
+       press(bb, Lb, Qb) {
+         var Yb, Vb;
+         this.forgetOldRoundTrips(bb);
+         const Hb = bb - this.lastPressAt;
+         if (this.lastPressAt = bb, Hb < this.quietMs() || this.awaitingTimedOut(bb) || "idle" !== this.state || Qb || bb < this.cooldownUntil || null === Lb) return 0;
+ ... (13 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L88-L98` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L212-L214) · [Before (L88-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L88-L98)

```diff
-       constructor(ss, Cs, ts, ks, os, Ps, xs, Ds, qs, fs) {
-         let Hs, Ts = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-           Ms = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
-           ws = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
-           Xs = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
-         if (this._isDisposed = !1, this.engine = ss, "object" === typeof ks && null !== ks ? (Hs = ks.updatable ?? !1, os = ks.postponeInternalCreation, Ps = ks.stride, xs = ks.instanced, Ds = ks.offset, qs = ks.size, fs = ks.type, Ts = ks.normalized ?? !1, Ms = ks.useBytes ?? !1 … [truncated]
-           const ss = this.getData();
-           this.type = ss ? ps(ss) : zs.FLOAT
-         } else this.type = fs;
-         const As = (0, Es.q)(this.type);
-         Ms ? (this._size = qs || (Ps ? Ps / As : hs(ts)), this.byteStride = Ps || this._buffer.byteStride || this._size * As, this.byteOffset = Ds || 0) : (this._size = qs || Ps || hs(ts), this.byteStride = Ps ? Ps * As : this._buffer.byteStride || this._size * As, this.byteOffse … [truncated]
+       expired(bb) {
+         var Lb;
+         return !("predicted" !== this.state || bb - this.predictedAt < 1200 + (null !== (Lb = this.averageRoundTrip) && void 0 !== Lb ? Lb : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(bb, bb - this.predictedAt), !0)
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L100-L120` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L216-L217) · [Before (L100-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L100-L120)

```diff
-       static _GetTypeHashIndex(ss) {
-         switch (ss) {
-           case zs.BYTE:
-             return 0;
-           case zs.UNSIGNED_BYTE:
-             return 1;
-           case zs.SHORT:
-             return 2;
-           case zs.UNSIGNED_SHORT:
-             return 3;
-           case zs.INT:
-             return 4;
-           case zs.UNSIGNED_INT:
-             return 5;
-           case zs.FLOAT:
-             return 6;
- ... (5 more removed lines; see GitHub link above)
+       stop() {
+         this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L122-L123` → after: `L219-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L219-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L219-L240) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L122-L123)

```diff
-       _computeHashCode() {
-         this.hashCode = (zs._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
+       quietMs() {
+         var bb;
+         const Lb = this.recentRoundTrips.reduce(((bb, Lb) => {
+           let {
+             ms: Qb
+           } = Lb;
+           return Math.max(bb, Qb)
+         }), null !== (bb = this.averageRoundTrip) && void 0 !== bb ? bb : 0);
+         return Math.max(300, Lb > 0 ? 1.5 * Lb + 300 : 1e3)
+       }
+       awaitingTimedOut(bb) {
+         return null !== this.timedOutPressAt && bb - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
+       }
+       forgetOldRoundTrips(bb) {
+         for (; this.recentRoundTrips.length > 0 && bb - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L125-L126` → after: `L242-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L242-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L242-L296) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L125-L126)

```diff
-       _rebuild() {
-         this._buffer?._rebuild()
+     }
+     const jb = "secretSantaHudChanged",
+       Ib = "SecretSantaHudShown",
+       Eb = "SecretSantaMatchOrFinish",
+       Ob = "SecretSantaNaughtyLock",
+       Bb = ["Wrapping", "Naughty", "Cancelled"],
+       hb = {
+         shown: !1,
+         market: null,
+         hint: null,
+         status: null,
+         endsAt: 0,
+         naughtyEndsAt: 0,
+         treeLitAt: 0,
+         nextHintAt: 0,
+         pulse: 0,
+ ... (39 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L128-L129` → after: `L298-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L298-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L298-L302) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L128-L129)

```diff
-       getKind() {
-         return this._kind
+       receiveBells(bb) {
+         bb !== this.view.bells && this.YF({
+           ...this.view,
+           bells: bb
+         })
```

#### 22. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L131-L132` → after: `L304-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L304-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L304-L383) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L131-L132)

```diff
-       isUpdatable() {
-         return this._buffer.isUpdatable()
+       receiveHint(bb) {
+         const Lb = this.view.hint,
+           Qb = Cb(this.view.nextHintAt, performance.now() + bb.santaHintNextInMs, 1e3),
+           Yb = Qb > this.view.nextHintAt,
+           Vb = !Lb || Lb.santaHintContract !== bb.santaHintContract || Lb.santaHintDistrict !== bb.santaHintDistrict || Lb.santaHintCircleX !== bb.santaHintCircleX || Lb.santaHintCircleZ !== bb.santaHintCircleZ,
+           Hb = "hunting" === bb.santaHintState && (Yb || Vb) ? this.view.pulse + 1 : this.view.pulse;
+         Hb !== this.view.pulse && (this.targetFreshAt = performance.now()), this.YF({
+           ...this.view,
+           hint: bb,
+           nextHintAt: Qb,
+           pulse: Hb
+         }), this.restartCountdown()
+       }
+       receiveStatus(bb) {
+         var Lb, Qb;
+         const Yb = performance.now(),
+ ... (64 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L134-L135` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L385-L387) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L134-L135)

```diff
-       getData() {
-         return this._buffer.getData()
+       dispose() {
+         var bb;
+         null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Eb), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null ===  … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L137-L139` → after: `L389-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L389-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L389-L434) · [Before (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L137-L139)

```diff
-       getFloatData(ss, Cs) {
-         const ts = this.getData();
-         return ts ? (0, Es.o)(ts, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ss, Cs) : null
+       YF(bb) {
+         this.view = bb, document.body.classList.toggle(Ib, bb.shown), document.body.classList.toggle(Ob, bb.shown && 0 !== bb.naughtyEndsAt), bb.shown && (this.clearFinishEnd(), document.body.classList.add(Eb)), Gb.i.YF(jb, bb, !0)
+       }
+       scheduleEnd(bb) {
+         null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
+           this.endTimer = null, this.wrap.stop(), this.YF({
+             ...this.view,
+             shown: !1,
+             endsAt: 0,
+             naughtyEndsAt: 0,
+             treeLitAt: 0,
+             bells: 0,
+             rush: !1
+           }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
+             this.finishEndTimer = null, document.body.classList.remove(Eb)
+           }), 13e3)
+ ... (30 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L141-L142` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L436-L437) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L141-L142)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+       startWrapRing(bb) {
+         this.runRing("Wrapping", bb), this.onWrapStart()
```

#### 26. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L144-L145` → after: `L439-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L439-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L439-L458) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L144-L145)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+       endWrapRing(bb) {
+         const Lb = this.ring;
+         if (null === Lb || void 0 === Lb || !Lb.classList.contains("Wrapping")) return;
+         var Qb, Yb;
+         bb ? null === (Qb = this.ringAnimation) || void 0 === Qb || Qb.finish() : null === (Yb = this.ringAnimation) || void 0 === Yb || Yb.pause();
+         Lb.classList.toggle("Cancelled", !bb);
+         const Vb = Lb.animate([{
+           opacity: 1,
+           scale: 1
+         }, {
+           opacity: 0,
+           scale: bb ? 1.6 : .8
+         }], {
+           duration: bb ? 350 : 300,
+           easing: bb ? "ease-out" : "ease-in",
+           fill: "forwards"
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L147-L148` → after: `L460-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L460-L462) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L147-L148)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, Es.q)(this.type)
+       stopRing() {
+         var bb, Lb, Qb;
+         null === (bb = this.ringAnimation) || void 0 === bb || bb.cancel(), null === (Lb = this.ringEndAnimation) || void 0 === Lb || Lb.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Qb = this.ring) || void 0 === Qb || Qb.classList.remove(...Bb)
```

#### 28. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L150-L151` → after: `L464-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L464-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L464-L583) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L150-L151)

```diff
-       tPs() {
-         return this.byteOffset / (0, Es.q)(this.type)
+     }
+ 
+     function Cb(bb, Lb) {
+       return 0 === bb || Lb - bb > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Lb : Math.min(bb, Lb)
+     }
+     var qb = Qb(1569);
+     const ub = "secretSantaControlsShown",
+       cb = (0, Vb.memo)((function(bb) {
+         let {
+           controller: Lb
+         } = bb;
+         const {
+           isTouchScreen: Qb
+         } = (0, fb.m)(["isTouchScreen"]), Yb = (0, mb.v)(), {
+           t: Hb
+         } = (0, Fb.F)(), Sb = (0, Xb.h)(jb, Lb.getView()).shown, Gb = (0, wb.n)(), [Tb] = (0, Vb.useState)((() => {
+ ... (104 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L153-L154` → after: `L585-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L585-L588) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L153-L154)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Es.q)(this.type) : this._size
+       frame(bb, Lb, Qb) {
+         this.refreshShown();
+         const Yb = this.shown && Lb && !Qb ? this.wX(bb, Lb) : null;
+         this.setPicked(Yb), null !== Yb && this.drawRing(Yb)
```

#### 30. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L156-L157` → after: `L590-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L590-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L590-L592) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L156-L157)

```diff
-       getIsInstanced() {
-         return this._instanced
+       press() {
+         const bb = performance.now();
+         null === this.picked || bb - this.lastSentAt < 300 || (this.lastSentAt = bb, this.give(this.picked))
```

#### 31. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L159-L160` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L594-L595) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L159-L160)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+       dispose() {
+         this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
```

#### 32. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L162-L163` → after: `L597-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L597-L603) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L162-L163)

```diff
-       create(ss) {
-         this._buffer.create(ss), this._alignBuffer()
+       refreshShown() {
+         const bb = performance.now();
+         if (bb - this.shownCheckedAt >= 250) {
+           this.shownCheckedAt = bb;
+           const Lb = this.key;
+           this.setShown(null !== Lb && null !== Lb.offsetParent && "visible" === getComputedStyle(Lb).visibility)
+         }
```

#### 33. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L165-L166` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L605-L606) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L165-L166)

```diff
-       update(ss) {
-         this._buffer.update(ss), this._alignBuffer()
+       setShown(bb) {
+         bb !== this.shown && (this.shown = bb, document.body.classList.toggle("SecretSantaGiveKeyOn", bb))
```

#### 34. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L168-L170` → after: `L608-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L608-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L608-L634) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L168-L170)

```diff
-       updateDirectly(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(ss, Cs, void 0, ts), this._alignBuffer()
+       wX(bb, Lb) {
+         const {
+           api: Qb,
+           drawn: Yb,
+           eye: Vb
+         } = this;
+         return Vb[0] = Lb[0], Vb[1] = Lb[1] + LL, Vb[2] = Lb[2], this.candidates.length = 0, Qb.forEachEntity((Hb => {
+             if (Qb.isLocalPlayer(Hb) || !Qb.isEntityInteractable(Hb) || !Qb.isEntityDrawn(Hb) || !Qb.readDrawnPosition(Hb, Yb)) return;
+             const Sb = Math.hypot(Yb[0] - Lb[0], Yb[1] - Lb[1], Yb[2] - Lb[2]);
+             if (Sb > 5 || db(Vb, bb.cameraDirection, Yb) > 90) return;
+             const rb = this.feet[this.candidates.length] ??= [0, 0, 0];
+             rb[0] = Yb[0], rb[1] = Yb[1], rb[2] = Yb[2], this.candidates.push({
+               id: Hb,
+               feet: rb,
+               distance: Sb
+             })
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L172-L173` → after: `L636-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L636-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L636-L644) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L172-L173)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       canSee(bb, Lb) {
+         const {
+           api: Qb
+         } = this, Yb = Lb[0] - bb[0], Vb = Lb[1] + 1.2 - bb[1], Hb = Lb[2] - bb[2], Sb = Math.ceil(Math.hypot(Yb, Vb, Hb) / .25);
+         for (let rb = 1; rb < Sb; rb++) {
+           const Lb = rb / Sb;
+           if (Qb.isSolidToPlayerBlockId(Qb.getBlockId(Math.floor(bb[0] + Yb * Lb), Math.floor(bb[1] + Vb * Lb), Math.floor(bb[2] + Hb * Lb)))) return !1
+         }
+         return !0
```

#### 36. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L175-L177` → after: `L646-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L646-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L646-L649) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L175-L177)

```diff
-       forEach(ss, Cs) {
-         (0, Es.i)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ss, this.normalized, ((ss, ts) => {
-           for (let ks = 0; ks < this._size; ks++) Cs(ss[ks], ts + ks)
+       setPicked(bb) {
+         var Lb, Qb;
+         bb !== this.picked && (this.picked = bb, null === (Lb = this.key) || void 0 === Lb || null === (Qb = Lb.firstElementChild) || void 0 === Qb || Qb.classList.toggle("Lit", null !== bb), null === bb && 0 !== this.ring && this.api.setGameMesh(this.ring, {
+           visible: !1
```

#### 37. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L180` → after: `L652-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L652-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L652-L681) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L180)

```diff
-       _alignBuffer() {}
+       drawRing(bb) {
+         const {
+           anchor: Lb
+         } = this;
+         if (!this.api.readDrawnPosition(bb, Lb)) return;
+         Lb[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
+           const bb = [],
+             Lb = [];
+           for (let Qb = 0; Qb < 40; Qb++) {
+             const Yb = Qb / 40 * Math.PI * 2,
+               [Vb, Hb] = [Math.cos(Yb), Math.sin(Yb)];
+             bb.push(.48 * Vb, 0, .48 * Hb, .66 * Vb, 0, .66 * Hb);
+             const [Sb, rb] = [2 * Qb, 2 * Qb + 1], [fb, mb] = [(Qb + 1) % 40 * 2, (Qb + 1) % 40 * 2 + 1];
+             Lb.push(Sb, rb, mb, Sb, mb, fb, Sb, mb, rb, Sb, fb, mb)
+           }
+           return {
+ ... (14 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L184-L205` → after: `L720-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L720-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L720-L739) · [Before (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L184-L205)

```diff
-       switch (ss) {
-         case zs.UVKind:
-         case zs.UV2Kind:
-         case zs.UV3Kind:
-         case zs.UV4Kind:
-         case zs.UV5Kind:
-         case zs.UV6Kind:
-           return 2;
-         case zs.NormalKind:
-         case zs.PositionKind:
-           return 3;
-         case zs.ColorKind:
-         case zs.ColorInstanceKind:
-         case zs.MatricesIndicesKind:
-         case zs.MatricesIndicesExtraKind:
-         case zs.MatricesWeightsKind:
- ... (6 more removed lines; see GitHub link above)
+       let {
+         endsAt: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Fb.F)(), Yb = (0, SL.h)(Lb);
+       return Yb <= 0 ? null : (0, qb.jsxs)("div", {
+         className: "SecretSantaNaughty SmallTextBold",
+         children: [(0, qb.jsxs)("span", {
+           className: "SecretSantaNaughtyTitle",
+           children: [(0, qb.jsx)(Wb.b, {
+             name: "ban",
+             "aria-hidden": "true"
+           }), " ", Qb("secretSantaHud:naughty")]
+         }), (0, qb.jsx)("span", {
+           children: Qb("secretSantaHud:naughtyWait", {
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L209` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L757) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L209)

```diff
-       return ss instanceof Int8Array ? zs.BYTE : ss instanceof Uint8Array ? zs.UNSIGNED_BYTE : ss instanceof Int16Array ? zs.SHORT : ss instanceof Uint16Array ? zs.UNSIGNED_SHORT : ss instanceof Int32Array ? zs.INT : ss instanceof Uint32Array ? zs.UNSIGNED_INT : zs.FLOAT
+       return bb && wL[bb] || "snowflake"
```

#### 40. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L213` → after: `L787-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L787-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L787-L799) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L213)

```diff
-       return (0, Es.q)(ss)
+       let {
+         scarf: Lb,
+         className: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Fb.F)();
+       return (0, qb.jsxs)("span", {
+         className: rb()("SecretSantaScarf", `Scarf-${Lb}`, Qb),
+         children: [(0, qb.jsx)("span", {
+           className: "SecretSantaScarfSwatch"
+         }), Yb(`secretSantaHud:scarfName_${Lb}`)]
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L216-L219` → after: `L808-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L808-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L808-L824) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L216-L219)

```diff
-     function Ds(ss, Cs, ts, ks, os, Ps, Os, zs) {
-       (0, Es.i)(ss, Cs, ts, ks, os, Ps, Os, ((ss, Cs) => {
-         for (let ts = 0; ts < ks; ts++) zs(ss[ts], Cs + ts)
-       }))
+     function zL(bb) {
+       let {
+         hat: Lb,
+         className: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Fb.F)();
+       return (0, qb.jsxs)("span", {
+         className: rb()("SecretSantaHat", `Hat-${Lb}`, Qb),
+         children: [(0, qb.jsx)("img", {
+           className: "SecretSantaHatIcon",
+           src: xL[Lb],
+           alt: "",
+           draggable: !1
+         }), Yb(`secretSantaHud:hatName_${Lb}`)]
+ ... (1 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L222-L223` → after: `L827-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L827-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L827-L844) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L222-L223)

```diff
-     function qs(ss, Cs, ts, ks, os, Ps, Os, zs) {
-       return (0, Es.o)(ss, Cs, ts, ks, os, Ps, Os, zs)
+     function PL(bb) {
+       let {
+         scarf: Lb,
+         hat: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Fb.F)();
+       return (0, qb.jsx)(qb.Fragment, {
+         children: gL(Yb("secretSantaHud:lookName", {
+           scarf: lL,
+           hat: NL
+         }), (0, qb.jsx)(sL, {
+           scarf: Lb
+         }), (0, qb.jsx)(zL, {
+           hat: Qb
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L228-L229` → after: `L847-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L847-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L847-L1009) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L228-L229)

```diff
-     function Hs() {
-       fs || (fs = !0, zs.DeduceStride = hs, zs.GetDataType = ps, zs.GetTypeByteLength = xs, zs.ForEach = Ds, zs.GetFloatData = qs)
+     function gL(bb) {
+       for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
+       const Hb = [];
+       return bb.split(lL).forEach(((bb, Lb) => {
+         Lb > 0 && Hb.push(Qb[0]), bb.split(NL).forEach(((bb, Lb) => {
+           Lb > 0 && Hb.push(Qb[1]), Hb.push(bb)
+         }))
+       })), Hb.map(((bb, Lb) => (0, qb.jsx)(Vb.Fragment, {
+         children: bb
+       }, Lb)))
+     }
+     const JL = {
+         circle: {
+           icon: mL,
+           text: "secretSantaHud:circleNote"
+         },
+ ... (147 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L231-L242` → after: `L1011-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1011-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1011-L1030) · [Before (L231-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L231-L242)

```diff
-   },
-   43519: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => ks
-     });
-     class ks {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = ks._Counter++
-       }
+ 
+     function pL(bb) {
+       let {
+         scarf: Lb,
+         hat: Qb
+       } = bb;
+       return (0, qb.jsxs)(qb.Fragment, {
+         children: [(0, qb.jsx)(sL, {
+           scarf: Lb,
+           className: "SecretSantaClueChip"
+         }), null !== Qb && (0, qb.jsxs)(qb.Fragment, {
+           children: [(0, qb.jsx)("span", {
+             className: "SecretSantaClueJoin",
+             children: "+"
+           }), (0, qb.jsx)(zL, {
+             hat: Qb,
+ ... (4 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L244-L286` → after: `L1032-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1032-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1032-L1240) · [Before (L244-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L244-L286)

```diff
-     ks._Counter = 0
-   },
-   43714: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Es
-     });
-     var ks = ts(40170),
-       os = ts(43716);
-     class Es {
-       constructor() {
-         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
-       }
-       getNormal() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!this.pickedMesh || Cs && !this.pickedMesh.isVerticesDataPresent(os.m.NormalKind)) return null;
- ... (27 more removed lines; see GitHub link above)
+ 
+     function ML(bb) {
+       let {
+         kind: Lb
+       } = bb;
+       const {
+         t: Qb
+       } = (0, Fb.F)(), {
+         icon: Yb,
+         text: Vb
+       } = JL[Lb];
+       return (0, qb.jsxs)("div", {
+         className: rb()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Lb}`),
+         children: [(0, qb.jsx)("span", {
+           className: "SecretSantaClueNoteIcon",
+           children: (0, qb.jsx)(Wb.b, {
+ ... (193 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L288-L294` → after: `L1242-L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1242-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1242-L1442) · [Before (L288-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L288-L294)

```diff
-           }
-           let ts = ss.getWorldMatrix();
-           ss.nonUniformScaling && (ks.j.Matrix[0].UW(ts), ts = ks.j.Matrix[0], ts.setTranslationFromFloats(0, 0, 0), ts.invert(), ts.transposeToRef(ks.j.Matrix[1]), ts = ks.j.Matrix[1]), ks.r.TransformNormalToRef(Cs, ts, Cs)
-         };
-         if (ss && hs(this.pickedMesh, ts), this.ray) {
-           const Cs = ks.j.pH[0].UW(ts);
-           ss || hs(this.pickedMesh, Cs), ks.r.Dot(Cs, this.ray.direction) > 0 && ts.negateInPlace()
+           }, kb.contract), (0, qb.jsx)("span", {
+             className: "SecretSantaCircleBadge",
+             style: {
+               left: `${kb.badgeLeft}%`,
+               top: `${kb.badgeTop}%`
+             },
+             children: (0, qb.jsx)(Wb.b, {
+               name: mL
+             })
+           }, `badge-${kb.contract}`)]
+         }), (0, qb.jsx)("div", {
+           className: "SecretSantaMinimapArrowClip",
+           children: (0, qb.jsx)("div", {
+             ref: Vb.bindArrow,
+             className: "SecretSantaMinimapArrow",
+             children: (0, qb.jsxs)("svg", {
+ ... (185 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L298-L308` → after: `L1445-L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1445-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1445-L1463) · [Before (L298-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L298-L308)

```diff
-       getTextureCoordinates() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : os.m.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(ss)) return null;
-         const Cs = this.pickedMesh.DOs();
-         if (!Cs) return null;
-         const ts = this.pickedMesh.getVerticesData(ss);
-         if (!ts) return null;
-         let Es = ks.n.FromArray(ts, 2 * Cs[3 * this.faceId]),
-           Ps = ks.n.FromArray(ts, 2 * Cs[3 * this.faceId + 1]),
-           Os = ks.n.FromArray(ts, 2 * Cs[3 * this.faceId + 2]);
-         return Es = Es.scale(this.bu), Ps = Ps.scale(this.bv), Os = Os.scale(1 - this.bu - this.bv), new ks.n(Es.x + Ps.x + Os.x, Es.y + Ps.y + Os.y)
+     }
+ 
+     function nL(bb, Lb, Qb) {
+       const Yb = null === Qb ? "" : `${Math.ceil(Qb)}px`;
+       bb.style.getPropertyValue(Lb) !== Yb && bb.style.setProperty(Lb, Yb)
+     }
+ 
+     function vL(bb) {
+       const Lb = document.querySelector(`.${VL.i}`),
+         Qb = new ResizeObserver(bb);
+       for (const Hb of [document.querySelector(`.${VL.h}`), Lb]) Hb && Qb.observe(Hb);
+       const Yb = new MutationObserver(bb),
+         Vb = null === Lb || void 0 === Lb ? void 0 : Lb.querySelector(".TopRightElementsRight");
+       return Vb && Yb.observe(Vb, {
+         childList: !0,
+         subtree: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L320-L326` → after: `L1468-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1468-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1468-L1607) · [Before (L320-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L320-L326)

```diff
-       os || (os = !0, ks.ThinEngine.prototype.updateDynamicIndexBuffer = function(ss, Cs) {
-         let ts;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ss), ts = ss.is32Bits ? Cs instanceof Uint32Array ? Cs : new Uint32Array(Cs) : Cs instanceof Uint16Array ? Cs : new Uint16Array(Cs), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, ts, … [truncated]
-       }, ks.ThinEngine.prototype.updateDynamicVertexBuffer = function(ss, Cs, ts, ks) {
-         this.bindArrayBuffer(ss), void 0 === ts && (ts = 0);
-         const os = Cs.byteLength || Cs.length;
-         void 0 === ks || ks >= os && 0 === ts ? Cs instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, ts, new Float32Array(Cs)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, ts, Cs) : Cs instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, ts, new Floa … [truncated]
+       const bb = `.${VL.i}`,
+         Lb = document.querySelectorAll(`.${VL.h}, ${bb} .TopRightIcon:not(.TopRightTray *), ${bb} .CondensedSocialBarInner`);
+       return Array.from(Lb, (bb => bb.getBoundingClientRect())).filter((bb => bb.width > 0 && bb.height > 0))
+     }
+     const dL = (0, Vb.memo)((function(bb) {
+       let {
+         controller: Lb,
+         status: Qb,
+         endsAt: Yb,
+         bells: Hb,
+         treeLitAt: Sb,
+         rush: rb,
+         rushBannerAt: fb
+       } = bb;
+       const {
+         t: mb
+ ... (124 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L329-L336` → after: `L1610-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1610-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1610-L1640) · [Before (L329-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L329-L336)

```diff
-   },
-   43529: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => ks
-     });
-     class ks {
-       get underlyingResource() {
-         return this._webGLTexture
+     const LQ = (0, Vb.memo)((function(bb) {
+       let {
+         status: Lb,
+         bells: Qb,
+         treeLitAt: Yb
+       } = bb;
+       const {
+         t: Vb
+       } = (0, Fb.F)(), Hb = Math.min(2, Math.max(0, Lb.santaStatusHunters)), Sb = Lb.santaStatusScarf, rb = (0, qb.jsx)(PL, {
+         scarf: Sb,
+         hat: Lb.santaStatusHat
+       });
+       let fb = (0, qb.jsx)("span", {
+         children: gL(Vb("secretSantaHud:youWearLook", {
+           look: lL
+         }), rb)
+ ... (15 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L338-L342` → after: `L1642-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1642-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1642-L1685) · [Before (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L338-L342)

```diff
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Cs = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = Cs, !ss && (ss = Cs.createTexture(), !ss)) throw new Error("Unable to create webGL texture");
-         this.set(ss)
+       let mb = null;
+       return 0 !== Yb ? mb = (0, qb.jsx)(BL, {
+         litAt: Yb,
+         hunters: Hb
+       }) : 0 !== Qb ? mb = (0, qb.jsx)(cL, {
+         bells: Qb
+       }) : Hb > 0 && (mb = (0, qb.jsxs)("span", {
+         className: "SecretSantaHuntedBanner",
+         children: [(0, qb.jsx)(Wb.b, {
+           name: "eyes",
+           "aria-hidden": "true"
+         }), " ", Vb(1 === Hb ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
+       })), (0, qb.jsxs)("div", {
+         className: "SecretSantaYouTab",
+         children: [mb, fb]
+       }, Hb)
+ ... (28 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L344-L8932` → after: `L1687-L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1687-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1687-L1838) · [Before (L344-L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L344-L8932)

```diff
-       setUsage() {}
-       set(ss) {
-         this._webGLTexture = ss
-       }
-       reset() {
-         this._webGLTexture = null, this._MSAARenderBuffers = null
-       }
-       addMSAARenderBuffer(ss) {
-         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(ss)
-       }
-       releaseMSAARenderBuffers() {
-         if (this._MSAARenderBuffers) {
-           for (const ss of this._MSAARenderBuffers) this._context.deleteRenderbuffer(ss);
-           this._MSAARenderBuffers = null
-         }
-       }
- ... (8573 more removed lines; see GitHub link above)
+     }
+ 
+     function wQ(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const Qb = .45 * Lb;
+       return [{
+         texture: "square_particle",
+         ...FQ(bb, Qb, 1.4 * Lb),
+         dir1: [-.7, .5, -.7],
+         dir2: [.7, 1.4, .7],
+         minEmitPower: .5,
+         maxEmitPower: 1,
+         minLifeTime: .8,
+         maxLifeTime: 1.4,
+         minSize: .18 * Lb,
+         maxSize: .34 * Lb,
+ ... (136 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L8934-L8935` → after: `L1840-L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1840-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1840-L1853) · [Before (L8934-L8935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L8934-L8935)

```diff
-       _executeActiveContainerCleanup(ss) {
-         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => ss.dispose()))
+     }
+     class JQ {
+       constructor(bb, Lb) {
+         this.api = bb, this.localPlayerId = Lb, this.layers = [{
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }, {
+           sound: null,
+           volume: 0,
+           target: 0,
+           rate: 1
+         }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, GQ.isMobile)() ? .6 : 1, bb.preloadSounds([TQ, sQ, kQ])
```

#### 53. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L8937-L8986` → after: `L1855-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1855-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1855-L1856) · [Before (L8937-L8986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L8937-L8986)

```diff
-       _evaluateActiveMeshes() {
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
-         if (this._activeMeshesFrozen && this._activeMeshes.length) {
-           if (!this._skipEvaluateActiveMeshesCompletely) {
-             const ss = this._activeMeshes.length;
-             for (let Cs = 0; Cs < ss; Cs++) {
-               this._activeMeshes.data[Cs].computeWorldMatrix()
-             }
-           }
-           if (this._activeParticleSystems) {
-             const ss = this._activeParticleSystems.length;
-             for (let Cs = 0; Cs < ss; Cs++) this._activeParticleSystems.data[Cs].animate()
-           }
-           return void this._renderingManager.resetSprites()
-         }
-         if (!this.activeCamera) return;
- ... (34 more removed lines; see GitHub link above)
+       reset() {
+         this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
```

#### 54. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L8988-L8989` → after: `L1858-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1858-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1858-L1860) · [Before (L8988-L8989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L8988-L8989)

```diff
-       _prepareSkeleton(ss) {
-         this._skeletonsEnabled && ss.skeleton && (this._activeSkeletons.pushNoDuplicate(ss.skeleton) && (ss.skeleton.prepare(), this._activeBones.addCount(ss.skeleton.bones.length, !1)), ss.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(ss) && this.frameG … [truncated]
+       receiveHint(bb) {
+         const Lb = this.hint;
+         this.hint = bb, "none" !== bb.santaHintState && (Lb && Lb.santaHintContract === bb.santaHintContract ? null === Lb.santaHintScarf && null !== bb.santaHintScarf ? this.play(aQ) : null === Lb.santaHintHat && null !== bb.santaHintHat && this.play(lQ) : this.play(iQ))
```

#### 55. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L8991-L9000` → after: `L1862-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1862-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1862-L1868) · [Before (L8991-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L8991-L9000)

```diff
-       _activeMesh(ss, Cs) {
-         this._prepareSkeleton(Cs);
-         let ts = ss.mps || ss.kN || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Cs.hH;
-         if (Cs && Cs.sK && Cs.sK.length > 0) {
-           const ks = this.getActiveSubMeshCandidates(Cs),
-             os = ks.length;
-           ts = ts || 1 === os;
-           for (let Es = 0; Es < os; Es++) {
-             const os = ks.data[Es];
-             this._evaluateSubMesh(os, Cs, ss, ts)
+       receiveStatus(bb) {
+         (bb.santaStatusKnown && !this.spotted || bb.santaStatusHatKnown && !this.hatSpotted) && this.play(NQ), this.spotted = bb.santaStatusKnown, this.hatSpotted = bb.santaStatusHatKnown;
+         const Lb = !0 === bb.santaStatusRush;
+         if (Lb !== this.rush) {
+           if (this.rush = Lb, Lb) {
+             const [bb, Lb] = zQ;
+             this.api.playSound(this.localPlayerId, sQ, bb, Lb), this.play(PQ)
```

#### 56. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9004-L9011` → after: `L1873-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1873-L1874) · [Before (L9004-L9011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9004-L9011)

```diff
-       updateTransformMatrix(ss) {
-         const Cs = this.activeCamera;
-         if (Cs)
-           if (Cs._renderingMultiview) {
-             const ts = Cs._rigCameras[0],
-               ks = Cs._rigCameras[1];
-             this.setTransformMatrix(ts.getViewMatrix(), ts.getProjectionMatrix(ss), ks.getViewMatrix(), ks.getProjectionMatrix(ss))
-           } else this.setTransformMatrix(Cs.getViewMatrix(), Cs.getProjectionMatrix(ss))
+       wrapStarted() {
+         this.api.playSound(this.localPlayerId, kQ, .5, 1.2)
```

#### 57. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9013-L9085` → after: `L1876-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1876-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1876-L1885) · [Before (L9013-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9013-L9085)

```diff
-       _bindFrameBuffer(ss) {
-         let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (ss && ss._multiviewTexture ? ss._multiviewTexture._bindFrameBuffer() : ss && ss.outputRenderTarget ? ss.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(ss) {
-         if (ss && ss._multiviewTexture);
-         else if (ss && ss.outputRenderTarget && !ss._renderingMultiview) {
-           const Cs = ss.outputRenderTarget;
-           Cs.onClearObservable.hasObservers() ? Cs.onClearObservable.notifyObservers(this._engine) : Cs.skipInitialClear || ss.isRightCamera || (this.autoClear && this._engine.clear(Cs.clearColor || this._clearColor, !Cs._cleared, !0, !0), Cs._cleared = !0)
-         } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
-       }
-       _renderForCamera(ss, Cs) {
-         let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         if (ss && ss._skipRendering) return;
-         const os = this._engine;
-         if (this._activeCamera = ss, !this.activeCamera) throw new Error("Active camera not set");
- ... (57 more removed lines; see GitHub link above)
+       setBells(bb) {
+         this.bells = bb;
+         const Lb = xQ[bb],
+           [Qb, Yb] = this.rush ? [1.25, 1.2] : [1, 1];
+         this.layers.forEach(((bb, Vb) => {
+           var Hb;
+           const [Sb, rb] = null !== (Hb = Lb[Vb]) && void 0 !== Hb ? Hb : [0, 1], fb = Math.min(1, Sb * Qb), mb = rb * Yb;
+           var Ab;
+           (0 === fb && bb.target > 0 && bb.sound && this.stopLater(bb), bb.target = fb, fb > 0 && mb !== bb.rate) && (bb.rate = mb, null === (Ab = bb.sound) || void 0 === Ab || Ab.rate(mb))
+         }))
```

#### 58. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9087-L9090` → after: `L1887-L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1887-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1887-L1897) · [Before (L9087-L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9087-L9090)

```diff
-       _processSubCameras(ss) {
-         let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (0 === ss.cameraRigMode || ss._renderingMultiview) return ss._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(ss, void 0, Cs), void this.onAfterRenderCameraObservable.notifyObservers(ss);
-         if (ss._useMultiviewToSingleView) this._renderMultiviewToSingleView(ss);
+       receiveFx(bb) {
+         let {
+           santaFxKind: Lb,
+           santaFxAt: Qb
+         } = bb;
+         if (this.api.particlesEnabled())
+           if ("caughtSanta" === Lb) Qb && this.burst(wQ(Qb));
+           else if ("toTunnel" === Lb) this.later(300, (() => {
+           const [bb, Lb, Qb] = this.ahead();
+           this.burst([XQ([bb, Lb - 1, Qb], 36)])
+         }));
```

#### 59. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9092-L9113` → after: `L1899-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1899-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1899-L1900) · [Before (L9092-L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9092-L9113)

```diff
-           this.onBeforeCameraRenderObservable.notifyObservers(ss);
-           for (let Cs = 0; Cs < ss._rigCameras.length; Cs++) this._renderForCamera(ss._rigCameras[Cs], ss)
-         }
-         this._activeCamera = ss, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(ss)
-       }
-       _checkIntersections() {
-         for (let ss = 0; ss < this._meshesForIntersections.length; ss++) {
-           const Cs = this._meshesForIntersections.data[ss];
-           if (Cs.actionManager)
-             for (let ss = 0; Cs.actionManager && ss < Cs.actionManager.actions.length; ss++) {
-               const ts = Cs.actionManager.actions[ss];
-               if (12 === ts.trigger || 13 === ts.trigger) {
-                 const ss = ts.getTriggerParameter(),
-                   ks = ss.mesh ? ss.mesh : ss,
-                   os = ks.Jps(Cs, ss.usePreciseIntersection),
-                   Es = Cs._intersectionsInProgress.indexOf(ks);
- ... (6 more removed lines; see GitHub link above)
+           const [bb, Lb, Qb] = this.ahead();
+           this.burst(wQ([bb, Lb - .6, Qb], .8))
```

#### 60. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9116-L9130` → after: `L1903-L1918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1903-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1903-L1918) · [Before (L9116-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9116-L9130)

```diff
-       _advancePhysicsEngineStep(ss) {}
-       _animate(ss) {}
-       animate() {
-         if (this._engine.isDeterministicLockStep()) {
-           let ss = Math.max(Ot.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Ot.MaxDeltaTime)) + this._timeAccumulator;
-           const Cs = this._engine.getTimeStep(),
-             ts = 1e3 / Cs / 1e3;
-           let ks = 0;
-           const os = this._engine.getLockstepMaxSteps();
-           let Es = Math.floor(ss / Cs);
-           for (Es = Math.min(Es, os); ss > 0 && ks < Es;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Cs * ts, this._animate(Cs), this.onAfterAnimationsObservable.notifyObservers(this), this.Y5 && this._advancePhysicsEngineStep(Cs), this.onAfterStepO … [truncated]
-           this._timeAccumulator = ss < 0 ? 0 : ss
-         } else {
-           const ss = this.useConstantAnimationDeltaTime ? 16 : Math.max(Ot.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Ot.MaxDeltaTime));
-           this._animationRatio = .06 * ss, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.Y5 && this._advancePhysicsEngineStep(ss)
+       frame(bb) {
+         const {
+           cameraPosition: Lb,
+           cameraDirection: Qb
+         } = bb;
+         this.camera[0] = Lb[0], this.camera[1] = Lb[1], this.camera[2] = Lb[2], this.look[0] = Qb[0], this.look[1] = Qb[1], this.look[2] = Qb[2];
+         const Yb = performance.now(),
+           Vb = Math.min(.1, (Yb - (this.lastFrameAt || Yb)) / 1e3);
+         this.lastFrameAt = Yb;
+         for (const Sb of this.layers) {
+           if (0 === Sb.volume && 0 === Sb.target && !Sb.sound) continue;
+           Sb.target > 0 && !Sb.sound && (Sb.sound = this.api.playSound(this.localPlayerId, sQ, 0, Sb.rate, void 0, !0));
+           const bb = (Sb.target > Sb.volume ? 3 : 1.2) * Vb;
+           var Hb;
+           if (Sb.volume = Sb.target > Sb.volume ? Math.min(Sb.target, Sb.volume + bb) : Math.max(Sb.target, Sb.volume - bb), Sb.volume <= 0 && 0 === Sb.target) this.silence(Sb);
+           else null === (Hb = Sb.sound) || void 0 === Hb || Hb.setRelativeVolume(Sb.volume)
```

#### 61. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9133-L9145` → after: `L1921-L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1921-L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1921-L1924) · [Before (L9133-L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9133-L9145)

```diff
-       _clear() {
-         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
-       }
-       _checkCameraRenderTarget(ss) {
-         if (ss?.outputRenderTarget && !ss?.isRigCamera && (ss.outputRenderTarget._cleared = !1), ss?.rigCameras?.length)
-           for (let Cs = 0; Cs < ss.rigCameras.length; ++Cs) {
-             const ts = ss.rigCameras[Cs].outputRenderTarget;
-             ts && (ts._cleared = !1)
-           }
-       }
-       resetDrawCache(ss) {
-         if (this.meshes)
-           for (const Cs of this.meshes) Cs.resetDrawCache(ss)
+       dispose() {
+         for (const bb of this.timers) window.clearTimeout(bb);
+         this.timers.clear();
+         for (const bb of this.layers) bb.target = 0, this.silence(bb)
```

#### 62. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9147-L9159` → after: `L1926-L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1926-L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1926-L1950) · [Before (L9147-L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9147-L9159)

```diff
-       _renderWithFrameGraph() {
-         let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           Cs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.activeCamera = null, this.activeCameras = null, ss)
-           for (const ts of this.cameras)
-             if (ts.update(), 0 !== ts.cameraRigMode)
-               for (let ss = 0; ss < ts._rigCameras.length; ss++) ts._rigCameras[ss].update();
-         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
-         try {
-           this._renderWithFrameGraphAfterBeforeRender(Cs)
-         } finally {
-           this._renderingMeshEvaluationDepth--
-         }
+       silence(bb) {
+         var Lb;
+         null === (Lb = bb.sound) || void 0 === Lb || Lb.stop(), bb.sound = null, bb.volume = 0
+       }
+       stopLater(bb) {
+         const Lb = bb.sound,
+           Qb = window.setTimeout((() => {
+             this.timers.delete(Qb), bb.sound === Lb && 0 === bb.target && this.silence(bb)
+           }), bb.volume / 1.2 * 1e3 + 150);
+         this.timers.add(Qb)
+       }
+       ahead() {
+         const [bb, Lb, Qb] = this.camera, [Yb, Vb, Hb] = this.look;
+         return [bb + 1.8 * Yb, Lb + 1.8 * Vb - .35, Qb + 1.8 * Hb]
+       }
+       later(bb, Lb) {
+ ... (9 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9161-L9206` → after: `L1952-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1952-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1952-L1953) · [Before (L9161-L9206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9161-L9206)

```diff
-       _renderWithFrameGraphAfterBeforeRender(ss) {
-         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
-         const Cs = this._frameGraph?.findMainCamera() ?? null;
-         if (this.renderTargetsEnabled) {
-           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), ks.h.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
-           for (let ss = 0; ss < this._renderTargets.length; ss++) {
-             const ts = this._renderTargets.data[ss],
-               ks = ts.activeCamera || Cs;
-             this._renderRenderTarget(ts, ks, !0, this.dumpNextRenderTargets)
-           }
-           ks.h.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
-         }
-         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
-         for (let ts = 0, ks = this._beforeClearStage; ts < ks.length; ts++) {
-           ks[ts].action()
-         }
- ... (30 more removed lines; see GitHub link above)
+       burst(bb) {
+         for (const Lb of bb) this.api.playParticleEffect(gQ(Lb, this.particleShare))
```

#### 64. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9208-L9215` → after: `L1955-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1955-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1955-L1958) · [Before (L9208-L9215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9208-L9215)

```diff
-       _renderRenderTarget(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, ss._shouldRender()) {
-           if (this._renderId++, this.activeCamera = Cs, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), ss.render(ts, ks)
-         }
-         this._intermediateRendering = !1
+     }
+     class eQ {
+       constructor(bb) {
+         this.api = bb, this.wait = null
```

#### 65. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9217-L9226` → after: `L1960-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1960-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1960-L1977) · [Before (L9217-L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9217-L9226)

```diff
-       render() {
-         let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.gR) return;
-         const ts = this._renderingMeshEvaluationDepth;
-         try {
-           this._renderFrame(ss, Cs)
-         } finally {
-           this._renderingMeshEvaluationDepth = ts
-         }
+       JF(bb) {
+         const Lb = performance.now();
+         this.wait = {
+           min: bb.santaFlyoverMin,
+           max: bb.santaFlyoverMax,
+           start: bb.santaFlyoverStart,
+           until: Lb + bb.santaFlyoverWaitMs,
+           loadedAt: null,
+           settledFrames: 0,
+           lastFrameAt: Lb
+         }
+       }
+       frame(bb) {
+         const Lb = this.wait;
+         if (!Lb) return;
+         const Qb = performance.now(),
+ ... (2 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9228-L9252` → after: `L1979-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1979-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1979-L1996) · [Before (L9228-L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9228-L9252)

```diff
-       _renderFrame(ss, Cs) {
-         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Ts.c.JY = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
-           for (const ts of this.activeCameras) this._checkCameraRenderTarget(ts);
-         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
-         for (let ts = 0, ks = this._beforeCameraUpdateStage; ts < ks.length; ts++) {
-           ks[ts].action()
-         }
-         if (ss)
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let ts = 0; ts < this.activeCameras.length; ts++) {
-               const ss = this.activeCameras[ts];
-               if (ss.update(), 0 !== ss.cameraRigMode)
-                 for (let Cs = 0; Cs < ss._rigCameras.length; Cs++) ss._rigCameras[Cs].update()
-             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
-               for (let ts = 0; ts < this.activeCamera._rigCameras.length; ts++) this.activeCamera._rigCameras[ts].update();
-         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(ss, Cs);
- ... (9 more removed lines; see GitHub link above)
+       isLoaded(bb, Lb) {
+         let {
+           min: Qb,
+           max: Yb,
+           start: Vb
+         } = bb;
+         if (Lb[0] < Qb[0] || Lb[0] > Yb[0] || Lb[2] < Qb[2] || Lb[2] > Yb[2]) return !1;
+         const Hb = Rb.f.aF,
+           Sb = bb => bb.map((bb => Math.floor(bb / Hb))),
+           rb = [Sb(Lb), Sb(Vb)],
+           [fb, mb] = [Sb(Qb), Sb(Yb)];
+         for (let Ab = fb[0]; Ab <= mb[0]; Ab++)
+           for (let bb = fb[1]; bb <= mb[1]; bb++)
+             for (let Lb = fb[2]; Lb <= mb[2]; Lb++) {
+               if (rb.some((Qb => {
+                   let [Yb, Vb, Hb] = Qb;
+ ... (2 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9254-L9282` → after: `L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L1998) · [Before (L9254-L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9254-L9282)

```diff
-             ks.h.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
-           }
-           this._engine.currentRenderPassId = ss?.renderPassId ?? 0, this.activeCamera = ss, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let Cs = 0, ts = this._beforeClearStage; Cs < ts.length; Cs++) {
-             ts[Cs].action()
-           }
-           this._clearFrameBuffer(this.activeCamera);
-           for (let Cs = 0, ts = this._gatherRenderTargetsStage; Cs < ts.length; Cs++) {
-             ts[Cs].action(this._renderTargets)
-           }
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let Cs = 0; Cs < this.activeCameras.length; Cs++) this._processSubCameras(this.activeCameras[Cs], Cs > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
-           }
- ... (13 more removed lines; see GitHub link above)
+         return !0
```

#### 68. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9284-L9285` → after: `L2000-L2011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2000-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2000-L2011) · [Before (L9284-L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9284-L9285)

```diff
-       freezeMaterials() {
-         for (let ss = 0; ss < this.materials.length; ss++) this.materials[ss].freeze()
+     }
+     var KQ = Qb(42567),
+       pQ = Qb(1589);
+     class MQ {
+       constructor(bb) {
+         this.api = bb, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
+           this.FF()
+         }), 5e3), this.resized = () => {
+           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
+             this.timer = null, this.FF()
+           }), 400)
+         }, window.addEventListener("resize", this.resized), this.FF()
```

#### 69. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9287-L9288` → after: `L2013-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2013-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2013-L2014) · [Before (L9287-L9288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9287-L9288)

```diff
-       unfreezeMaterials() {
-         for (let ss = 0; ss < this.materials.length; ss++) this.materials[ss].unfreeze()
+       resend() {
+         this.sent = null, this.FF()
```

#### 70. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9291-L9345` → after: `L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2017) · [Before (L9291-L9345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9291-L9345)

```diff
-         if (this.gR) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
-           for (const ss of this._activeAnimatables) ss.onAnimationEndObservable.clear(), ss.onAnimationEnd = null;
-           this.stopAllAnimations()
-         }
-         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
-         const ss = this._activeRequests.slice();
-         for (const Es of ss) Es.abort();
-         this._activeRequests.length = 0;
-         try {
-           this.mY.notifyObservers(this)
-         } catch (os) {
-           tt.e.Error("An error occurred while calling onDisposeObservable!", os)
-         }
-         this.detachControl();
-         const Cs = this._engine.getInputElement?.();
- ... (39 more removed lines; see GitHub link above)
+         window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
```

#### 71. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9347-L9364` → after: `L2019-L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2019-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2019-L2106) · [Before (L9347-L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9347-L9364)

```diff
-       getWorldExtends(ss) {
-         const Cs = new ps.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-           ts = new ps.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-         ss = ss || (() => !0);
-         const ks = this.meshes.filter(ss);
-         for (const os of ks) {
-           if (os.computeWorldMatrix(!0), !os.sK || 0 === os.sK.length || os.infiniteDistance) continue;
-           const ss = os.P_(),
-             ks = ss.boundingBox.minimumWorld,
-             Es = ss.boundingBox.maximumWorld;
-           ps.r.CheckExtends(ks, Cs, ts), ps.r.CheckExtends(Es, Cs, ts)
-         }
-         return Cs.x === Number.MAX_VALUE ? {
-           min: ps.r.Zero(),
-           max: ps.r.Zero()
-         } : {
- ... (2 more removed lines; see GitHub link above)
+       FF() {
+         var bb, Lb, Qb;
+         const Yb = (0, pQ.ib)().gameRender(),
+           Vb = null !== (bb = null === Yb || void 0 === Yb ? void 0 : Yb.backing) && void 0 !== bb ? bb : null === Yb || void 0 === Yb ? void 0 : Yb.canvas,
+           Hb = null !== (Lb = null === Vb || void 0 === Vb ? void 0 : Vb.width) && void 0 !== Lb ? Lb : 0,
+           Sb = null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.height) && void 0 !== Qb ? Qb : 0;
+         if (Hb <= 0 || Sb <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
+         const rb = window.innerWidth / window.innerHeight,
+           fb = (0, KQ.h)(Hb, Sb),
+           mb = this.sent;
+         if (mb && Math.abs(rb / mb.aspect - 1) < .02 && Math.abs(fb / mb.tagScale - 1) < .02) return;
+         this.sent = {
+           aspect: rb,
+           tagScale: fb
+         };
+         const Ab = {
+ ... (72 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9367-L9385` → after: `L2109-L2110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2109-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2109-L2110) · [Before (L9367-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9367-L9385)

```diff
-       createPickingRay(ss, Cs, ts, ks) {
-         throw (0, Ss.j)("Ray")
-       }
-       createPickingRayToRef(ss, Cs, ts, ks, os) {
-         throw (0, Ss.j)("Ray")
-       }
-       createPickingRayInCameraSpace(ss, Cs, ts) {
-         throw (0, Ss.j)("Ray")
-       }
-       createPickingRayInCameraSpaceToRef(ss, Cs, ts, ks) {
-         throw (0, Ss.j)("Ray")
-       }
-       Uq(ss, Cs, ts, ks, os, Es) {
-         const Ps = (0, Ss.j)("Ray", !0);
-         return Ps && tt.e.Warn(Ps), new qs.c
-       }
- ... (3 more removed lines; see GitHub link above)
+       isFirstMatches() {
+         return this.introCount() < 3
```

#### 73. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9387-L9388` → after: `L2112-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2112-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2112-L2113) · [Before (L9387-L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9387-L9388)

```diff
-       pickWithRay(ss, Cs, ts, ks) {
-         throw (0, Ss.j)("Ray")
+       receiveFlyover(bb) {
+         this.armedUntil = performance.now() + bb + 3e3
```

#### 74. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9390-L9391` → after: `L2115-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2115-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2115-L2117) · [Before (L9390-L9391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9390-L9391)

```diff
-       multiPick(ss, Cs, ts, ks, os) {
-         throw (0, Ss.j)("Ray")
+       close() {
+         const bb = performance.now();
+         this.closable(bb) && this.fadeOut(bb, 1)
```

#### 75. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9393-L9420` → after: `L2119-L2124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2119-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2119-L2124) · [Before (L9393-L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9393-L9420)

```diff
-       multiPickWithRay(ss, Cs, ts) {
-         throw (0, Ss.j)("Ray")
-       }
-       setPointerOverMesh(ss, Cs, ts) {
-         this._inputManager.setPointerOverMesh(ss, Cs, ts)
-       }
-       getPointerOverMesh() {
-         return this._inputManager.getPointerOverMesh()
-       }
-       _rebuildGeometries() {
-         for (const ss of this.geometries) ss._rebuild();
-         for (const ss of this.meshes) ss._rebuild();
-         this.postProcessManager && this.postProcessManager._rebuild();
-         for (const ss of this._components) ss.rebuild();
-         for (const ss of this.zK) ss.rebuild();
-         if (this.spriteManagers)
- ... (12 more removed lines; see GitHub link above)
+       frame(bb) {
+         const Lb = performance.now(),
+           Qb = this.snowAlpha(Lb);
+         if ("off" === this.stage) {
+           if (!(Qb >= 1 && (!bb || Lb < this.armedUntil))) return void this.draw(0);
+           this.setStage("hold", Lb)
```

#### 76. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9422-L9493` → after: `L2126-L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2126-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2126-L2130) · [Before (L9422-L9493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9422-L9493)

```diff
-         return ks
-       }
-       getMeshesByTags(ss, Cs) {
-         return this._getByTags(this.meshes, ss, Cs)
-       }
-       getCamerasByTags(ss, Cs) {
-         return this._getByTags(this.cameras, ss, Cs)
-       }
-       getLightsByTags(ss, Cs) {
-         return this._getByTags(this.lights, ss, Cs)
-       }
-       getMaterialByTags(ss, Cs) {
-         return this._getByTags(this.materials, ss, Cs).concat(this._getByTags(this.multiMaterials, ss, Cs))
-       }
-       getTransformNodesByTags(ss, Cs) {
-         return this._getByTags(this.transformNodes, ss, Cs)
- ... (56 more removed lines; see GitHub link above)
+         const Yb = Math.min(1, (Lb - this.stageAt) / 300);
+         if ("hold" === this.stage) {
+           if (Qb >= 1) return void this.draw(Yb);
+           if (!(Lb < this.armedUntil)) return Qb > 0 ? void this.draw(Yb * Qb) : (this.setStage("off", Lb), void this.draw(0));
+           this.armedUntil = 0, this.startIntro(Lb, Yb)
```

#### 77. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9495-L9567` → after: `L2132-L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2132-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2132-L2137) · [Before (L9495-L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9495-L9567)

```diff
-         return await os
-       }
-       _requestFile(ss, Cs, ts, ks, os, Es, Ps) {
-         const Os = (0, es.x)(ss, Cs, ts, ks ? this.offlineProvider : void 0, os, Es, Ps);
-         return this._activeRequests.push(Os), Os.onCompleteObservable.add((ss => {
-           this._activeRequests.splice(this._activeRequests.indexOf(ss), 1)
-         })), Os
-       }
-       async _requestFileAsync(ss, Cs, ts, ks, os) {
-         return await new Promise(((Es, Ps) => {
-           this._requestFile(ss, (ss => {
-             Es(ss)
-           }), Cs, ts, ks, (ss => {
-             Ps(ss)
-           }), os)
-         }))
- ... (57 more removed lines; see GitHub link above)
+         if ("intro" === this.stage) {
+           if (this.drawClosable(this.closable(Lb)), this.snowCleared ||= Qb <= 0, !(Lb >= this.introUntil || this.snowCleared && Qb > 0)) return void this.draw(Yb);
+           this.fadeOut(Lb, this.drawn)
+         }
+         const Vb = this.outFrom * (1 - (Lb - this.stageAt) / 200);
+         Vb <= 0 && this.setStage("off", Lb), this.draw(Math.max(0, Vb))
```

#### 78. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9569-L9570` → after: `L2139-L2140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2139-L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2139-L2140) · [Before (L9569-L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9569-L9570)

```diff
-       getLastMeshByID(ss) {
-         return this.getLastMeshById(ss)
+       closable(bb) {
+         return "intro" === this.stage && bb - this.stageAt >= 1e3
```

#### 79. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9572-L9573` → after: `L2142-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2142-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2142-L2143) · [Before (L9572-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9572-L9573)

```diff
-       getMeshesByID(ss) {
-         return this.getMeshesById(ss)
+       setStage(bb, Lb) {
+         this.stage = bb, this.stageAt = Lb, this.drawClosable(!1)
```

#### 80. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9575-L9576` → after: `L2145-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2145-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2145-L2147) · [Before (L9575-L9576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9575-L9576)

```diff
-       getTransformNodeByID(ss) {
-         return this.getTransformNodeById(ss)
+       startIntro(bb, Lb) {
+         const Qb = this.introCount();
+         Ab.j.setItem(BQ, Qb + 1), this.introUntil = bb + (Qb < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", bb), this.stageAt = bb - 300 * Lb
```

#### 81. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9578-L9579` → after: `L2149-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2149-L2150) · [Before (L9578-L9579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9578-L9579)

```diff
-       getTransformNodeByUniqueID(ss) {
-         return this.getTransformNodeByUniqueId(ss)
+       fadeOut(bb, Lb) {
+         this.outFrom = Math.max(0, Lb), this.setStage("out", bb)
```

#### 82. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9581-L9582` → after: `L2152-L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2152-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2152-L2154) · [Before (L9581-L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9581-L9582)

```diff
-       getTransformNodesByID(ss) {
-         return this.getTransformNodesById(ss)
+       introCount() {
+         var bb;
+         return null !== (bb = Ab.j.getItem(BQ)) && void 0 !== bb ? bb : 0
```

#### 83. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9584-L9585` → after: `L2156-L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2156-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2156-L2162) · [Before (L9584-L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9584-L9585)

```diff
-       getNodeByID(ss) {
-         return this.getNodeById(ss)
+       snowAlpha(bb) {
+         var Lb, Qb, Yb, Vb;
+         (null === (Lb = this.fade) || void 0 === Lb || !Lb.isConnected) && bb - this.fadeLookedAt >= 250 && (this.fadeLookedAt = bb, this.fade = document.querySelector(`[${IQ.e}]`));
+         const Hb = null === (Qb = this.fade) || void 0 === Qb ? void 0 : Qb.style;
+         if (!Hb || "none" === Hb.display) return 0;
+         const Sb = null !== (Yb = null === (Vb = Hb.backgroundColor.match(/\d+/g)) || void 0 === Vb ? void 0 : Vb.slice(0, 3).map(Number)) && void 0 !== Yb ? Yb : [];
+         return 3 === Sb.length && Sb.every((bb => bb >= 200)) && Number(Hb.opacity) || 0
```

#### 84. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9587-L9588` → after: `L2164-L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2164-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2164-L2166) · [Before (L9587-L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9587-L9588)

```diff
-       getLastEntryByID(ss) {
-         return this.getLastEntryById(ss)
+       draw(bb) {
+         const Lb = Math.round(100 * bb) / 100;
+         this.element && Lb !== this.drawn && (this.drawn = Lb, this.element.style.opacity = String(Lb), this.element.style.display = Lb > 0 ? "flex" : "none")
```

#### 85. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9590-L9591` → after: `L2168-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2168-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2168-L2169) · [Before (L9590-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9590-L9591)

```diff
-       getLastSkeletonByID(ss) {
-         return this.getLastSkeletonById(ss)
+       drawClosable(bb) {
+         this.element && bb !== this.drawnClosable && (this.drawnClosable = bb, this.element.classList.toggle("Closable", bb))
```

#### 86. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9594-L9595` → after: `L2172-L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2172-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2172-L2210) · [Before (L9594-L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9594-L9595)

```diff
-     Ot.FOGMODE_NONE = 0, Ot.FOGMODE_EXP = 1, Ot.FOGMODE_EXP2 = 2, Ot.FOGMODE_LINEAR = 3, Ot.MinDeltaTime = 1, Ot.MaxDeltaTime = 1e3, Ot._OriginalDefaultMaterialFactory = Ot.DefaultMaterialFactory;
-     let zt = !1;
+     const tQ = (0, Vb.memo)((function(bb) {
+         let {
+           controller: Lb
+         } = bb;
+         const {
+           t: Qb
+         } = (0, Fb.F)(), {
+           isTouchScreen: Yb
+         } = (0, fb.m)(["isTouchScreen"]), Hb = (0, mb.v)();
+         return (0, Vb.useEffect)((() => {
+           const bb = () => {
+             Lb.close()
+           };
+           return window.addEventListener("pointerdown", bb, !0), () => {
+             window.removeEventListener("pointerdown", bb, !0)
+           }
+ ... (23 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9597-L9618` → after: `L2212-L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2212-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2212-L2333) · [Before (L9597-L9618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9597-L9618)

```diff
-     function ht() {
-       zt || (zt = !0, (0, kt.g)("BABYLON.Scene", Ot))
-     }(CC = Ot.prototype).sortActiveAnimatables ?? (CC.sortActiveAnimatables = (0, Ss.i)("Scene", "sortActiveAnimatables")), (tC = Ot.prototype).beginWeightedAnimation ?? (tC.beginWeightedAnimation = (0, Ss.i)("Scene", "beginWeightedAnimation")), (kC = Ot.prototype).beginAnimation … [truncated]
-   },
-   43738: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => ks,
-       e: () => os
-     });
-     class ks {}
-     ks.NAME_EFFECTLAYER = "EffectLayer", ks.NAME_LAYER = "Layer", ks.NAME_LENSFLARESYSTEM = "LensFlareSystem", ks.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", ks.NAME_PARTICLESYSTEM = "ParticleSystem", ks.NAME_GAMEPAD = "Gamepad", ks.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class os extends Array {
-       constructor(ss) {
-         super(...ss)
-       }
-       static Create() {
- ... (6 more removed lines; see GitHub link above)
+     function qQ(bb) {
+       document.body.classList.toggle("SecretSantaPodium", bb)
+     }
+     const uQ = function(bb, Lb, Qb, Yb) {
+       let {
+         localPlayerId: Sb
+       } = Yb;
+       const rb = new tb((() => {
+           var bb;
+           null === (bb = wb) || void 0 === bb || bb.wrapStarted()
+         })),
+         fb = new hQ,
+         mb = [0, 0, 0];
+       let Ab = null,
+         Fb = null,
+         wb = null,
+ ... (106 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9631` → after: `L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2338) · [Before (L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9631)

```diff
-   43585: (ss, Cs, ts) => {
+   42567: (bb, Lb, Qb) => {
```

#### 89. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9635-L9637` → after: `L2341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2341) · [Before (L9635-L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9635-L9637)

```diff
-       h: () => ks,
-       k: () => os,
-       o: () => Es
+       h: () => Hb
```

#### 90. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9640-L9683` → after: `L2346-L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2346-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2346-L2348) · [Before (L9640-L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9640-L9683)

```diff
-     function ks(ss, Cs, ts, ks, os, Es) {
-       function Ps(ss) {
-         if (void 0 !== ss && "function" !== typeof ss) throw new TypeError("Function expected");
-         return ss
-       }
-       for (var Os, zs = ks.kind, hs = "getter" === zs ? "get" : "setter" === zs ? "set" : "value", ps = !Cs && ss ? ks.static ? ss : ss.prototype : null, xs = Cs || (ps ? Object.getOwnPropertyDescriptor(ps, ks.name) : {}), Ds = !1, qs = ts.length - 1; qs >= 0; qs--) {
-         var fs = {};
-         for (var Hs in ks) fs[Hs] = "access" === Hs ? {} : ks[Hs];
-         for (var Hs in ks.access) fs.access[Hs] = ks.access[Hs];
-         fs.addInitializer = function(ss) {
-           if (Ds) throw new TypeError("Cannot add initializers after decoration has completed");
-           Es.push(Ps(ss || null))
-         };
-         var Ts = (0, ts[qs])("accessor" === zs ? {
-           get: xs.get,
-           set: xs.set
- ... (28 more removed lines; see GitHub link above)
+     function Hb(bb, Lb) {
+       const Qb = Math.max(bb, Lb);
+       return Qb < Yb ? Math.pow(Yb / Qb, Vb) : 1
```

#### 91. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9686-L9690` → after: `L2352-L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L2352-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/313.js#L2352-L2355) · [Before (L9686-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/313.js#L9686-L9690)

```diff
-     function Os(ss, Cs, ts, ks, os) {
-       if ("m" === ks) throw new TypeError("Private method is not writable");
-       if ("a" === ks && !os) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof Cs ? ss !== Cs || !os : !Cs.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === ks ? os.call(ss, ts) : os ? os.value = ts : Cs.set(ss, ts), ts
+     function rb(bb, Lb, Qb, Yb, Vb, Hb) {
+       if (!(Vb > 0 && Vb < Hb && Lb > 0)) return bb;
+       const rb = 2 * Qb * Yb * (Vb / Hb);
+       return rb > 0 ? Math.min(bb, Sb * rb / Lb) : bb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/314.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/314.js#L2)

```diff
- export const ids = [314, 705];
+ export const ids = [314];
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   43442: (ss, Cs, ts) => {
+   42797: (bb, Lb, Qb) => {
```
