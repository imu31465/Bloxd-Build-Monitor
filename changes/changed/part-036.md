# Changed — Bundle Modifications Report (Part 036 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `36 / 106` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 035](part-035.md) · [Part 037 →](part-037.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L6)

```diff
-       c: () => oT
+       d: () => Dp,
+       h: () => Op,
+       j: () => Tp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L8-L40` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L10-L12) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L8-L40)

```diff
-     var dT = NT(6783);
-     const yT = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
- 
-     function rT(TT) {
-       return new Promise(((wT, NT) => {
-         TT.onsuccess = () => {
-           wT(TT.result)
-         }, TT.onerror = () => {
-           NT(TT.error)
-         }
-       }))
-     }
- 
-     function xT(TT) {
-       return new Promise(((wT, NT) => {
-         TT.oncomplete = () => {
- ... (17 more removed lines; see GitHub link above)
+     const Zp = 1024,
+       Tp = 16,
+       zp = 36e4;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L42-L168` → after: `L14-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L14-L24) · [Before (L42-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L42-L168)

```diff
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
-         }
-       }
-       putRecording(TT) {
-         this.write(["recordings"], (wT => {
-           wT.objectStore("recordings").put(TT)
- ... (111 more removed lines; see GitHub link above)
+       constructor(pp) {
+         this.boneCount = pp, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * pp), this.position = new Float64Array(3 * pp), this.scale = new Float64Array(3 * pp).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let pp = 0; pp < this.boneCount; pp++)
+           if (0 !== this.touched[pp])
+             for (let op = 3 * pp; op < 3 * pp + 3; op++) {
+               const pp = this.rotation[op],
+                 gp = this.position[op],
+                 Op = this.scale[op];
+               pp >= -36e4 && pp <= zp || (this.rotation[op] = ap(pp, zp)), gp >= -1024 && gp <= Zp || (this.position[op] = ap(gp, Zp)), Op >= -Tp && Op <= Tp || (this.scale[op] = ap(Op, Tp, 1))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L179-L203` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L27-L31) · [Before (L179-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L179-L203)

```diff
-       async forgetSent(TT, wT) {
-         const NT = (await this.open()).transaction([...yT], "readwrite"),
-           {
-             recordingId: dT
-           } = TT;
-         NT.objectStore("recordings").put(TT);
-         for (const yT of wT.videoSegmentIds) NT.objectStore("videoHeaders").delete([dT, yT]), NT.objectStore("videoChunks").delete(GT(dT, yT)), NT.objectStore("videoSequences").delete([dT, yT]), NT.objectStore("videoProgress").delete([dT, yT]);
-         for (const yT of wT.telemetrySequences) NT.objectStore("telemetry").delete([dT, yT]);
-         for (const yT of wT.domSequences) NT.objectStore("dom").delete([dT, yT]);
-         for (const yT of wT.domTailChunks) NT.objectStore("domTail").delete(GT(dT, yT));
-         for (const yT of wT.timelineUuids) NT.objectStore("timeline").delete([dT, yT]);
-         await xT(NT)
-       }
-       write(TT, wT) {
-         let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TT => {
-           this.fail(TT)
- ... (9 more removed lines; see GitHub link above)
+       reset() {
+         for (let pp = 0; pp < this.boneCount; pp++)
+           if (0 !== this.touched[pp]) {
+             this.touched[pp] = 0;
+             for (let op = 3 * pp; op < 3 * pp + 3; op++) this.rotation[op] = 0, this.position[op] = 0, this.scale[op] = 1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L281-L307` → after: `L36-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L36-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L36-L54) · [Before (L281-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L281-L307)

```diff
-       constructor(TT, wT) {
-         let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = TT, this.relay = wT, this.nowMs = NT, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(TT, wT, NT, yT, xT) {
-         if (this.goesDirect(wT, NT)) return null;
-         const YT = rT({
-             token: this.token,
-             contentType: NT,
-             target: TT
-           }, wT),
-           GT = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
-             },
- ... (11 more removed lines; see GitHub link above)
+       constructor(pp) {
+         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * pp), this.position = new Float64Arra … [truncated]
+       }
+       touch(pp, op, gp) {
+         0 === this.touched[pp] && (this.touched[pp] = 1, this.touchedBones[this.touchedCount++] = pp), this.boneWeight[pp] += op, gp && (this.overrides[pp] = 1)
+       }
+       applyTo(pp, op, gp) {
+         let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         for (let Tp = 0; Tp < this.touchedCount; Tp++) {
+           const zp = this.touchedBones[Tp],
+             Op = this.boneWeight[zp];
+           if (gp || 1 === this.overrides[zp]) {
+             const gp = op * Math.min(1, Op);
+             for (let op = 3 * zp; op < 3 * zp + 3; op++) pp.rotation[op] += (this.rotation[op] / Op - pp.rotation[op]) * gp, pp.position[op] += (this.position[op] / Op - pp.position[op]) * gp, pp.scale[op] += (1 + this.scaleDelta[op] / Op - pp.scale[op]) * gp
+           } else {
+             const gp = Zp && Op > 1 ? op / Op : op;
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L311-L321` → after: `L57-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L57-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L57-L63) · [Before (L311-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L311-L321)

```diff
-       beacon(TT, wT, NT, dT) {
-         if (this.goesDirect(wT, NT)) return null;
-         const yT = rT({
-           token: this.token,
-           contentType: NT,
-           target: TT
-         }, wT);
-         return dT.sendUploadBeacon(this.relay.url, yT, yT.size)
-       }
-       goesDirect(TT, wT) {
-         return this.refused || this.nowMs() < this.skipUntilMs || TT.byteLength > this.relay.maxBytes || "video/mp4" === wT
+       clear() {
+         for (let pp = 0; pp < this.touchedCount; pp++) {
+           const op = this.touchedBones[pp];
+           this.touched[op] = 0, this.overrides[op] = 0, this.boneWeight[op] = 0;
+           for (let pp = 3 * op; pp < 3 * op + 3; pp++) this.rotation[pp] = 0, this.position[pp] = 0, this.scaleDelta[pp] = 0
+         }
+         this.touchedCount = 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L325-L335` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L67-L69) · [Before (L325-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L325-L335)

```diff
-     function YT(TT) {
-       return void 0 === (null === TT || void 0 === TT ? void 0 : TT.relay) ? null : new xT(TT.token, TT.relay)
-     }
-     class GT {
-       constructor() {
-         this.relays = new Map
-       }
-       for (TT) {
-         let wT = this.relays.get(TT.recordingId);
-         return void 0 === wT && (wT = YT(TT.partJoiner), this.relays.set(TT.recordingId, wT)), wT
-       }
+     function ap(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       return Number.isNaN(pp) ? gp : Math.min(op, Math.max(-op, pp))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L338` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L72) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L338)

```diff
-   40870: (TT, wT, NT) => {
+   41198: (pp, op, gp) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L342` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L75) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L342)

```diff
-       i: () => GT
+       h: () => Dp
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L344-L347` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L77-L80) · [Before (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L344-L347)

```diff
-     var dT = NT(40841),
-       yT = NT(1444),
-       rT = NT(40864);
-     const xT = 1024;
+     var Zp = gp(41204),
+       Tp = gp(441),
+       zp = gp(2550),
+       Op = gp(41200);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L350-L366` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L83-L84) · [Before (L350-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L350-L366)

```diff
-       return 6e4 + Math.ceil(TT / 16384 * 1e3)
-     }
- 
-     function GT(TT, wT, NT) {
-       const yT = new FormData;
-       let rT = wT.byteLength + xT;
-       for (const [xT, YT] of Object.entries(TT.fields)) yT.append(xT, YT), rT += (0, dT.k)(xT) + (0, dT.k)(YT);
-       return yT.append("file", new Blob([wT], {
-         type: NT
-       })), {
-         form: yT,
-         byteLength: rT
-       }
-     }
- 
-     function oT(TT, wT, NT) {
- ... (1 more removed lines; see GitHub link above)
+       if ("ez" in pp) return Ap.createAnimationScript(pp);
+       return new Ip(pp).createAnimationScript()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L369-L385` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L87-L89) · [Before (L369-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L369-L385)

```diff
-     function VT(TT) {
-       if (TT < 200 || TT > 299) throw oT("POST", TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
-     }
- 
-     function hT(TT, wT) {
-       if ((TT < 200 || TT > 299) && (!wT || 412 !== TT)) throw oT("PUT", TT, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }
-     async function mT(TT) {
-       var wT, NT;
-       if (TT.ok) return null;
-       let dT;
-       try {
-         dT = await TT.text()
-       } catch (yT) {
-         return console.warn("Session replay couldn't read storage's error answer", yT), null
-       }
- ... (1 more removed lines; see GitHub link above)
+     function ap(pp, op, gp, Tp) {
+       const zp = pp.ez <= 0 ? 1 : op + gp * Math.max(0, Tp) / pp.ez;
+       return pp.fz === Zp.g.LoopOnLastFrame ? zp % 1 : pp.fz === Zp.g.NoLoop && zp >= 1 ? null : Math.min(1, zp)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L388-L438` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L92) · [Before (L388-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L388-L438)

```diff
-       constructor(TT) {
-         var wT;
-         let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = TT, this.deadline = void 0, this.relay = void 0, this.deadline = NT.deadline, this.relay = null !== (wT = NT.relay) && void 0 !== wT ? wT : null
-       }
-       requestPutUrl(TT) {
-         return this.presign(TT)
-       }
-       requestPostTargets(TT) {
-         return this.presign(TT)
-       }
-       async presign(TT) {
-         const wT = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
- ... (35 more removed lines; see GitHub link above)
+       createAnimationScript(pp) {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L440-L447` → after: `L94-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L94-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L94-L102) · [Before (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L440-L447)

```diff
-           form: rT,
-           byteLength: xT
-         } = GT(TT, wT, NT), oT = {
-           method: "POST",
-           body: rT,
-           signal: this.signal(YT(xT))
-         }, hT = xT <= dT.e ? await dT.i.fetch(TT.url, oT, xT, NT) : await fetch(TT.url, oT);
-         VT(hT.status, await mT(hT))
+           ez: op,
+           loop: gp,
+           Kz: Zp
+         } = pp;
+         return {
+           ez: Math.round(op),
+           fz: this.createLoopMode(null !== gp && void 0 !== gp && gp),
+           Kz: this.createNodeSkeletonAnimationScript(null !== Zp && void 0 !== Zp ? Zp : null)
+         }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L449-L450` → after: `L104-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L104-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L104-L122) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L449-L450)

```diff
-       async sendThroughRelay(TT, wT, NT) {
-         return null === this.relay ? null : await this.relay.send(TT, wT, NT, this.signal(YT(wT.byteLength)), this.deadline)
+       createLoopMode(pp) {
+         switch (pp) {
+           case !1:
+             return Zp.g.NoLoop;
+           case !0:
+             return Zp.g.LoopOnLastFrame;
+           case "hold-on-last-frame":
+             return Zp.g.HoldOnLastFrame
+         }
+         throw new Error(`Invalid loop mode schema: ${pp}`)
+       }
+       createNodeSkeletonAnimationScript(pp) {
+         if (null === pp) return null;
+         const op = {};
+         for (const gp in pp) {
+           const Zp = pp[gp];
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L452-L454` → after: `L124-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L124-L132) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L452-L454)

```diff
-       signal(TT) {
-         const wT = (0, yT.t)(TT);
-         return void 0 === this.deadline ? wT : (0, yT.j)([this.deadline, wT])
+       createNodeAnimationScript(pp) {
+         const {
+           timeline: op
+         } = pp, gp = op.filter((pp => Number.isFinite(pp.timeFraction)));
+         return gp.sort(((pp, op) => pp.timeFraction - op.timeFraction)), {
+           rotation: this.createTimelineFromKeyframes(gp, "rotation", jp),
+           position: this.createTimelineFromKeyframes(gp, "position", Cp),
+           scale: this.createTimelineFromKeyframes(gp, "scale", Cp, Up)
+         }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L456-L461` → after: `L134-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L134-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L134-L142) · [Before (L456-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L456-L461)

```diff
-     }
-     class BT {
-       async requestPutUrl(TT) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
+       createTimelineFromKeyframes(pp, op, gp) {
+         let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pp => pp;
+         const Tp = [];
+         for (const Bp of pp) {
+           const pp = Bp[op];
+           if (pp) {
+             const op = this.createAnimationFrameWithoutPrecomputes(Bp.timeFraction, pp, Zp);
+             lp(op) && Tp.push(op)
+           }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L464` → after: `L158-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L158-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L158-L165) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L464)

```diff
-       async requestPostTargets(TT) {
+       createAnimationFrameWithoutPrecomputes(pp, op, gp) {
+         let Zp, Tp, zp = null;
+         var Op;
+         if ("object" === typeof op && "point" in op) zp = null !== (Op = op.oO) && void 0 !== Op ? Op : null, Zp = op.point, Tp = op.point;
+         else if ("object" === typeof op && "pre" in op) {
+           var Dp;
+           zp = null !== (Dp = op.oO) && void 0 !== Dp ? Dp : null, Zp = op.pre, Tp = op.post
+         } else Zp = op, Tp = op;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L466-L472` → after: `L167-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L167-L170) · [Before (L466-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L466-L472)

```diff
-           targets: Array.from({
-             length: TT.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+           timeFraction: pp,
+           oO: this.createLerpMode(zp),
+           pre: gp(Zp),
+           post: gp(Tp)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L475-L479` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L173-L174) · [Before (L475-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L475-L479)

```diff
-       put() {
-         return Promise.resolve()
-       }
-       post() {
-         return Promise.resolve()
+       createLerpMode(pp) {
+         return null === pp ? Zp.e.Linear : Bp.LERP_MODE_SCHEMA_MAPPING[pp]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L482-L492` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L177-L180) · [Before (L482-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L482-L492)

```diff
-   },
-   40809: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => xT
-     });
-     var dT = NT(39531),
-       yT = NT.n(dT);
- 
-     function rT() {
-       return yT()('(()=>{var TT={7:(TT,wT,NT)=>{function dT(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function yT(TT){return TT instanceof Uint8Array&&(!dT()||!Buffer.isBuffer(TT))}function rT(TT){return TT i … [truncated]
-     }
+     Bp.LERP_MODE_SCHEMA_MAPPING = {
+       linear: Zp.e.Linear,
+       "catmull-rom-spline": Zp.e.CatmullRomSpline
+     };
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L494-L516` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L182-L183) · [Before (L494-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L494-L516)

```diff
-       constructor() {
-         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = TT, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(TT) {
-         return new Promise(((wT, NT) => {
-           var dT;
-           const yT = null !== (dT = this.worker) && void 0 !== dT ? dT : this.start();
-           if (null === yT) return void NT(this.failure);
-           const rT = this.nextId++;
-           this.waiting.set(rT, {
-             resolve: wT,
-             reject: NT
-           });
-           const xT = {
-             id: rT,
- ... (7 more removed lines; see GitHub link above)
+       constructor(pp) {
+         this.animationSchema = pp
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L518-L519` → after: `L185-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L185-L195) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L518-L519)

```diff
-       close() {
-         this.fail(new Error("page recording packer closed"))
+       createAnimationScript() {
+         const {
+           animation_length: pp,
+           loop: op,
+           bones: gp
+         } = this.animationSchema;
+         return {
+           ez: Math.round(1e3 * pp),
+           fz: this.createLoopMode(null !== op && void 0 !== op && op),
+           Kz: this.createNodeSkeletonAnimationScript(null !== gp && void 0 !== gp ? gp : null)
+         }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L521-L526` → after: `L197-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L197-L204) · [Before (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L521-L526)

```diff
-       start() {
-         if (null !== this.failure) return null;
-         try {
-           this.worker = new rT
-         } catch (TT) {
-           return this.broke(`didn't start: ${String(TT)}`), null
+       createLoopMode(pp) {
+         switch (pp) {
+           case !1:
+             return Zp.g.NoLoop;
+           case !0:
+             return Zp.g.LoopOnLastFrame;
+           case "hold_on_last_frame":
+             return Zp.g.HoldOnLastFrame
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L528-L542` → after: `L206-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L206-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L206-L215) · [Before (L528-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L528-L542)

```diff
-         return this.worker.onmessage = TT => {
-           const {
-             id: wT,
-             bytes: NT,
-             inflatedBytes: dT
-           } = TT.data, yT = this.waiting.get(wT);
-           this.waiting.delete(wT), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === yT || void 0 === yT || yT.resolve({
-             bytes: NT,
-             inflatedBytes: dT
-           })
-         }, this.worker.onerror = TT => {
-           this.broke(TT.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
+         throw new Error(`Invalid Blockbench loop mode schema: ${pp}`)
+       }
+       createNodeSkeletonAnimationScript(pp) {
+         if (null === pp) return null;
+         const op = {};
+         for (const gp in pp) {
+           const Zp = pp[gp];
+           op[gp] = this.createNodeAnimationScript(Zp)
+         }
+         return op
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L544-L549` → after: `L217-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L217-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L217-L227) · [Before (L544-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L544-L549)

```diff
-       startWatchdog() {
-         const TT = performance.now();
-         return setTimeout((() => {
-           if (!this.rearmed && performance.now() - TT > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
-           this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
-         }), this.quietMs)
+       createNodeAnimationScript(pp) {
+         const {
+           rotation: op,
+           position: gp,
+           scale: Zp
+         } = pp;
+         return {
+           rotation: this.createAnimationTimeline(null !== op && void 0 !== op ? op : null, dp, jp, !0),
+           position: this.createAnimationTimeline(null !== gp && void 0 !== gp ? gp : null, vp, Cp, !1),
+           scale: this.createAnimationTimeline(null !== Zp && void 0 !== Zp ? Zp : null, ip, Cp, !1)
+         }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L551-L552` → after: `L229-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L229-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L229-L265) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L551-L552)

```diff
-       stopWatchdog() {
-         this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
+       createAnimationTimeline(pp, op, gp, Zp) {
+         if (null === pp) return [];
+         (Array.isArray(pp) || "number" === typeof pp) && (pp = {
+           "0.0": pp
+         });
+         const Tp = Object.entries(pp).map((pp => {
+           let [gp, Zp] = pp;
+           const Tp = Number(gp) / this.animationSchema.animation_length;
+           return this.createAnimationFrameWithoutPrecomputes(Tp, Zp, op)
+         })).filter(lp);
+         Tp.sort(((pp, op) => pp.timeFraction - op.timeFraction)), Zp && function(pp) {
+           for (let op = 1; op < pp.length; op++) {
+             const gp = pp[op - 1].post,
+               Zp = pp[op],
+               Tp = Sp(Zp.pre),
+               zp = Sp(Zp.post),
+ ... (21 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L554-L555` → after: `L267-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L267-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L267-L281) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L554-L555)

```diff
-       broke(TT) {
-         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${TT}`), this.fail(new Error(`page recording worker failed: ${TT}`))
+       createAnimationFrameWithoutPrecomputes(pp, op, gp) {
+         let Zp, Tp, zp = null;
+         if ("object" === typeof op && "post" in op) {
+           var Op;
+           zp = null !== (Op = op.lerp_mode) && void 0 !== Op ? Op : null, Tp = gp(op.post), Zp = void 0 !== op.pre ? gp(op.pre) : Tp
+         } else {
+           const pp = gp(op);
+           Tp = pp, Zp = pp
+         }
+         return {
+           timeFraction: pp,
+           oO: this.createLerpMode(zp),
+           pre: Zp,
+           post: Tp
+         }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L557-L564` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L283-L284) · [Before (L557-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L557-L564)

```diff
-       fail(TT) {
-         var wT;
-         this.failure ??= TT, this.stopWatchdog(), null === (wT = this.worker) || void 0 === wT || wT.terminate(), this.worker = null;
-         for (const {
-             reject: NT
-           }
-           of this.waiting.values()) NT(TT);
-         this.waiting.clear()
+       createLerpMode(pp) {
+         return null === pp ? Zp.e.Linear : Ip.LERP_MODE_SCHEMA_MAPPING[pp]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L575` → after: `L289-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L289-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L289-L301) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L575)

```diff
-       const wT = (new TextEncoder).encode(TT);
+       return Number.isFinite(pp.timeFraction) && bp(pp.pre) && bp(pp.post)
+     }
+ 
+     function bp(pp) {
+       return Number.isFinite(pp[0]) && Number.isFinite(pp[1]) && Number.isFinite(pp[2])
+     }
+ 
+     function jp(pp, op, gp, Zp, Tp, zp, Op, Dp) {
+       const ap = zp - op,
+         Bp = zp - Zp,
+         Ip = Dp - Zp,
+         lp = [null, null, null];
+       for (let bp = 0; bp < lp.length; bp++) lp[bp] = qp(pp[bp], gp[bp], Tp[bp], Op[bp], ap, Ip);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L577-L578` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L303-L304) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L577-L578)

```diff
-         bytes: (0, dT.b)(wT),
-         inflatedBytes: wT.byteLength
+         gO: Bp,
+         ZO: lp
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L589-L592` → after: `L308-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L308-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L308-L313) · [Before (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L589-L592)

```diff
-     function rT() {
-       const TT = performance.now(),
-         wT = Date.now();
-       return Math.abs(wT - (TT + yT)) > dT && (yT = wT - TT), TT + yT
+     function qp(pp, op, gp, Zp, zp, Op) {
+       return {
+         OO: Tp.d.computeShortestRotation(pp, gp) / zp,
+         DO: Tp.d.computeShortestRotation(op, Zp) / Op,
+         delta: Tp.d.computeShortestRotation(op, gp)
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L603` → after: `L316-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L316-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L316-L325) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L603)

```diff
-     function xT() {
+     function Cp(pp, op, gp, Zp, Tp, zp, Op, Dp) {
+       const ap = zp - op,
+         Bp = zp - Zp,
+         Ip = Dp - Zp,
+         lp = [null, null, null];
+       for (let bp = 0; bp < lp.length; bp++) lp[bp] = {
+         OO: (Tp[bp] - pp[bp]) / ap,
+         DO: (Op[bp] - gp[bp]) / Ip,
+         delta: Tp[bp] - gp[bp]
+       };
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L605-L611` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L327-L328) · [Before (L605-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L605-L611)

```diff
-         segmentUploadUrl: `${rT.clientSideServerUrls.indexUrl}${dT.l}`,
-         manifestUrl: `${rT.clientSideServerUrls.indexUrl}${dT.g}`,
-         timeline: {
-           url: `${rT.clientSideServerUrls.indexUrl}${yT.p}`,
-           maxEvents: yT.f,
-           maxBodyBytes: yT.c
-         }
+         gO: Bp,
+         ZO: lp
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L625` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L333) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L625)

```diff
-       return (new TextEncoder).encode(TT).byteLength
+       return Up("number" === typeof pp ? [pp, pp, pp] : pp)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L627-L671` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L335-L337) · [Before (L627-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L627-L671)

```diff
-     const xT = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(TT, wT, NT, yT, rT) {
-         if (this.inFlightBytes + NT > 49152) return await fetch(TT, wT);
-         this.inFlightBytes += NT, this.countLabel(yT, 1), null === rT || void 0 === rT || rT(!0);
-         const xT = () => {
-           this.inFlightBytes -= NT, this.countLabel(yT, -1)
-         };
-         let YT;
-         try {
-           YT = await fetch(TT, {
-             ...wT,
-             keepalive: !0
-           })
- ... (29 more removed lines; see GitHub link above)
+ 
+     function Up(pp) {
+       return [rp(pp[0]), rp(pp[1]), rp(pp[2])]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L673-L699` → after: `L339-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L339-L341) · [Before (L673-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L673-L699)

```diff
-   },
-   40843: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => xT
-     });
-     var dT = NT(40841),
-       yT = NT(1444);
-     const rT = 6e4;
-     async function xT(TT, wT) {
-       const NT = JSON.stringify(wT);
-       try {
-         const wT = await dT.i.fetch(TT, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
- ... (11 more removed lines; see GitHub link above)
+ 
+     function rp(pp) {
+       return Number.isFinite(pp) ? Math.min(Op.j, Math.max(-Op.j, pp)) : pp
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L712-L745` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L344-L346) · [Before (L712-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L712-L745)

```diff
-     function YT(TT, wT) {
-       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yT;
-       const {
-         domSegments: YT,
-         ...GT
-       } = TT.manifest, oT = () => ({
-         ...TT,
-         manifest: {
-           ...GT,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), VT = (0, dT.k)(JSON.stringify(oT())), hT = [];
-       let mT = {
- ... (18 more removed lines; see GitHub link above)
+     function dp(pp) {
+       const [op, gp, Zp] = pp, Op = -(0, zp.e)(op), Dp = -(0, zp.e)(gp), ap = (0, zp.e)(Zp), Bp = Tp.d.quaternionFromEulerZYX(Op, Dp, ap);
+       return Tp.d.eulerYXZFromQuaternion(Bp)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L749-L773` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L355) · [Before (L749-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L749-L773)

```diff
-       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yT;
-       return YT(TT, function(TT) {
-         var wT;
-         return [...TT.creatorGrants.map((TT => ({
-           list: "creatorGrants",
-           value: TT
-         }))), ...TT.manifest.games.map((TT => ({
-           list: "games",
-           value: TT
-         }))), ...TT.manifest.videoSegments.map((TT => ({
-           list: "videoSegments",
-           value: TT
-         }))), ...TT.manifest.telemetrySegments.map((TT => ({
-           list: "telemetrySegments",
-           value: TT
-         }))), ...(null !== (wT = TT.manifest.domSegments) && void 0 !== wT ? wT : []).map((TT => ({
- ... (9 more removed lines; see GitHub link above)
+       return [-pp[0] * Vp, pp[1] * Vp, pp[2] * Vp]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L775-L784` → after: `L357-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L357-L360) · [Before (L775-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L775-L784)

```diff
-   },
-   40864: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => dT
-     });
-     class dT extends Error {
-       constructor(TT, wT) {
-         let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(TT), this.status = wT, this.storageCode = NT
-       }
+ 
+     function Sp(pp) {
+       const [op, gp, Zp] = pp;
+       return [op >= 0 ? Math.PI - op : -Math.PI - op, Rp(gp + Math.PI), Rp(Zp + Math.PI)]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L787` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L372) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L787)

```diff
-   40833: (TT, wT, NT) => {
+   41204: (pp, op, gp) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L805-L808` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L376-L377) · [Before (L805-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L805-L808)

```diff
-       g: () => yT,
-       i: () => rT,
-       l: () => dT,
-       p: () => xT
+       e: () => Zp,
+       g: () => Tp
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L810-L821` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/308.js#L379-L390) · [Before (L810-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/308.js#L810-L821)

```diff
-     const dT = "/index/replay/segment-upload-url",
-       yT = "/index/replay/manifest";
-     const rT = 65536;
- 
-     function xT(TT) {
-       return {
-         count: Math.ceil(TT.segmentDurationMs / TT.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * TT.bitrate / 8 * (TT.partDurationMs / 1e3)) + 32768
-       }
-     }
-     const YT = 24576,
-       GT = (Math.ceil(YT / 3), 432e5)
+     let Zp = function(pp) {
+         return pp[pp.Linear = 0] = "Linear", pp[pp.CatmullRomSpline = 1] = "CatmullRomSpline", pp
+       }({}),
+       Tp = function(pp) {
+         return pp[pp.NoLoop = 0] = "NoLoop", pp[pp.LoopOnLastFrame = 1] = "LoopOnLastFrame", pp[pp.HoldOnLastFrame = 2] = "HoldOnLastFrame", pp
+       }({}),
+       zp = function(pp) {
+         return pp[pp.Movement = 0] = "Movement", pp[pp.Action = 1] = "Action", pp[pp.Emote = 2] = "Emote", pp[pp.Custom = 3] = "Custom", pp
+       }({}),
+       Op = function(pp) {
+         return pp[pp.Start = 0] = "Start", pp[pp.Stop = 1] = "Stop", pp
+       }({})
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/309.js#L4)

```diff
-   40924: (TT, wT, NT) => {
+   41219: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/309.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/309.js#L6-L7)

```diff
-       b: () => Do,
-       f: () => CW
+       settleGuestBackupConflict: () => jp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L9-L497` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L24) · [Before (L9-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/309.js#L9-L497)

```diff
-     const dT = "0.9.4",
-       yT = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: dT
-       };
-     var rT = yT;
-     const xT = "$early_access_features",
-       YT = "$active_feature_flags",
-       GT = "$feature_flag_details",
-       oT = "$feature_flag_errors",
-       VT = "$feature_flag_evaluated_at",
-       hT = "$feature_flag_request_id",
-       mT = "$minimal_flag_called_events",
-       WT = "$enabled_feature_flags",
- ... (473 more removed lines; see GitHub link above)
+     var Zp = gp(1235),
+       Tp = gp(2527),
+       zp = gp(1682),
+       Op = gp(2474),
+       Dp = gp(18),
+       ap = gp(2924),
+       Bp = gp(1531),
+       Ip = gp(1178),
+       lp = gp(1446),
+       bp = gp(2948);
+     async function jp() {
+       try {
+         await Op.e;
+         const op = await lp.userContextManager.getCurrentUserContext(),
+           gp = Ip.e.heldConflict();
+         if (null === gp) return;
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L500` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/309.js#L27-L32) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/309.js#L500)

```diff
-           NT = wT[dT]
+           Zp = await (0, lp.postJsonWithMetricsCookiesAndJsonResponse)(`${Bp.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
+             token: gp.backup.token,
+             unread: gp.unread
+           }, {
+             retries: 2
+           }, op.getMetricsCookies())
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L502-L722` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/309.js#L34) · [Before (L502-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/309.js#L502-L722)

```diff
-           NT = ry
-         }
-         Object.defineProperty(TT, dT, {
-           value: NT,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
-       }
-       return TT
-     }
-     Date, Date;
-     const Gy = 3e5;
-     var oy = class {
-       record(TT) {
-         if ("too-large" === TT.kind) return;
- ... (205 more removed lines; see GitHub link above)
+           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", pp), void Cp("held", gp)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L724-L881` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/309.js#L36-L37) · [Before (L724-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/309.js#L724-L881)

```diff
-       }
-       parseStacktrace(TT, wT) {
-         var NT;
-         let dT, yT;
-         if (null != TT.cause && (dT = this.parseStacktrace(TT.cause, wT)), "" != TT.stack && null != TT.stack) try {
-           yT = this.applyChunkIds(this.stackParser(TT.stack, TT.synthetic ? wT.skipFirstLines : 0), wT.chunkIdMap)
-         } catch (TT) {}
-         return uy(uy({}, TT), {}, {
-           cause: dT,
-           stack: yT,
-           errors: null === (NT = TT.errors) || void 0 === NT ? void 0 : NT.map((TT => this.parseStacktrace(TT, wT)))
-         })
-       }
-       applyChunkIds(TT, wT) {
-         return TT.map((TT => (TT.filename && wT && (TT.chunk_id = wT[TT.filename]), TT)))
-       }
- ... (142 more removed lines; see GitHub link above)
+         await async function(pp, op) {
+           if ("reason" in op) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L883-L1267` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/309.js#L39) · [Before (L883-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/309.js#L883-L1267)

```diff
-             return null !== (wT = VT(TT, dT)) && void 0 !== wT ? wT : this.coerceFallback(mT)
-           }
-         })
-       }
-     };
-     const ey = /^([a-z][a-z0-9.+-]+):/i,
-       Ly = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
- 
-     function Ey(TT) {
-       if (!TT || "<anonymous>" === TT) return !1;
-       const wT = ey.exec(TT);
-       return !wT || Ly.includes(wT[1].toLowerCase())
-     }
- 
-     function iy(TT, wT, NT, dT, yT) {
-       const rT = {
- ... (369 more removed lines; see GitHub link above)
+             return "hasProgress" === op.reason && (null === (gp = Ip.e.heldConflict()) || void 0 === gp ? void 0 : gp.pageAccountId) !== pp.pageAccountId ? void Cp("held", pp) : (await Ip.e.settle(), void Cp("hasProgress" === op.reason ? "Ol" : op.reason, pp))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1269-L1323` → after: `L41-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L41-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/309.js#L41-L54) · [Before (L1269-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/309.js#L1269-L1323)

```diff
-           try {
-             const TT = JSON.parse(wT);
-             if (!fN(TT)) return;
-             const NT = TT,
-               dT = NT[Gr],
-               yT = NT[or];
-             if (!UN(dT) || 0 === dT.trim().length) return;
-             if (!UN(yT) && !eN(yT)) return;
-             return {
-               step: NT,
-               json: wT
-             }
-           } catch (TT) {
-             return
-           }
-         }(TT);
- ... (39 more removed lines; see GitHub link above)
+           if (!qp(await lp.userContextManager.getCurrentUserContext(), pp)) return void Cp("held", pp);
+           const {
+             backup: Zp
+           } = pp;
+           Cp("yielded", pp);
+           const {
+             gameAccountReleased: Tp
+           } = op, zp = await (0, bp.i)(Zp, {
+             leftKeepsGameAccount: !Tp,
+             gameAccountReleased: Tp
+           });
+           if (zp !== Zp.accountId) return void console.error(`The app's guest backup gave the device ${Zp.accountId}, but it signed in as ${zp}`);
+           (0, ap.e)(await lp.userContextManager.getCurrentUserContext(), "welcomeBack")
+         }(gp, Zp)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1325-L1475` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/309.js#L56) · [Before (L1325-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/309.js#L1325-L1475)

```diff
-         return TT
-       }
-     };
- 
-     function Rr(TT) {
-       return "string" == typeof TT || TT
-     }
- 
-     function Sr(TT) {
-       return "string" == typeof TT ? TT : void 0
-     }
-     const Ar = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       Dr = "NativeGzipValidationError",
-       Mr = TT => TT.length >= 2 && 31 === TT[0] && 139 === TT[1],
-       ur = (TT, wT) => TT === VN.GZipJS || wT === VN.GZipJS || "gzip" === wT,
-       fr = TT => !(!TT || "object" != typeof TT) && "NotReadableError" === ("name" in TT ? String(TT.name) : "");
- ... (135 more removed lines; see GitHub link above)
+         console.error("Failed to settle the app's guest backup's conflict:", pp)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1480-L1488` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/309.js#L61-L65) · [Before (L1480-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/309.js#L1480-L1488)

```diff
-       if (!TT.includes("=")) return {
-         value: Yx(TT, wT),
-         lastFieldSensitive: !1
-       };
-       const NT = rx(TT, wT);
-       return {
-         value: NT.changed ? NT.serialized : TT,
-         lastFieldSensitive: NT.lastFieldSensitive
-       }
+       let {
+         whamm: gp,
+         type: zp
+       } = pp;
+       return gp === op.pageAccountId && null !== zp && (zp === Zp.d.ANONYMOUS || (0, Tp.b)(zp)) && !(0, Dp.f)(Dp.b.get("gameState"))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1492-L1499` → after: `L69-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L69-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/309.js#L69-L79) · [Before (L1492-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/309.js#L1492-L1499)

```diff
-       return wT ? Vx(TT, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : sr.test(TT) ? er : TT
-     }
- 
-     function Gx(TT, wT, NT) {
-       return "#" === TT ? !wT.fragment && (wT.fragment = !0) : "?" === TT && (wT.fragment ? "=" !== NT && !wT.fragmentQuery && (wT.fragmentQuery = !0) : !wT.query && (wT.query = !0))
+       let {
+         unread: gp,
+         pageAccountId: Zp,
+         backup: Tp
+       } = op;
+       (0, zp.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: pp,
+         unread: gp ? "1" : "0",
+         page: Zp,
+         backup: Tp.accountId
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/310.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/310.js#L4)

```diff
-   41047: (TT, wT, NT) => {
+   43042: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L6-L10` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/310.js#L6-L8) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/310.js#L6-L10)

```diff
-       getBlockFaces: () => mT,
-       getIngameIconUrl: () => FT,
-       getItemIconUrl: () => BT,
-       getItemTextureUrl: () => WT,
-       getParticleTextureUrl: () => RT
+       reportShaderPackCouldntRun: () => lp,
+       reportShaderPackFailedInGame: () => bp,
+       reportShaderPackSession: () => jp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L12-L18` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/310.js#L10-L17) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/310.js#L12-L18)

```diff
-     var dT = NT(12145),
-       yT = NT(41050),
-       rT = NT(12065),
-       xT = NT(5705);
-     const YT = new Set,
-       GT = new Set;
-     let oT = null;
+     var Zp = gp(762),
+       Tp = gp(923),
+       zp = gp(1998),
+       Op = gp(2397),
+       Dp = gp(2011),
+       ap = gp(41241),
+       Bp = gp(1265),
+       Ip = gp(5574);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L21-L23` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/310.js#L20) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/310.js#L21-L23)

```diff
-       YT.has(TT) || (YT.add(TT), GT.add(TT), oT ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${GT.size} names`, [...GT]), GT.clear(), oT = null
-       }), 1e3))
+       (0, Op.reportClientError)("matchmake_failed", pp, Zp.o[Zp.o.SHADER_PACK])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L26-L31` → after: `L23-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L23-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/310.js#L23-L78) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/310.js#L26-L31)

```diff
-     function hT(TT, wT) {
-       try {
-         return (0, rT.getDefaultTexture)(TT, wT).url
-       } catch {
-         return VT(TT), null
-       }
+     function bp() {
+       lp("shaderPack:failedToCompile"), Ip.shaderPackPage.loadActivePreset().then((async pp => {
+         if (null !== pp && void 0 !== pp && pp.presetCopy) {
+           const {
+             turnOffFailedPreset: op
+           } = await gp.e(175).then((() => gp(9309)));
+           await op(pp.presetCopy)
+         }
+       })).catch((pp => {
+         console.error("Failed to turn off the shader pack preset", pp)
+       }))
+     }
+     async function jp(pp, op) {
+       var gp;
+       const Zp = null === (gp = await Ip.shaderPackPage.preload()) || void 0 === gp ? void 0 : gp.listing,
+         Op = (0, ap.b)();
+ ... (40 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L35-L236` → after: `L82-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L82-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/310.js#L82-L101) · [Before (L35-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/310.js#L35-L236)

```diff
-       var wT, NT;
-       const rT = yT.p[TT];
-       if (!rT || rT.itemTexture || !rT.textureInfo) return null;
-       const {
-         textureInfo: YT,
-         texturePerSide: GT
-       } = rT, oT = TT => {
-         return "string" === typeof(wT = GT && Array.isArray(YT) ? YT[GT[TT]] : YT) ? hT(wT, xT.i.BLOCK) : wT && "object" === typeof wT && "animTextures" in wT ? hT((0, dT.h)(wT), xT.i.BLOCK) : null;
-         var wT
-       }, VT = oT(2);
-       return VT ? {
-         top: VT,
-         left: null !== (wT = oT(4)) && void 0 !== wT ? wT : VT,
-         right: null !== (NT = oT(0)) && void 0 !== NT ? NT : VT
-       } : null
-     }
- ... (186 more removed lines; see GitHub link above)
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Op.n;
+       const gp = (0, zp.b)(op, Dp),
+         Ip = function(pp) {
+           const op = pp.getItem(ap);
+           return "string" !== typeof op ? null : op
+         }(op),
+         lp = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n).getItem(Bp)
+         }(op);
+       let bp;
+       return bp = null !== gp && null !== Ip && (0, zp.e)(op, Dp) && function(pp, op, gp) {
+           const Tp = (0, Zp.Ob)(pp),
+             zp = (0, Zp.Ob)(op),
+             Op = (0, Zp.Lb)(pp),
+             Dp = (0, Zp.Lb)(op);
+           return !(Tp !== zp || !gp) || Tp === zp && Op === Dp
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L36` → after: `L4-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L739) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L36)

```diff
-   41095: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       playDocsSound: () => GT
-     });
-     var dT = NT(7311),
-       yT = NT(12045),
-       rT = NT(1424),
-       xT = NT(12043);
-     const YT = new Map;
- 
-     function GT(TT, wT, NT, GT, oT) {
-       let VT, hT = 0;
-       if (wT) VT = new dT.Howl({
-         src: [`${rT.clientSideServerUrls.staticUrl}/sounds/music/${TT}.mp3`],
-         html5: !0,
-         volume: NT
- ... (17 more removed lines; see GitHub link above)
+   43269: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp,
+       g: () => Op
+     });
+     var Zp = gp(2623);
+     let Tp = !1;
+ 
+     function zp() {
+       Tp = !0
+     }
+ 
+     function Op() {
+       Tp && (Tp = !1, (0, Zp.d)())
+     }
+   },
+ ... (720 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L38-L71` → after: `L741-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L741-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/311.js#L741-L745) · [Before (L38-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/311.js#L38-L71)

```diff
-         RT = () => {
-           oT.onPlay(WT())
-         },
-         ST = () => {
-           FT(!1)
-         },
-         AT = (wT, NT) => {
-           console.error(`Could not play docs sound ${TT}`, NT), FT(!0)
-         },
-         DT = (NT, dT) => {
-           wT || YT.get(TT) !== VT || (YT.delete(TT), VT.unload()), AT(NT, dT)
-         };
-       return VT.on("play", RT, mT), VT.once("end", ST, mT), VT.once("loaderror", DT), VT.once("playerror", AT, mT), {
-         pause: () => {
-           VT.pause(mT)
-         },
- ... (18 more removed lines; see GitHub link above)
+         targetedBlockPos() {
+           const pp = (0, Bp.h)();
+           if (null === pp || Dp.u.targetBlockId(pp.api.apiView, 0) === Dp.Tc) return null;
+           for (let op = 0; op < 3; op++) kp[op] = Dp.u.targetBlock(pp.api.apiView, 0, op);
+           return kp
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L5-L25` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L7) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L5-L25)

```diff
-   43123: TT => {
-     TT.exports = function(TT) {
-       return null != TT && null != TT.constructor && "function" === typeof TT.constructor.isBuffer && TT.constructor.isBuffer(TT)
-     }
-   },
-   43100: (TT, wT, NT) => {
-     var dT = NT(43108),
-       yT = NT(43117),
-       rT = NT(43123);
-     NT.g.__TYPEDARRAY_POOL || (NT.g.__TYPEDARRAY_POOL = {
-       UINT8: yT([32, 0]),
-       UINT16: yT([32, 0]),
-       UINT32: yT([32, 0]),
-       INT8: yT([32, 0]),
-       INT16: yT([32, 0]),
-       INT32: yT([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   41323: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Ip,
+       g: () => ap
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L27-L85` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L9-L38) · [Before (L27-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L27-L85)

```diff
-     var xT = "undefined" !== typeof Uint8ClampedArray,
-       YT = NT.g.__TYPEDARRAY_POOL;
-     YT.UINT8C || (YT.UINT8C = yT([32, 0])), YT.BUFFER || (YT.BUFFER = yT([32, 0]));
-     var GT = YT.DATA,
-       oT = YT.BUFFER;
- 
-     function VT(TT) {
-       if (TT) {
-         var wT = TT.length || TT.byteLength,
-           NT = dT.log2(wT);
-         GT[NT].push(TT)
-       }
-     }
- 
-     function hT(TT) {
-       TT = dT.nextPow2(TT);
- ... (43 more removed lines; see GitHub link above)
+     var Zp = gp(1981),
+       Tp = gp(2637),
+       zp = gp(2611);
+     const Op = 1e4;
+     let Dp = 0;
+ 
+     function ap(pp) {
+       const op = ++Dp;
+       return new Promise((gp => {
+         const Dp = op => {
+             ap(), clearTimeout(Bp), !1 === (null === op || void 0 === op ? void 0 : op.ok) && (0, Zp.reportAnalyticsClick)({
+               id: "lobby_manage.refused",
+               value: pp.type
+             }), gp(op)
+           },
+           ap = Tp.d.subscribe("lobbyManage", (pp => {
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L87-L93` → after: `L40-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L40-L46) · [Before (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L87-L93)

```diff
-     wT.free = function(TT) {
-       if (rT(TT)) oT[dT.log2(TT.length)].push(TT);
-       else {
-         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(TT) && (TT = TT.buffer), !TT) return;
-         var wT = TT.length || TT.byteLength,
-           NT = 0 | dT.log2(wT);
-         GT[NT].push(TT)
+     const Bp = [{
+       translationKey: "lobbyManageEntry:noAnswer"
+     }];
+     class Ip {
+       constructor(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ap;
+         this.onChange = pp, this.sendAction = op, this.pending = new Map, this.statuses = new Map
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L95-L128` → after: `L48-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L48-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L48-L65) · [Before (L95-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L95-L128)

```diff
-     }, wT.freeUint8 = wT.freeUint16 = wT.freeUint32 = wT.freeInt8 = wT.freeInt16 = wT.freeInt32 = wT.freeFloat32 = wT.freeFloat = wT.freeFloat64 = wT.freeDouble = wT.freeUint8Clamped = wT.freeDataView = function(TT) {
-       VT(TT.buffer)
-     }, wT.freeArrayBuffer = VT, wT.freeBuffer = function(TT) {
-       oT[dT.log2(TT.length)].push(TT)
-     }, wT.malloc = function(TT, wT) {
-       if (void 0 === wT || "arraybuffer" === wT) return hT(TT);
-       switch (wT) {
-         case "uint8":
-           return mT(TT);
-         case "uint16":
-           return WT(TT);
-         case "uint32":
-           return BT(TT);
-         case "int8":
-           return FT(TT);
-         case "int16":
- ... (18 more removed lines; see GitHub link above)
+       send(pp, op, gp) {
+         var Zp;
+         return this.statuses.delete(op), this.pending.set(op, (null !== (Zp = this.pending.get(op)) && void 0 !== Zp ? Zp : 0) + 1), this.sendAction(pp).then((pp => {
+           var Zp;
+           const Tp = null !== pp && void 0 !== pp ? pp : {
+               requestId: -1,
+               ok: !1,
+               message: Bp
+             },
+             zp = (null !== (Zp = this.pending.get(op)) && void 0 !== Zp ? Zp : 1) - 1;
+           zp > 0 ? this.pending.set(op, zp) : this.pending.delete(op);
+           const Op = !Tp.ok || Tp.message.length > 0 ? Tp.message : null === gp ? null : [gp];
+           return null !== Op && this.statuses.set(op, {
+             ok: Tp.ok,
+             text: Op,
+             until: Date.now() + 4e3
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L130-L172` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L67-L71) · [Before (L130-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L130-L172)

```diff
-       return null
-     }, wT.mallocArrayBuffer = hT, wT.mallocUint8 = mT, wT.mallocUint16 = WT, wT.mallocUint32 = BT, wT.mallocInt8 = FT, wT.mallocInt16 = RT, wT.mallocInt32 = ST, wT.mallocFloat32 = wT.mallocFloat = AT, wT.mallocFloat64 = wT.mallocDouble = DT, wT.mallocUint8Clamped = MT, wT.mallocD … [truncated]
-       for (var TT = 0; TT < 32; ++TT) YT.UINT8[TT].length = 0, YT.UINT16[TT].length = 0, YT.UINT32[TT].length = 0, YT.INT8[TT].length = 0, YT.INT16[TT].length = 0, YT.INT32[TT].length = 0, YT.FLOAT[TT].length = 0, YT.DOUBLE[TT].length = 0, YT.UINT8C[TT].length = 0, GT[TT].length  … [truncated]
-     }
-   },
-   43108: (TT, wT) => {
-     function NT(TT) {
-       var wT = 32;
-       return (TT &= -TT) && wT--, 65535 & TT && (wT -= 16), 16711935 & TT && (wT -= 8), 252645135 & TT && (wT -= 4), 858993459 & TT && (wT -= 2), 1431655765 & TT && (wT -= 1), wT
-     }
-     wT.INT_BITS = 32, wT.INT_MAX = 2147483647, wT.INT_MIN = -1 << 31, wT.sign = function(TT) {
-       return (TT > 0) - (TT < 0)
-     }, wT.abs = function(TT) {
-       var wT = TT >> 31;
-       return (TT ^ wT) - wT
-     }, wT.min = function(TT, wT) {
- ... (27 more removed lines; see GitHub link above)
+       show(pp, op) {
+         this.statuses.set(pp, {
+           ...op,
+           until: Date.now() + 4e3
+         }), this.onChange()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L174-L201` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L73-L74) · [Before (L174-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L174-L201)

```diff
-     }(dT), wT.reverse = function(TT) {
-       return dT[255 & TT] << 24 | dT[TT >>> 8 & 255] << 16 | dT[TT >>> 16 & 255] << 8 | dT[TT >>> 24 & 255]
-     }, wT.interleave2 = function(TT, wT) {
-       return (TT = 1431655765 & ((TT = 858993459 & ((TT = 252645135 & ((TT = 16711935 & ((TT &= 65535) | TT << 8)) | TT << 4)) | TT << 2)) | TT << 1)) | (wT = 1431655765 & ((wT = 858993459 & ((wT = 252645135 & ((wT = 16711935 & ((wT &= 65535) | wT << 8)) | wT << 4)) | wT << 2)) | … [truncated]
-     }, wT.deinterleave2 = function(TT, wT) {
-       return (TT = 65535 & ((TT = 16711935 & ((TT = 252645135 & ((TT = 858993459 & ((TT = TT >>> wT & 1431655765) | TT >>> 1)) | TT >>> 2)) | TT >>> 4)) | TT >>> 16)) << 16 >> 16
-     }, wT.interleave3 = function(TT, wT, NT) {
-       return TT = 1227133513 & ((TT = 3272356035 & ((TT = 251719695 & ((TT = 4278190335 & ((TT &= 1023) | TT << 16)) | TT << 8)) | TT << 4)) | TT << 2), (TT |= (wT = 1227133513 & ((wT = 3272356035 & ((wT = 251719695 & ((wT = 4278190335 & ((wT &= 1023) | wT << 16)) | wT << 8)) | w … [truncated]
-     }, wT.deinterleave3 = function(TT, wT) {
-       return (TT = 1023 & ((TT = 4278190335 & ((TT = 251719695 & ((TT = 3272356035 & ((TT = TT >>> wT & 1227133513) | TT >>> 2)) | TT >>> 4)) | TT >>> 8)) | TT >>> 16)) << 22 >> 22
-     }, wT.nextCombination = function(TT) {
-       var wT = TT | TT - 1;
-       return wT + 1 | (~wT & -~wT) - 1 >>> NT(TT) + 1
-     }
-   },
-   43094: (TT, wT, NT) => {
- ... (12 more removed lines; see GitHub link above)
+       expire(pp) {
+         for (const [op, gp] of this.statuses) gp.until <= pp && this.statuses.delete(op)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L203-L220` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L76-L80) · [Before (L203-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L203-L220)

```diff
-       var yT
-     };
-     var dT, yT = NT(43100),
-       rT = NT(43127),
-       xT = NT(43140);
- 
-     function YT(TT, wT) {
-       for (var NT = 0; NT < TT; ++NT)
-         if (!(wT[NT] <= wT[NT + TT])) return !0;
-       return !1
-     }
- 
-     function GT(TT, wT, NT, dT) {
-       for (var yT = 0, rT = 0, xT = 0, GT = TT.length; xT < GT; ++xT) {
-         var oT = TT[xT];
-         if (!YT(wT, oT)) {
- ... (2 more removed lines; see GitHub link above)
+       nextDeadline() {
+         let pp = null;
+         for (const gp of this.statuses.values()) {
+           var op;
+           pp = Math.min(null !== (op = pp) && void 0 !== op ? op : 1 / 0, gp.until)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L223-L243` → after: `L84-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L84-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L84-L88) · [Before (L223-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L223-L243)

```diff
-       return rT
-     }
- 
-     function oT(TT, wT, NT, dT) {
-       var YT = TT.length,
-         oT = wT.length;
-       if (!(YT <= 0 || oT <= 0)) {
-         var VT = TT[0].length >>> 1;
-         if (!(VT <= 0)) {
-           var hT, mT = yT.mallocDouble(2 * VT * YT),
-             WT = yT.mallocInt32(YT);
-           if ((YT = GT(TT, VT, mT, WT)) > 0) {
-             if (1 === VT && dT) rT.init(YT), hT = rT.sweepComplete(VT, NT, 0, YT, mT, WT, 0, YT, mT, WT);
-             else {
-               var BT = yT.mallocDouble(2 * VT * oT),
-                 FT = yT.mallocInt32(oT);
- ... (5 more removed lines; see GitHub link above)
+       statusOf(pp, op) {
+         const gp = this.statuses.get(pp);
+         return !gp || gp.until <= op ? null : {
+           ok: gp.ok,
+           text: gp.text
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L246-L283` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L91-L92) · [Before (L246-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L246-L283)

```diff
-     }
- 
-     function VT(TT, wT) {
-       dT.push([TT, wT])
-     }
-   },
-   43149: (TT, wT) => {
-     var NT = "d",
-       dT = "ax",
-       yT = "fp",
-       rT = "es",
-       xT = "rs",
-       YT = "re",
-       GT = "rb",
-       oT = "bs",
-       VT = "be",
- ... (22 more removed lines; see GitHub link above)
+       isPending(pp) {
+         return this.pending.has(pp)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L291-L394` → after: `L96-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L96-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L96-L106) · [Before (L291-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L291-L394)

```diff
-   43140: (TT, wT, NT) => {
-     TT.exports = function(TT, wT, NT, rT, VT, bT, gT, eT, LT) {
-       ! function(TT, wT) {
-         var NT = 8 * yT.log2(wT + 1) * (TT + 1) | 0,
-           rT = yT.nextPow2(MT * NT);
-         fT.length < rT && (dT.free(fT), fT = dT.mallocInt32(rT));
-         var xT = yT.nextPow2(uT * NT);
-         kT.length < xT && (dT.free(kT), kT = dT.mallocDouble(xT))
-       }(TT, rT + gT);
-       var ET, iT = 0,
-         cT = 2 * TT;
-       XT(iT++, 0, 0, rT, 0, gT, NT ? 16 : 0, -1 / 0, 1 / 0), NT || XT(iT++, 0, 0, gT, 0, rT, 1, -1 / 0, 1 / 0);
-       for (; iT > 0;) {
-         var KT = (iT -= 1) * MT,
-           jT = fT[KT],
-           PT = fT[KT + 1],
- ... (88 more removed lines; see GitHub link above)
+   41327: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Dp,
+       i: () => lp,
+       j: () => Ip,
+       k: () => Bp,
+       o: () => Op,
+       p: () => Zp,
+       t: () => zp
+     });
+     const Zp = 2;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L396-L412` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L108-L112) · [Before (L396-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L396-L412)

```diff
-     function UT(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT, VT) {
-       var hT = 2 * TT,
-         mT = GT * hT,
-         WT = oT[mT + wT];
-       TT: for (var BT = yT, FT = yT * hT; BT < rT; ++BT, FT += hT) {
-         var RT = xT[FT + wT],
-           ST = xT[FT + wT + TT];
-         if (!(WT < RT || ST < WT) && (!dT || WT !== RT)) {
-           for (var AT, DT = YT[BT], MT = wT + 1; MT < TT; ++MT) {
-             RT = xT[FT + MT], ST = xT[FT + MT + TT];
-             var uT = oT[mT + MT],
-               fT = oT[mT + MT + TT];
-             if (ST < uT || fT < RT) continue TT
-           }
-           if (void 0 !== (AT = dT ? NT(VT, DT) : NT(DT, VT))) return AT
-         }
- ... (1 more removed lines; see GitHub link above)
+     function Tp(pp, op, gp) {
+       const Zp = pp.filter((pp => pp.name !== op)),
+         Tp = Zp.filter((pp => "none" === pp.role)).sort(((pp, op) => op.at - pp.at)),
+         zp = Zp.filter((pp => "none" !== pp.role)).sort(((pp, op) => gp.indexOf(pp.role) - gp.indexOf(op.role) || op.at - pp.at));
+       return [...pp.some((pp => pp.name === op)) && null !== op ? [op] : [], ...[...Tp, ...zp].map((pp => pp.name))]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L415-L477` → after: `L115-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L115-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L115-L121) · [Before (L415-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L415-L477)

```diff
-     function lT(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT) {
-       var VT = 2 * TT,
-         hT = YT * VT,
-         mT = GT[hT + wT];
-       TT: for (var WT = dT, BT = dT * VT; WT < yT; ++WT, BT += VT) {
-         var FT = xT[WT];
-         if (FT !== oT) {
-           var RT = rT[BT + wT],
-             ST = rT[BT + wT + TT];
-           if (!(mT < RT || ST < mT)) {
-             for (var AT = wT + 1; AT < TT; ++AT) {
-               RT = rT[BT + AT], ST = rT[BT + AT + TT];
-               var DT = GT[hT + AT],
-                 MT = GT[hT + AT + TT];
-               if (ST < DT || MT < RT) continue TT
-             }
- ... (47 more removed lines; see GitHub link above)
+     function zp(pp, op) {
+       const gp = pp.banned.map((pp => pp.name)),
+         Zp = new Set(gp);
+       return {
+         here: Tp(pp.here, op, pp.roles.map((pp => pp.role))),
+         away: pp.away.filter((pp => !Zp.has(pp.name))).map((pp => pp.name)),
+         banned: gp
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L513-L521` → after: `L126-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L126-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L126-L136) · [Before (L513-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L513-L521)

```diff
-       for (var dT = 2 * (TT + 1), yT = TT + 1; yT <= wT; ++yT) {
-         for (var rT = NT[dT++], xT = NT[dT++], YT = yT, GT = dT - 2; YT-- > TT;) {
-           var oT = NT[GT - 2],
-             VT = NT[GT - 1];
-           if (oT < rT) break;
-           if (oT === rT && VT < xT) break;
-           NT[GT] = oT, NT[GT + 1] = VT, GT -= 2
-         }
-         NT[GT] = rT, NT[GT + 1] = xT
+       const Zp = new Set([...pp.here, ...pp.away, ...pp.banned]),
+         Tp = zp(op, gp),
+         Op = op => {
+           const gp = Tp[op].filter((pp => !Zp.has(pp)));
+           for (const pp of gp) Zp.add(pp);
+           return [...pp[op], ...gp]
+         };
+       return {
+         here: Op("here"),
+         away: Op("away"),
+         banned: Op("banned")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L525-L541` → after: `L140-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L140-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L140-L166) · [Before (L525-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L525-L541)

```diff
-     function dT(TT, wT, NT) {
-       wT *= 2;
-       var dT = NT[TT *= 2],
-         yT = NT[TT + 1];
-       NT[TT] = NT[wT], NT[TT + 1] = NT[wT + 1], NT[wT] = dT, NT[wT + 1] = yT
-     }
- 
-     function yT(TT, wT, NT) {
-       wT *= 2, NT[TT *= 2] = NT[wT], NT[TT + 1] = NT[wT + 1]
-     }
- 
-     function rT(TT, wT, NT, dT) {
-       wT *= 2, NT *= 2;
-       var yT = dT[TT *= 2],
-         rT = dT[TT + 1];
-       dT[TT] = dT[wT], dT[TT + 1] = dT[wT + 1], dT[wT] = dT[NT], dT[wT + 1] = dT[NT + 1], dT[NT] = yT, dT[NT + 1] = rT
- ... (1 more removed lines; see GitHub link above)
+     function Dp(pp, op) {
+       const gp = pp.here.find((pp => pp.name === op));
+       if (gp) return {
+         section: "here",
+         player: gp
+       };
+       const Zp = pp.banned.find((pp => pp.name === op));
+       if (Zp) return {
+         section: "banned",
+         bannedAt: Zp.at
+       };
+       const Tp = pp.away.find((pp => pp.name === op));
+       return Tp ? {
+         section: "away",
+         player: Tp
+       } : {
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L543-L544` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L168-L170) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L543-L544)

```diff
-     function xT(TT, wT, NT, dT, yT) {
-       wT *= 2, yT[TT *= 2] = yT[wT], yT[wT] = NT, yT[TT + 1] = yT[wT + 1], yT[wT + 1] = dT
+     function Bp(pp) {
+       const op = pp.can.roles.filter((op => "none" !== op || "none" !== pp.role));
+       return op.some((op => op !== pp.role)) ? op : []
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L547-L551` → after: `L173-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L173-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L173-L189) · [Before (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L547-L551)

```diff
-     function YT(TT, wT, NT) {
-       wT *= 2;
-       var dT = NT[TT *= 2],
-         yT = NT[wT];
-       return !(dT < yT) && (dT !== yT || NT[TT + 1] > NT[wT + 1])
+     function Ip(pp, op) {
+       if ("banned" === pp.section) return {
+         ...ap,
+         unban: !0
+       };
+       if ("gone" === pp.section) return ap;
+       const {
+         player: gp
+       } = pp, Zp = "here" === pp.section, Tp = Bp(gp), zp = Zp && op && null !== gp.gamemode && gp.can.gamemode;
+       return {
+         gamemode: zp,
+         roles: Tp,
+         fixedRole: 0 !== Tp.length || "none" === gp.role && !zp ? null : gp.role,
+         kick: Zp && gp.can.kick,
+         ban: gp.can.ban,
+         unban: !1
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L554-L556` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L192-L193) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L554-L556)

```diff
-     function GT(TT, wT, NT, dT) {
-       var yT = dT[TT *= 2];
-       return yT < wT || yT === wT && dT[TT + 1] < NT
+     function lp(pp, op) {
+       return pp.here.filter((pp => pp.name !== op && "none" === pp.role && pp.can.kick)).length
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L558-L592` → after: `L195-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L195-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L195-L267) · [Before (L558-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L558-L592)

```diff
- 
-     function oT(TT, VT, hT) {
-       var mT = (VT - TT + 1) / 6 | 0,
-         WT = TT + mT,
-         BT = VT - mT,
-         FT = TT + VT >> 1,
-         RT = FT - mT,
-         ST = FT + mT,
-         AT = WT,
-         DT = RT,
-         MT = FT,
-         uT = ST,
-         fT = BT,
-         kT = TT + 1,
-         XT = VT - 1,
-         UT = 0;
- ... (19 more removed lines; see GitHub link above)
+   },
+   41598: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => lp
+     });
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(2279),
+       Dp = gp(1954),
+       ap = gp(1962),
+       Bp = gp(1875),
+       Ip = gp(1620);
+ 
+     function lp(pp) {
+       let {
+ ... (57 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L595-L641` → after: `L270-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L270-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L270-L284) · [Before (L595-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L595-L641)

```diff
-   43127: (TT, wT, NT) => {
-     TT.exports = {
-       init: function(TT) {
-         var wT = yT.nextPow2(TT);
-         GT.length < wT && (dT.free(GT), GT = dT.mallocInt32(wT));
-         oT.length < wT && (dT.free(oT), oT = dT.mallocInt32(wT));
-         VT.length < wT && (dT.free(VT), VT = dT.mallocInt32(wT));
-         hT.length < wT && (dT.free(hT), hT = dT.mallocInt32(wT));
-         mT.length < wT && (dT.free(mT), mT = dT.mallocInt32(wT));
-         WT.length < wT && (dT.free(WT), WT = dT.mallocInt32(wT));
-         var NT = 8 * wT;
-         BT.length < NT && (dT.free(BT), BT = dT.mallocDouble(NT))
-       },
-       sweepBipartite: function(TT, wT, NT, dT, yT, YT, mT, WT, ST, AT) {
-         for (var DT = 0, MT = 2 * TT, uT = TT - 1, fT = MT - 1, kT = NT; kT < dT; ++kT) {
-           var XT = YT[kT],
- ... (31 more removed lines; see GitHub link above)
+   41580: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => lp
+     });
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1521),
+       Dp = gp(1875),
+       ap = gp(1620);
+     const Bp = {
+         unlisted: "link",
+         public: "globe",
+         whitelist: "user-check",
+         private: "lock"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L643-L671` → after: `L286-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L286-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L286-L314) · [Before (L643-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L643-L671)

```diff
-       sweepComplete: function(TT, wT, NT, dT, yT, xT, YT, ST, AT, DT) {
-         for (var MT = 0, uT = 2 * TT, fT = TT - 1, kT = uT - 1, XT = NT; XT < dT; ++XT) {
-           var UT = xT[XT] + 1 << 1,
-             lT = uT * XT;
-           BT[MT++] = yT[lT + fT], BT[MT++] = -UT, BT[MT++] = yT[lT + kT], BT[MT++] = UT
-         }
-         for (XT = YT; XT < ST; ++XT) {
-           UT = DT[XT] + 1 << 1;
-           var bT = uT * XT;
-           BT[MT++] = AT[bT + fT], BT[MT++] = 1 | -UT, BT[MT++] = AT[bT + kT], BT[MT++] = 1 | UT
-         }
-         var gT = MT >>> 1;
-         rT(BT, gT);
-         var eT = 0,
-           LT = 0,
-           ET = 0;
- ... (13 more removed lines; see GitHub link above)
+       Ip = ["unlisted", "public", "whitelist", "private"];
+ 
+     function lp(pp) {
+       let {
+         visibility: op,
+         onPick: gp
+       } = pp;
+       const {
+         t: Tp
+       } = (0, Op.D)(), lp = (0, Zp.useRef)([]);
+       return (0, ap.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": Tp("worldSocial:whoCanJoin"),
+         children: Ip.map(((pp, Zp) => {
+           const Op = pp === op;
+ ... (13 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L673-L793` → after: `L316-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L316-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L316-L339) · [Before (L673-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L673-L793)

```diff
-                 if (void 0 !== (PT = wT(VT[jT], KT))) return PT
-               }
-             0 === cT ? RT(GT, oT, eT++, KT) : 1 === cT ? RT(VT, hT, LT++, KT) : 2 === cT && RT(mT, WT, ET++, KT)
-           } else {
-             KT = (iT >> 1) - 1;
-             0 === cT ? FT(GT, oT, eT--, KT) : 1 === cT ? FT(VT, hT, LT--, KT) : 2 === cT && FT(mT, WT, ET--, KT)
-           }
-         }
-       },
-       scanBipartite: function(TT, wT, NT, dT, yT, YT, VT, hT, mT, WT, ST, AT) {
-         var DT = 0,
-           MT = 2 * TT,
-           uT = wT,
-           fT = wT + TT,
-           kT = 1,
-           XT = 1;
- ... (105 more removed lines; see GitHub link above)
+                 0 !== gp && (pp.preventDefault(), null === (Zp = lp.current[(op + gp + Ip.length) % Ip.length]) || void 0 === Zp || Zp.focus())
+               })(pp, Zp)
+             },
+             onClick: () => {
+               gp(pp)
+             },
+             children: [(0, ap.jsx)("span", {
+               className: "WorldSocialTileIcon",
+               children: (0, ap.jsx)(Dp.e, {
+                 name: Bp[pp]
+               })
+             }), (0, ap.jsxs)("span", {
+               className: "WorldSocialTileText",
+               children: [(0, ap.jsx)("span", {
+                 className: "WorldSocialTileTitle",
+                 children: Tp(`worldSocial:${pp}`)
+ ... (8 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L796-L805` → after: `L342-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L342-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L342-L388) · [Before (L796-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L796-L805)

```diff
-   43117: TT => {
-     function wT(TT, NT, dT) {
-       var yT = 0 | TT[dT];
-       if (yT <= 0) return [];
-       var rT, xT = new Array(yT);
-       if (dT === TT.length - 1)
-         for (rT = 0; rT < yT; ++rT) xT[rT] = NT;
-       else
-         for (rT = 0; rT < yT; ++rT) xT[rT] = wT(TT, NT, dT + 1);
-       return xT
+   41594: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Dp
+     });
+     var Zp = gp(1521),
+       Tp = gp(5219),
+       zp = gp(6499),
+       Op = gp(1620);
+ 
+     function Dp(pp) {
+       let {
+         Ll: op,
+         children: gp,
+         ...Dp
+       } = pp;
+       const {
+ ... (31 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L807-L819` → after: `L390-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L390-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L390-L477) · [Before (L807-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L807-L819)

```diff
-     TT.exports = function(TT, NT) {
-       switch ("undefined" === typeof NT && (NT = 0), typeof TT) {
-         case "number":
-           if (TT > 0) return function(TT, wT) {
-             var NT, dT;
-             for (NT = new Array(TT), dT = 0; dT < TT; ++dT) NT[dT] = wT;
-             return NT
-           }(0 | TT, NT);
-           break;
-         case "object":
-           if ("number" === typeof TT.length) return wT(TT, NT, 0)
-       }
-       return []
+   },
+   41575: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => ip
+     });
+     var Zp = gp(64),
+       Tp = gp(1521),
+       zp = gp(2167),
+       Op = gp(106),
+       Dp = gp(18),
+       ap = gp(1981),
+       Bp = gp(5257),
+       Ip = gp(6429),
+       lp = gp(37975),
+       bp = gp(1954),
+       jp = gp(1875),
+ ... (72 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L822-L852` → after: `L480-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L480-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L480-L493) · [Before (L822-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L822-L852)

```diff
-   43070: (TT, wT, NT) => {
-     TT.exports = function() {
-       var TT = this;
-       this.components = {}, this.comps = this.components;
-       var wT = this.components,
-         NT = 1,
-         yT = {},
-         rT = [],
-         xT = [],
-         YT = {
-           timeout: !1,
-           removals: [],
-           multiComps: []
-         };
- 
-       function GT(TT, NT) {
- ... (15 more removed lines; see GitHub link above)
+   41588: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => jp,
+       h: () => bp,
+       k: () => lp
+     });
+     var Zp = gp(756),
+       Tp = gp(1521),
+       zp = gp(2153),
+       Op = gp(5219),
+       Dp = gp(4782),
+       ap = gp(1954),
+       Bp = gp(41594),
+       Ip = gp(1620);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L995-L1027` → after: `L496-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L496-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L496-L581) · [Before (L995-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L995-L1027)

```diff
-       var NT = TT._map[wT];
-       if (delete TT.hash[wT], delete TT._map[wT], NT === TT.list.length - 1) TT.list.pop(), TT._idList.pop();
-       else {
-         var dT = TT.list.pop();
-         TT.list[NT] = dT;
-         var yT = TT._idList.pop();
-         TT._idList[NT] = yT, TT._map[yT] = NT
-       }
-     }
-     TT.exports = class {
-       constructor() {
-         this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
-       }
-       add(TT, wT) {
-         if ("number" === typeof this._map[TT]) {
-           var NT = this._map[TT];
- ... (17 more removed lines; see GitHub link above)
+       var gp;
+       return {
+         isError: !1,
+         name: pp,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== op && void 0 !== op ? op : {},
+         nameColour: null !== (gp = null === op || void 0 === op ? void 0 : op.nameColour) && void 0 !== gp ? gp : Zp.c,
+         location: {
+           status: "offline"
+         }
+       }
+     }
+ 
+     function bp(pp) {
+       let {
+         player: op,
+ ... (70 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1030-L1033` → after: `L584-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L584-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L584-L602) · [Before (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1030-L1033)

```diff
-   43026: TT => {
-     TT.exports = function(TT) {
-       for (var wT = new Array(TT), NT = 0; NT < TT; ++NT) wT[NT] = NT;
-       return wT
+   41567: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => ap,
+       h: () => Op,
+       k: () => Bp
+     });
+     var Zp = gp(64),
+       Tp = gp(3033),
+       zp = gp(2167);
+ 
+     function Op(pp) {
+       const op = {
+         lobbyName: pp,
+         answer: null,
+         response: Tp.e.getSocialSettings(pp)
+       };
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1035-L1036` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L604-L605) · [Before (L1035-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1035-L1036)

```diff
-   },
-   43030: TT => {
+     const Dp = new Map;
+ 
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1038` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L607) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1038)

```diff
-       return !!TT.constructor && "function" === typeof TT.constructor.isBuffer && TT.constructor.isBuffer(TT)
+       Dp.set(pp.lobbyName, pp)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1040-L1043` → after: `L609-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L609-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L609-L671) · [Before (L1040-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1040-L1043)

```diff
-     TT.exports = function(TT) {
-       return null != TT && (wT(TT) || function(TT) {
-         return "function" === typeof TT.readFloatLE && "function" === typeof TT.slice && wT(TT.slice(0, 0))
-       }(TT) || !!TT._isBuffer)
+ 
+     function Bp(pp) {
+       const [op] = (0, Zp.useState)((() => function(pp) {
+         var op;
+         const gp = null !== (op = Dp.get(pp)) && void 0 !== op ? op : null;
+         return null !== gp && void 0 !== gp && gp.answer && "error" in gp.answer ? null : gp
+       }(pp))), [gp, Op] = (0, Zp.useState)((() => null !== op && void 0 !== op && op.answer && "settings" in op.answer ? op.answer.settings : null)), [ap, Bp] = (0, Zp.useState)(!0), [Ip, lp] = (0, Zp.useState)(null !== gp), bp = (0, Zp.useRef)(gp);
+       bp.current = gp;
+       const jp = (0, Zp.useRef)(0),
+         qp = (0, Zp.useRef)(0),
+         Cp = (0, Zp.useRef)(!1),
+         ip = (0, Zp.useRef)(!0),
+         Up = (0, Zp.useCallback)((async op => {
+           const gp = ++jp.current,
+             Zp = await (null !== op && void 0 !== op ? op : Tp.e.getSocialSettings(pp));
+           ip.current && gp === jp.current && (lp(!0), Bp(!1), "error" in Zp || Op(Zp.settings))
+ ... (47 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1046-L1086` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L674) · [Before (L1046-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1046-L1086)

```diff
-   43204: (TT, wT, NT) => {
-     TT = NT.nmd(TT);
-     var dT = "__lodash_hash_undefined__",
-       yT = 9007199254740991,
-       rT = "[object Arguments]",
-       xT = "[object Boolean]",
-       YT = "[object Date]",
-       GT = "[object Function]",
-       oT = "[object GeneratorFunction]",
-       VT = "[object Map]",
-       hT = "[object Number]",
-       mT = "[object Object]",
-       WT = "[object Promise]",
-       BT = "[object RegExp]",
-       FT = "[object Set]",
-       RT = "[object String]",
- ... (25 more removed lines; see GitHub link above)
+   41572: (pp, op, gp) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1088` → after: `L676-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L676-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L676-L679) · [Before (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1088)

```diff
-       return TT.set(wT[0], wT[1]), TT
+       const gp = op.toLowerCase();
+       for (const Zp of pp)
+         if (Zp.toLowerCase() === gp) return !0;
+       return !1
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1091-L1092` → after: `L682-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L682-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L682-L696) · [Before (L1091-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1091-L1092)

```diff
-     function pT(TT, wT) {
-       return TT.add(wT), TT
+     function Tp(pp, op, gp) {
+       const Tp = [],
+         zp = [],
+         Op = [];
+       for (const Dp of pp) !Dp.isError && Dp.name && ("inGame" === Dp.location.status && Dp.location.inLobbyName === op || Zp(gp, Dp.name) ? zp.push({
+         friend: Dp,
+         place: "here"
+       }) : "offline" === Dp.location.status ? Op.push({
+         friend: Dp,
+         place: "offline"
+       }) : Tp.push({
+         friend: Dp,
+         place: "online"
+       }));
+       return [...Tp, ...zp, ...Op]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1095-L1098` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L699-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L699-L702) · [Before (L1095-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1095-L1098)

```diff
-     function nT(TT, wT, NT, dT) {
-       var yT = -1,
-         rT = TT ? TT.length : 0;
-       for (dT && rT && (NT = TT[++yT]); ++yT < rT;) NT = wT(NT, TT[yT], yT, TT);
+     function zp(pp, op, gp) {
+       const Tp = [],
+         zp = pp.flatMap((pp => "here" === pp.place ? [pp.friend.name] : []));
+       for (const Op of [...zp, ...op]) Zp(Tp, Op) || Zp(gp, Op) || Tp.push(Op);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1102-L1107` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L706-L707) · [Before (L1102-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1102-L1107)

```diff
-     function vT(TT) {
-       var wT = !1;
-       if (null != TT && "function" != typeof TT.toString) try {
-         wT = !!(TT + "")
-       } catch (NT) {}
-       return wT
+     function Op(pp, op) {
+       return null === pp || void 0 === pp || !pp.canManage || Zp(pp.whitelist, op) ? "none" : "whitelist" === pp.visibility ? "required" : "quiet"
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1111-L1212` → after: `L711-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L711-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L711-L715) · [Before (L1111-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1111-L1212)

```diff
-       var wT = -1,
-         NT = Array(TT.size);
-       return TT.forEach((function(TT, dT) {
-         NT[++wT] = [dT, TT]
-       })), NT
-     }
- 
-     function OT(TT, wT) {
-       return function(NT) {
-         return TT(wT(NT))
-       }
-     }
- 
-     function CT(TT) {
-       var wT = -1,
-         NT = Array(TT.size);
- ... (86 more removed lines; see GitHub link above)
+       if (null === pp) return !0;
+       const {
+         visibility: op
+       } = pp;
+       return "public" === op || "unlisted" === op || "whitelist" === op && pp.canManage
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1232-L1312` → after: `L720-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L720-L723) · [Before (L1232-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1232-L1312)

```diff
-         if (ET = function(TT) {
-             var wT = TT.length,
-               NT = TT.constructor(wT);
-             wT && "string" == typeof TT[0] && ww.call(TT, "index") && (NT.index = TT.index, NT.input = TT.input);
-             return NT
-           }(TT), !wT) return function(TT, wT) {
-           var NT = -1,
-             dT = TT.length;
-           wT || (wT = Array(dT));
-           for (; ++NT < dT;) wT[NT] = TT[NT];
-           return wT
-         }(TT, ET)
-       } else {
-         var KT = nw(TT),
-           jT = KT == GT || KT == oT;
-         if (tw(TT)) return function(TT, wT) {
- ... (65 more removed lines; see GitHub link above)
+         const gp = op.filter((op => !Zp(pp.whitelist, op)));
+         return {
+           ...pp,
+           whitelist: [...pp.whitelist, ...gp]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1315-L1475` → after: `L726-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L726-L728) · [Before (L1315-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1315-L1475)

```diff
-       AT || (AT = new Lw);
-       var PT = AT.get(TT);
-       if (PT) return PT;
-       if (AT.set(TT, ET), !iT) var qT = NT ? function(TT) {
-         return function(TT, wT, NT) {
-           var dT = wT(TT);
-           return Zw(TT) ? dT : function(TT, wT) {
-             for (var NT = -1, dT = wT.length, yT = TT.length; ++NT < dT;) TT[yT + NT] = wT[NT];
-             return TT
-           }(dT, NT(TT))
-         }(TT, TN, pw)
-       }(TT) : TN(TT);
-       return function(TT, wT) {
-         for (var NT = -1, dT = TT ? TT.length : 0; ++NT < dT && !1 !== wT(TT[NT], NT, TT););
-       }(qT || TT, (function(yT, rT) {
-         qT && (yT = TT[rT = yT]), iw(ET, rT, jw(yT, wT, NT, dT, rT, TT, AT))
- ... (145 more removed lines; see GitHub link above)
+       return {
+         ...pp,
+         whitelist: pp.whitelist.filter((pp => !Zp(op, pp)))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1532-L1690` → after: `L733-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L733-L734) · [Before (L1532-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1532-L1690)

```diff
-       var NT = ["View", wT, "d", TT].join("");
-       wT < 0 && (NT = "View_Nil" + TT);
-       var yT = "generic" === TT;
-       if (-1 === wT) {
-         var rT = "function " + NT + "(a){this.data=a;};var proto=" + NT + ".prototype;proto.dtype='" + TT + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return  … [truncated]
-         return new Function(rT)()
-       }
-       if (0 === wT) {
-         rT = "function " + NT + "(a,d) {this.data = a;this.offset = d};var proto=" + NT + ".prototype;proto.dtype='" + TT + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto … [truncated]
-         return new Function("TrivialArray", rT)(oT[TT][0])
-       }
-       rT = ["'use strict'"];
-       var xT = dT(wT),
-         GT = xT.map((function(TT) {
-           return "i" + TT
-         })),
- ... (143 more removed lines; see GitHub link above)
+       const gp = [];
+       for (let Zp = 0; Zp < pp.length; Zp += op) gp.push(pp.slice(Zp, Zp + op));
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1777` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L743) · [Before (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1777)

```diff
-       s: () => VT,
+       r: () => Op,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1779-L2137` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L745) · [Before (L1779-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L1779-L2137)

```diff
-     });
-     var dT = NT(41278),
-       yT = NT(41349),
-       rT = NT(41297);
-     class xT {
-       constructor(TT, wT, NT) {
-         this.name = TT, this.from = wT, this.to = NT
-       }
-       clone() {
-         return new xT(this.name, this.from, this.to)
-       }
-     }
-     var YT = NT(41337);
-     const GT = Object.freeze(new dT.d(0, 0, 0, 0)),
-       oT = Object.freeze(dT.p.Zero()),
-       VT = Object.freeze(dT.l.Zero()),
- ... (343 more removed lines; see GitHub link above)
+     })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2139` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L747) · [Before (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L2139)

```diff
-   42400: (TT, wT, NT) => {
+   41785: (pp, op, gp) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2141` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L749) · [Before (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L2141)

```diff
-       d: () => aT
+       c: () => zp
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2143-L2307` → after: `L751-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L751-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/312.js#L751-L767) · [Before (L2143-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/312.js#L2143-L2307)

```diff
-     var dT, yT = NT(41319),
-       rT = NT(41323),
-       xT = NT(41143),
-       YT = NT(41278),
-       GT = NT(41297),
-       oT = NT(41544),
-       VT = NT(41708),
-       hT = NT(41500),
-       mT = NT(41210),
-       WT = NT(41284);
-     class BT {
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
-       }
-       get name() {
-         return "AutoRotation"
- ... (149 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(4239);
+ 
+     function zp() {
+       const pp = (0, Tp.h)("lobbyLeaderboardInfo");
+       return (0, Zp.useMemo)((() => function(pp) {
+         if (null === pp) return null;
+         const op = Object.entries(pp),
+           gp = op.filter((pp => {
+             let [, op] = pp;
+             return void 0 !== op
+           }));
+         if (gp.length === op.length) return pp;
+         const Zp = Object.fromEntries(gp),
+           Tp = Object.keys(pp).filter((pp => !Object.hasOwn(Zp, pp)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Tp.join(", ")}`), Zp
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L70` → after: `L4-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L71) · [Before (L4-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L70)

```diff
-   41460: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => YT,
-       f: () => FT,
-       i: () => oT,
-       j: () => GT
-     });
-     var dT = NT(41230),
-       yT = NT(41165),
-       rT = NT(41374),
-       xT = NT(41263);
-     class YT {
-       get K3() {
-         return this._isDisposed
-       }
-       constructor(TT, wT, NT) {
- ... (51 more removed lines; see GitHub link above)
+   42125: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       default: () => Io
+     });
+     gp(9052);
+     var Zp = gp(64),
+       Tp = gp(42133),
+       zp = gp(42425),
+       Op = gp(42560),
+       Dp = gp(42625),
+       ap = gp(42635),
+       Bp = gp(42738),
+       Ip = gp(42747),
+       lp = gp(42311),
+       bp = gp(42390),
+       jp = gp(42751),
+ ... (52 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L73-L180` → after: `L75-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L75-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L75-L81) · [Before (L73-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L73-L180)

```diff
-     class GT {
-       get K3() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(TT) {
-         const wT = 0 != TT;
-         this._instanceDivisor = TT, wT !== this._instanced && (this._instanced = wT, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const TT = this.getData();
-         return TT ? Array.isArray(TT) ? TT.length / (this.byteStride / 4) - this.byteOffset / 4 : (TT.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(TT, wT, NT, dT, yT, xT, hT, mT, WT, BT) {
- ... (92 more removed lines; see GitHub link above)
+ 
+     function Up(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Zp = new jp.c(pp, gp);
+       op.sideOrientation = jp.c._GetDefaultSideOrientation(op.sideOrientation), Zp._originalBuilderSideOrientation = op.sideOrientation;
+       return ip(op).applyToMesh(Zp, op.updatable), Zp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L184-L204` → after: `L96-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L96-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L96-L121) · [Before (L184-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L184-L204)

```diff
-       switch (TT) {
-         case GT.UVKind:
-         case GT.UV2Kind:
-         case GT.UV3Kind:
-         case GT.UV4Kind:
-         case GT.UV5Kind:
-         case GT.UV6Kind:
-           return 2;
-         case GT.NormalKind:
-         case GT.PositionKind:
-           return 3;
-         case GT.ColorKind:
-         case GT.ColorInstanceKind:
-         case GT.MatricesIndicesKind:
-         case GT.MatricesIndicesExtraKind:
-         case GT.MatricesWeightsKind:
- ... (5 more removed lines; see GitHub link above)
+       const op = [],
+         gp = [],
+         Zp = pp.lines,
+         Tp = pp.colors,
+         zp = [];
+       let Op = 0;
+       for (let ap = 0; ap < Zp.length; ap++) {
+         const pp = Zp[ap];
+         for (let Zp = 0; Zp < pp.length; Zp++) {
+           const {
+             x: Dp,
+             y: Bp,
+             z: Ip
+           } = pp[Zp];
+           if (gp.push(Dp, Bp, Ip), Tp) {
+             const pp = Tp[ap],
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L209` → after: `L128-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L128-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L128-L145) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L209)

```diff
-       return TT instanceof Int8Array ? GT.BYTE : TT instanceof Uint8Array ? GT.UNSIGNED_BYTE : TT instanceof Int16Array ? GT.SHORT : TT instanceof Uint16Array ? GT.UNSIGNED_SHORT : TT instanceof Int32Array ? GT.INT : TT instanceof Uint32Array ? GT.UNSIGNED_INT : GT.FLOAT
+       const op = pp.dashSize || 3,
+         gp = pp.gapSize || 1,
+         Zp = pp.dashNb || 200,
+         Tp = pp.points,
+         zp = [],
+         Op = [],
+         Dp = lp.r.Zero();
+       let ap, Bp, Ip, bp = 0,
+         jp = 0;
+       for (Ip = 0; Ip < Tp.length - 1; Ip++) Tp[Ip + 1].subtractToRef(Tp[Ip], Dp), bp += Dp.length();
+       const Cp = bp / Zp,
+         ip = op * Cp / (op + gp);
+       for (Ip = 0; Ip < Tp.length - 1; Ip++) {
+         Tp[Ip + 1].subtractToRef(Tp[Ip], Dp), ap = Math.floor(Dp.length() / Cp), Dp.normalize();
+         for (let pp = 0; pp < ap; pp++) Bp = Cp * pp, zp.push(Tp[Ip].x + Bp * Dp.x, Tp[Ip].y + Bp * Dp.y, Tp[Ip].z + Bp * Dp.z), zp.push(Tp[Ip].x + (Bp + ip) * Dp.x, Tp[Ip].y + (Bp + ip) * Dp.y, Tp[Ip].z + (Bp + ip) * Dp.z), Op.push(jp, jp + 1), jp += 2
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L212-L213` → after: `L148-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L148-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L148-L167) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L212-L213)

```diff
-     function hT(TT) {
-       return (0, rT.j)(TT)
+     function Fp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Zp = op.instance,
+         Tp = op.lines,
+         zp = op.colors;
+       if (Zp) {
+         const pp = Zp.getVerticesData(Vp.i.PositionKind);
+         let op, gp;
+         zp && (op = Zp.getVerticesData(Vp.i.ColorKind));
+         let Op = 0,
+           Dp = 0;
+         for (let Zp = 0; Zp < Tp.length; Zp++) {
+           const ap = Tp[Zp];
+           for (let Tp = 0; Tp < ap.length; Tp++) pp[Op] = ap[Tp].x, pp[Op + 1] = ap[Tp].y, pp[Op + 2] = ap[Tp].z, zp && op && (gp = zp[Zp], op[Dp] = gp[Tp].r, op[Dp + 1] = gp[Tp].g, op[Dp + 2] = gp[Tp].b, op[Dp + 3] = gp[Tp].a, Dp += 4), Op += 3
+         }
+         return Zp.updateVerticesData(Vp.i.PositionKind, pp, !1, !1), zp && op && Zp.updateVerticesData(Vp.i.ColorKind, op, !1, !1), Zp.refreshBoundingInfo(), Zp
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L216-L219` → after: `L170-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L170-L180) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L216-L219)

```diff
-     function mT(TT, wT, NT, dT, yT, xT, YT, GT) {
-       (0, rT.d)(TT, wT, NT, dT, yT, xT, YT, ((TT, wT) => {
-         for (let NT = 0; NT < dT; NT++) GT(TT[NT], wT + NT)
-       }))
+     function Ap(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Zp = op.colors ? [op.colors] : null;
+       return Fp(pp, {
+         lines: [op.points],
+         updatable: op.updatable,
+         instance: op.instance,
+         colors: Zp,
+         useVertexAlpha: op.useVertexAlpha,
+         material: op.material
+       }, gp)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L222-L223` → after: `L183-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L183-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L183-L206) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L222-L223)

```diff
-     function WT(TT, wT, NT, dT, yT, xT, YT, GT) {
-       return (0, rT.i)(TT, wT, NT, dT, yT, xT, YT, GT)
+     function yp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Zp = op.points,
+         Tp = op.instance,
+         zp = op.gapSize || 1,
+         Op = op.dashSize || 3;
+       if (Tp) {
+         const pp = pp => {
+           const op = lp.r.Zero(),
+             gp = pp.length / 6;
+           let zp, Op, Dp, ap, Bp = 0,
+             Ip = 0;
+           for (Dp = 0; Dp < Zp.length - 1; Dp++) Zp[Dp + 1].subtractToRef(Zp[Dp], op), Bp += op.length();
+           const bp = Bp / gp,
+             jp = Tp._creationDataStorage.dashSize,
+             qp = jp * bp / (jp + Tp._creationDataStorage.gapSize);
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L228-L229` → after: `L657-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L657-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L657-L789) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L228-L229)

```diff
-     function FT() {
-       BT || (BT = !0, GT.DeduceStride = oT, GT.GetDataType = VT, GT.GetTypeByteLength = hT, GT.ForEach = mT, GT.GetFloatData = WT)
+     function bo(pp) {
+       let {
+         heading: op,
+         pitch: gp,
+         onViewFrom: Tp,
+         onTurn: zp,
+         onFlip: Op
+       } = pp;
+       const {
+         t: Dp
+       } = (0, kp.D)(), ap = (0, Zp.useRef)(null), Bp = Uo({
+         heading: op,
+         pitch: gp
+       }), Ip = ro(op), lp = so(Bp, Ip), bp = zo + Oo + 2, jp = To.flatMap((pp => [1, -1].map((op => {
+         const gp = Ao(pp.direction, op);
+         return {
+ ... (117 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L245-L260` → after: `L793-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L793-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L793-L797) · [Before (L245-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L245-L260)

```diff
-       switch (wT) {
-         case 5120: {
-           let wT = TT.getInt8(NT);
-           return dT && (wT = Math.max(wT / 127, -1)), wT
-         }
-         case 5121: {
-           let wT = TT.getUint8(NT);
-           return dT && (wT /= 255), wT
-         }
-         case 5122: {
-           let wT = TT.getInt16(NT, !0);
-           return dT && (wT = Math.max(wT / 32767, -1)), wT
-         }
-         case 5123: {
-           let wT = TT.getUint16(NT, !0);
-           return dT && (wT /= 65535), wT
+       pp.nG("matrix", function(pp, op) {
+         const gp = new Float32Array(16 * op);
+         for (let Zp = 0; Zp < op; Zp++) {
+           const op = 16 * Zp;
+           gp[op] = 1, gp[op + 5] = 1, gp[op + 10] = 1, gp[op + 12] = pp[3 * Zp], gp[op + 13] = pp[3 * Zp + 1], gp[op + 14] = pp[3 * Zp + 2], gp[op + 15] = 1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L262-L272` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L799-L800) · [Before (L262-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L262-L272)

```diff
-         case 5131:
-           return (0, yT.e)(TT.getUint16(NT, !0));
-         case 5124:
-           return TT.getInt32(NT, !0);
-         case 5125:
-           return TT.getUint32(NT, !0);
-         case 5126:
-           return TT.getFloat32(NT, !0);
-         default:
-           throw new Error(`Invalid component type ${wT}`)
-       }
+         return gp
+       }(op, Zp), 16, !0), pp.nG("color", gp, 4, !0), pp.isVisible = Zp > 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L275-L302` → after: `L803-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L803-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L803-L816) · [Before (L275-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L275-L302)

```diff
-     function xT(TT, wT, NT, dT, rT) {
-       switch (wT) {
-         case 5120:
-           dT && (rT = Math.round(127 * rT)), TT.setInt8(NT, rT);
-           break;
-         case 5121:
-           dT && (rT = Math.round(255 * rT)), TT.setUint8(NT, rT);
-           break;
-         case 5122:
-           dT && (rT = Math.round(32767 * rT)), TT.setInt16(NT, rT, !0);
-           break;
-         case 5123:
-           dT && (rT = Math.round(65535 * rT)), TT.setUint16(NT, rT, !0);
-           break;
-         case 5131:
-           TT.setUint16(NT, (0, yT.j)(rT), !0);
- ... (12 more removed lines; see GitHub link above)
+     function Co(pp) {
+       const {
+         camera: op,
+         translucent: gp
+       } = pp, Zp = [op.position.x, op.position.y, op.position.z], Tp = pp.translucentSortedFrom;
+       if (null !== Tp && Math.hypot(Zp[0] - Tp[0], Zp[1] - Tp[1], Zp[2] - Tp[2]) < ep) return;
+       pp.translucentSortedFrom = Zp;
+       const zp = new Float64Array(gp.count),
+         Op = new Uint32Array(gp.count);
+       for (let Bp = 0; Bp < gp.count; Bp++) {
+         const pp = gp.Tj[3 * Bp] - Zp[0],
+           op = gp.Tj[3 * Bp + 1] - Zp[1],
+           Tp = gp.Tj[3 * Bp + 2] - Zp[2];
+         zp[Bp] = pp * pp + op * op + Tp * Tp, Op[Bp] = Bp
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L307-L321` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L835) · [Before (L307-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L307-L321)

```diff
-       switch (TT) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${TT}'`)
-       }
+       return [Math.sin(pp.heading) * Math.cos(pp.pitch), -Math.sin(pp.pitch), Math.cos(pp.heading) * Math.cos(pp.pitch)]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L324-L345` → after: `L838-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L838-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L838-L839) · [Before (L324-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L324-L345)

```diff
-     function GT(TT, wT, NT, dT, yT, GT, oT, VT) {
-       const hT = new Array(dT),
-         mT = new Array(dT);
-       if (TT instanceof Array) {
-         let yT = wT / 4;
-         const rT = NT / 4;
-         for (let wT = 0; wT < GT; wT += dT) {
-           for (let wT = 0; wT < dT; wT++) hT[wT] = mT[wT] = TT[yT + wT];
-           VT(mT, wT);
-           for (let wT = 0; wT < dT; wT++) hT[wT] !== mT[wT] && (TT[yT + wT] = mT[wT]);
-           yT += rT
-         }
-       } else {
-         const WT = ArrayBuffer.isView(TT) ? new DataView(TT.buffer, TT.byteOffset, TT.byteLength) : new DataView(TT),
-           BT = YT(yT);
-         for (let TT = 0; TT < GT; TT += dT) {
- ... (6 more removed lines; see GitHub link above)
+     function ro(pp) {
+       return [Math.cos(pp), 0, -Math.sin(pp)]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L348-L349` → after: `L842-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L842-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L842-L851) · [Before (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L348-L349)

```diff
-     function oT(TT, wT, NT, yT, rT, xT, oT, VT) {
-       const hT = wT * YT(NT),
+     function Vo(pp, op, gp) {
+       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: oo,
+         pitch: go
+       };
+       const Tp = [pp.max[0] - pp.min[0], pp.max[1] - pp.min[1], pp.max[2] - pp.min[2]],
+         zp = Uo(Zp),
+         Op = ro(Zp.heading),
+         Dp = so(zp, Op),
+         ap = Math.tan(gp / 2),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L351-L366` → after: `L853-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L853-L864) · [Before (L351-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L351-L366)

```diff
-       if (5126 !== NT || rT !== hT) {
-         const dT = new Float32Array(mT);
-         return GT(TT, yT, rT, wT, NT, mT, xT, ((TT, NT) => {
-           for (let yT = 0; yT < wT; yT++) dT[NT + yT] = TT[yT]
-         })), dT
-       }
-       if (!(TT instanceof Array || TT instanceof Float32Array) || 0 !== yT || TT.length !== mT) {
-         if (TT instanceof Array) {
-           const wT = yT / 4;
-           return TT.slice(wT, wT + mT)
-         }
-         if (ArrayBuffer.isView(TT)) {
-           const wT = TT.byteOffset + yT;
-           return 0 !== (3 & wT) && (dT.b.Warn("Float array must be aligned to 4-bytes border"), VT = !0), VT ? new Float32Array(TT.buffer.slice(wT, wT + mT * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(TT.buffer, wT, mT)
-         }
-         return new Float32Array(TT, yT, mT)
+       let Ip = 1;
+       for (const lp of [-Tp[0] / 2, Tp[0] / 2])
+         for (const pp of [-Tp[1] / 2, Tp[1] / 2])
+           for (const op of [-Tp[2] / 2, Tp[2] / 2]) {
+             const gp = [lp, pp, op],
+               Zp = yo(gp, zp);
+             Ip = Math.max(Ip, Math.abs(yo(gp, Op)) / Bp - Zp, Math.abs(yo(gp, Dp)) / ap - Zp)
+           }
+       return {
+         position: Fo([pp.min[0] + Tp[0] / 2, pp.min[1] + Tp[1] / 2, pp.min[2] + Tp[2] / 2], Ao(zp, -Ip * Zo)),
+         heading: Zp.heading,
+         pitch: Zp.pitch
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L371` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L868) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L371)

```diff
-     function VT(TT, wT, NT, yT, rT, xT, oT) {
+     function vo(pp, op, gp) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L373-L420` → after: `L870-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L870-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L870-L876) · [Before (L373-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L373-L420)

```diff
-         hT = function(TT) {
-           switch (TT) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
-               return Uint32Array;
-             case 5126:
- ... (32 more removed lines; see GitHub link above)
+         Tp = Ro(gp),
+         zp = Fo(pp.position, Ao(op, -1)),
+         Op = [0, 1, 2].reduce(((pp, op) => Fo(pp, Ao(Tp[op], yo(zp, Zp[op])))), [0, 0, 0]);
+       return {
+         position: Fo(op, Op),
+         heading: gp.heading,
+         pitch: gp.pitch
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L425-L443` → after: `L880-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L880-L881) · [Before (L425-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L425-L443)

```diff
-     function hT(TT, wT, NT, yT, rT, xT, oT, VT) {
-       const hT = wT * YT(NT),
-         mT = oT * wT;
-       if (VT.length !== mT) throw new Error("Output length is not valid");
-       if (5126 === NT && rT === hT)
-         if (TT instanceof Array) {
-           const wT = yT / 4;
-           VT.set(TT, wT)
-         } else if (ArrayBuffer.isView(TT)) {
-         const wT = TT.byteOffset + yT;
-         if (0 !== (3 & wT)) return dT.b.Warn("Float array must be aligned to 4-bytes border"), void VT.set(new Float32Array(TT.buffer.slice(wT, wT + mT * Float32Array.BYTES_PER_ELEMENT)));
-         const NT = new Float32Array(TT.buffer, wT, mT);
-         VT.set(NT)
-       } else {
-         const wT = new Float32Array(TT, yT, mT);
-         VT.set(wT)
- ... (3 more removed lines; see GitHub link above)
+     function So(pp) {
+       return Ao(Fo(pp.min, pp.max), .5)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L447-L450` → after: `L885-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L885-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L885-L903) · [Before (L447-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L447-L450)

```diff
-       const wT = TT.buffer;
-       if (wT instanceof ArrayBuffer) return TT;
-       const NT = new ArrayBuffer(TT.byteLength);
-       return new Uint8Array(NT).set(new Uint8Array(wT, TT.byteOffset, TT.byteLength)), NT
+       const op = Uo(pp),
+         gp = ro(pp.heading);
+       return [op, gp, so(op, gp)]
+     }
+ 
+     function Fo(pp, op) {
+       return [pp[0] + op[0], pp[1] + op[1], pp[2] + op[2]]
+     }
+ 
+     function Ao(pp, op) {
+       return [pp[0] * op, pp[1] * op, pp[2] * op]
+     }
+ 
+     function yo(pp, op) {
+       return pp[0] * op[0] + pp[1] * op[1] + pp[2] * op[2]
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L453` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L906) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L453)

```diff
-   41230: (TT, wT, NT) => {
+   41542: (pp, op, gp) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L455` → after: `L908-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L908-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L908-L917) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L455)

```diff
-       e: () => dT
+       A: () => Bp,
+       B: () => ap,
+       C: () => Ip,
+       e: () => Zp,
+       h: () => Tp,
+       l: () => bp,
+       n: () => lp,
+       r: () => Dp,
+       t: () => qp,
+       w: () => Cp
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L457-L463` → after: `L919-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L919-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L919-L962) · [Before (L457-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L457-L463)

```diff
-     class dT {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = dT._Counter++
-       }
+     const Zp = Math.PI / 2 - .001,
+       Tp = .0066 * Math.PI / 180,
+       zp = 2 * Math.PI,
+       Op = 1e-9;
+ 
+     function Dp(pp, op) {
+       op.heading = pp.heading, op.pitch = pp.pitch
+     }
+ 
+     function ap(pp, op) {
+       const gp = op - pp;
+       return gp - zp * Math.floor((gp + Math.PI) / zp)
+     }
+ 
+     function Bp(pp) {
+       if (!Number.isFinite(pp)) return pp;
+ ... (28 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L467` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L965) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L467)

```diff
-   41540: (TT, wT, NT) => {
+   42819: (pp, op, gp) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L471-L30321` → after: `L969-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L969-L970) · [Before (L471-L30321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L471-L30321)

```diff
-     var dT = NT(41319),
-       yT = NT(41323),
-       rT = NT(41430),
-       xT = NT(41143),
-       YT = NT(41278),
-       GT = NT(41544),
-       oT = NT(41165),
-       VT = NT(41188),
-       hT = NT(41548),
-       mT = NT(41515),
-       WT = NT(41250),
-       BT = NT(41341);
-     let FT = (() => {
-       var TT;
-       let wT, NT, FT, RT, ST, AT, DT, MT, uT, fT, kT, XT, UT, lT, bT, gT, eT, LT, ET = GT.e,
-         iT = [],
- ... (29835 more removed lines; see GitHub link above)
+     var Zp = gp(4213),
+       Tp = gp(4220);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L30324-L30393` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L973) · [Before (L30324-L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L30324-L30393)

```diff
-       YN || (YN = !0, (0, NN.g)("BABYLON.Scene", xN))
-     }(HT = xN.prototype).sortActiveAnimatables ?? (HT.sortActiveAnimatables = (0, uT.k)("Scene", "sortActiveAnimatables")), (Tw = xN.prototype).beginWeightedAnimation ?? (Tw.beginWeightedAnimation = (0, uT.k)("Scene", "beginWeightedAnimation")), (ww = xN.prototype).beginAnimation … [truncated]
-   },
-   41494: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => dT,
-       c: () => yT
-     });
-     class dT {}
-     dT.NAME_EFFECTLAYER = "EffectLayer", dT.NAME_LAYER = "Layer", dT.NAME_LENSFLARESYSTEM = "LensFlareSystem", dT.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", dT.NAME_PARTICLESYSTEM = "ParticleSystem", dT.NAME_GAMEPAD = "Gamepad", dT.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class yT extends Array {
-       constructor(TT) {
-         super(...TT)
-       }
-       static Create() {
-         return Object.create(yT.prototype)
- ... (54 more removed lines; see GitHub link above)
+       document.pointerLockElement && document.exitPointerLock()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L30398-L30408` → after: `L976-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/313.js#L976-L978) · [Before (L30398-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/313.js#L30398-L30408)

```diff
-     function rT(TT, wT, NT, dT) {
-       if ("a" === NT && !dT) throw new TypeError("Private accessor was defined without a getter");
-       if ("function" === typeof wT ? TT !== wT || !dT : !wT.has(TT)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === NT ? dT : "a" === NT ? dT.call(TT) : dT ? dT.value : wT.get(TT)
-     }
- 
-     function xT(TT, wT, NT, dT, yT) {
-       if ("m" === dT) throw new TypeError("Private method is not writable");
-       if ("a" === dT && !yT) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof wT ? TT !== wT || !yT : !wT.has(TT)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === dT ? yT.call(TT, NT) : yT ? yT.value = NT : wT.set(TT, NT), NT
+     function Op() {
+       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zp;
+       (0, Tp.u)(Zp.f.PointerLock, Zp.h.Releasing, 0, 0, 0), pp()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   41528: (TT, wT, NT) => {
+   43356: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L6)

```diff
-       e: () => lT
+       e: () => ap,
+       h: () => Dp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L442` → after: `L9-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L9-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L9-L77) · [Before (L8-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L442)

```diff
-     var dT = NT(41319),
-       yT = NT(41323),
-       rT = NT(41278),
-       xT = NT(41537),
-       YT = NT(41571),
-       GT = NT(41502),
-       oT = NT(41408);
-     let VT = (() => {
-       var TT;
-       let wT, NT, xT, YT, VT, hT, mT, WT, BT, FT, RT, ST = [],
-         AT = [],
-         DT = [],
-         MT = [],
-         uT = [],
-         fT = [],
-         kT = [],
- ... (419 more removed lines; see GitHub link above)
+     var Zp = gp(4406),
+       Tp = gp(1521),
+       zp = gp(41077),
+       Op = gp(1620);
+ 
+     function Dp(pp) {
+       return `AchievementDifficulty-${pp}`
+     }
+ 
+     function ap(pp) {
+       let {
+         difficulty: op,
+         labelShown: gp = !0
+       } = pp;
+       const {
+         t: ap
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L444-L458` → after: `L79-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L79-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L79-L210) · [Before (L444-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L444-L458)

```diff
-           },
-           metadata: oT
-         }, WT, FT), oT && Object.defineProperty(TT, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: oT
-         })
-       })(), TT
-     })();
-     var RT;
-     ! function(TT) {
-       TT[TT.MoveRelative = 0] = "MoveRelative", TT[TT.RotateRelative = 1] = "RotateRelative", TT[TT.MoveScene = 2] = "MoveScene"
-     }(RT || (RT = {}));
-     let ST = (() => {
+           })
+         }), (0, Op.jsx)("span", {
+           className: "AchievementProgressLabel",
+           children: Bp
+         })]
+       })
+     }
+   },
+   43396: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Bp
+     });
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(1521),
+       Op = gp(1875),
+ ... (116 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L460-L678` → after: `L212-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L212-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L212-L219) · [Before (L460-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L460-L678)

```diff
-       let wT, NT, xT, YT, GT, oT, VT, hT, mT, WT = FT,
-         BT = [];
-       return TT = class extends WT {
-         constructor() {
-           super(...arguments), this.camera = (0, dT.k)(this, BT), this._moveRelative = rT.p.Zero(), this._rotateRelative = rT.p.Zero(), this._moveScene = rT.p.Zero(), this._wheelXAction = RT.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = RT.MoveRelative, thi … [truncated]
-         }
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
-         }
-         set wheelXMoveRelative(TT) {
-           null === TT && this._wheelXAction !== RT.MoveRelative || (this._wheelXAction = RT.MoveRelative, this._wheelXActionCoordinate = TT)
-         }
-         get wheelXMoveRelative() {
-           return this._wheelXAction !== RT.MoveRelative ? null : this._wheelXActionCoordinate
-         }
-         set wheelYMoveRelative(TT) {
- ... (203 more removed lines; see GitHub link above)
+       return null !== (gp = pp.tiers.find((pp => pp.key === op))) && void 0 !== gp ? gp : pp.face
+     }
+ 
+     function Cp(pp, op) {
+       return pp.tiers.filter((pp => pp !== op))
+     }
+ 
+     function ip(pp, op) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L680-L787` → after: `L221-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L221-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L221-L246) · [Before (L680-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L680-L787)

```diff
-       let wT, NT, xT = [],
-         YT = [],
-         GT = [],
-         VT = [];
-       return TT = class {
-         constructor() {
-           let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           this.allowMouse = TT, this.touchAngularSensibility = (0, dT.k)(this, xT, 2e5), this.touchMoveSensibility = ((0, dT.k)(this, YT), (0, dT.k)(this, GT, 250)), this.singleFingerRotate = ((0, dT.k)(this, VT), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
-         }
-         attachControl(TT) {
-           TT = oT.e.BackCompatCameraNoPreventDefault(arguments);
-           let wT = null;
-           if (void 0 === this._pointerInput && (this._onLostFocus = () => {
-               this._offsetX = null, this._offsetY = null
-             }, this._pointerInput = NT => {
-               const dT = NT.event,
- ... (92 more removed lines; see GitHub link above)
+       return null !== (gp = pp.find((pp => jp(pp, op)))) && void 0 !== gp ? gp : null
+     }
+ 
+     function Up(pp) {
+       var op, gp;
+       let Zp = null;
+       for (const Op of pp) {
+         var Tp;
+         const {
+           next: pp
+         } = Op;
+         if (!pp || !(0, zp.w)(pp)) continue;
+         const op = null === (Tp = Zp) || void 0 === Tp ? void 0 : Tp.next;
+         (!op || (0, zp.g)(pp, op) < 0) && (Zp = Op)
+       }
+       return null !== (op = null === (gp = Zp) || void 0 === gp ? void 0 : gp.key) && void 0 !== op ? op : null
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L804-L1033` → after: `L249-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L249-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L249-L270) · [Before (L804-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L804-L1033)

```diff
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
-       }
-       addMouseWheel() {
-         return this._mouseWheelInput || (this._mouseWheelInput = new ST, this.add(this._mouseWheelInput)), this
-       }
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
-       }
-       addTouch() {
-         return this.add(new AT), this
-       }
-       clear() {
-         super.clear(), this._mouseInput = null
-       }
-     }(DT = kT.prototype).addDeviceOrientation ?? (DT.addDeviceOrientation = (0, fT.k)("FreeCameraInputsManager", "addDeviceOrientation")), (MT = kT.prototype).addVirtualJoystick ?? (MT.addVirtualJoystick = (0, fT.k)("FreeCameraInputsManager", "addVirtualJoystick")), (uT = kT.prot … [truncated]
- ... (214 more removed lines; see GitHub link above)
+       if (Bp) return Bp.key;
+       const Ip = null === (gp = op[0]) || void 0 === gp ? void 0 : gp.face.scope,
+         lp = void 0 !== Ip && pp.scopes.includes(Ip) ? Up(op) : null;
+       if (null !== lp) return lp;
+       const bp = null !== (Zp = null !== (Tp = null !== (Op = op.find((pp => {
+         let {
+           next: op
+         } = pp;
+         return null !== op && (0, zp.w)(op)
+       }))) && void 0 !== Op ? Op : op.find((pp => {
+         let {
+           next: op
+         } = pp;
+         return null !== op && !op.hidden
+       }))) && void 0 !== Tp ? Tp : op.find((pp => {
+         let {
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1035` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L272) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1035)

```diff
-   41745: (TT, wT, NT) => {
+   43322: (pp, op, gp) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1038` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L275-L276) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1038)

```diff
-       g: () => XT
+       f: () => Bp,
+       j: () => jp
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1040-L1351` → after: `L278-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L278-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L278-L309) · [Before (L1040-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1040-L1351)

```diff
-     var dT = NT(41349),
-       yT = NT(41460),
-       rT = NT(41708),
-       xT = NT(41750),
-       YT = NT(41597),
-       GT = NT(41341),
-       oT = NT(41400),
-       VT = NT(41278),
-       hT = NT(41663),
-       mT = NT(41657),
-       WT = NT(41643),
-       BT = NT(41635),
-       FT = NT(41673);
-     const RT = {
-       effect: null,
-       subMesh: null
- ... (296 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(43290);
+ 
+     function zp(pp) {
+       let {
+         achRarities: op
+       } = pp;
+       return new Map(Object.entries(op).map((pp => {
+         let [op, {
+           achPercent: gp,
+           achTier: Zp
+         }] = pp;
+         return [op, {
+           percent: gp,
+           tier: Zp
+         }]
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1353-L1360` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L311-L312) · [Before (L1353-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1353-L1360)

```diff
-       getActiveTextures() {
-         const TT = super.getActiveTextures();
-         for (const wT in this._textures) TT.push(this._textures[wT]);
-         for (const wT in this._textureArrays) {
-           const NT = this._textureArrays[wT];
-           for (let wT = 0; wT < NT.length; wT++) TT.push(NT[wT])
-         }
-         return TT
+       get() {
+         return this.rarities
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1362-L1372` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L314-L316) · [Before (L1362-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1362-L1372)

```diff
-       hasTexture(TT) {
-         if (super.hasTexture(TT)) return !0;
-         for (const NT in this._textures)
-           if (this._textures[NT] === TT) return !0;
-         const wT = TT.getInternalTexture();
-         for (const NT in this._internalTextures)
-           if (this._internalTextures[NT] === wT) return !0;
-         for (const NT in this._textureArrays) {
-           const wT = this._textureArrays[NT];
-           for (let NT = 0; NT < wT.length; NT++)
-             if (wT[NT] === TT) return !0
+       subscribe(pp) {
+         return this.listeners.add(pp), () => {
+           this.listeners.delete(pp)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1376-L1416` → after: `L319-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L319-L327) · [Before (L1376-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1376-L1416)

```diff
-       clone(TT) {
-         const wT = GT.b.Clone((() => new ST(TT, this.dTT(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
-         wT.name = TT, wT.id = TT, "object" === typeof wT._shaderPath && (wT._shaderPath = {
-           ...wT._shaderPath
-         }), this._options = {
-           ...this._options
-         };
-         const NT = Object.keys(this._options);
-         for (const dT of NT) {
-           const TT = this._options[dT];
-           Array.isArray(TT) && (this._options[dT] = TT.slice(0))
-         }
-         this.stencil.copyTo(wT.stencil);
-         for (const dT in this._textures) wT.setTexture(dT, this._textures[dT]);
-         for (const dT in this._internalTextures) wT.setInternalTexture(dT, this._internalTextures[dT]);
-         for (const dT in this._textureArrays) wT.setTextureArray(dT, this._textureArrays[dT]);
- ... (25 more removed lines; see GitHub link above)
+       load() {
+         const pp = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && pp - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = pp, this.fetchRarities().then((pp => {
+           this.mocked || this.set(zp(pp))
+         }), (pp => {
+           console.error("Failed to load achievement rarities", pp)
+         })).finally((() => {
+           this.fetching = !1
+         })))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1418-L1428` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L329-L330) · [Before (L1418-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1418-L1428)

```diff
-       dispose(TT, wT, NT) {
-         if (wT) {
-           let TT;
-           for (TT in this._textures) this._textures[TT].dispose();
-           for (TT in this._internalTextures) this._internalTextures[TT].dispose();
-           for (TT in this._textureArrays) {
-             const wT = this._textureArrays[TT];
-             for (let TT = 0; TT < wT.length; TT++) wT[TT].dispose()
-           }
-         }
-         this._textures = {}, this._internalTextures = {}, super.dispose(TT, wT, NT)
+       setMock(pp) {
+         this.mocked = !0, this.set(zp(pp))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1430-L1474` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L332-L334) · [Before (L1430-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1430-L1474)

```diff
-       serialize() {
-         const TT = GT.b.Serialize(this);
-         let wT;
-         for (wT in TT.customType = "BABYLON.ShaderMaterial", TT.uniqueId = this.uniqueId, TT.options = this._options, TT.shaderPath = this._shaderPath, TT.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, TT.stencil = this.stencil.serialize(), TT.textures = {}, this._texture … [truncated]
-         for (wT in TT.textureArrays = {}, this._textureArrays) {
-           TT.textureArrays[wT] = [];
-           const NT = this._textureArrays[wT];
-           for (let dT = 0; dT < NT.length; dT++) TT.textureArrays[wT].push(NT[dT].serialize())
-         }
-         for (wT in TT.ints = {}, this._ints) TT.ints[wT] = this._ints[wT];
-         for (wT in TT.uints = {}, this._uints) TT.uints[wT] = this._uints[wT];
-         for (wT in TT.floats = {}, this._floats) TT.floats[wT] = this._floats[wT];
-         for (wT in TT.floatsArrays = {}, this._floatsArrays) TT.floatsArrays[wT] = this._floatsArrays[wT];
-         for (wT in TT.colors3 = {}, this._colors3) {
-           const NT = this._colors3[wT];
-           TT.colors3[wT] = [NT.r, NT.g, NT.b]
- ... (29 more removed lines; see GitHub link above)
+       set(pp) {
+         this.rarities = pp;
+         for (const op of this.listeners) op()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1477-L1522` → after: `L344-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L344-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L344-L386) · [Before (L1477-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1477-L1522)

```diff
-     ST.SnippetUrl = "https://snippet.babylonjs.com";
-     var AT, DT, MT = NT(41188);
-     class uT extends rT.e {
-       _isShaderMaterial(TT) {
-         return !!TT && "ShaderMaterial" === TT.getClassName()
-       }
-       constructor(TT) {
-         let wT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           rT = arguments.length > 5 ? arguments[5] : void 0,
-           xT = arguments.length > 6 ? arguments[6] : void 0,
-           YT = arguments.length > 7 ? arguments[7] : void 0;
-         super(TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, wT, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = rT, this.useVertexAlpha = xT, this.color = new  … [truncated]
-         const GT = {
-           attributes: [yT.j.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
- ... (30 more removed lines; see GitHub link above)
+     const bp = (0, Zp.createContext)(null);
+ 
+     function jp() {
+       const pp = (0, Zp.useContext)(bp),
+         {
+           gameState: op
+         } = (0, ap.m)(["gameState"]),
+         {
+           hasRecord: gp
+         } = Bp();
+       return null !== pp && void 0 !== pp ? pp : "inGame" === op && gp
+     }
+   },
+   43374: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => lp,
+ ... (27 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1524-L1536` → after: `L388-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L388-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L388-L409) · [Before (L1524-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1524-L1536)

```diff
-       set checkCollisions(TT) {}
-       _bind(TT, wT) {
-         if (!this._geometry) return this;
-         const NT = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
-         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(wT, NT) : this._geometry._bind(wT, NT, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
-           const {
-             r: TT,
-             g: wT,
-             b: NT
-           } = this.color;
-           this._color4.set(TT, wT, NT, this.alpha), this.material.setColor4("color", this._color4)
-         }
-         return this
+     }
+ 
+     function bp(pp) {
+       let {
+         retiresAt: op
+       } = pp;
+       return void 0 === op ? null : Date.parse(op)
+     }
+ 
+     function jp(pp) {
+       return pp.hidesCountdown ? null : bp(pp)
+     }
+ 
+     function qp(pp, op) {
+       return (0, Tp.mb)(pp, op) ? null : jp(pp)
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1538-L1541` → after: `L411-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L411-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L411-L519) · [Before (L1538-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1538-L1541)

```diff
-       _draw(TT, wT, NT) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
-         const dT = this.dTT().bS();
-         return this._unIndexed ? dT.drawArraysType(YT.e.LineListDrawMode, TT.verticesStart, TT.verticesCount, NT) : dT.drawElementsType(YT.e.LineListDrawMode, TT.indexStart, TT.indexCount, NT), this
+       return gp
+     }
+ 
+     function ip(pp) {
+       const op = Object.values(pp.achievements).map((pp => {
+         var op;
+         return null !== (op = jp(pp)) && void 0 !== op ? op : Number.NaN
+       }));
+       return op.length > 0 && !Number.isNaN(op[0]) && op.every((pp => pp === op[0])) ? op[0] : null
+     }
+ 
+     function Up(pp) {
+       if (void 0 === pp.retiresAt) return null;
+       const op = void 0 === pp.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(pp.addedAt);
+       return Math.max(op, Date.parse(pp.retiresAt) - Ip)
+     }
+ ... (93 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1543-L1545` → after: `L521-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L521-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L521-L563) · [Before (L1543-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1543-L1545)

```diff
-       dispose(TT) {
-         let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || wT) && this.material?.dispose(!1, !1, !0), super.dispose(TT)
+       return op
+     }
+ 
+     function bp(pp, op) {
+       var gp;
+       const Zp = null === (gp = op.progress) || void 0 === gp ? void 0 : gp.counter;
+       return pp.scope === Tp.kb && void 0 !== Zp && Tp.E.includes(Zp)
+     }
+ 
+     function jp(pp, op, gp) {
+       var Dp, ap, Bp, Ip;
+       const jp = op.achievements[gp],
+         qp = (0, zp.h)(op.scope, gp),
+         Cp = Object.hasOwn(pp.unlocks, qp) ? pp.unlocks[qp] : null,
+         ip = null !== Cp && !Object.hasOwn(pp.claims, qp),
+         Up = null !== (Dp = null === (ap = jp.progress) || void 0 === ap ? void 0 : ap.target) && void 0 !== Dp ? Dp : 0,
+ ... (27 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1547-L1552` → after: `L565-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L565-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L565-L589) · [Before (L1547-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1547-L1552)

```diff
-       clone(TT) {
-         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           NT = arguments.length > 2 ? arguments[2] : void 0;
-         if (wT && void 0 === wT._addToSceneRootNodes) {
-           const NT = wT;
-           return NT.source = this, new uT(TT, this.dTT(), NT.parent, NT.source, NT.doNotCloneChildren)
+     }
+ 
+     function qp(pp, op, gp) {
+       var Tp, zp;
+       const Bp = (0, Zp.i)();
+       for (const Zp of op.achUnlocked) Bp[Zp] = 0;
+       return {
+         hasRecord: !0,
+         releasedScopes: gp,
+         shown: (0, Dp.c)(Op.f, gp).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: Bp,
+         claims: Bp,
+         counters: (0, Zp.i)(),
+         xp: null !== (Tp = pp.achXp) && void 0 !== Tp ? Tp : 0,
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1556-L1560` → after: `L592-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L592-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L592-L602) · [Before (L1556-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1556-L1560)

```diff
-       createInstance(TT) {
-         const wT = new fT(TT, this);
-         if (this.nyT) {
-           wT.nyT = {};
-           for (const TT in this.nyT) wT.nyT[TT] = this.nyT[TT]
+     }
+ 
+     function Cp(pp, op) {
+       var gp, Tp, zp;
+       return null !== (gp = (0, Zp.b)(null !== (Tp = null === (zp = pp.otherPlayer) || void 0 === zp ? void 0 : zp.secrets) && void 0 !== Tp ? Tp : {}, op)) && void 0 !== gp ? gp : 0
+     }
+ 
+     function ip(pp) {
+       const op = new Map;
+       for (const {
+           definition: Zp
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1562-L1569` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L604-L606) · [Before (L1562-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1562-L1569)

```diff
-         return wT
-       }
-       serialize(TT) {
-         super.serialize(TT), TT.color = this.color.xdT(), TT.alpha = this.alpha
-       }
-       static Parse(TT, wT) {
-         const NT = new uT(TT.name, wT);
-         return NT.color = dT.d.FromArray(TT.color), NT.alpha = TT.alpha, NT
+         of pp) {
+         var gp;
+         if (Zp.hint) op.set(Zp.hint, (null !== (gp = op.get(Zp.hint)) && void 0 !== gp ? gp : 0) + 1)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1572-L1578` → after: `L610-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L610-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L610-L650) · [Before (L1572-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1572-L1578)

```diff
-     uT.ForceGLSL = !1;
-     class fT extends xT.e {
-       constructor(TT, wT) {
-         super(TT, wT), this.intersectionThreshold = wT.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
+ 
+     function Up(pp, op) {
+       const gp = (0, zp.o)(op),
+         Zp = gp && pp.shown.getAchievementSet(gp.scope);
+       return Zp && Object.hasOwn(Zp.achievements, gp.name) ? jp(pp, Zp, gp.name) : null
+     }
+ 
+     function rp(pp, op) {
+       return (0, Bp.h)(op) || Object.hasOwn(pp.unlocks, op)
+     }
+ 
+     function dp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Object.keys(op.achievements).map((gp => jp(pp, op, gp))).filter((op => rp(pp, op.key) && (!(0, Tp.mb)(op.definition, gp) || null !== op.unlockedAt)))
+     }
+ 
+ ... (25 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1583-L1586` → after: `L654-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L654-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/314.js#L654-L699) · [Before (L1583-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/314.js#L1583-L1586)

```diff
-     function XT() {
-       kT || (kT = !0, rT.e._LinesMeshParser = (TT, wT) => uT.Parse(TT, wT))
-     }(AT = uT.prototype).enableEdgesRendering ?? (AT.enableEdgesRendering = (0, MT.k)("LinesMesh", "enableEdgesRendering")), (DT = fT.prototype).enableEdgesRendering ?? (DT.enableEdgesRendering = (0, MT.k)("InstancedLinesMesh", "enableEdgesRendering"))
-   }
+     function vp(pp) {
+       return null === pp.progress ? 0 : pp.progress.value / pp.progress.target
+     }
+ 
+     function Sp(pp) {
+       return null === pp.unlockedAt && !pp.hidden && !(0, Tp.mb)(pp.definition) && null !== pp.progress && pp.progress.value > 0
+     }
+ 
+     function Rp(pp, op) {
+       return vp(op) - vp(pp) || pp.xp - op.xp
+     }
+     const Fp = [
+       [10, "X"],
+       [9, "IX"],
+       [5, "V"],
+       [4, "IV"],
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L6)

```diff
-   41760: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       default: () => zN
+   41894: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Bp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L8-L26` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L9) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L26)

```diff
-     var dT = NT(78),
-       yT = NT(1318),
-       rT = NT.n(yT);
-     const xT = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       YT = 3e3;
- 
-     function GT(TT) {
-       return TT.down && TT.inPlay && !TT.bound
-     }
- 
-     function oT(TT, wT) {
-       let NT = 0,
-         dT = TT.length;
-       for (; NT < dT;) {
-         const yT = NT + dT >> 1;
-         TT[yT].atMs <= wT ? NT = yT + 1 : dT = yT
- ... (3 more removed lines; see GitHub link above)
+     var Zp = gp(6937);
+     const Tp = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L29-L37` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L12-L18) · [Before (L29-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L29-L37)

```diff
-       let {
-         code: wT,
-         unbound: NT
-       } = TT;
-       return `${wT}:${NT}`
-     }
- 
-     function hT(TT, wT) {
-       return wT[1] - TT[1] || (TT[0] < wT[0] ? -1 : 1)
+       return new Promise(((op, gp) => {
+         pp.onsuccess = () => {
+           op(pp.result)
+         }, pp.onerror = () => {
+           gp(pp.error)
+         }
+       }))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L75-L79` → after: `L22-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L22-L31) · [Before (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L75-L79)

```diff
-       var wT;
-       const NT = mT[TT];
-       if (void 0 !== NT) return NT;
-       const dT = null !== (wT = /^(?:Key|Digit)(.)$/.exec(TT)) && void 0 !== wT ? wT : /^Numpad(.+)$/.exec(TT);
-       return null !== dT ? TT.startsWith("Numpad") ? `Num ${dT[1]}` : dT[1] : TT
+       return new Promise(((op, gp) => {
+         pp.oncomplete = () => {
+           op()
+         }, pp.onerror = () => {
+           gp(pp.error)
+         }, pp.onabort = () => {
+           var op;
+           gp(null !== (op = pp.error) && void 0 !== op ? op : new Error("IndexedDB transaction aborted"))
+         }
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L87-L91` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L35) · [Before (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L87-L91)

```diff
-       const wT = Math.max(0, Math.floor(TT / 1e3)),
-         NT = Math.floor(wT / 3600),
-         dT = Math.floor(wT % 3600 / 60),
-         yT = String(wT % 60).padStart(2, "0");
-       return NT > 0 ? `${NT}:${String(dT).padStart(2,"0")}:${yT}` : `${dT}:${yT}`
+       return IDBKeyRange.bound([pp], [pp, []])
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L95` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L39) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L95)

```diff
-       return getComputedStyle(TT).getPropertyValue(wT).trim()
+       return IDBKeyRange.bound([pp, op], [pp, op, []])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L97-L105` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L41-L43) · [Before (L97-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L97-L105)

```diff
- 
-     function MT(TT, wT) {
-       switch (TT.kind) {
-         case "note":
-           return TT.label;
-         case "hidden":
-           return wT.tabHidden;
-         default:
-           return wT[TT.kind]
+     class Bp {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L107-L371` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L45-L46) · [Before (L107-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L107-L371)

```diff
-     }
- 
-     function uT(TT) {
-       let {
-         draw: wT,
-         className: NT
-       } = TT;
-       const yT = (0, dT.useRef)(null);
-       return (0, dT.useEffect)((() => {
-         const TT = yT.current,
-           NT = TT.getContext("2d");
-         if (null === wT || null === NT) return;
-         const {
-           clientWidth: dT,
-           clientHeight: rT
-         } = TT, xT = window.devicePixelRatio;
- ... (249 more removed lines; see GitHub link above)
+       get working() {
+         return !this.failed
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L373-L393` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L48-L52) · [Before (L373-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L373-L393)

```diff
-       return NT
-     }
-     class jT {
-       constructor(TT) {
-         this.Am = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Am = KT(TT), this.positionStarts = [];
-         let wT = 0;
-         for (const NT of this.Am) this.positionStarts.push(wT), wT += NT.endMs - NT.startMs;
-         this.durationMs = wT
-       }
-       get startMs() {
-         var TT, wT;
-         return null !== (TT = null === (wT = this.Am[0]) || void 0 === wT ? void 0 : wT.startMs) && void 0 !== TT ? TT : 0
-       }
-       get endMs() {
-         var TT, wT;
-         return null !== (TT = null === (wT = this.Am.at(-1)) || void 0 === wT ? void 0 : wT.endMs) && void 0 !== TT ? TT : 0
- ... (5 more removed lines; see GitHub link above)
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L397-L401` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L55-L58) · [Before (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L397-L401)

```diff
-       toTime(TT) {
-         const wT = Math.max(0, Math.min(this.durationMs, TT));
-         for (let NT = this.Am.length - 1; NT >= 0; NT--)
-           if (wT >= this.positionStarts[NT]) return this.Am[NT].startMs + (wT - this.positionStarts[NT]);
-         return this.startMs
+       putRecording(pp) {
+         this.write(["recordings"], (op => {
+           op.objectStore("recordings").put(pp)
+         }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L403-L404` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L60-L67) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L403-L404)

```diff
-       contains(TT) {
-         return this.Am.some((wT => TT >= wT.startMs && TT < wT.endMs))
+       putVideoSequence(pp, op, gp) {
+         this.write(["recordings", "videoSequences"], (Zp => {
+           Zp.objectStore("recordings").put(pp), Zp.objectStore("videoSequences").put({
+             recordingId: pp.recordingId,
+             segmentId: op,
+             sequence: gp
+           })
+         }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L406-L411` → after: `L69-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L69-L74) · [Before (L406-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L406-L411)

```diff
-       nextPlayableTime(TT) {
-         for (const wT of this.Am) {
-           if (TT < wT.startMs) return wT.startMs;
-           if (TT < wT.endMs) return TT
-         }
-         return null
+       appendVideo(pp, op) {
+         this.write(["videoHeaders", "videoChunks"], (gp => {
+           gp.objectStore("videoHeaders").put(pp);
+           const Zp = gp.objectStore("videoChunks");
+           for (const pp of op) Zp.put(pp)
+         }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L413-L432` → after: `L76-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L76-L85) · [Before (L413-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L413-L432)

```diff
-     }
- 
-     function PT(TT) {
-       return [...TT].sort(((TT, wT) => TT.startMs - wT.startMs))
-     }
- 
-     function qT(TT, wT) {
-       let NT = 1 / 0,
-         dT = -1 / 0;
-       const yT = TT => {
-         NT = Math.min(NT, TT), dT = Math.max(dT, TT)
-       };
-       for (const rT of [...TT.videoSegments, ...TT.telemetryChunks]) yT(rT.startMs), yT(rT.endMs);
-       for (const rT of TT.domEvents) yT(wT.toEpoch(rT.timestamp));
-       return NT < dT ? {
-         startMs: NT,
- ... (4 more removed lines; see GitHub link above)
+       putVideoProgress(pp, op) {
+         this.write(["videoProgress", "videoChunks"], (gp => {
+           if (gp.objectStore("videoProgress").put(pp), op > 0) {
+             const {
+               recordingId: Zp,
+               segmentId: Tp
+             } = pp;
+             gp.objectStore("videoChunks").delete(IDBKeyRange.bound([Zp, Tp, 0], [Zp, Tp, op], !1, !0))
+           }
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L434-L437` → after: `L87-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L87-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L87-L100) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L434-L437)

```diff
-     }
-     class zT {
-       constructor(TT, wT) {
-         this.wallNowMs = wT, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = TT, this.anchorWallMs = wT()
+       removeVideoChunks(pp, op) {
+         this.write(["videoChunks"], (gp => {
+           gp.objectStore("videoChunks").delete(ap(pp, op))
+         }))
+       }
+       removeVideo(pp, op) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (gp => {
+           gp.objectStore("videoHeaders").delete([pp, op]), gp.objectStore("videoChunks").delete(ap(pp, op)), gp.objectStore("videoSequences").delete([pp, op]), gp.objectStore("videoProgress").delete([pp, op])
+         }))
+       }
+       putTelemetry(pp) {
+         this.write(["telemetry"], (op => {
+           op.objectStore("telemetry").put(pp)
+         }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L439-L440` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L102-L105) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L439-L440)

```diff
-       get playing() {
-         return this.playingState
+       removeTelemetry(pp, op) {
+         this.write(["telemetry"], (gp => {
+           gp.objectStore("telemetry").delete([pp, op])
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L442-L443` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L107-L110) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L442-L443)

```diff
-       get speed() {
-         return this.speedState
+       putDom(pp) {
+         this.write(["dom"], (op => {
+           op.objectStore("dom").put(pp)
+         }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L445-L446` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L112-L119) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L445-L446)

```diff
-       timeMs() {
-         return this.timeAtWall(this.wallNowMs())
+       queueDom(pp, op, gp) {
+         this.write(["recordings", "dom", "domTail"], (Zp => {
+           Zp.objectStore("recordings").put(pp), Zp.objectStore("dom").put(op), Zp.objectStore("domTail").delete(ap(op.recordingId, gp))
+         }), (Zp => {
+           console.warn(`Session replay couldn't journal page recording chunk ${op.sequence}; a closing tab may lose it.`, Zp), this.write(["recordings", "domTail"], (Zp => {
+             Zp.objectStore("recordings").put(pp), Zp.objectStore("domTail").delete(ap(op.recordingId, gp))
+           }))
+         }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L448-L449` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L121-L124) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L448-L449)

```diff
-       timeAtWall(TT) {
-         return this.playingState ? this.anchorTimeMs + (TT - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       putDomTail(pp) {
+         this.tailRecordings.add(pp.recordingId), this.write(["domTail"], (op => {
+           op.objectStore("domTail").put(pp)
+         }))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L451-L452` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L126-L129) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L451-L452)

```diff
-       play() {
-         this.reanchor(), this.playingState = !0
+       removeDomTail(pp, op) {
+         this.write(["domTail"], (gp => {
+           gp.objectStore("domTail").delete(ap(pp, op))
+         }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L454-L455` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L131-L134) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L454-L455)

```diff
-       pause() {
-         this.reanchor(), this.playingState = !1
+       removeDom(pp, op) {
+         this.write(["dom"], (gp => {
+           gp.objectStore("dom").delete([pp, op])
+         }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L457-L458` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L136-L139) · [Before (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L457-L458)

```diff
-       seek(TT) {
-         this.anchorTimeMs = TT, this.anchorWallMs = this.wallNowMs()
+       putTimeline(pp) {
+         this.write(["timeline"], (op => {
+           op.objectStore("timeline").put(pp)
+         }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L460-L461` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L141-L145) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L460-L461)

```diff
-       setSpeed(TT) {
-         this.reanchor(), this.speedState = TT
+       removeTimeline(pp, op) {
+         0 !== op.length && this.write(["timeline"], (gp => {
+           const Zp = gp.objectStore("timeline");
+           for (const Tp of op) Zp.delete([pp, Tp])
+         }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L463-L465` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L147-L149) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L463-L465)

```diff
-       reanchor() {
-         const TT = this.wallNowMs();
-         this.anchorTimeMs = this.timeAtWall(TT), this.anchorWallMs = TT
+       async listRecordings() {
+         const pp = await this.open();
+         return await zp(pp.transaction("recordings", "readonly").objectStore("recordings").getAll())
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L467-L478` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L151-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L151-L170) · [Before (L467-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L467-L478)

```diff
-     }
-     const sT = "bloxd-clock";
-     class aT {
-       constructor(TT) {
-         this.samples = void 0, this.samples = [];
-         for (const NT of TT) {
-           var wT;
-           const TT = NT.data;
-           NT.type === cT.b.Custom && (null === TT || void 0 === TT ? void 0 : TT.tag) === sT && "number" === typeof(null === (wT = TT.payload) || void 0 === wT ? void 0 : wT.epochMs) && this.samples.push({
-             domMs: NT.timestamp,
-             offsetMs: TT.payload.epochMs - NT.timestamp
-           })
+       async read(pp) {
+         const op = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           gp = Dp(pp.recordingId),
+           Zp = pp => zp(op.objectStore(pp).getAll(gp)),
+           [Tp, Op, ap, Bp, Ip, lp, bp, jp] = await Promise.all([Zp("videoHeaders"), Zp("videoChunks"), Zp("videoSequences"), Zp("videoProgress"), Zp("telemetry"), Zp("dom"), Zp("domTail"), Zp("timeline")]);
+         return {
+           recording: pp,
+           telemetry: Ip,
+           dom: lp,
+           domTails: bp,
+           timeline: jp,
+           video: Tp.map((pp => {
+             var op, gp, Zp;
+             return {
+               header: pp,
+               sequence: null !== (op = null === (gp = ap.find((op => op.segmentId === pp.segmentId))) || void 0 === gp ? void 0 : gp.sequence) && void 0 !== op ? op : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L482-L483` → after: `L173-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L173-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L173-L208) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L482-L483)

```diff
-       toEpoch(TT) {
-         return TT + this.offsetAtDom(TT)
+       async deleteRecording(pp) {
+         const op = (await this.open()).transaction([...Tp], "readwrite");
+         op.objectStore("recordings").delete(pp);
+         for (const gp of Tp.slice(1)) op.objectStore(gp).delete(Dp(pp));
+         await Op(op)
+       }
+       async forgetSent(pp, op) {
+         const gp = (await this.open()).transaction([...Tp], "readwrite"),
+           {
+             recordingId: Zp
+           } = pp;
+         gp.objectStore("recordings").put(pp);
+         for (const Tp of op.videoSegmentIds) gp.objectStore("videoHeaders").delete([Zp, Tp]), gp.objectStore("videoChunks").delete(ap(Zp, Tp)), gp.objectStore("videoSequences").delete([Zp, Tp]), gp.objectStore("videoProgress").delete([Zp, Tp]);
+         for (const Tp of op.telemetrySequences) gp.objectStore("telemetry").delete([Zp, Tp]);
+         for (const Tp of op.domSequences) gp.objectStore("dom").delete([Zp, Tp]);
+         for (const Tp of op.domTailChunks) gp.objectStore("domTail").delete(ap(Zp, Tp));
+ ... (20 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L485-L486` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L210-L211) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L485-L486)

```diff
-       toDom(TT) {
-         return TT - this.offsetAtDom(TT)
+       fail(pp) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", pp), this.dropTails())
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L488-L494` → after: `L213-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L213-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L213-L223) · [Before (L488-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L488-L494)

```diff
-       offsetAtDom(TT) {
-         var wT, NT;
-         let dT = 0,
-           yT = this.samples.length - 1;
-         for (; dT < yT;) {
-           const wT = Math.ceil((dT + yT) / 2);
-           this.samples[wT].domMs <= TT ? dT = wT : yT = wT - 1
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const pp = pp => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", pp)
+         };
+         try {
+           const op = this.db.transaction(["domTail"], "readwrite");
+           for (const pp of this.tailRecordings) op.objectStore("domTail").delete(Dp(pp));
+           Op(op).catch(pp)
+         } catch (op) {
+           pp(op)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L496` → after: `L225-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L225-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L225-L262) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L496)

```diff
-         return null !== (wT = null === (NT = this.samples[dT]) || void 0 === NT ? void 0 : NT.offsetMs) && void 0 !== wT ? wT : 0
+       }
+       open() {
+         return this.opening ??= new Promise(((pp, op) => {
+           const gp = indexedDB.open(Zp.g, 5);
+           gp.onupgradeneeded = pp => {
+             const op = gp.result;
+             pp.oldVersion < 1 && (op.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), op.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), op.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), op.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), op.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+ ... (22 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L499-L508` → after: `L265-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L265-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L265-L273) · [Before (L499-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L499-L508)

```diff
-     const pT = new Set([cT.e.MouseMove, cT.e.MouseInteraction, cT.e.Scroll, cT.e.Input, cT.e.TouchMove, cT.e.Drag]),
-       nT = "bloxd-active",
-       vT = "player_death",
-       JT = "error",
-       OT = {
-         $exception: "error",
-         [JT]: "error",
-         death: "death",
-         [vT]: "death"
-       };
+   },
+   41859: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => ap,
+       f: () => zp,
+       i: () => Dp
+     });
+     var Zp = gp(41849);
+     const Tp = new TextEncoder;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L510-L532` → after: `L275-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L275-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L275-L307) · [Before (L510-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L510-L532)

```diff
-     function CT(TT, wT, NT) {
-       return function(TT, wT) {
-         const NT = [];
-         for (const dT of TT) {
-           let TT = dT.startMs;
-           for (const yT of wT) yT.endMs <= TT || yT.startMs >= dT.endMs || (yT.startMs > TT && NT.push({
-             startMs: TT,
-             endMs: yT.startMs
-           }), TT = Math.max(TT, yT.endMs));
-           TT < dT.endMs && NT.push({
-             startMs: TT,
-             endMs: dT.endMs
-           })
-         }
-         return NT
-       }(function(TT) {
- ... (7 more removed lines; see GitHub link above)
+     function zp(pp, op) {
+       return new Blob([Tp.encode(`${JSON.stringify(pp)}\n`), op], {
+         type: "text/plain"
+       })
+     }
+     class Op {
+       constructor(pp, op) {
+         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = pp, this.relay = op, this.nowMs = gp, this.refused = !1, this.skipUntilMs = 0
+       }
+       async send(pp, op, gp, Tp, Op) {
+         if (this.goesDirect(op, gp)) return null;
+         const Dp = zp({
+             token: this.token,
+             contentType: gp,
+             target: pp
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L534-L535` → after: `L309-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L309-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L309-L322) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L534-L535)

```diff
-         return wT
-       }(TT), KT([...wT, ...NT])).filter((TT => TT.endMs - TT.startMs >= 1e3))
+         return "refused" === Bp.outcome ? (console.info(`Session replay's part joiner refused to relay (${Bp.reason}); uploading straight to storage.`), this.refused = !0, null) : Bp.status
+       }
+       beacon(pp, op, gp, Zp) {
+         if (this.goesDirect(op, gp)) return null;
+         const Tp = zp({
+           token: this.token,
+           contentType: gp,
+           target: pp
+         }, op);
+         return Zp.sendUploadBeacon(this.relay.url, Tp, Tp.size)
+       }
+       goesDirect(pp, op) {
+         return this.refused || this.nowMs() < this.skipUntilMs || pp.byteLength > this.relay.maxBytes || "video/mp4" === op
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L539-L540` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L326) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L539-L540)

```diff
-       var wT, NT, dT;
-       return TT.type === cT.b.IncrementalSnapshot ? pT.has(null !== (NT = null === (dT = TT.data) || void 0 === dT ? void 0 : dT.source) && void 0 !== NT ? NT : -1) : TT.type === cT.b.Custom && (null === (wT = TT.data) || void 0 === wT ? void 0 : wT.tag) === nT
+       return void 0 === (null === pp || void 0 === pp ? void 0 : pp.relay) ? null : new Op(pp.token, pp.relay)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L542-L560` → after: `L328-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L328-L334) · [Before (L542-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L542-L560)

```diff
-     const IT = {
-         [cT.h.MouseDown]: "mouse",
-         [cT.h.TouchStart]: "touch"
-       },
-       tT = {
-         [cT.h.MouseUp]: "mouse",
-         [cT.h.TouchEnd]: "touch",
-         [cT.h.TouchCancel]: "touch"
-       };
- 
-     function QT(TT) {
-       var wT, NT;
-       const dT = TT.data;
-       if (TT.type !== cT.b.IncrementalSnapshot || (null === dT || void 0 === dT ? void 0 : dT.source) !== cT.e.MouseInteraction) return null;
-       const yT = IT[null !== (wT = dT.type) && void 0 !== wT ? wT : -1],
-         rT = null !== yT && void 0 !== yT ? yT : tT[null !== (NT = dT.type) && void 0 !== NT ? NT : -1];
- ... (3 more removed lines; see GitHub link above)
+     class ap {
+       constructor() {
+         this.relays = new Map
+       }
+       for (pp) {
+         let op = this.relays.get(pp.recordingId);
+         return void 0 === op && (op = Dp(pp.partJoiner), this.relays.set(pp.recordingId, op)), op
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L565-L566` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L350) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L565-L566)

```diff
-       var wT;
-       return TT.type === cT.b.IncrementalSnapshot && (null === (wT = TT.data) || void 0 === wT ? void 0 : wT.source) === cT.e.Scroll
+       return 6e4 + Math.ceil(pp / 16384 * 1e3)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L570-L599` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L354-L361) · [Before (L570-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L570-L599)

```diff
-       const dT = [],
-         yT = {},
-         rT = (TT, wT) => {
-           const NT = yT[TT];
-           void 0 !== NT && (dT.push({
-             startMs: NT.sinceMs,
-             endMs: Math.min(wT, NT.sinceMs + 6e4)
-           }), delete yT[TT])
-         };
-       let xT = 0;
-       const YT = TT => {
-         for (; xT < NT.length && NT[xT].startMs <= TT; xT++) rT("mouse", NT[xT].startMs), rT("touch", NT[xT].startMs)
-       };
-       for (const GT of TT) {
-         const TT = wT.toEpoch(GT.timestamp);
-         YT(TT);
- ... (14 more removed lines; see GitHub link above)
+       const Tp = new FormData;
+       let zp = op.byteLength + Op;
+       for (const [Op, Dp] of Object.entries(pp.fields)) Tp.append(Op, Dp), zp += (0, Zp.g)(Op) + (0, Zp.g)(Dp);
+       return Tp.append("file", new Blob([op], {
+         type: gp
+       })), {
+         form: Tp,
+         byteLength: zp
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L601` → after: `L363-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L363-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L363-L370) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L601)

```diff
-       return YT(1 / 0), rT("mouse", 1 / 0), rT("touch", 1 / 0), dT.sort(((TT, wT) => TT.startMs - wT.startMs))
+     }
+ 
+     function Bp(pp, op, gp) {
+       return new zp.d(`Segment ${pp} failed with ${op}${null===gp?"":` (${gp})`}`, op, gp)
+     }
+ 
+     function Ip(pp) {
+       if (pp < 200 || pp > 299) throw Bp("POST", pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L605-L623` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L374) · [Before (L605-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L605-L623)

```diff
-       const NT = [];
-       for (const xT of TT)
-         if (xT.type === cT.b.Custom) {
-           var dT;
-           const TT = null === (dT = xT.data) || void 0 === dT ? void 0 : dT.tag,
-             yT = void 0 === TT ? void 0 : OT[TT];
-           void 0 !== yT && NT.push({
-             kind: yT,
-             atMs: wT.toEpoch(xT.timestamp)
-           })
-         } else if (xT.type === cT.b.Plugin) {
-         var yT, rT;
-         const TT = xT.data;
-         "rrweb/console@1" !== (null === TT || void 0 === TT ? void 0 : TT.plugin) || "error" !== (null === (yT = TT.payload) || void 0 === yT ? void 0 : yT.level) && "assert" !== (null === (rT = TT.payload) || void 0 === rT ? void 0 : rT.level) || NT.push({
-           kind: "error",
-           atMs: wT.toEpoch(xT.timestamp)
- ... (3 more removed lines; see GitHub link above)
+       if ((pp < 200 || pp > 299) && (!op || 412 !== pp)) throw Bp("PUT", pp, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L625-L657` → after: `L376-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L376-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L376-L383) · [Before (L625-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L625-L657)

```diff
-     const Nw = 3e6;
-     class dw {
-       constructor(TT, wT) {
-         let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Nw;
-         this.fetchUrls = TT, this.onUrls = wT, this.wallNowMs = NT, this.refreshableAfterMs = dT, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = NT()
-       }
-       get refreshing() {
-         return this.inFlight
-       }
-       request() {
-         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
-         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
-         const TT = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
-         TT > 0 ? this.timer = setTimeout((() => {
-           this.timer = null, this.request()
- ... (17 more removed lines; see GitHub link above)
+     async function bp(pp) {
+       var op, gp;
+       if (pp.ok) return null;
+       let Zp;
+       try {
+         Zp = await pp.text()
+       } catch (Tp) {
+         return console.warn("Session replay couldn't read storage's error answer", Tp), null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L661-L709` → after: `L388-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L388-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L388-L454) · [Before (L661-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L661-L709)

```diff
-       constructor(TT, wT) {
-         let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Nw;
-         this.source = TT, this.description = wT, this.wallNowMs = NT, this.refreshableAfterMs = dT, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
-       }
-       reset(TT) {
-         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
-         const wT = this.wallNowMs();
-         for (const NT of TT) this.entries.set(NT.sequence, {
-           urls: NT,
-           fetchedAtWallMs: wT
-         })
-       }
-       get(TT) {
-         const wT = this.getFresh(TT);
-         return null !== wT ? wT : null === this.source || this.unavailable.has(TT) || this.failedFetches > 0 ? "failed" : "pending"
- ... (33 more removed lines; see GitHub link above)
+       constructor(pp) {
+         var op;
+         let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this.segmentUploadUrl = pp, this.deadline = void 0, this.relay = void 0, this.deadline = gp.deadline, this.relay = null !== (op = gp.relay) && void 0 !== op ? op : null
+       }
+       requestPutUrl(pp) {
+         return this.presign(pp)
+       }
+       requestPostTargets(pp) {
+         return this.presign(pp)
+       }
+       async presign(pp) {
+         const op = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+ ... (51 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L713-L750` → after: `L458-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L458-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L458-L461) · [Before (L713-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L713-L750)

```diff
-       constructor(TT, wT, NT, dT) {
-         let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
-           xT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Nw;
-         this.load = wT, this.onLoaded = NT, this.onFailed = dT, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = xw([]), this.hidden = [], this.destroyed = !1, this.chunks = [...TT].sort(((TT, wT) => TT.startMs - wT.startMs)).map((TT => ({
-           chunk: TT,
-           status: "idle",
-           attempts: 0,
-           telemetry: null
-         }))), this.urls = new yw(yT, "telemetry URLs", rT, xT), this.urls.reset(ow(TT))
-       }
-       get telemetry() {
-         return this.merged
-       }
-       get hiddenRanges() {
-         return this.hidden
- ... (22 more removed lines; see GitHub link above)
+       async requestPutUrl(pp) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L753-L757` → after: `L464-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L464-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L464-L472) · [Before (L753-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L753-L757)

```diff
-       replaceUrls(TT) {
-         this.urls.reset(ow(TT));
-         for (const wT of this.chunks) {
-           const NT = TT.find((TT => TT.startMs === wT.chunk.startMs && TT.endMs === wT.chunk.endMs));
-           void 0 !== NT && (wT.chunk = NT, "failed" === wT.status && (wT.status = "idle"))
+       async requestPostTargets(pp) {
+         return {
+           targets: Array.from({
+             length: pp.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L760-L761` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L475-L476) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L760-L761)

```diff
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
+       put() {
+         return Promise.resolve()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L763-L775` → after: `L478-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L478-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L478-L512) · [Before (L763-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L763-L775)

```diff
-       getUrl(TT) {
-         var wT;
-         if (void 0 === TT.sequence) return null !== (wT = TT.url) && void 0 !== wT ? wT : null;
-         const NT = this.urls.get(TT.sequence);
-         return "string" === typeof NT ? null : NT.url
-       }
-       startLoad(TT, wT, NT) {
-         TT.status = "loading", TT.attempts++, this.loading++, NT(wT).then((wT => {
-           this.destroyed || (TT.status = "loaded", TT.telemetry = wT, this.merge(), this.onLoaded())
-         })).catch((wT => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${TT.chunk.startMs}-${TT.chunk.endMs}.`, wT), TT.status = TT.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
-           this.loading--
+       post() {
+         return Promise.resolve()
+       }
+     }
+   },
+   41820: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op
+     });
+     var Zp = gp(40553),
+       Tp = gp.n(Zp);
+ 
+     function zp() {
+       return Tp()('(()=>{var pp={14:(pp,op,gp)=>{function Zp(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Tp(pp){return pp instanceof Uint8Array&&(!Zp()||!Buffer.isBuffer(pp))}function zp(pp){return pp  … [truncated]
+     }
+     class Op {
+ ... (19 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L778-L792` → after: `L515-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L515-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L515-L561) · [Before (L778-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L778-L792)

```diff
-       merge() {
-         const TT = function(TT) {
-           const wT = [];
-           let NT = !1;
-           for (const dT of TT) {
-             const TT = wT.at(-1);
-             if (null === dT.telemetry) {
-               NT = !1;
-               continue
-             }
-             const yT = Yw(dT.telemetry, dT.chunk);
-             void 0 !== TT && NT && dT.chunk.startMs <= TT.endMs + 1e3 ? (TT.telemetry.push(yT), TT.endMs = dT.chunk.endMs) : (wT.push({
-               telemetry: [yT],
-               endMs: dT.chunk.endMs
-             }), NT = !0)
+       forgetWaiting() {
+         this.waiting.clear(), this.stopWatchdog()
+       }
+       close() {
+         this.fail(new Error("page recording packer closed"))
+       }
+       start() {
+         if (null !== this.failure) return null;
+         try {
+           this.worker = new zp
+         } catch (pp) {
+           return this.broke(`didn't start: ${String(pp)}`), null
+         }
+         return this.worker.onmessage = pp => {
+           const {
+             id: op,
+ ... (31 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L794-L814` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L563-L564) · [Before (L794-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L794-L814)

```diff
-           return wT.map((TT => ({
-             telemetry: Gw(xw(TT.telemetry), TT.endMs),
-             endMs: TT.endMs
-           })))
-         }(this.chunks);
-         this.merged = xw(TT.map((TT => TT.telemetry))), this.hidden = TT.flatMap((TT => function(TT, wT) {
-           const NT = [];
-           let dT = null;
-           for (const {
-               atMs: yT,
-               event: rT
-             }
-             of TT.events) "hidden" === rT && null === dT ? dT = yT : "visible" === rT && null !== dT && (NT.push({
-             startMs: dT,
-             endMs: yT
-           }), dT = null);
- ... (5 more removed lines; see GitHub link above)
+           of this.waiting.values()) gp(pp);
+         this.waiting.clear()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L820-L825` → after: `L605-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L605-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L605-L611) · [Before (L820-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L820-L825)

```diff
-         inputRecorded: TT.some((TT => TT.keys.length > 0)),
-         frames: TT.flatMap((TT => TT.frames)),
-         states: TT.flatMap((TT => TT.states)),
-         events: TT.flatMap((TT => TT.events)),
-         actions: TT.flatMap((TT => TT.actions)),
-         keys: TT.flatMap((TT => TT.keys))
+         segmentUploadUrl: `${zp.clientSideServerUrls.indexUrl}${Zp.m}`,
+         manifestUrl: `${zp.clientSideServerUrls.indexUrl}${Zp.i}`,
+         timeline: {
+           url: `${zp.clientSideServerUrls.indexUrl}${Tp.q}`,
+           maxEvents: Tp.g,
+           maxBodyBytes: Tp.c
+         }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L829-L838` → after: `L624-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L624-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L624-L670) · [Before (L829-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L829-L838)

```diff
-     function Yw(TT, wT) {
-       const {
-         actions: NT
-       } = TT;
-       return !TT.inputRecorded || NT.length > 0 && NT[0].atMs <= wT.startMs + 1 ? TT : {
-         ...TT,
-         actions: [{
-           atMs: wT.startMs,
-           bits: 0
-         }, ...NT]
+     function zp(pp) {
+       return (new TextEncoder).encode(pp).byteLength
+     }
+     const Op = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
+       }
+       async fetch(pp, op, gp, Tp, zp) {
+         if (this.inFlightBytes + gp > 49152) return await fetch(pp, op);
+         this.inFlightBytes += gp, this.countLabel(Tp, 1), null === zp || void 0 === zp || zp(!0);
+         const Op = () => {
+           this.inFlightBytes -= gp, this.countLabel(Tp, -1)
+         };
+         let Dp;
+         try {
+           Dp = await fetch(pp, {
+ ... (31 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L843-L844` → after: `L713-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L713-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L713-L717) · [Before (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L843-L844)

```diff
-       const NT = TT.actions.at(-1);
-       return void 0 === NT || 0 === NT.bits ? TT : {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tp;
+       const {
+         domSegments: Dp,
+         ...ap
+       } = pp.manifest, Bp = () => ({
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L846-L849` → after: `L719-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L719-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L719-L743) · [Before (L846-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L846-L849)

```diff
-         actions: [...TT.actions, {
-           atMs: wT,
-           bits: 0
-         }]
+         manifest: {
+           ...ap,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), Ip = (0, Zp.g)(JSON.stringify(Bp())), lp = [];
+       let bp = {
+           request: Bp(),
+           items: []
+         },
+         jp = Ip;
+       const qp = (pp, op) => {
+           var gp;
+           return "domSegments" === op ? null !== (gp = pp.manifest.domSegments) && void 0 !== gp ? gp : [] : "creatorGrants" === op ? pp.creatorGrants : pp.manifest[op]
+ ... (9 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L854` → after: `L749-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L749-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L749-L768) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L854)

```diff
-       return TT.flatMap((TT => {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tp;
+       return Dp(pp, function(pp) {
+         var op;
+         return [...pp.creatorGrants.map((pp => ({
+           list: "creatorGrants",
+           value: pp
+         }))), ...pp.manifest.games.map((pp => ({
+           list: "games",
+           value: pp
+         }))), ...pp.manifest.videoSegments.map((pp => ({
+           list: "videoSegments",
+           value: pp
+         }))), ...pp.manifest.telemetrySegments.map((pp => ({
+           list: "telemetrySegments",
+           value: pp
+         }))), ...(null !== (op = pp.manifest.domSegments) && void 0 !== op ? op : []).map((pp => ({
+ ... (4 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L856-L857` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L770) · [Before (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L856-L857)

```diff
-           sequence: wT,
-           url: NT
+           request: op
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L859-L862` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L772) · [Before (L859-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L859-L862)

```diff
-         return void 0 === wT || void 0 === NT ? [] : [{
-           sequence: wT,
-           url: NT
-         }]
+         return op
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L865-L1530` → after: `L775-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L775-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L775-L812) · [Before (L865-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L865-L1530)

```diff
- 
-     function Vw(TT, wT) {
-       return TT < wT.startMs ? wT.startMs - TT : TT > wT.endMs ? 2 * (TT - wT.endMs) : 0
-     }
-     class hw {
-       constructor(TT, wT, NT, dT) {
-         this.data = TT, this.domClock = wT, this.timeline = NT, this.options = dT, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new rw(TT.telemetryChunks, dT.loadTelemetryChunk, (() => … [truncated]
-           this.rebuild()
-         }), dT.onTelemetryFailed, dT.telemetryUrls), this.rebuild()
-       }
-       get markers() {
-         return this.markerList
-       }
-       get inactiveRanges() {
-         return this.inactiveRangeList
-       }
- ... (650 more removed lines; see GitHub link above)
+   },
+   41861: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Zp
+     });
+     class Zp extends Error {
+       constructor(pp, op) {
+         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(pp), this.status = op, this.storageCode = gp
+       }
+     }
+   },
+   41845: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Tp,
+       g: () => zp,
+ ... (22 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L1533-L2613` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/315.js#L815-L817) · [Before (L1533-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/315.js#L1533-L2613)

```diff
-       return Math.max(.4, .1 * TT)
-     }
- 
-     function VN(TT) {
-       return Math.max(.0625, Math.min(16, TT))
-     }
-     class hN {
-       constructor(TT, wT, NT, dT, yT, rT, xT) {
-         this.still = wT, this.clock = NT, this.frameDurationS = dT, this.wallNowMs = yT, this.onLoadFailed = xT, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new yN, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = xN(TT), this.segmentUrls = new TN(rT), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
- ... (1065 more removed lines; see GitHub link above)
+       return {
+         count: Math.ceil(pp.segmentDurationMs / pp.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * pp.bitrate / 8 * (pp.partDurationMs / 1e3)) + 32768
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (543 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L5)

```diff
-   41762: (TT, wT, NT) => {
+   41910: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L7-L10` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L6-L7) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L7-L10)

```diff
-       b: () => Lx,
-       e: () => Ex,
-       h: () => ix,
-       l: () => VG
+       c: () => rB,
+       e: () => xj
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L12-L32` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L9) · [Before (L12-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L12-L32)

```diff
-     var dT, yT = Object.defineProperty,
-       rT = (TT, wT, NT) => ((TT, wT, NT) => wT in TT ? yT(TT, wT, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: NT
-       }) : TT[wT] = NT)(TT, "symbol" !== typeof wT ? wT + "" : wT, NT),
-       xT = Object.defineProperty,
-       YT = (TT, wT, NT) => ((TT, wT, NT) => wT in TT ? xT(TT, wT, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: NT
-       }) : TT[wT] = NT)(TT, "symbol" !== typeof wT ? wT + "" : wT, NT),
-       GT = (TT => (TT[TT.Document = 0] = "Document", TT[TT.DocumentType = 1] = "DocumentType", TT[TT.Element = 2] = "Element", TT[TT.Text = 3] = "Text", TT[TT.CDATA = 4] = "CDATA", TT[TT.Comment = 5] = "Comment", TT))(GT || {});
-     const oT = {
- ... (5 more removed lines; see GitHub link above)
+     const Zp = "0.9.4",
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L34-L70` → after: `L11-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L11-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L11-L131) · [Before (L34-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L34-L70)

```diff
-         Node: ["contains", "getRootNode"],
-         ShadowRoot: ["getSelection"],
-         Element: [],
-         MutationObserver: ["constructor"]
-       },
-       hT = {},
-       mT = {};
- 
-     function WT(TT) {
-       if (hT[TT]) return hT[TT];
-       const wT = globalThis[TT],
-         NT = wT.prototype,
-         dT = TT in oT ? oT[TT] : void 0,
-         yT = Boolean(dT && dT.every((TT => {
-           var wT, dT;
-           return Boolean(null == (dT = null == (wT = Object.getOwnPropertyDescriptor(NT, TT)) ? void 0 : wT.get) ? void 0 : dT.toString().includes("[native code]"))
- ... (21 more removed lines; see GitHub link above)
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: Zp
+       };
+     var zp = Tp;
+     const Op = "$early_access_features",
+       Dp = "$active_feature_flags",
+       ap = "$feature_flag_details",
+       Bp = "$feature_flag_errors",
+       Ip = "$feature_flag_evaluated_at",
+       lp = "$feature_flag_request_id",
+       bp = "$minimal_flag_called_events",
+       jp = "$enabled_feature_flags",
+       qp = "$stored_group_properties",
+       Cp = "$stored_person_properties",
+ ... (105 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L72-L78` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L133-L134) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L72-L78)

```diff
-     function FT(TT, wT, NT) {
-       var dT, yT;
-       const rT = null == (dT = BT[TT]) ? void 0 : dT[NT];
-       if (rT) return rT.call(wT);
-       const xT = WT(TT),
-         YT = null == (yT = Object.getOwnPropertyDescriptor(xT, NT)) ? void 0 : yT.get;
-       return YT ? ((BT[TT] || (BT[TT] = {}))[NT] = YT, YT.call(wT)) : wT[NT]
+     function Cg(pp, op) {
+       return -1 !== pp.indexOf(op)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L80` → after: `L136-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L136-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L136-L141) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L80)

```diff
-     const RT = {};
+     const ig = function(pp) {
+         return pp.trim()
+       },
+       Ug = function(pp) {
+         return pp.replace(/^\$/, "")
+       };
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L82-L86` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L143-L161) · [Before (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L82-L86)

```diff
-     function ST(TT, wT, NT) {
-       const dT = `${TT}.${String(NT)}`;
-       if (RT[dT]) return RT[dT].bind(wT);
-       const yT = WT(TT)[NT];
-       return "function" !== typeof yT ? wT[NT] : (RT[dT] = yT, yT.bind(wT))
+     function rg(pp) {
+       var op;
+       const gp = [];
+       return null !== (op = JSON.stringify(pp, (function(pp, op) {
+         if ("bigint" == typeof op) return op.toString();
+         if ("function" != typeof op && "symbol" != typeof op) {
+           if (op instanceof Error) return {
+             name: op.name,
+             message: op.message,
+             stack: op.stack
+           };
+           if (op && "object" == typeof op) {
+             for (; gp.length > 0 && gp[gp.length - 1] !== this;) gp.pop();
+             if (gp.includes(op)) return "[Circular]";
+             gp.push(op)
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L88-L116` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L163-L167) · [Before (L88-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L88-L116)

```diff
-     let AT = Date.now;
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (AT = () => (new Date).getTime());
-     const DT = {
-       ownerDocument: function(TT) {
-         return FT("Node", TT, "ownerDocument")
-       },
-       childNodes: function(TT) {
-         return FT("Node", TT, "childNodes")
-       },
-       parentNode: function(TT) {
-         return FT("Node", TT, "parentNode")
-       },
-       parentElement: function(TT) {
-         return FT("Node", TT, "parentElement")
-       },
-       textContent: function(TT) {
- ... (13 more removed lines; see GitHub link above)
+     const dg = Object.prototype,
+       Vg = dg.hasOwnProperty,
+       vg = dg.toString,
+       Sg = Array.isArray || function(pp) {
+         return "[object Array]" === vg.call(pp)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L118-L157` → after: `L169-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L169-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L169-L175) · [Before (L118-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L118-L157)

```diff
-       contains: function(TT, wT) {
-         return ST("Node", TT, "contains")(wT)
-       },
-       getRootNode: function(TT) {
-         return ST("Node", TT, "getRootNode")()
-       },
-       host: function(TT) {
-         return TT && "host" in TT ? FT("ShadowRoot", TT, "host") : null
-       },
-       styleSheets: function(TT) {
-         return TT.styleSheets
-       },
-       shadowRoot: function(TT) {
-         return TT && "shadowRoot" in TT ? FT("Element", TT, "shadowRoot") : null
-       },
-       querySelector: function(TT, wT) {
- ... (24 more removed lines; see GitHub link above)
+       Rg = pp => "function" == typeof pp,
+       Fg = pp => pp === Object(pp) && !Sg(pp),
+       Ag = pp => {
+         if (Fg(pp)) {
+           for (const op in pp)
+             if (Vg.call(pp, op)) return !1;
+           return !0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L159-L160` → after: `L177-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L177-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L177-L188) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L159-L160)

```diff
-       }
-     };
+         return !1
+       },
+       yg = pp => void 0 === pp,
+       sg = pp => "[object String]" == vg.call(pp),
+       Jg = pp => sg(pp) && 0 === pp.trim().length,
+       Lg = pp => null === pp,
+       kg = pp => yg(pp) || Lg(pp),
+       Mg = pp => "[object Number]" == vg.call(pp) && pp == pp,
+       ng = pp => Mg(pp) && pp > 0,
+       Xg = pp => "[object Boolean]" === vg.call(pp),
+       mg = pp => Cg(jg, pp),
+       Wg = pp => Cg(qg, pp);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L163` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L191) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L163)

```diff
-       return TT.nodeType === TT.ELEMENT_NODE
+       return null === pp || "object" != typeof pp
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L166-L168` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L194-L195) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L166-L168)

```diff
-     function uT(TT) {
-       const wT = TT && "host" in TT && "mode" in TT && DT.host(TT) || null;
-       return Boolean(wT && "shadowRoot" in wT && DT.shadowRoot(wT) === TT)
+     function Gg(pp, op) {
+       return {}.toString.call(pp) === `[object ${op}]`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L172` → after: `L199-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L199-L208) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L172)

```diff
-       return "[object ShadowRoot]" === Object.prototype.toString.call(TT)
+       switch ({}.toString.call(pp)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return Hg(pp, Error)
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L177-L182` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L217) · [Before (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L177-L182)

```diff
-         const NT = TT.rules || TT.cssRules;
-         if (!NT) return null;
-         let dT = TT.href;
-         !dT && TT.ownerNode && (dT = TT.ownerNode.baseURI);
-         const yT = Array.from(NT, (TT => XT(TT, dT))).join("");
-         return (wT = yT).includes(" background-clip: text;") && !wT.includes(" -webkit-background-clip: text;") && (wT = wT.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), wT
+         return pp instanceof op
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L184` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L219) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L184)

```diff
-         return null
+         return !1
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L189-L214` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L226-L231) · [Before (L189-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L189-L214)

```diff
-     function XT(TT, wT) {
-       if (function(TT) {
-           return "styleSheet" in TT
-         }(TT)) {
-         let wT;
-         try {
-           wT = kT(TT.styleSheet) || function(TT) {
-             const {
-               cssText: wT
-             } = TT;
-             if (wT.split('"').length < 3) return wT;
-             const NT = ["@import", `url(${JSON.stringify(TT.href)})`];
-             return "" === TT.layerName ? NT.push("layer") : TT.layerName && NT.push(`layer(${TT.layerName})`), TT.supportsText && NT.push(`supports(${TT.supportsText})`), TT.media.length && NT.push(TT.media.mediaText), NT.join(" ") + ";"
-           }(TT)
-         } catch (NT) {
-           wT = TT.cssText
- ... (10 more removed lines; see GitHub link above)
+     function Qg(pp, op, gp, Zp, Tp, zp, Op) {
+       try {
+         var Dp = pp[zp](Op),
+           ap = Dp.value
+       } catch (pp) {
+         return void gp(pp)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L217-L219` → after: `L235-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L235-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L235-L251) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L217-L219)

```diff
-     class UT {
-       constructor() {
-         YT(this, "idNodeMap", new Map), YT(this, "nodeMetaMap", new WeakMap)
+ 
+     function Eg(pp) {
+       return function() {
+         var op = this,
+           gp = arguments;
+         return new Promise((function(Zp, Tp) {
+           var zp = pp.apply(op, gp);
+ 
+           function Op(pp) {
+             Qg(zp, Zp, Tp, Op, Dp, "next", pp)
+           }
+ 
+           function Dp(pp) {
+             Qg(zp, Zp, Tp, Op, Dp, "throw", pp)
+           }
+           Op(void 0)
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L221-L224` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L253-L279) · [Before (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L221-L224)

```diff
-       getId(TT) {
-         var wT;
-         if (!TT) return -1;
-         return (null == (wT = this.getMeta(TT)) ? void 0 : wT.id) ?? -1
+     }
+     const hg = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       tg = new Map,
+       eg = function(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!pp) return !1;
+         const gp = function(pp, op) {
+             let gp = "";
+             for (let Zp = 0; op.length > Zp; Zp++) {
+               const pp = op[Zp];
+               gp += pp.length + ":" + pp
+             }
+             return pp.length + ":" + pp + "|" + op.length + ":" + gp
+           }(pp, op),
+           Zp = tg.get(gp);
+         if (void 0 !== Zp) return Zp;
+ ... (11 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L226-L227` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L281-L283) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L226-L227)

```diff
-       YH(TT) {
-         return this.idNodeMap.get(TT) || null
+       _applyRefill(pp, op) {
+         const gp = Math.floor((op - pp.lastAccess) / this._refillInterval);
+         gp > 0 && (pp.tokens = Math.min(pp.tokens + gp * this._refillRate, this._bucketSize), pp.lastAccess = pp.lastAccess + gp * this._refillInterval)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L229-L230` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L285-L293) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L229-L230)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       consumeRateLimit(pp) {
+         var op;
+         const gp = Date.now(),
+           Zp = String(pp);
+         let Tp = this._buckets[Zp];
+         return Tp ? this._applyRefill(Tp, gp) : (Tp = {
+           tokens: this._bucketSize,
+           lastAccess: gp
+         }, this._buckets[Zp] = Tp), 0 === Tp.tokens || (Tp.tokens--, 0 === Tp.tokens && (null === (op = this._onBucketRateLimited) || void 0 === op || op.call(this, pp)), 0 === Tp.tokens)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L232-L233` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L295-L296) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L232-L233)

```diff
-       getMeta(TT) {
-         return this.nodeMetaMap.get(TT) || null
+       stop() {
+         this._buckets = {}
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L235-L237` → after: `L298-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L298-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L298-L484) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L235-L237)

```diff
-       removeNodeFromMap(TT) {
-         const wT = this.getId(TT);
-         this.idNodeMap.delete(wT), TT.childNodes && TT.childNodes.forEach((TT => this.removeNodeFromMap(TT)))
+     };
+     const Ng = "Mobile",
+       pZ = "Android",
+       oZ = "Tablet",
+       gZ = "Android Tablet",
+       ZZ = "iPad",
+       TZ = "Apple Watch",
+       zZ = "Safari",
+       OZ = "BlackBerry",
+       DZ = "Samsung Internet",
+       aZ = "Chrome",
+       BZ = "Chrome iOS",
+       IZ = "Internet Explorer",
+       lZ = "Internet Explorer Mobile",
+       bZ = "Opera",
+       jZ = "Microsoft Edge",
+ ... (171 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L239-L240` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L486-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L486-L495) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L239-L240)

```diff
-       has(TT) {
-         return this.idNodeMap.has(TT)
+       return op
+     }
+ 
+     function DT(pp, op) {
+       if (!op) return pp;
+       let gp = [];
+       try {
+         gp = Object.keys(op)
+       } catch (pp) {
+         gp = []
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L242-L243` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L497-L509) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L242-L243)

```diff
-       hasNode(TT) {
-         return this.nodeMetaMap.has(TT)
+       for (const Zp of gp) {
+         let gp;
+         try {
+           gp = op[Zp]
+         } catch (pp) {
+           gp = zT
+         }
+         Object.defineProperty(pp, Zp, {
+           value: gp,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L245-L247` → after: `L511-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L511-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L511-L530) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L245-L247)

```diff
-       add(TT, wT) {
-         const NT = wT.id;
-         this.idNodeMap.set(NT, TT), this.nodeMetaMap.set(TT, wT)
+       return pp
+     }
+     Date, Date;
+     const aT = 3e5;
+     var BT = class {
+       record(pp) {
+         if ("too-large" === pp.kind) return;
+         if ("retry-later" !== pp.kind) return void this.reset();
+         if (!pp.retryAfterMs) return;
+         const op = this.isOpen(),
+           gp = Date.now(),
+           Zp = Math.min(pp.retryAfterMs, aT);
+         if (!op) return this._installedAt = gp, void(this._until = gp + Zp);
+         this._until = Math.max(this._until, Math.min(gp + Zp, this._installedAt + aT))
+       }
+       remainingMs() {
+ ... (4 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L249-L255` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L532-L533) · [Before (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L249-L255)

```diff
-       replace(TT, wT) {
-         const NT = this.YH(TT);
-         if (NT) {
-           const TT = this.nodeMetaMap.get(NT);
-           TT && this.nodeMetaMap.set(wT, TT)
-         }
-         this.idNodeMap.set(TT, wT)
+       isOpen() {
+         return this.remainingMs() > 0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L258` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L536) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L258)

```diff
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+         this._until = 0, this._installedAt = 0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L260` → after: `L538-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L538-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L538-L542) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L260)

```diff
-     }
+       constructor() {
+         this._until = 0, this._installedAt = 0
+       }
+     };
+     const IT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L262-L263` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L544-L546) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L262-L263)

```diff
-     function lT() {
-       return new UT
+     function lT(pp, op) {
+       return "string" == typeof(gp = pp) && IT.test(gp) ? pp : op();
+       var gp
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L266-L276` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L549-L559) · [Before (L266-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L266-L276)

```diff
-     function bT(TT) {
-       let {
-         element: wT,
-         maskInputOptions: NT,
-         tagName: dT,
-         type: yT,
-         value: rT,
-         maskInputFn: xT
-       } = TT, YT = rT || "";
-       const GT = yT && gT(yT);
-       return (NT[dT.toLowerCase()] || GT && NT[GT]) && (YT = xT ? xT(YT, wT) : "*".repeat(YT.length)), YT
+     function bT(pp, op) {
+       const gp = new Error(op);
+       try {
+         Object.defineProperty(gp, "name", {
+           value: pp,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (pp) {}
+       return gp
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L280` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L563) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L280)

```diff
-       return TT.toLowerCase()
+       return pp ? pp.split("#")[0] : pp
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L292` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L568) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L292)

```diff
-         NT = new URL(TT, wT ?? window.location.href)
+         return pp()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L294` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L570) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L294)

```diff
-         return null
+         return
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L305-L319` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L575-L576) · [Before (L305-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L305-L319)

```diff
-       return (TT || "").replace(iT, ((TT, NT, dT, yT, rT, xT) => {
-         const YT = dT || rT || xT,
-           GT = NT || yT || "";
-         if (!YT) return TT;
-         if (cT.test(YT) || KT.test(YT)) return `url(${GT}${YT}${GT})`;
-         if (jT.test(YT)) return `url(${GT}${YT}${GT})`;
-         if ("/" === YT[0]) return `url(${GT}${function(TT){let wT="";return wT=TT.indexOf("//")>-1?TT.split("/").slice(0,3).join("/"):TT.split("/")[0],wT=wT.split("?")[0],wT}(wT)+YT}${GT})`;
-         const oT = YT.split("#")[0],
-           VT = YT.substring(oT.length),
-           hT = wT.split("#")[0].split("/"),
-           mT = oT.split("/");
-         hT.pop();
-         for (const wT of mT) "." !== wT && (".." === wT ? hT.pop() : hT.push(wT));
-         return `url(${GT}${hT.join("/")}${VT}${GT})`
-       }))
+       const gp = setTimeout(pp, op);
+       return null != gp && gp.unref && (null == gp || gp.unref()), gp
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L325-L326` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L579-L580) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L325-L326)

```diff
-     function aT(TT) {
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? TT.replace(sT, "") : TT.replace(zT, "$1")
+     function iT(pp, op, gp) {
+       return UT.apply(this, arguments)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L329-L373` → after: `L583-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L583-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L583-L592) · [Before (L329-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L329-L373)

```diff
-     function pT(TT, wT) {
-       return function(TT, wT) {
-         let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const dT = Array.from(wT.childNodes),
-           yT = [];
-         let rT = 0;
-         if (dT.length > 1 && TT && "string" === typeof TT) {
-           let wT = aT(TT, NT);
-           const xT = wT.length / TT.length;
-           for (let YT = 1; YT < dT.length; YT++)
-             if (dT[YT].textContent && "string" === typeof dT[YT].textContent) {
-               const GT = aT(dT[YT].textContent, NT),
-                 oT = 100;
-               let VT = 3;
-               for (; VT < GT.length && (GT[VT].match(/[a-zA-Z0-9]/) || -1 !== GT.indexOf(GT.substring(0, VT), 1)); VT++);
-               for (; VT < GT.length; VT++) {
- ... (29 more removed lines; see GitHub link above)
+     function UT() {
+       return (UT = Eg((function*(pp, op, gp) {
+         let Zp;
+         try {
+           return yield Promise.race([pp, new Promise(((pp, Tp) => {
+             Zp = CT((() => {
+               try {
+                 null == gp || gp(), pp()
+               } catch (pp) {
+                 Tp(pp)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L375` → after: `L594-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L594-L597) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L375)

```diff
-             }
+             }), op)
+           }))])
+         } finally {
+           clearTimeout(Zp)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L377-L384` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L599) · [Before (L377-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L377-L384)

```diff
-         return yT.push(TT), yT
-       }(TT, wT).join("/* rr_split */")
-     }
-     let nT = 1;
-     const vT = new RegExp("[^a-z0-9-_:]");
- 
-     function JT() {
-       return nT++
+       }))).apply(this, arguments)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L391-L392` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L602-L607) · [Before (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L391-L392)

```diff
-     function QT(TT, wT) {
-       return wT && "" !== wT.trim() ? Tw(TT, wT) : wT
+     function rT(pp) {
+       return rT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
+         return typeof pp
+       } : function(pp) {
+         return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
+       }, rT(pp)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L395-L396` → after: `L610-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L610-L628) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L395-L396)

```diff
-     function HT(TT) {
-       return Boolean("svg" === TT.tagName || TT.ownerSVGElement)
+     function dT(pp, op, gp) {
+       return (op = function(pp) {
+         var op = function(pp) {
+           if ("object" != rT(pp) || !pp) return pp;
+           var op = pp[Symbol.toPrimitive];
+           if (void 0 !== op) {
+             var gp = op.call(pp, "string");
+             if ("object" != rT(gp)) return gp;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(pp)
+         }(pp);
+         return "symbol" == rT(op) ? op : op + ""
+       }(op)) in pp ? Object.defineProperty(pp, op, {
+         value: gp,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L400-L404` → after: `L632-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L632-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L632-L639) · [Before (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L400-L404)

```diff
-       let NT = tT.get(TT);
-       if (NT || (NT = TT.createElement("a"), tT.set(TT, NT)), wT) {
-         if (wT.startsWith("blob:") || wT.startsWith("data:")) return wT
-       } else wT = "";
-       return NT.setAttribute("href", wT), NT.href
+       var gp = Object.keys(pp);
+       if (Object.getOwnPropertySymbols) {
+         var Zp = Object.getOwnPropertySymbols(pp);
+         op && (Zp = Zp.filter((function(op) {
+           return Object.getOwnPropertyDescriptor(pp, op).enumerable
+         }))), gp.push.apply(gp, Zp)
+       }
+       return gp
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L407-L410` → after: `L642-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L642-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L642-L653) · [Before (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L407-L410)

```diff
-     function ww(TT, wT, NT, dT) {
-       return dT ? "src" === NT || "href" === NT && ("use" !== wT || "#" !== dT[0]) || "xlink:href" === NT && "#" !== dT[0] || "background" === NT && ["table", "td", "th"].includes(wT) ? QT(TT, dT) : "srcset" === NT ? function(TT, wT) {
-         if ("" === wT.trim()) return wT;
-         let NT = 0;
+     function vT(pp) {
+       for (var op = 1; arguments.length > op; op++) {
+         var gp = null != arguments[op] ? arguments[op] : {};
+         op % 2 ? VT(Object(gp), !0).forEach((function(op) {
+           dT(pp, op, gp[op])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : VT(Object(gp)).forEach((function(op) {
+           Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
+         }))
+       }
+       return pp
+     }
+     let ST, RT, FT, AT;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L412-L439` → after: `L655-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L655-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L655-L679) · [Before (L412-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L412-L439)

```diff
-         function dT(TT) {
-           let dT;
-           const yT = TT.exec(wT.substring(NT));
-           return yT ? (dT = yT[0], NT += dT.length, dT) : ""
-         }
-         const yT = [];
-         for (; dT(IT), !(NT >= wT.length);) {
-           let rT = dT(ZT);
-           if ("," === rT.slice(-1)) rT = QT(TT, rT.substring(0, rT.length - 1)), yT.push(rT);
-           else {
-             let dT = "";
-             rT = QT(TT, rT);
-             let xT = !1;
-             for (;;) {
-               const TT = wT.charAt(NT);
-               if ("" === TT) {
- ... (12 more removed lines; see GitHub link above)
+     function yT(pp) {
+       var op;
+       const gp = globalThis._posthogChunkIds,
+         Zp = globalThis._debugIds;
+       if (!gp && !Zp) return;
+       const Tp = gp ? Object.keys(gp) : [],
+         zp = Zp ? Object.keys(Zp) : [];
+       if (AT && sT(gp, Tp, RT) && sT(Zp, zp, FT)) return AT;
+       RT = gp ? vT({}, gp) : void 0, FT = Zp ? vT({}, Zp) : void 0, AT = {}, null !== (op = ST) && void 0 !== op || (ST = {});
+       const Op = (op, gp) => {
+         for (const Tp of op) {
+           const op = gp[Tp];
+           if (!op) continue;
+           const zp = null == ST ? void 0 : ST[Tp];
+           if (zp) {
+             AT[zp] = op;
+ ... (9 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L443-L444` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L683-L684) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L443-L444)

```diff
-         return yT.join(", ")
-       }(TT, dT) : "style" === NT ? PT(dT, Tw(TT)) : "object" === wT && "data" === NT ? QT(TT, dT) : dT : dT
+       };
+       return Zp && Op(zp, Zp), gp && Op(Tp, gp), AT
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L448` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L688) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L448)

```diff
-       return ["video", "audio"].includes(TT) && "autoplay" === gT(wT)
+       return pp && gp ? op.length === Object.keys(gp).length && op.every((op => pp[op] === gp[op])) : pp === gp
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L450-L456` → after: `L690-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L690-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L690-L707) · [Before (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L450-L456)

```diff
- 
-     function dw(TT, wT, NT) {
-       if (!TT) return !1;
-       if (TT.nodeType !== TT.ELEMENT_NODE) return !!NT && dw(DT.parentNode(TT), wT, NT);
-       for (let dT = TT.classList.length; dT--;) {
-         const NT = TT.classList[dT];
-         if (wT.test(NT)) return !0
+     var JT = class {
+       constructor(pp, op) {
+         let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = pp, this.stackParser = op, this.modifiers = gp
+       }
+       buildFromUnknown(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const gp = op && op.mechanism || {
+             handled: !0,
+             type: "generic"
+           },
+           Zp = this.buildCoercingContext(gp, op, 0).apply(pp),
+           Tp = this.buildParsingContext(op),
+           zp = this.parseStacktrace(Zp, Tp);
+         return {
+           $exception_list: this.convertToExceptionList(zp, gp),
+ ... (2 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L458-L467` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L709-L714) · [Before (L458-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L458-L467)

```diff
-       return !!NT && dw(DT.parentNode(TT), wT, NT)
-     }
- 
-     function yw(TT, wT, NT, dT) {
-       let yT;
-       if (MT(TT)) {
-         if (yT = TT, !DT.childNodes(yT).length) return !1
-       } else {
-         if (null === DT.parentElement(TT)) return !1;
-         yT = DT.parentElement(TT)
+       modifyFrames(pp) {
+         var op = this;
+         return Eg((function*() {
+           for (const gp of pp) gp.stacktrace && gp.stacktrace.frames && Sg(gp.stacktrace.frames) && (gp.stacktrace.frames = yield op.applyModifiers(gp.stacktrace.frames));
+           return pp
+         }))()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L469-L624` → after: `L716-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L716-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L716-L773) · [Before (L469-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L469-L624)

```diff
-       try {
-         if ("string" === typeof wT) {
-           if (dT) {
-             if (yT.closest(`.${wT}`)) return !0
-           } else if (yT.classList.contains(wT)) return !0
-         } else if (dw(yT, wT, dT)) return !0;
-         if (NT)
-           if (dT) {
-             if (yT.closest(NT)) return !0
-           } else if (yT.matches(NT)) return !0
-       } catch (rT) {}
-       return !1
-     }
- 
-     function rw(TT, wT) {
-       const {
- ... (140 more removed lines; see GitHub link above)
+       coerceFallback(pp) {
+         var op;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (op = pp.syntheticException) || void 0 === op ? void 0 : op.stack,
+           synthetic: !0
+         }
+       }
+       parseStacktrace(pp, op) {
+         var gp;
+         let Zp, Tp;
+         if (null != pp.cause && (Zp = this.parseStacktrace(pp.cause, op)), "" != pp.stack && null != pp.stack) try {
+           Tp = this.applyChunkIds(this.stackParser(pp.stack, pp.synthetic ? op.skipFirstLines : 0), op.chunkIdMap)
+         } catch (pp) {}
+         return vT(vT({}, pp), {}, {
+ ... (42 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L626-L628` → after: `L775-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L775-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L775-L803) · [Before (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L626-L628)

```diff
-                 class: ST.class,
-                 rr_width: `${wT}px`,
-                 rr_height: `${NT}px`
+                 type: pp.type,
+                 value: pp.value,
+                 mechanism: ap
+               };
+             pp.stack && (Bp.stacktrace = {
+               type: "raw",
+               frames: pp.stack
+             }), gp.push(Bp), pp.cause && Zp(pp.cause, Dp, "cause");
+             for (const op of null !== (Op = pp.errors) && void 0 !== Op ? Op : []) Zp(op, Dp, "member")
+           };
+         return Zp(pp), gp
+       }
+       buildParsingContext(pp) {
+         var op;
+         return {
+           chunkIdMap: yT(this.stackParser),
+ ... (13 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L631-L632` → after: `L807-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L807-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L807-L836) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L631-L632)

```diff
-             "iframe" !== RT || mT(ST.src) || (TT.contentDocument || (ST.rr_src = ST.src), delete ST.src);
-             let DT;
+           }
+         } catch (pp) {}
+       }
+       buildCoercingContext(pp, op) {
+         var gp = this;
+         let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           Tp = 0,
+           zp = 0,
+           Op = !1;
+         const Dp = new Set,
+           ap = [],
+           Bp = {},
+           Ip = function(pp, op) {
+             let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const Ip = lp(op, Zp),
+               bp = Ip.apply;
+ ... (14 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L634-L644` → after: `L838-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L838-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L838-L842) · [Before (L634-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L634-L644)

```diff
-               customElements.get(RT) && (DT = !0)
-             } catch (MT) {}
-             return {
-               type: GT.Element,
-               tagName: RT,
-               attributes: ST,
-               childNodes: [],
-               isSVG: HT(TT) || void 0,
-               needBlock: FT,
-               rootId: BT,
-               isCustom: DT
+               if (Cp = gp.applyCoercers(pp, Ip), !Cp) throw Bp
+             } catch (pp) {
+               if (pp === Bp) return void(0 === Zp && Tp--);
+               if (!Op) throw pp;
+               Cp = gp.coerceFallback(Ip)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L646-L676` → after: `L844-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L844-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L844-L848) · [Before (L646-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L646-L676)

```diff
-           }(TT, {
-             doc: NT,
-             blockClass: yT,
-             blockSelector: rT,
-             inlineStylesheet: YT,
-             maskInputOptions: oT,
-             maskInputFn: hT,
-             dataURLOptions: mT,
-             inlineImages: WT,
-             recordCanvas: BT,
-             keepIframeSrcFn: FT,
-             newlyAddedElement: RT,
-             rootId: AT
-           });
-         case TT.TEXT_NODE:
-           return function(TT, wT) {
- ... (15 more removed lines; see GitHub link above)
+             if (!qp || Tp >= 50) return Cp;
+             try {
+               ip = qp.length
+             } catch (pp) {
+               return Cp
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L678-L694` → after: `L850-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L850-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L850-L885) · [Before (L678-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L678-L694)

```diff
-           }(TT, {
-             doc: NT,
-             needsMask: xT,
-             maskTextFn: VT,
-             rootId: AT,
-             cssCaptured: ST
-           });
-         case TT.CDATA_SECTION_NODE:
-           return {
-             type: GT.CDATA, textContent: "", rootId: AT
-           };
-         case TT.COMMENT_NODE:
-           return {
-             type: GT.Comment, textContent: DT.textContent(TT) || "", rootId: AT
-           };
-         default:
- ... (1 more removed lines; see GitHub link above)
+             if (!Number.isInteger(ip) || 0 > ip || ip > 4294967295) return Cp;
+             const Up = [];
+             for (let Op = 0; 50 > Tp && 1e3 > zp && ip > Op; Op++) {
+               let Zp;
+               zp++;
+               try {
+                 Zp = Ip.next(qp[Op])
+               } catch (pp) {
+                 Tp++, Zp = gp.coerceFallback(lp(op + 1))
+               }
+               Zp && Up.push(Zp)
+             }
+             return vT(vT({}, Cp), {}, {
+               errors: Up
+             })
+           },
+ ... (20 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L696` → after: `L887-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L887-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L887-L889) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L696)

```diff
-     }
+     };
+     const LT = /^([a-z][a-z0-9.+-]+):/i,
+       kT = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L699` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L892-L894) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L699)

```diff
-       return void 0 === TT || null === TT ? "" : TT.toLowerCase()
+       if (!pp || "<anonymous>" === pp) return !1;
+       const op = LT.exec(pp);
+       return !op || kT.includes(op[1].toLowerCase())
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L702-L715` → after: `L897-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L897-L904) · [Before (L702-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L702-L715)

```diff
-     function Yw(TT) {
-       return !0 === TT || "all" === TT ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === TT,
-         headMetaDescKeywords: "all" === TT,
-         headTitleMutations: "all" === TT
-       } : TT || {}
+     function nT(pp, op, gp, Zp, Tp) {
+       const zp = {
+         platform: pp,
+         filename: op,
+         function: "<anonymous>" === gp ? "?" : gp,
+         in_app: MT(op)
+       };
+       return yg(Zp) || (zp.lineno = Zp), yg(Tp) || (zp.colno = Tp), zp
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L717-L906` → after: `L906-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L906-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L906-L915) · [Before (L717-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L717-L906)

```diff
- 
-     function Gw(TT, wT) {
-       const {
-         doc: NT,
-         mirror: dT,
-         blockClass: yT,
-         blockSelector: rT,
-         maskTextClass: xT,
-         maskTextSelector: YT,
-         skipChild: oT = !1,
-         inlineStylesheet: VT = !0,
-         maskInputOptions: hT = {},
-         maskTextFn: mT,
-         maskInputFn: WT,
-         slimDOMOptions: BT,
-         dataURLOptions: FT = {},
- ... (174 more removed lines; see GitHub link above)
+     const XT = (pp, op) => {
+         const gp = -1 !== pp.indexOf("safari-extension"),
+           Zp = -1 !== pp.indexOf("safari-web-extension");
+         return gp || Zp ? [-1 !== pp.indexOf("@") ? pp.split("@")[0] : "?", gp ? `safari-extension:${op}` : `safari-web-extension:${op}`] : [pp, op]
+       },
+       mT = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       WT = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       cT = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+       GT = (pp, op) => {
+         const gp = mT.exec(pp);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L908-L933` → after: `L917-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L917-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L917-L918) · [Before (L908-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L908-L933)

```diff
-           const wT = Gw(TT, {
-             doc: NT,
-             mirror: dT,
-             blockClass: yT,
-             blockSelector: rT,
-             needsMask: LT,
-             maskTextClass: xT,
-             maskTextSelector: YT,
-             skipChild: !1,
-             inlineStylesheet: VT,
-             maskInputOptions: hT,
-             maskTextFn: mT,
-             maskInputFn: WT,
-             slimDOMOptions: BT,
-             dataURLOptions: FT,
-             inlineImages: RT,
- ... (10 more removed lines; see GitHub link above)
+           const [, pp, Zp, Tp] = gp;
+           return nT(op, pp, "?", +Zp, +Tp)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L935-L943` → after: `L920-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L920-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L920-L924) · [Before (L935-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L935-L943)

```diff
-       }), lT), jT
-     }
-     const ow = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
-       Vw = {
-         postcssPlugin: "postcss-custom-selectors",
-         prepare: () => ({
-           postcssPlugin: "postcss-custom-selectors",
-           AtRule: function(TT) {
-             TT.params.match(ow) && (TT.params = TT.params.replace(ow, "$1-$2"))
+         const Zp = WT.exec(pp);
+         if (Zp) {
+           if (Zp[2] && 0 === Zp[2].indexOf("eval")) {
+             const pp = cT.exec(Zp[2]);
+             pp && (Zp[2] = pp[1], Zp[3] = pp[2], Zp[4] = pp[3])
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L945` → after: `L926-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L926-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L926-L928) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L945)

```diff
-         })
+           const [pp, gp] = XT(Zp[1] || "?", Zp[2]);
+           return nT(op, gp, pp, Zp[3] ? +Zp[3] : void 0, Zp[4] ? +Zp[4] : void 0)
+         }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L947-L956` → after: `L930-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L930-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L930-L937) · [Before (L947-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L947-L956)

```diff
-       hw = {
-         postcssPlugin: "postcss-hover-classes",
-         prepare: function() {
-           const TT = [];
-           return {
-             Rule: function(wT) {
-               -1 === TT.indexOf(wT) && (TT.push(wT), wT.selectors.forEach((function(TT) {
-                 TT.includes(":hover") && (wT.selector += ",\n" + TT.replace(/:hover/g, ".\\:hover"))
-               })))
-             }
+       wT = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       PT = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       HT = (pp, op) => {
+         const gp = wT.exec(pp);
+         if (gp) {
+           if (gp[3] && gp[3].indexOf(" > eval") > -1) {
+             const pp = PT.exec(gp[3]);
+             pp && (gp[1] = gp[1] || "eval", gp[3] = pp[1], gp[4] = pp[2], gp[5] = "")
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L959` → after: `L943-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L943-L944) · [Before (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L959)

```diff
-       };
+       },
+       uT = /\(error: (.*)\)/;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L961-L962` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L946-L947) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L961-L962)

```diff
-     function mw(TT) {
-       return TT && TT.__esModule && Object.prototype.hasOwnProperty.call(TT, "default") ? TT.default : TT
+     function YT(pp, op) {
+       return pp.filename === op.filename && pp.function === op.function && pp.module === op.module && pp.lineno === op.lineno && pp.colno === op.colno
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L966-L981` → after: `L951-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L951-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L951-L963) · [Before (L966-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L966-L981)

```diff
-       if (TT.__esModule) return TT;
-       var wT = TT.default;
-       if ("function" == typeof wT) {
-         var NT = function TT() {
-           return this instanceof TT ? Reflect.construct(wT, arguments, this.constructor) : wT.apply(this, arguments)
-         };
-         NT.prototype = wT.prototype
-       } else NT = {};
-       return Object.defineProperty(NT, "__esModule", {
-         value: !0
-       }), Object.keys(TT).forEach((function(wT) {
-         var dT = Object.getOwnPropertyDescriptor(TT, wT);
-         Object.defineProperty(NT, wT, dT.get ? dT : {
-           enumerable: !0,
-           get: function() {
-             return TT[wT]
+       for (let op = 1; 10 >= op; op++) {
+         const gp = pp.length - 2 * op;
+         if (0 > gp) break;
+         let Zp = !0;
+         for (let Tp = 0; op > Tp; Tp++)
+           if (!YT(pp[gp + Tp], pp[gp + op + Tp])) {
+             Zp = !1;
+             break
+           } if (Zp) {
+           for (let Zp = 0; op > Zp; Zp++) pp[gp + Zp] = pp[gp + op + Zp];
+           return pp.length = gp + op, {
+             start: gp,
+             length: op
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L983-L984` → after: `L965-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L965-L966) · [Before (L983-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L983-L984)

```diff
-         })
-       })), NT
+         }
+       }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L990-L1024` → after: `L969-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L969-L972) · [Before (L990-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L990-L1024)

```diff
-     function Rw() {
-       if (Bw) return Fw.exports;
-       Bw = 1;
-       var TT = String,
-         wT = function() {
-           return {
-             isColorSupported: !1,
-             reset: TT,
-             bold: TT,
-             dim: TT,
-             italic: TT,
-             underline: TT,
-             inverse: TT,
-             hidden: TT,
-             strikethrough: TT,
-             black: TT,
- ... (19 more removed lines; see GitHub link above)
+     function QT(pp, op) {
+       const gp = op.start + op.length,
+         Zp = hT(pp, op);
+       Zp && pp.splice(gp + Zp === pp.length ? gp : op.start, Zp)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1034-L1077` → after: `L975-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L975-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L975-L978) · [Before (L1034-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1034-L1077)

```diff
-     function Mw() {
-       if (Dw) return Aw;
-       Dw = 1;
-       let TT = Rw(),
-         wT = Sw;
-       class NT extends Error {
-         constructor(TT, wT, dT, yT, rT, xT) {
-           super(TT), this.name = "CssSyntaxError", this.reason = TT, rT && (this.file = rT), yT && (this.source = yT), xT && (this.plugin = xT), "undefined" !== typeof wT && "undefined" !== typeof dT && ("number" === typeof wT ? (this.line = wT, this.column = dT) : (this.line = w … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(NT) {
-           if (!this.source) return "";
-           let dT = this.source;
-           null == NT && (NT = TT.isColorSupported), wT && NT && (dT = wT(dT));
- ... (28 more removed lines; see GitHub link above)
+     function ET(pp, op) {
+       let gp = op.start;
+       for (; gp > 0 && YT(pp[gp - 1], pp[gp - 1 + op.length]);) gp--;
+       return op.start - gp
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1081-L1082` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L981-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L981-L985) · [Before (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1081-L1082)

```diff
-     function XN() {
-       return uw || (uw = 1, kN.isClean = Symbol("isClean"), kN.my = Symbol("my")), kN
+     function hT(pp, op) {
+       const gp = op.start + op.length;
+       let Zp = gp;
+       for (; pp.length > Zp && YT(pp[Zp], pp[Zp - op.length]);) Zp++;
+       return Zp - gp
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1085-L1113` → after: `L988-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L988-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L988-L1005) · [Before (L1085-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1085-L1113)

```diff
-     function UN() {
-       if (kw) return fw;
-       kw = 1;
-       const TT = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
- ... (13 more removed lines; see GitHub link above)
+     function tT(pp, op) {
+       const gp = op[0];
+       let Zp = pp.length - (gp ? ET(pp, gp) : 0);
+       for (const Tp of op) Zp -= hT(pp, Tp);
+       return Zp
+     }
+ 
+     function eT(pp, op, gp) {
+       for (let Zp = 0; pp.length > Zp; Zp++) {
+         const Tp = pp[(op + Zp) % pp.length],
+           zp = pp[(gp + Zp) % pp.length];
+         if (Tp !== zp) return zp > Tp
+       }
+       return !1
+     }
+     var fT = class {
+ ... (2 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1115-L1124` → after: `L1007-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1007-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1007-L1014) · [Before (L1115-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1115-L1124)

```diff
-         beforeAfter(TT, wT) {
-           let NT;
-           NT = "decl" === TT.type ? this.raw(TT, null, "beforeDecl") : "comment" === TT.type ? this.raw(TT, null, "beforeComment") : "before" === wT ? this.raw(TT, null, "beforeRule") : this.raw(TT, null, "beforeClose");
-           let dT = TT.parent,
-             yT = 0;
-           for (; dT && "root" !== dT.type;) yT += 1, dT = dT.parent;
-           if (NT.includes("\n")) {
-             let wT = this.raw(TT, null, "indent");
-             if (wT.length)
-               for (let TT = 0; TT < yT; TT++) NT += wT
+         coerce(pp, op) {
+           const gp = sg(pp.stack);
+           return {
+             type: this.getType(pp),
+             value: this.getValue(pp),
+             stack: gp ? pp.stack : void 0,
+             cause: pp.cause ? op.next(pp.cause) : void 0,
+             synthetic: !1
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1128-L1130` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1017-L1018) · [Before (L1128-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1128-L1130)

```diff
-         block(TT, wT) {
-           let NT, dT = this.raw(TT, "between", "beforeOpen");
-           this.builder(wT + dT + "{", TT, "start"), TT.nodes && TT.nodes.length ? (this.body(TT), NT = this.raw(TT, "after")) : NT = this.raw(TT, "after", "emptyBody"), NT && this.builder(NT), this.builder("}", TT, "end")
+         getType(pp) {
+           return this.isDOMError(pp) ? "DOMError" : "DOMException"
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1132-L1140` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1020-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1020-L1022) · [Before (L1132-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1132-L1140)

```diff
-         body(TT) {
-           let wT = TT.nodes.length - 1;
-           for (; wT > 0 && "comment" === TT.nodes[wT].type;) wT -= 1;
-           let NT = this.raw(TT, "semicolon");
-           for (let dT = 0; dT < TT.nodes.length; dT++) {
-             let yT = TT.nodes[dT],
-               rT = this.raw(yT, "before");
-             rT && this.builder(rT), this.stringify(yT, wT !== dT || NT)
-           }
+         getValue(pp) {
+           const op = pp.name || (this.isDOMError(pp) ? "DOMError" : "DOMException");
+           return pp.message ? `${op}: ${pp.message}` : op
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1142-L1145` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1024-L1025) · [Before (L1142-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1142-L1145)

```diff
-         comment(TT) {
-           let wT = this.raw(TT, "left", "commentLeft"),
-             NT = this.raw(TT, "right", "commentRight");
-           this.builder("/*" + wT + TT.text + NT + "*/", TT)
+         isDOMException(pp) {
+           return Gg(pp, "DOMException")
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1147-L1150` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1027-L1028) · [Before (L1147-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1147-L1150)

```diff
-         decl(TT, wT) {
-           let NT = this.raw(TT, "between", "colon"),
-             dT = TT.prop + NT + this.rawValue(TT, "value");
-           TT.important && (dT += TT.raws.important || " !important"), wT && (dT += ";"), this.builder(dT, TT)
+         isDOMError(pp) {
+           return Gg(pp, "DOMError")
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1152-L1153` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1030-L1033) · [Before (L1152-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1152-L1153)

```diff
-         document(TT) {
-           this.body(TT)
+       },
+       KT = class {
+         match(pp) {
+           return wg(pp)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1155-L1172` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1035) · [Before (L1155-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1155-L1172)

```diff
-         raw(wT, NT, dT) {
-           let yT;
-           if (dT || (dT = NT), NT && (yT = wT.raws[NT], "undefined" !== typeof yT)) return yT;
-           let rT = wT.parent;
-           if ("before" === dT) {
-             if (!rT || "root" === rT.type && rT.first === wT) return "";
-             if (rT && "document" === rT.type) return ""
-           }
-           if (!rT) return TT[dT];
-           let xT = wT.root();
-           if (xT.rawCache || (xT.rawCache = {}), "undefined" !== typeof xT.rawCache[dT]) return xT.rawCache[dT];
-           if ("before" === dT || "after" === dT) return this.beforeAfter(wT, dT);
-           {
-             let TT = "raw" + ((YT = dT)[0].toUpperCase() + YT.slice(1));
-             this[TT] ? yT = this[TT](xT, wT) : xT.walk((TT => {
-               if (yT = TT.raws[NT], "undefined" !== typeof yT) return !1
- ... (2 more removed lines; see GitHub link above)
+         coerce(pp, op) {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1174-L1204` → after: `L1037-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1037-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1037-L1046) · [Before (L1174-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1174-L1204)

```diff
-           return "undefined" === typeof yT && (yT = TT[dT]), xT.rawCache[dT] = yT, yT
-         }
-         rawBeforeClose(TT) {
-           let wT;
-           return TT.walk((TT => {
-             if (TT.nodes && TT.nodes.length > 0 && "undefined" !== typeof TT.raws.after) return wT = TT.raws.after, wT.includes("\n") && (wT = wT.replace(/[^\n]+$/, "")), !1
-           })), wT && (wT = wT.replace(/\S/g, "")), wT
-         }
-         rawBeforeComment(TT, wT) {
-           let NT;
-           return TT.walkComments((TT => {
-             if ("undefined" !== typeof TT.raws.before) return NT = TT.raws.before, NT.includes("\n") && (NT = NT.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof NT ? NT = this.raw(wT, null, "beforeDecl") : NT && (NT = NT.replace(/\S/g, "")), NT
-         }
-         rawBeforeDecl(TT, wT) {
-           let NT;
- ... (15 more removed lines; see GitHub link above)
+           const Zp = this.getStack(pp),
+             Tp = void 0 === Zp ? null === (gp = op.syntheticException) || void 0 === gp ? void 0 : gp.stack : void 0,
+             zp = !!Tp;
+           return {
+             type: this.getType(pp),
+             value: this.getMessage(pp, op),
+             stack: null != Zp ? Zp : Tp,
+             cause: pp.cause ? op.next(pp.cause) : void 0,
+             synthetic: zp
+           }
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1206-L1210` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1048-L1049) · [Before (L1206-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1206-L1210)

```diff
-         rawColon(TT) {
-           let wT;
-           return TT.walkDecls((TT => {
-             if ("undefined" !== typeof TT.raws.between) return wT = TT.raws.between.replace(/[^\s:]/g, ""), !1
-           })), wT
+         getType(pp) {
+           return pp.name || pp.constructor.name
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1212-L1216` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1051-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1051-L1053) · [Before (L1212-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1212-L1216)

```diff
-         rawEmptyBody(TT) {
-           let wT;
-           return TT.walk((TT => {
-             if (TT.nodes && 0 === TT.nodes.length && (wT = TT.raws.after, "undefined" !== typeof wT)) return !1
-           })), wT
+         getMessage(pp, op) {
+           const gp = pp.message;
+           return String(gp.error && "string" == typeof gp.error.message ? gp.error.message : gp)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1218-L1227` → after: `L1055-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1055-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1055-L1063) · [Before (L1218-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1218-L1227)

```diff
-         rawIndent(TT) {
-           if (TT.raws.indent) return TT.raws.indent;
-           let wT;
-           return TT.walk((NT => {
-             let dT = NT.parent;
-             if (dT && dT !== TT && dT.parent && dT.parent === TT && "undefined" !== typeof NT.raws.before) {
-               let TT = NT.raws.before.split("\n");
-               return wT = TT[TT.length - 1], wT = wT.replace(/\S/g, ""), !1
-             }
-           })), wT
+         getStack(pp) {
+           try {
+             const op = pp.stacktrace;
+             if ("string" == typeof op && op.length > 0) return op;
+             const gp = pp.stack;
+             return "string" == typeof gp && gp.length > 0 ? gp : void 0
+           } catch (pp) {
+             return
+           }
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1229-L1233` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1065-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/316.js#L1065-L1068) · [Before (L1229-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/316.js#L1229-L1233)

```diff
-         rawSemicolon(TT) {
-           let wT;
-           return TT.walk((TT => {
-             if (TT.nodes && TT.nodes.length && "decl" === TT.last.type && (wT = TT.raws.semicolon, "undefined" !== typeof wT)) return !1
-           })), wT
+       },
+       NT = class {
+         match(pp) {
+           return !!Gg(pp, "ErrorEvent") && (null != pp.error || this._hasUsableMessage(pp))
```
