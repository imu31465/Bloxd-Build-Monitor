# Changed — Bundle Modifications Report (Part 080 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `80 / 85` (**412** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 079](part-079.md) · [Part 081 →](part-081.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (748 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 466. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13249-L13294` → after: `L13321-L13344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13321-L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13321-L13344) · [Before (L13249-L13294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13249-L13294)

```diff
-         mm.exports = xm
-       },
-       66795: mm => {
-         mm.exports = function(mm) {
-           for (var Hm = new Array(mm), Um = 0; Um < mm; ++Um) Hm[Um] = Um;
-           return Hm
-         }
-       },
-       66804: mm => {
-         function Hm(mm) {
-           return !!mm.constructor && "function" === typeof mm.constructor.isBuffer && mm.constructor.isBuffer(mm)
-         }
-         mm.exports = function(mm) {
-           return null != mm && (Hm(mm) || function(mm) {
-             return "function" === typeof mm.readFloatLE && "function" === typeof mm.slice && Hm(mm.slice(0, 0))
-           }(mm) || !!mm._isBuffer)
- ... (30 more removed lines; see GitHub link above)
+         class rm {
+           constructor(mm, xm, Qm, am) {
+             let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Int16Array(mm * mm * Qm * am);
+             if (this.chunkBottomLeft = xm, this.chunkTopRight = void 0, this.array = void 0, Om.length !== mm * mm * Qm * am) throw new Error(`Int16FourDArray data holds ${Om.length} values, not ${mm*mm*Qm*am}`);
+             this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = Xm()(Om, [mm, mm, Qm, am])
+           }
+           isInBounds(mm, xm) {
+             return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && xm >= this.chunkBottomLeft[1] && xm <= this.chunkTopRight[1]
+           }
+           set(mm, xm, Qm, am, Xm) {
+             this.array.set(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm, am, Xm)
+           }
+           get(mm, xm, Qm, am) {
+             return this.array.get(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm, am)
+           }
+           int16DataAt(mm, xm) {
+ ... (8 more added lines; see GitHub link above)
```

#### 467. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13296-L13303` → after: `L13346-L13349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13346-L13349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13346-L13349) · [Before (L13296-L13303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13296-L13303)

```diff
- 
-         function Pm(mm, Hm) {
-           var Um = ["View", Hm, "d", mm].join("");
-           Hm < 0 && (Um = "View_Nil" + mm);
-           var xm = "generic" === mm;
-           if (-1 === Hm) {
-             var Am = "function " + Um + "(a){this.data=a;};var proto=" + Um + ".prototype;proto.dtype='" + mm + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){ret … [truncated]
-             return new Function(Am)()
+         class dm {
+           constructor(mm, xm, Qm) {
+             let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Int16Array(mm * mm * Qm);
+             this.chunkBottomLeft = xm, this.chunkTopRight = void 0, this.array = void 0, this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = Xm()(am, [mm, mm, Qm])
```

#### 468. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13305-L13307` → after: `L13351-L13361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13351-L13361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13351-L13361) · [Before (L13305-L13307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13305-L13307)

```diff
-           if (0 === Hm) {
-             Am = "function " + Um + "(a,d) {this.data = a;this.offset = d};var proto=" + Um + ".prototype;proto.dtype='" + mm + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=p … [truncated]
-             return new Function("TrivialArray", Am)(Lm[mm][0])
+           isInBounds(mm, xm) {
+             return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && xm >= this.chunkBottomLeft[1] && xm <= this.chunkTopRight[1]
+           }
+           set(mm, xm, Qm, am) {
+             this.array.set(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm, am)
+           }
+           get(mm, xm, Qm) {
+             return this.array.get(mm - this.chunkBottomLeft[0], xm - this.chunkBottomLeft[1], Qm)
+           }
+           int16DataAt(mm, xm) {
+             return this.chunkBottomLeft[0] === mm && this.chunkBottomLeft[1] === xm ? this.array.data : null
```

#### 469. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13366-L13388` → after: `L13364-L13370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13364-L13370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13364-L13370) · [Before (L13366-L13388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13366-L13388)

```diff
-         var Lm = {
-           float32: [],
-           float64: [],
-           int8: [],
-           int16: [],
-           int32: [],
-           uint8: [],
-           uint16: [],
-           uint32: [],
-           array: [],
-           uint8_clamped: [],
-           bigint64: [],
-           biguint64: [],
-           buffer: [],
-           generic: []
-         };
- ... (7 more removed lines; see GitHub link above)
+         class sm {
+           constructor(mm, xm) {
+             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             this.chunkBottomLeft = xm, this.needOutsideChunkDist = Qm, this.chunkTopRight = void 0, this.array = void 0;
+             const am = mm + 2 * Qm,
+               Om = new Array(am * am);
+             this.chunkTopRight = [this.chunkBottomLeft[0] + mm - 1, this.chunkBottomLeft[1] + mm - 1], this.array = Xm()(Om, [am, am])
```

#### 470. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13390-L13392` → after: `L13372-L13379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13372-L13379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13372-L13379) · [Before (L13390-L13392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13390-L13392)

```diff
-           if (void 0 === dm) {
-             dm = 0;
-             for (Bm = 0; Bm < Dm; ++Bm) Um[Bm] < 0 && (dm -= (Hm[Bm] - 1) * Um[Bm])
+           isInBounds(mm, xm) {
+             return mm >= this.chunkBottomLeft[0] && mm <= this.chunkTopRight[0] && xm >= this.chunkBottomLeft[1] && xm <= this.chunkTopRight[1]
+           }
+           set(mm, xm, Qm) {
+             this.array.set(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, xm - this.chunkBottomLeft[1] + this.needOutsideChunkDist, Qm)
+           }
+           get(mm, xm) {
+             return this.array.get(mm - this.chunkBottomLeft[0] + this.needOutsideChunkDist, xm - this.chunkBottomLeft[1] + this.needOutsideChunkDist)
```

#### 471. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13424-L13432` → after: `L13382-L13400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13382-L13400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13382-L13400) · [Before (L13424-L13432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13424-L13432)

```diff
-       },
-       66853: (mm, Hm, Um) => {
-         var dm = Um(66857).integer,
-           xm = Um(66861),
-           Am = Um(66868);
- 
-         function Dm(mm, Hm) {
-           for (var Um = 0, dm = 0; dm < mm.length; dm++) Um += Math.pow(mm[dm] - Hm[dm], 2);
-           return Um
+         class Gm {
+           constructor(mm, xm) {
+             this.innerContiguousArray = mm, this.generator = xm, this.outerSparseArray = []
+           }
+           static create(mm, xm, Qm) {
+             const am = new sm(mm, xm);
+             for (let Xm = xm[0]; Xm < xm[0] + mm; Xm++)
+               for (let Om = xm[1]; Om < xm[1] + mm; Om++) {
+                 const mm = Qm.generate(Xm, Om);
+                 am.set(Xm, Om, mm)
+               }
+             return new Gm(am, Qm)
+           }
+           getOrGenerate(mm, xm) {
+             var Qm;
+             if (this.innerContiguousArray.isInBounds(mm, xm)) return this.innerContiguousArray.get(mm, xm);
+ ... (3 more added lines; see GitHub link above)
```

#### 472. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13434-L13439` → after: `L13402-L13414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13402-L13414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13402-L13414) · [Before (L13434-L13439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13434-L13439)

```diff
- 
-         function Bm(mm, Hm) {
-           if ("function" === typeof mm.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
-           this.shape = mm.shape, this.minDistance = mm.minDistance, this.maxDistance = mm.maxDistance || 2 * mm.minDistance, this.maxTries = Math.ceil(Math.max(1, mm.tries || 30)), this.rng = Hm || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.mi … [truncated]
-           for (var Um = 0; Um < this.dimension; Um++) this.gridShape.push(Math.ceil(this.shape[Um] / this.cellSize));
-           this.grid = dm(this.gridShape)
+         class fm {
+           constructor(mm) {
+             this.generator = mm, this.cache = new Map
+           }
+           getOrGenerate(mm, xm) {
+             let Qm = this.cache.get(mm);
+             if (void 0 !== Qm) {
+               const mm = Qm.get(xm);
+               if (void 0 !== mm) return mm
+             } else Qm = new Map, this.cache.set(mm, Qm);
+             const am = this.generator.generate(mm, xm);
+             return Qm.set(xm, am), am
+           }
```

#### 473. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13441-L13464` → after: `L13416-L13425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13416-L13425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13416-L13425) · [Before (L13441-L13464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13441-L13464)

```diff
-         Bm.prototype.shape = null, Bm.prototype.dimension = null, Bm.prototype.minDistance = null, Bm.prototype.maxDistance = null, Bm.prototype.minDistancePlusEpsilon = null, Bm.prototype.squaredMinDistance = null, Bm.prototype.deltaDistance = null, Bm.prototype.cellSize = null, … [truncated]
-           for (var mm = new Array(this.dimension), Hm = 0; Hm < this.dimension; Hm++) mm[Hm] = this.rng() * this.shape[Hm];
-           return this.directAddPoint(mm)
-         }, Bm.prototype.addPoint = function(mm) {
-           var Hm, Um = !0;
-           if (mm.length === this.dimension)
-             for (Hm = 0; Hm < this.dimension && Um; Hm++) Um = mm[Hm] >= 0 && mm[Hm] <= this.shape[Hm];
-           else Um = !1;
-           return Um ? this.directAddPoint(mm) : null
-         }, Bm.prototype.directAddPoint = function(mm) {
-           var Hm, Um = 0,
-             dm = this.grid.stride;
-           for (this.processList.push(mm), this.samplePoints.push(mm), Hm = 0; Hm < this.dimension; Hm++) Um += (mm[Hm] / this.cellSize | 0) * dm[Hm];
-           return this.grid.data[Um] = this.samplePoints.length, mm
-         }, Bm.prototype.inNeighbourhood = function(mm) {
-           var Hm, Um, dm, xm, Am = this.dimension,
- ... (8 more removed lines; see GitHub link above)
+         class hm {
+           constructor() {
+             this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
+           }
+           get(mm, xm) {
+             if (mm !== this.lastX || xm !== this.lastZ) {
+               var Qm;
+               const am = null === (Qm = this.columns[mm]) || void 0 === Qm ? void 0 : Qm[xm];
+               if (void 0 === am) return;
+               this.keep(mm, xm, am)
```

#### 474. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13466` → after: `L13427-L13438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13427-L13438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13427-L13438) · [Before (L13466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13466)

```diff
-             if (-1 !== Um && 0 !== this.grid.data[Um] && Dm(mm, this.samplePoints[this.grid.data[Um] - 1]) < this.squaredMinDistance) return !0
+             return this.lastColumn
+           }
+           getOrCreate(mm, xm) {
+             return mm === this.lastX && xm === this.lastZ || this.keep(mm, xm, (this.columns[mm] ??= [])[xm] ??= []), this.lastColumn
+           }
+           keep(mm, xm, Qm) {
+             this.lastX = mm, this.lastZ = xm, this.lastColumn = Qm
+           }
+         }
+         class Um {
+           constructor() {
+             this.columns = new hm
```

#### 475. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13468-L13475` → after: `L13440-L13445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13440-L13445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13440-L13445) · [Before (L13468-L13475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13468-L13475)

```diff
-           return !1
-         }, Bm.prototype.next = function() {
-           for (var mm, Hm, Um, dm, Am, Dm, Bm; this.processList.length > 0;) {
-             for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), dm = this.currentPoint, mm = 0; mm < this.maxTries; mm++) {
-               for (Dm = !0, Um = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (Hm = this.rng() * Math.PI * 2, Am = [Math.cos(Hm), Math.sin(Hm)]) : Am = xm(this.dimension, this.rng), Bm = 0; Dm && Bm < this.dimension; Bm++) Am[Bm] = dm[Bm]  … [truncated]
-               if (Dm && !this.inNeighbourhood(Am)) return this.directAddPoint(Am)
-             }
-             mm === this.maxTries && (this.currentPoint = null)
+           get(mm, xm, Qm) {
+             var am;
+             return null === (am = this.columns.get(mm, xm)) || void 0 === am ? void 0 : am[Qm]
+           }
+           set(mm, xm, Qm, am) {
+             this.columns.getOrCreate(mm, xm)[Qm] = am
```

#### 476. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13501-L13506` → after: `L13448-L13460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13448-L13460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13448-L13460) · [Before (L13501-L13506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13501-L13506)

```diff
- 
-         function Bm(mm, Hm) {
-           if ("function" !== typeof mm.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
-           this.shape = mm.shape, this.minDistance = mm.minDistance, this.maxDistance = mm.maxDistance || 2 * mm.minDistance, this.maxTries = Math.ceil(Math.max(1, mm.tries || 30)), this.distanceFunction = mm.distanceFunction, this.bias = Math.max(0, Math.min(1, mm.bias || 0)), th … [truncated]
-           for (var Um = 0; Um < this.dimension; Um++) this.gridShape.push(Math.ceil(this.shape[Um] / this.cellSize));
-           this.grid = dm(this.gridShape)
+         class Nm {
+           constructor(mm, xm) {
+             this.outerSparseArray = mm, this.innerContiguousArray = xm
+           }
+           get(mm, xm, Qm) {
+             if (this.innerContiguousArray.isInBounds(mm, xm)) return this.innerContiguousArray.get(mm, xm, Qm);
+             const am = this.outerSparseArray.get(mm, xm, Qm);
+             if (void 0 === am) throw new Error(`Number not found for x=${mm}, z=${xm}, thirdIndex=${Qm}`);
+             return am
+           }
+           int16DataAt(mm, xm) {
+             return this.innerContiguousArray.int16DataAt(mm, xm)
+           }
```

#### 477. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13508-L13541` → after: `L13462-L13467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13462-L13467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13462-L13467) · [Before (L13508-L13541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13508-L13541)

```diff
-         Bm.prototype.shape = null, Bm.prototype.dimension = null, Bm.prototype.minDistance = null, Bm.prototype.maxDistance = null, Bm.prototype.minDistancePlusEpsilon = null, Bm.prototype.deltaDistance = null, Bm.prototype.cellSize = null, Bm.prototype.maxTries = null, Bm.protot … [truncated]
-           for (var mm = new Array(this.dimension), Hm = 0; Hm < this.dimension; Hm++) mm[Hm] = this.rng() * this.shape[Hm];
-           return this.directAddPoint(mm)
-         }, Bm.prototype.addPoint = function(mm) {
-           var Hm, Um = !0;
-           if (mm.length === this.dimension)
-             for (Hm = 0; Hm < this.dimension && Um; Hm++) Um = mm[Hm] >= 0 && mm[Hm] <= this.shape[Hm];
-           else Um = !1;
-           return Um ? this.directAddPoint(mm) : null
-         }, Bm.prototype.directAddPoint = function(mm) {
-           var Hm, Um = 0,
-             dm = this.grid.stride,
-             xm = this.samplePoints.length;
-           for (this.processList.push(xm), this.samplePoints.push(mm), this.sampleDistance.push(this.distanceFunction(mm)), Hm = 0; Hm < this.dimension; Hm++) Um += (mm[Hm] / this.cellSize | 0) * dm[Hm];
-           return this.grid.data[Um].push(xm), mm
-         }, Bm.prototype.inNeighbourhood = function(mm) {
- ... (18 more removed lines; see GitHub link above)
+         const wm = new class {
+           get(mm, xm, Qm) {}
+         };
+         class Im {
+           constructor(mm, xm) {
+             this.innerContiguousArray = mm, this.generator = xm, this.outerSparseArray = new Um
```

#### 478. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13543-L13548` → after: `L13469-L13482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13469-L13482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13469-L13482) · [Before (L13543-L13548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13543-L13548)

```diff
-           return !1
-         }, Bm.prototype.next = function() {
-           for (var mm, Hm, Um, dm, Am, Dm, Bm, Pm; this.processList.length > 0;) {
-             if (null === this.currentPoint) {
-               var Lm = this.processList.shift();
-               this.currentPoint = this.samplePoints[Lm], this.currentDistance = this.sampleDistance[Lm]
+           static create(mm, xm, Qm, am) {
+             const Xm = new dm(mm, xm, Qm);
+             for (let Om = xm[0]; Om < xm[0] + mm; Om++)
+               for (let Qm = xm[1]; Qm < xm[1] + mm; Qm++) am.generateAndSet(Om, Qm, Xm);
+             return new Im(Xm, am)
+           }
+           static fromInner(mm, xm, Qm, am, Xm) {
+             return new Im(new dm(xm, Qm, am, mm), Xm)
+           }
+           getOrGenerate(mm, xm, Qm) {
+             if (this.innerContiguousArray.isInBounds(mm, xm)) return this.innerContiguousArray.get(mm, xm, Qm);
+             {
+               const am = this.outerSparseArray.get(mm, xm, Qm);
+               if (void 0 !== am) return am
```

#### 479. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13550-L13552` → after: `L13484-L13538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13484-L13538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13484-L13538) · [Before (L13550-L13552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13550-L13552)

```diff
-             for (dm = this.currentPoint, Am = this.currentDistance, mm = 0; mm < this.maxTries; mm++) {
-               for (Bm = !0, Um = this.minDistancePlusEpsilon + this.deltaDistance * (Am + (1 - Am) * this.bias), 2 === this.dimension ? (Hm = this.rng() * Math.PI * 2, Dm = [Math.cos(Hm), Math.sin(Hm)]) : Dm = xm(this.dimension, this.rng), Pm = 0; Bm && Pm < this.dimension; Pm++) … [truncated]
-               if (Bm && !this.inNeighbourhood(Dm)) return this.directAddPoint(Dm)
+             return this.generator.generateAndSet(mm, xm, this.outerSparseArray), this.outerSparseArray.get(mm, xm, Qm)
+           }
+           viewJustInnerChunk() {
+             return new Nm(wm, this.innerContiguousArray)
+           }
+         }
+         class Em {
+           constructor() {
+             this.columns = new hm
+           }
+           get(mm, xm, Qm, am) {
+             var Xm, Om;
+             return null === (Xm = this.columns.get(mm, xm)) || void 0 === Xm || null === (Om = Xm[Qm]) || void 0 === Om ? void 0 : Om[am]
+           }
+           set(mm, xm, Qm, am, Xm) {
+             const Om = this.columns.getOrCreate(mm, xm);
+ ... (39 more added lines; see GitHub link above)
```

#### 480. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13554` → after: `L13540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13540) · [Before (L13554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13554)

```diff
-             mm === this.maxTries && (this.currentPoint = null)
+             return this.generator.generateAndSet(mm, xm, this.outerSparseArray), this.outerSparseArray.get(mm, xm, Qm, am)
```

#### 481. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13556-L13568` → after: `L13542-L13543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13542-L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13542-L13543) · [Before (L13556-L13568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13556-L13568)

```diff
-           return null
-         }, Bm.prototype.fill = function() {
-           for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
-           return this.samplePoints
-         }, Bm.prototype.getAllPoints = function() {
-           return this.samplePoints
-         }, Bm.prototype.getAllPointsWithDistance = function() {
-           var mm, Hm = new Array(this.samplePoints.length),
-             Um = 0,
-             dm = 0;
-           for (Um = 0; Um < this.samplePoints.length; Um++) {
-             for (mm = new Array(this.dimension + 1), dm = 0; dm < this.dimension; dm++) mm[dm] = this.samplePoints[Um][dm];
-             mm[this.dimension] = this.sampleDistance[Um], Hm[Um] = mm
+           viewJustInnerChunk() {
+             return new Bm(pm, this.innerContiguousArray)
```

#### 482. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13598-L13600` → after: `L13547-L13616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13547-L13616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13547-L13616) · [Before (L13598-L13600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13598-L13600)

```diff
-       66849: (mm, Hm, Um) => {
-         var dm = Um(66853),
-           xm = Um(66881);
+       66576: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           e: () => Ym,
+           f: () => nm,
+           h: () => cm,
+           j: () => Om,
+           k: () => gm,
+           m: () => Xm,
+           p: () => am
+         });
+         const am = {
+             seaLevel: 0,
+             bedrockLevel: -100
+           },
+           Xm = -1e4,
+           Om = 1e4,
+ ... (54 more added lines; see GitHub link above)
```

#### 483. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13603-L13629` → after: `L13619-L13621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13619-L13621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13619-L13621) · [Before (L13603-L13629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13603-L13629)

```diff
-           this.shape = mm.shape, "function" === typeof mm.distanceFunction ? this.implementation = new xm(mm, Hm) : this.implementation = new dm(mm, Hm)
-         }
-         Am.prototype.implementation = null, Am.prototype.addRandomPoint = function() {
-           return this.implementation.addRandomPoint()
-         }, Am.prototype.addPoint = function(mm) {
-           return this.implementation.addPoint(mm)
-         }, Am.prototype.next = function() {
-           return this.implementation.next()
-         }, Am.prototype.fill = function() {
-           return this.implementation.fill()
-         }, Am.prototype.getAllPoints = function() {
-           return this.implementation.getAllPoints()
-         }, Am.prototype.getAllPointsWithDistance = function() {
-           return this.implementation.getAllPointsWithDistance()
-         }, Am.prototype.reset = function() {
-           this.implementation.reset()
- ... (11 more removed lines; see GitHub link above)
+           for (let Qm = 0; Qm < mm.length; Qm++) {
+             const am = Qm + Math.floor(xm.next() * (mm.length - Qm));
+             [mm[Qm], mm[am]] = [mm[am], mm[Qm]]
```

#### 484. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13634-L13656` → after: `L13625-L13636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13625-L13636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13625-L13636) · [Before (L13634-L13656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13634-L13656)

```diff
-       },
-       66857: mm => {
-         mm.exports = {
-           integer: function(mm) {
-             var Hm, Um = mm.length,
-               dm = 1,
-               xm = new Array(Um);
-             for (Hm = Um; Hm > 0; Hm--) xm[Hm - 1] = dm, dm *= mm[Hm - 1];
-             return {
-               stride: xm,
-               data: new Uint32Array(dm)
-             }
-           },
-           array: function(mm) {
-             var Hm, Um, dm = mm.length,
-               xm = 1,
- ... (7 more removed lines; see GitHub link above)
+         class Om {
+           constructor(mm) {
+             if (this.distribution = void 0, mm.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(mm)}`);
+             const xm = new Set;
+             let Qm = 0;
+             for (const Xm of mm) {
+               const am = Xm.value;
+               if (xm.has(am)) throw new Error(`Values must be unique: ${JSON.stringify(mm)}`);
+               xm.add(am);
+               const Om = Xm.weight;
+               if (Om <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(mm)}`);
+               Qm += Om
```

#### 485. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13660-L13667` → after: `L13657-L13664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13657-L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13657-L13664) · [Before (L13660-L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13660-L13667)

```diff
-       },
-       44039: (mm, Hm, Um) => {
-         var dm = Um(44047);
- 
-         function xm(mm) {
-           for (var Hm, Um, xm = 0, Am = mm.length, Dm = 0; Dm < mm.length;) {
-             for (Hm = mm[Dm], Um = 0; Dm < Am && mm[Dm] === Hm;) ++Dm, ++Um;
-             xm += dm.log2(Um) / 7 | 0, xm += dm.log2(Hm >>> 0) / 7 | 0, xm += 2
+         class nm {
+           constructor(mm, xm) {
+             let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+             if (this.offset = void 0, this.multiplier = void 0, mm > xm) throw new Error(`Min must be less than or equal to Max, but Min=${mm} and Max=${xm}`);
+             Qm ? (this.multiplier = mm - xm, this.offset = xm) : (this.multiplier = xm - mm, this.offset = mm)
+           }
+           sample(mm) {
+             return mm.next() * this.multiplier + this.offset
```

#### 486. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13671-L13679` → after: `L13667-L13670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13667-L13670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13667-L13670) · [Before (L13671-L13679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13671-L13679)

```diff
-         Hm.size = xm, Hm.encode = function(mm, Hm) {
-           Hm || (Hm = new Uint8Array(xm(mm)));
-           for (var Um, dm, Am = 0, Dm = Hm.length, Bm = 0; Bm < mm.length;) {
-             for (Um = mm[Bm], dm = 0; Bm < mm.length && mm[Bm] === Um;) ++Bm, ++dm;
-             for (; Am < Dm && dm >= 128;) Hm[Am++] = 128 + (127 & dm), dm >>>= 7;
-             if (Am >= Dm) throw new Error("RLE buffer overflow");
-             for (Hm[Am++] = dm, Um >>>= 0; Am < Dm && Um >= 128;) Hm[Am++] = 128 + (127 & Um), Um >>>= 7;
-             if (Am >= Dm) throw new Error("RLE buffer overflow");
-             Hm[Am++] = Um
+         class gm {
+           constructor(mm, xm) {
+             let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new nm(mm, xm, Qm), !Number.isInteger(mm) || !Number.isInteger(xm)) throw new Error(`Min and Max must be integers, but Min=${mm} and Max=${xm}`)
```

#### 487. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13681-L13689` → after: `L13672-L13682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13672-L13682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13672-L13682) · [Before (L13681-L13689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13681-L13689)

```diff
-           return Hm
-         }, Hm.decode = function(mm, Hm) {
-           for (var Um, dm, xm, Am, Dm = Hm.length, Bm = mm.length, Pm = 0, Lm = 0; Lm < Bm;) {
-             for (Um = 0, dm = 0; Lm < Bm && mm[Lm] >= 128;) Um += (127 & mm[Lm++]) << dm, dm += 7;
-             if (Um += mm[Lm++] << dm, Lm >= Bm) throw new Error("RLE buffer underrun");
-             if (Pm + Um > Dm) throw new Error("Chunk buffer overflow");
-             for (xm = 0, dm = 0; Lm < Bm && mm[Lm] >= 128;) xm += (127 & mm[Lm++]) << dm, dm += 7;
-             if (Lm >= Bm) throw new Error("RLE buffer underrun");
-             for (xm += mm[Lm++] << dm, Am = 0; Am < Um; ++Am) Hm[Pm++] = xm
+           sample(mm) {
+             const xm = this.uniformRealDistribution.sample(mm);
+             return Math.floor(xm)
+           }
+         }
+         class Ym {
+           constructor(mm) {
+             this.probability = mm
+           }
+           sample(mm) {
+             return mm.next() < this.probability
```

#### 488. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13694` → after: `L13686-L13711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13686-L13711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13686-L13711) · [Before (L13694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13694)

```diff
-       44047: (mm, Hm) => {
+       447: (mm, xm, Qm) => {
+         Qm.d(xm, {
+           B: () => Vm,
+           E: () => Ym,
+           F: () => cm,
+           M: () => em,
+           b: () => gm,
+           c: () => nm,
+           d: () => Xm,
+           m: () => Om,
+           p: () => Fm,
+           t: () => Km,
+           x: () => bm
+         });
+         var am = Qm(451);
+         const Xm = 36;
+ ... (10 more added lines; see GitHub link above)
```

#### 489. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13696-L13697` → after: `L13713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13713) · [Before (L13696-L13697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13696-L13697)

```diff
-           var Hm = 32;
-           return (mm &= -mm) && Hm--, 65535 & mm && (Hm -= 16), 16711935 & mm && (Hm -= 8), 252645135 & mm && (Hm -= 4), 858993459 & mm && (Hm -= 2), 1431655765 & mm && (Hm -= 1), Hm
+           return Boolean(mm.treeMinDist && mm.treeMinDist <= 10 && !mm.spectralTreeChance && !mm.pineTreeChance && !mm.jungleTreeChance && !mm.autumnMapleTreeChance)
```

#### 490. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13699-L13745` → after: `L13715-L13717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13715-L13717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13715-L13717) · [Before (L13699-L13745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13699-L13745)

```diff
-         Hm.INT_BITS = 32, Hm.INT_MAX = 2147483647, Hm.INT_MIN = -1 << 31, Hm.sign = function(mm) {
-           return (mm > 0) - (mm < 0)
-         }, Hm.abs = function(mm) {
-           var Hm = mm >> 31;
-           return (mm ^ Hm) - Hm
-         }, Hm.min = function(mm, Hm) {
-           return Hm ^ (mm ^ Hm) & -(mm < Hm)
-         }, Hm.max = function(mm, Hm) {
-           return mm ^ (mm ^ Hm) & -(mm < Hm)
-         }, Hm.isPow2 = function(mm) {
-           return !(mm & mm - 1) && !!mm
-         }, Hm.log2 = function(mm) {
-           var Hm, Um;
-           return Hm = (mm > 65535) << 4, Hm |= Um = ((mm >>>= Hm) > 255) << 3, Hm |= Um = ((mm >>>= Um) > 15) << 2, (Hm |= Um = ((mm >>>= Um) > 3) << 1) | (mm >>>= Um) >> 1
-         }, Hm.log10 = function(mm) {
-           return mm >= 1e9 ? 9 : mm >= 1e8 ? 8 : mm >= 1e7 ? 7 : mm >= 1e6 ? 6 : mm >= 1e5 ? 5 : mm >= 1e4 ? 4 : mm >= 1e3 ? 3 : mm >= 100 ? 2 : mm >= 10 ? 1 : 0
- ... (31 more removed lines; see GitHub link above)
+ 
+         function cm(mm) {
+           return void 0 === mm || null === mm
```

#### 491. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13748` → after: `L13748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13748) · [Before (L13748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13748)

```diff
-       776: mm => {
+       708: mm => {
```

#### 492. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13753` → after: `L13753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13753) · [Before (L13753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13753)

```diff
-         Hm.keys = () => [], Hm.resolve = Hm, Hm.id = 776, mm.exports = Hm
+         xm.keys = () => [], xm.resolve = xm, xm.id = 708, mm.exports = xm
```

#### 493. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13776-L13782` → after: `L13776-L13783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13776-L13783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13776-L13783) · [Before (L13776-L13782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13776-L13782)

```diff
-   }, Um.f = {}, Um.e = mm => Promise.all(Object.keys(Um.f).reduce(((Hm, dm) => (Um.f[dm](mm, Hm), Hm)), [])), Um.u = mm => "static/js/sc9uua." + (97 === mm ? "worldgenTables" : mm) + "." + {
-     97: "8f8ae93f",
-     101: "f2031d2e",
-     102: "5225f76d",
-     103: "fea528e2",
-     104: "702f5ff3",
-     105: "781d6d77"
+   }, Qm.f = {}, Qm.e = mm => Promise.all(Object.keys(Qm.f).reduce(((xm, am) => (Qm.f[am](mm, xm), xm)), [])), Qm.u = mm => "static/js/f61kqq." + (97 === mm ? "worldgenTables" : mm) + "." + {
+     97: "48059149",
+     101: "3e19c9f3",
+     102: "460ca593",
+     103: "5343da84",
+     104: "7bc8f5b9",
+     105: "919b0182",
+     106: "ffd20475"
```

#### 494. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13859` → after: `L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13860) · [Before (L13859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13859)

```diff
-       Um = Hm < 0 ? this.length + Hm : Hm;
+       Qm = xm < 0 ? this.length + xm : xm;
```

#### 495. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13874-L13877` → after: `L13875-L13878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13875-L13878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13875-L13878) · [Before (L13874-L13877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13874-L13877)

```diff
-     yb: () => bm,
-     Eb: () => am,
-     Vb: () => wH,
-     MH: () => km,
+     Cy: () => em,
+     Ry: () => Fm,
+     Hy: () => Cx,
+     sx: () => bm,
```

#### 496. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13880-L13929` → after: `L13881-L13930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13881-L13930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13881-L13930) · [Before (L13880-L13929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13880-L13929)

```diff
-     md: () => Rm,
-     Wb: () => lm,
-     Ob: () => Im,
-     fb: () => Nm,
-     Gb: () => sm,
-     wb: () => pm,
-     Yb: () => Mm,
-     ib: () => Km,
-     ma: () => Qm,
-     Ha: () => qm,
-     Ua: () => cm,
-     da: () => Xm,
-     xa: () => tm,
-     Aa: () => jm,
-     Da: () => Zm,
-     Ba: () => Cm,
- ... (34 more removed lines; see GitHub link above)
+     XQ: () => Vm,
+     me: () => Dm,
+     xe: () => um,
+     Qe: () => Pm,
+     ae: () => tm,
+     Xe: () => Jm,
+     Oe: () => Am,
+     ne: () => Zm,
+     ge: () => km,
+     Ye: () => om,
+     ve: () => Sm,
+     ce: () => Tm,
+     Ke: () => rm,
+     ye: () => dm,
+     ee: () => sm,
+     Fe: () => Gm,
+ ... (34 more added lines; see GitHub link above)
```

#### 497. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13936` → after: `L13937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13937) · [Before (L13936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13936)

```diff
-   var Lm = Um(66792),
+   var cm = Qm(66553),
```

#### 498. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13958` → after: `L13959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13959) · [Before (L13958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13958)

```diff
-       this.__wbg_generation !== RH && IH("yb");
+       this.__wbg_generation !== bx && Dx("Cy");
```

#### 499. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13965` → after: `L13966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13966) · [Before (L13965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13965)

```diff
-       VH.lj6l(mm, 0)
+       Wx.nVIc(mm, 0)
```

#### 500. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13968-L13969` → after: `L13969-L13970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13969-L13970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13969-L13970) · [Before (L13968-L13969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13968-L13969)

```diff
-       this.__wbg_generation !== RH && IH("yb");
-       const Hm = JH(mm, VH.JFJ6, VH.OtTl),
+       this.__wbg_generation !== bx && Dx("Cy");
+       const xm = Nx(mm, Wx.a95s, Wx.boCj),
```

#### 501. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13971` → after: `L13972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13972) · [Before (L13971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13971)

```diff
-       VH.yWg1(this.__wbg_ptr, Hm, Um)
+       Wx.UcIl(this.__wbg_ptr, xm, Qm)
```

#### 502. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13974-L13975` → after: `L13975-L13976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13975-L13976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13975-L13976) · [Before (L13974-L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13974-L13975)

```diff
-       this.__wbg_generation !== RH && IH("yb");
-       const Hm = JH(mm, VH.JFJ6, VH.OtTl),
+       this.__wbg_generation !== bx && Dx("Cy");
+       const xm = Nx(mm, Wx.a95s, Wx.boCj),
```

#### 503. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13977` → after: `L13978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13978) · [Before (L13977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13977)

```diff
-       VH.xXHs(this.__wbg_ptr, Hm, Um)
+       Wx.bshD(this.__wbg_ptr, xm, Qm)
```

#### 504. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13980-L13981` → after: `L13981-L13982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13981-L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13981-L13982) · [Before (L13980-L13981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13980-L13981)

```diff
-       this.__wbg_generation !== RH && IH("yb");
-       return VH.YRGa(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== bx && Dx("Cy");
+       return Wx.FfJy(this.__wbg_ptr) >>> 0
```

#### 505. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13984` → after: `L13985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13985) · [Before (L13984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13984)

```diff
-       const mm = VH.dkV1();
+       const mm = Wx.yehi();
```

#### 506. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13988-L13989` → after: `L13989-L13990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13989-L13990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13989-L13990) · [Before (L13988-L13989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13988-L13989)

```diff
-       this.__wbg_generation !== RH && IH("yb");
-       return VH.r46a(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== bx && Dx("Cy");
+       return Wx.sMmF(this.__wbg_ptr) >>> 0
```

#### 507. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13992-L13993` → after: `L13993-L13994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13993-L13994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13993-L13994) · [Before (L13992-L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13992-L13993)

```diff
-       this.__wbg_generation !== RH && IH("yb");
-       return VH.bLo5(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== bx && Dx("Cy");
+       return Wx.cLIQ(this.__wbg_ptr) >>> 0
```

#### 508. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13996-L13997` → after: `L13997-L13998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13997-L13998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13997-L13998) · [Before (L13996-L13997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13996-L13997)

```diff
-       this.__wbg_generation !== RH && IH("yb");
-       return VH.Huzg(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== bx && Dx("Cy");
+       return Wx.vVSs(this.__wbg_ptr) >>> 0
```

#### 509. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14003` → after: `L14004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14004) · [Before (L14003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14003)

```diff
-       this.__wbg_generation !== RH && IH("Eb");
+       this.__wbg_generation !== bx && Dx("Ry");
```

#### 510. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14010` → after: `L14011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14011) · [Before (L14010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14010)

```diff
-       VH.cMwi(mm, 0)
+       Wx.ViYw(mm, 0)
```

#### 511. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14013-L14014` → after: `L14014-L14015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14014-L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14014-L14015) · [Before (L14013-L14014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14013-L14014)

```diff
-       this.__wbg_generation !== RH && IH("Eb");
-       return VH.XGCy(this.__wbg_ptr, mm) >>> 0
+       this.__wbg_generation !== bx && Dx("Ry");
+       return Wx.hC8i(this.__wbg_ptr, mm) >>> 0
```

#### 512. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14017-L14018` → after: `L14018-L14019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14018-L14019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14018-L14019) · [Before (L14017-L14018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14017-L14018)

```diff
-       this.__wbg_generation !== RH && IH("Eb");
-       return VH.rL9d(this.__wbg_ptr, mm) >>> 0
+       this.__wbg_generation !== bx && Dx("Ry");
+       return Wx.yRhz(this.__wbg_ptr, mm) >>> 0
```

#### 513. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14021` → after: `L14022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14022) · [Before (L14021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14021)

```diff
-       const Hm = VH.oNHx(void 0 === (Um = mm) || null === Um ? Number.MAX_SAFE_INTEGER : mm >>> 0);
+       const xm = Wx.D4y0(void 0 === (Qm = mm) || null === Qm ? Number.MAX_SAFE_INTEGER : mm >>> 0);
```

#### 514. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14026-L14027` → after: `L14027-L14028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14027-L14028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14027-L14028) · [Before (L14026-L14027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14026-L14027)

```diff
-       this.__wbg_generation !== RH && IH("Eb");
-       return VH.yVrz(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== bx && Dx("Ry");
+       return Wx.qG9U(this.__wbg_ptr) >>> 0
```

#### 515. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14030-L14031` → after: `L14031-L14032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14031-L14032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14031-L14032) · [Before (L14030-L14031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14030-L14031)

```diff
-       this.__wbg_generation !== RH && IH("Eb");
-       return VH.F05n(this.__wbg_ptr) >>> 0
+       this.__wbg_generation !== bx && Dx("Ry");
+       return Wx.TDpK(this.__wbg_ptr) >>> 0
```

#### 516. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14034-L14035` → after: `L14035-L14036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14035-L14036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14035-L14036) · [Before (L14034-L14035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14034-L14035)

```diff
-       this.__wbg_generation !== RH && IH("Eb");
-       return VH.UYw5(this.__wbg_ptr, mm) >>> 0
+       this.__wbg_generation !== bx && Dx("Ry");
+       return Wx.sB6I(this.__wbg_ptr, mm) >>> 0
```

#### 517. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14040` → after: `L14041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14041) · [Before (L14040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14040)

```diff
-     const Um = JH(mm, VH.JFJ6, VH.OtTl),
+     const Qm = Nx(mm, Wx.a95s, Wx.boCj),
```

#### 518. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14042` → after: `L14043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14043) · [Before (L14042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14042)

```diff
-       xm = VH.yB0T(Um, dm, Hm);
+       Xm = Wx.FLDN(Qm, am, xm);
```

#### 519. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14047` → after: `L14048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14048) · [Before (L14047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14047)

```diff
-     VH.xt0W()
+     Wx.m5Iv()
```

#### 520. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14051` → after: `L14052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14052) · [Before (L14051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14051)

```diff
-     return VH.skP7() >>> 0
+     return Wx.v4ZB() >>> 0
```

#### 521. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14055` → after: `L14056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14056) · [Before (L14055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14055)

```diff
-     return 0 !== VH.d9o1(mm)
+     return 0 !== Wx.JNhr(mm)
```

#### 522. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14059` → after: `L14060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14060) · [Before (L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14059)

```diff
-     return 0 !== VH.bzrH(mm)
+     return 0 !== Wx.sbEO(mm)
```

#### 523. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14063` → after: `L14064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14064) · [Before (L14063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14063)

```diff
-     VH.dHXM(mm)
+     Wx.bhED(mm)
```

#### 524. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14067` → after: `L14068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14068) · [Before (L14067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14067)

```diff
-     return VH.mcGC() >>> 0
+     return Wx.NUtF() >>> 0
```

#### 525. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14071` → after: `L14072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14072) · [Before (L14071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14071)

```diff
-     return VH.a4mS() >>> 0
+     return Wx.I4fO() >>> 0
```

#### 526. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14075` → after: `L14076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14076) · [Before (L14075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14075)

```diff
-     return 0 !== VH.a1kY()
+     return 0 !== Wx.DW1d()
```

#### 527. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14079` → after: `L14080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14080) · [Before (L14079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14079)

```diff
-     return VH.fYvk() >>> 0
+     return Wx.RNbq() >>> 0
```

#### 528. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14085` → after: `L14086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14086) · [Before (L14085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14085)

```diff
-       const Um = VH.CNRI();
+       const Qm = Wx.MIYo();
```

#### 529. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14088` → after: `L14089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14089) · [Before (L14088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14088)

```diff
-       VH.WK5A(mm, Hm, 1)
+       Wx.Dnue(mm, xm, 1)
```

#### 530. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14093` → after: `L14094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14094) · [Before (L14093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14093)

```diff
-     VH.Avbj(pH(mm))
+     Wx.hbjv(tx(mm))
```

#### 531. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14097` → after: `L14098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14098) · [Before (L14097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14097)

```diff
-     const Hm = nH(mm, VH.JFJ6),
+     const xm = fx(mm, Wx.a95s),
```

#### 532. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14099` → after: `L14100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14100) · [Before (L14099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14099)

```diff
-     return VH.jmVL(Hm, Um) >>> 0
+     return Wx.CXgL(xm, Qm) >>> 0
```

#### 533. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14103` → after: `L14104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14104) · [Before (L14103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14103)

```diff
-     return VH.WnUl(mm, Hm, Um) >>> 0
+     return Wx.PfS2(mm, xm, Qm) >>> 0
```

#### 534. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14107` → after: `L14108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14108) · [Before (L14107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14107)

```diff
-     return VH.p7u2() >>> 0
+     return Wx.vZ3u() >>> 0
```

#### 535. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14111` → after: `L14112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14112) · [Before (L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14111)

```diff
-     return VH.QpTp(mm, Hm, Um, dm, xm) >>> 0
+     return Wx.Vpks(mm, xm, Qm, am, Xm) >>> 0
```

#### 536. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14115` → after: `L14116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14116) · [Before (L14115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14115)

```diff
-     return VH.w0E5() >>> 0
+     return Wx.VB8U() >>> 0
```

#### 537. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14119` → after: `L14120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14120) · [Before (L14119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14119)

```diff
-     return VH.mgdt() >>> 0
+     return Wx.uAIy() >>> 0
```

#### 538. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14123` → after: `L14124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14124) · [Before (L14123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14123)

```diff
-     const Am = oH(xm, VH.JFJ6),
+     const Om = hx(Xm, Wx.a95s),
```

#### 539. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14125` → after: `L14126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14126) · [Before (L14125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14125)

```diff
-     return VH.gJtU(mm, Hm, Um, dm, Am, Dm) >>> 0
+     return Wx.oNu3(mm, xm, Qm, am, Om, nm) >>> 0
```

#### 540. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14129` → after: `L14130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14130) · [Before (L14129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14129)

```diff
-     return VH.lxsw(mm, Hm, Um, dm, xm, Am, Dm, Bm) >>> 0
+     return Wx.Umtt(mm, xm, Qm, am, Xm, Om, nm, gm) >>> 0
```

#### 541. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14133` → after: `L14134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14134) · [Before (L14133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14133)

```diff
-     return VH.WCIn() >>> 0
+     return Wx.Eh8a() >>> 0
```

#### 542. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14137` → after: `L14138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14138) · [Before (L14137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14137)

```diff
-     return VH.ppnZ() >>> 0
+     return Wx.Bg2x() >>> 0
```

#### 543. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14141` → after: `L14142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14142) · [Before (L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14141)

```diff
-     const Um = zH(mm, VH.JFJ6),
+     const Qm = Ux(mm, Wx.a95s),
```

#### 544. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14143` → after: `L14144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14144) · [Before (L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14143)

```diff
-       xm = nH(Hm, VH.JFJ6),
+       Xm = fx(xm, Wx.a95s),
```

#### 545. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14145` → after: `L14146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14146) · [Before (L14145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14145)

```diff
-     return VH.GV3o(Um, dm, xm, Am) >>> 0
+     return Wx.Pjtf(Qm, am, Xm, Om) >>> 0
```

#### 546. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14149` → after: `L14150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14150) · [Before (L14149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14149)

```diff
-     return VH.Ua4f() >>> 0
+     return Wx.ygqk() >>> 0
```

#### 547. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14153` → after: `L14154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14154) · [Before (L14153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14153)

```diff
-     return VH.BWWN(mm, Hm, Um, dm, xm, Am) >>> 0
+     return Wx.FmwO(mm, xm, Qm, am, Xm, Om) >>> 0
```

#### 548. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14157` → after: `L14158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14158) · [Before (L14157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14157)

```diff
-     const Mm = nH(dm, VH.JFJ6),
+     const Am = fx(am, Wx.a95s),
```

#### 549. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14159` → after: `L14160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14160) · [Before (L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14159)

```diff
-       Qm = nH(xm, VH.JFJ6),
+       km = fx(Xm, Wx.a95s),
```

#### 550. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14161` → after: `L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14162) · [Before (L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14161)

```diff
-       cm = nH(Am, VH.JFJ6),
+       Sm = fx(Om, Wx.a95s),
```

#### 551. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14163` → after: `L14164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14164) · [Before (L14163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14163)

```diff
-       tm = nH(Dm, VH.JFJ6),
+       rm = fx(nm, Wx.a95s),
```

#### 552. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14165` → after: `L14166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14166) · [Before (L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14165)

```diff
-       Zm = oH(Bm, VH.JFJ6),
+       sm = hx(gm, Wx.a95s),
```

#### 553. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14167` → after: `L14168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14168) · [Before (L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14167)

```diff
-       nm = zH(Pm, VH.JFJ6),
+       fm = Ux(Ym, Wx.a95s),
```

#### 554. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14169` → after: `L14170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14170) · [Before (L14169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14169)

```diff
-       zm = oH(Lm, VH.JFJ6),
+       Um = hx(cm, Wx.a95s),
```

#### 555. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14171` → after: `L14172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14172) · [Before (L14171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14171)

```diff
-       um = oH(Fm, VH.JFJ6),
+       wm = hx(Km, Wx.a95s),
```

#### 556. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14173` → after: `L14174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14174) · [Before (L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14173)

```diff
-       em = oH(hm, VH.JFJ6),
+       Em = hx(ym, Wx.a95s),
```

#### 557. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14175` → after: `L14176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14176) · [Before (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14175)

```diff
-       rm = oH(bm, VH.JFJ6),
+       pm = hx(em, Wx.a95s),
```

#### 558. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14177` → after: `L14178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14178) · [Before (L14177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14177)

```diff
-       ym = oH(am, VH.JFJ6),
+       Mm = hx(Fm, Wx.a95s),
```

#### 559. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14179` → after: `L14180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14180) · [Before (L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14179)

```diff
-       Vm = oH(Rm, VH.JFJ6),
+       Wm = hx(Vm, Wx.a95s),
```

#### 560. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14181` → after: `L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14182) · [Before (L14181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14181)

```diff
-     return VH.DfSV(mm, Hm, Um, Mm, Km, Qm, qm, cm, Xm, tm, jm, Zm, Cm, nm, om, zm, Jm, um, Tm, em, Sm, rm, gm, ym, Em, km, Vm, Wm, lm, Im, Nm, sm, pm) >>> 0
+     return Wx.EGiS(mm, xm, Qm, Am, Zm, km, om, Sm, Tm, rm, dm, sm, Gm, fm, hm, Um, Nm, wm, Im, Em, Bm, pm, lm, Mm, im, bm, Wm, jm, Dm, um, Pm, tm, Jm) >>> 0
```

#### 561. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14185` → after: `L14186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14186) · [Before (L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14185)

```diff
-     const dm = nH(Hm, VH.JFJ6),
+     const am = fx(xm, Wx.a95s),
```

#### 562. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14187` → after: `L14188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14188) · [Before (L14187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14187)

```diff
-       Am = nH(Um, VH.JFJ6),
+       Om = fx(Qm, Wx.a95s),
```

#### 563. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14189` → after: `L14190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14190) · [Before (L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14189)

```diff
-     return VH.EZ6Q(mm, dm, xm, Am, Dm)
+     return Wx.uutv(mm, am, Xm, Om, nm)
```

#### 564. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14193` → after: `L14194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14194) · [Before (L14193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14193)

```diff
-     return VH.w0Gq() >>> 0
+     return Wx.CCTB() >>> 0
```

#### 565. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14200` → after: `L14201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14201) · [Before (L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14200)

```diff
-       }(dm, VH.JFJ6),
+       }(am, Wx.a95s),
```

#### 566. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14202` → after: `L14203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14203) · [Before (L14202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14202)

```diff
-       Bm = oH(xm, VH.JFJ6),
+       gm = hx(Xm, Wx.a95s),
```

#### 567. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14204` → after: `L14205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14205) · [Before (L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14204)

```diff
-     return VH.faV5(mm, Hm, Um, Am, Dm, Bm, Pm)
+     return Wx.XwOB(mm, xm, Qm, Om, nm, gm, Ym)
```

#### 568. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14208` → after: `L14209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14209) · [Before (L14208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14208)

```diff
-     const Am = oH(mm, VH.JFJ6),
+     const Om = hx(mm, Wx.a95s),
```

#### 569. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14210` → after: `L14211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14211) · [Before (L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14210)

```diff
-       Bm = oH(Hm, VH.JFJ6),
+       gm = hx(xm, Wx.a95s),
```

#### 570. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14212` → after: `L14213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14213) · [Before (L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14212)

```diff
-       Lm = oH(Um, VH.JFJ6),
+       cm = hx(Qm, Wx.a95s),
```

#### 571. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14214` → after: `L14215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14215) · [Before (L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14214)

```diff
-       hm = oH(dm, VH.JFJ6),
+       ym = hx(am, Wx.a95s),
```

#### 572. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14216` → after: `L14217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14217) · [Before (L14216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14216)

```diff
-       am = oH(xm, VH.JFJ6),
+       Fm = hx(Xm, Wx.a95s),
```

#### 573. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14218` → after: `L14219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14219) · [Before (L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14218)

```diff
-     VH.geQ6(Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km)
+     Wx.LFup(Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm)
```

#### 574. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14222` → after: `L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14223) · [Before (L14222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14222)

```diff
-     VH.Z6rj(mm, Hm, Um, dm)
+     Wx.D6N4(mm, xm, Qm, am)
```

#### 575. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14226` → after: `L14227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14227) · [Before (L14226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14226)

```diff
-     const Um = zH(mm, VH.JFJ6),
+     const Qm = Ux(mm, Wx.a95s),
```

#### 576. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14228` → after: `L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14229) · [Before (L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14228)

```diff
-       xm = nH(Hm, VH.JFJ6),
+       Xm = fx(xm, Wx.a95s),
```

#### 577. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14230` → after: `L14231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14231) · [Before (L14230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14230)

```diff
-     return VH.CVG6(Um, dm, xm, Am) >>> 0
+     return Wx.n2jE(Qm, am, Xm, Om) >>> 0
```

#### 578. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14234` → after: `L14235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14235) · [Before (L14234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14234)

```diff
-     return VH.tCSg(mm, Hm, Um, dm, xm) >>> 0
+     return Wx.IKJo(mm, xm, Qm, am, Xm) >>> 0
```

#### 579. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14238` → after: `L14239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14239) · [Before (L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14238)

```diff
-     return VH.pQ8y() >>> 0
+     return Wx.Tw3L() >>> 0
```

#### 580. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14242` → after: `L14243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14243) · [Before (L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14242)

```diff
-     const xm = nH(mm, VH.JFJ6),
+     const Xm = fx(mm, Wx.a95s),
```

#### 581. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14244` → after: `L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14245) · [Before (L14244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14244)

```diff
-       Dm = oH(Hm, VH.JFJ6),
+       nm = hx(xm, Wx.a95s),
```

#### 582. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14246` → after: `L14247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14247) · [Before (L14246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14246)

```diff
-       Pm = zH(Um, VH.JFJ6),
+       Ym = Ux(Qm, Wx.a95s),
```

#### 583. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14248` → after: `L14249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14249) · [Before (L14248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14248)

```diff
-       Fm = zH(dm, VH.JFJ6),
+       Km = Ux(am, Wx.a95s),
```

#### 584. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14250` → after: `L14251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14251) · [Before (L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14250)

```diff
-     return VH.fsXV(xm, Am, Dm, Bm, Pm, Lm, Fm, hm) >>> 0
+     return Wx.oATf(Xm, Om, nm, gm, Ym, cm, Km, ym) >>> 0
```

#### 585. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14254` → after: `L14255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14255) · [Before (L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14254)

```diff
-     const Bm = nH(mm, VH.JFJ6),
+     const gm = fx(mm, Wx.a95s),
```

#### 586. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14256` → after: `L14257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14257) · [Before (L14256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14256)

```diff
-       Lm = oH(Hm, VH.JFJ6),
+       cm = hx(xm, Wx.a95s),
```

#### 587. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14258` → after: `L14259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14259) · [Before (L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14258)

```diff
-       hm = zH(Um, VH.JFJ6),
+       ym = Ux(Qm, Wx.a95s),
```

#### 588. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14260` → after: `L14261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14261) · [Before (L14260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14260)

```diff
-       am = zH(dm, VH.JFJ6),
+       Fm = Ux(am, Wx.a95s),
```

#### 589. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14262` → after: `L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14263) · [Before (L14262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14262)

```diff
-       Rm = zH(xm, VH.JFJ6),
+       Vm = Ux(Xm, Wx.a95s),
```

#### 590. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14264` → after: `L14265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14265) · [Before (L14264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14264)

```diff
-     return VH.ijxJ(Bm, Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Am, Dm) >>> 0
+     return Wx.A6c9(gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, Om, nm) >>> 0
```

#### 591. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14268` → after: `L14269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14269) · [Before (L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14268)

```diff
-     return VH.eSyE(mm, Hm, Um)
+     return Wx.O0Mg(mm, xm, Qm)
```

#### 592. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14272` → after: `L14273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14273) · [Before (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14272)

```diff
-     VH.FkOw()
+     Wx.q8dw()
```

#### 593. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14276` → after: `L14277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14277) · [Before (L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14276)

```diff
-     const Am = nH(mm, VH.JFJ6),
+     const Om = fx(mm, Wx.a95s),
```

#### 594. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14278` → after: `L14279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14279) · [Before (L14278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14278)

```diff
-       Bm = VH.cDQi(Am, Dm, Hm, Um, dm, xm);
+       gm = Wx.hzS7(Om, nm, xm, Qm, am, Xm);
```

#### 595. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14280` → after: `L14281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14281) · [Before (L14280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14280)

```diff
-     return 0 !== Bm[0] && (Pm = MH(Bm[0], Bm[1]).slice(), VH.WK5A(Bm[0], 8 * Bm[1], 8)), Pm
+     return 0 !== gm[0] && (Ym = Jx(gm[0], gm[1]).slice(), Wx.Dnue(gm[0], 8 * gm[1], 8)), Ym
```

#### 596. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14285` → after: `L14286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14286) · [Before (L14285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14285)

```diff
-       const Bm = nH(mm, VH.JFJ6),
+       const gm = fx(mm, Wx.a95s),
```

#### 597. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14287` → after: `L14288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14288) · [Before (L14287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14287)

```diff
-         Lm = VH.OOBe(Bm, Pm, Hm, Um, dm, xm, Am, function(mm) {
+         cm = Wx.Feh5(gm, Ym, xm, Qm, am, Xm, Om, function(mm) {
```

#### 598. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14292` → after: `L14293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14293) · [Before (L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14292)

```diff
-       return 0 !== Lm[0] && (Fm = MH(Lm[0], Lm[1]).slice(), VH.WK5A(Lm[0], 8 * Lm[1], 8)), Fm
+       return 0 !== cm[0] && (Km = Jx(cm[0], cm[1]).slice(), Wx.Dnue(cm[0], 8 * cm[1], 8)), Km
```

#### 599. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14299` → after: `L14300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14300) · [Before (L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14299)

```diff
-     const Bm = zH(mm, VH.JFJ6),
+     const gm = Ux(mm, Wx.a95s),
```

#### 600. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14301` → after: `L14302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14302) · [Before (L14301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14301)

```diff
-       Lm = nH(Hm, VH.JFJ6),
+       cm = fx(xm, Wx.a95s),
```

#### 601. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14303` → after: `L14304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14304) · [Before (L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14303)

```diff
-       hm = zH(dm, VH.JFJ6),
+       ym = Ux(am, Wx.a95s),
```

#### 602. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14305` → after: `L14306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14306) · [Before (L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14305)

```diff
-       am = nH(xm, VH.JFJ6),
+       Fm = fx(Xm, Wx.a95s),
```

#### 603. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14307` → after: `L14308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14308) · [Before (L14307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14307)

```diff
-       Rm = zH(Am, VH.JFJ6),
+       Vm = Ux(Om, Wx.a95s),
```

#### 604. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14309` → after: `L14310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14310) · [Before (L14309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14309)

```diff
-       Im = nH(Dm, VH.JFJ6),
+       um = fx(nm, Wx.a95s),
```

#### 605. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14311` → after: `L14312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14312) · [Before (L14311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14311)

```diff
-     return VH.R0fM(Bm, Pm, Lm, Fm, Um, hm, bm, am, km, Rm, lm, Im, Nm) >>> 0
+     return Wx.FigN(gm, Ym, cm, Km, Qm, ym, em, Fm, bm, Vm, Dm, um, Pm) >>> 0
```

#### 606. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14315` → after: `L14316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14316) · [Before (L14315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14315)

```diff
-     return VH.XjKa() >>> 0
+     return Wx.wiUE() >>> 0
```

#### 607. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14319` → after: `L14320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14320) · [Before (L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14319)

```diff
-     return VH.DrmA() >>> 0
+     return Wx.yAbE() >>> 0
```

#### 608. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14323` → after: `L14324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14324) · [Before (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14323)

```diff
-     return VH.CzyQ(mm, Hm, Um, dm, xm, Am) >>> 0
+     return Wx.vxs8(mm, xm, Qm, am, Xm, Om) >>> 0
```

#### 609. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14327` → after: `L14328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14328) · [Before (L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14327)

```diff
-     return VH.qWma(mm, Hm, Um, dm, xm, Am, Dm, Bm) >>> 0
+     return Wx.HrRi(mm, xm, Qm, am, Xm, Om, nm, gm) >>> 0
```

#### 610. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14331` → after: `L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14332) · [Before (L14331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14331)

```diff
-     return VH.N7sZ() >>> 0
+     return Wx.gMcR() >>> 0
```

#### 611. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14335` → after: `L14336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14336) · [Before (L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14335)

```diff
-     return VH.nMi0() >>> 0
+     return Wx.QWzi() >>> 0
```

#### 612. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14339` → after: `L14340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14340) · [Before (L14339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14339)

```diff
-     return VH.EU7B() >>> 0
+     return Wx.cGfd() >>> 0
```

#### 613. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14343` → after: `L14344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14344) · [Before (L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14343)

```diff
-     return VH.vpVl() >>> 0
+     return Wx.VfnE() >>> 0
```

#### 614. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14347` → after: `L14348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14348) · [Before (L14347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14347)

```diff
-     return VH.cm3b(mm, Hm, Um, dm) >>> 0
+     return Wx.cNyn(mm, xm, Qm, am) >>> 0
```

#### 615. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14351` → after: `L14352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14352) · [Before (L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14351)

```diff
-     return VH.voCp() >>> 0
+     return Wx.oifx() >>> 0
```

#### 616. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14357` → after: `L14358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14358) · [Before (L14357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14357)

```diff
-       jCf4: {
+       JnNO: {
```

#### 617. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14359` → after: `L14360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14360) · [Before (L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14359)

```diff
-         O4DI: function(mm, Hm) {
+         aqXk: function(mm, xm) {
```

#### 618. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14362` → after: `L14363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14363) · [Before (L14362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14362)

```diff
-         RaKW: function(mm, Hm) {
+         KlMx: function(mm, xm) {
```

#### 619. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14365` → after: `L14366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14366) · [Before (L14365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14365)

```diff
-         ZBeK: function(mm, Hm, Um, dm) {
+         AHur: function(mm, xm, Qm, am) {
```

#### 620. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14368` → after: `L14369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14369) · [Before (L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14368)

```diff
-         fV4U: function(mm) {
+         jIUE: function(mm) {
```

#### 621. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14371` → after: `L14372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14372) · [Before (L14371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14371)

```diff
-         tJbl: function(mm, Hm) {
+         VBBW: function(mm, xm) {
```

#### 622. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14374` → after: `L14375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14375) · [Before (L14374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14374)

```diff
-         MgK8: function(mm) {
+         F7Ld: function(mm) {
```

#### 623. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14397-L14398` → after: `L14398-L14399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14398-L14399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14398-L14399) · [Before (L14397-L14398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14397-L14398)

```diff
-   let NH = lH((mm => VH.lj6l(mm, 1))),
-     sH = lH((mm => VH.cMwi(mm, 1)));
+   let ux = Vx((mm => Wx.nVIc(mm, 1))),
+     Px = Vx((mm => Wx.ViYw(mm, 1)));
```

#### 624. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14502` → after: `L14503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14503) · [Before (L14502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14502)

```diff
-     return EH = mm, VH = mm.exports, yH = Hm, KH = null, cH = null, vH = null, XH = null, VH.pkTT(), VH
+     return ix = mm, Wx = mm.exports, Mx = xm, Ax = null, ox = null, Sx = null, Tx = null, Wx.jN8P(), Wx
```

#### 625. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14555` → after: `L14556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14556) · [Before (L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14555)

```diff
-     VH = void 0, EH = void 0, KH = null, cH = null, vH = null, XH = null, ZH = new Array(1024).fill(void 0), ZH.push(void 0, null, !0, !1), CH = ZH.length, RH++, NH = lH((mm => VH.lj6l(mm, 1))), sH = lH((mm => VH.cMwi(mm, 1)))
+     Wx = void 0, ix = void 0, Ax = null, ox = null, Sx = null, Tx = null, sx = new Array(1024).fill(void 0), sx.push(void 0, null, !0, !1), Gx = sx.length, bx++, ux = Vx((mm => Wx.nVIc(mm, 1))), Px = Vx((mm => Wx.ViYw(mm, 1)))
```

#### 626. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14597` → after: `L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14598) · [Before (L14597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14597)

```diff
-     return null === UU ? "not failed" : `${UU}: ${(mm=dU)instanceof Error?`${mm.name}: ${mm.message}`:String(mm)}`;
+     return null === QQ ? "not failed" : `${QQ}: ${(mm=aQ)instanceof Error?`${mm.name}: ${mm.message}`:String(mm)}`;
```

#### 627. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14602` → after: `L14603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14603) · [Before (L14602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14602)

```diff
-     if (!aU()) throw new Error(`Bloxd wasm is not ready (${kU()}): check isBloxdWasmReady() first`);
+     if (!eQ()) throw new Error(`Bloxd wasm is not ready (${FQ()}): check isBloxdWasmReady() first`);
```

#### 628. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14651` → after: `L14652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14652) · [Before (L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14651)

```diff
-       ma: xm
+       ge: Xm
```

#### 629. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14667` → after: `L14668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14668) · [Before (L14667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14667)

```diff
-     HU = "failed", UU = Hm, dU = mm, xU = !1, console.error(`Bloxd wasm failed (${Hm}):`, mm);
+     xQ = "failed", QQ = xm, aQ = mm, XQ = !1, console.error(`Bloxd wasm failed (${xm}):`, mm);
```

#### 630. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14683-L14684` → after: `L14684-L14685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14684-L14685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14684-L14685) · [Before (L14683-L14684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14683-L14684)

```diff
-       if (!aU()) throw new Error(`Bloxd wasm is not ready (${kU()}): check isBloxdWasmReady() first`);
-       if (PU !== mm) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${Hm}`)
+       if (!eQ()) throw new Error(`Bloxd wasm is not ready (${FQ()}): check isBloxdWasmReady() first`);
+       if (YQ !== mm) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${xm}`)
```

#### 631. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14693-L14694` → after: `L14694-L14695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14694-L14695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14694-L14695) · [Before (L14693-L14694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14693-L14694)

```diff
-       reserveUpFront: Hm => mm().fb(Hm),
-       reserveAhead: Hm => mm().Ob(Hm),
+       reserveUpFront: xm => mm().Qe(xm),
+       reserveAhead: xm => mm().xe(xm),
```

#### 632. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14696` → after: `L14697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14697) · [Before (L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14696)

```diff
-         mm().Gb(Hm)
+         mm().ae(xm)
```

#### 633. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14698` → after: `L14699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14699) · [Before (L14698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14698)

```diff
-       lowWater: () => vU[mm().Wb()] ?? "none",
+       lowWater: () => SQ[mm().me()] ?? "none",
```

#### 634. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14721-L14723` → after: `L14722-L14724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14722-L14724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14722-L14724) · [Before (L14721-L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14721-L14723)

```diff
-       }(mm().wb()),
-       takeBallast: () => mm().Yb(),
-       takePressure: () => mm().ib()
+       }(mm().Xe()),
+       takeBallast: () => mm().Oe(),
+       takePressure: () => mm().ne()
```

#### 635. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14742-L14743` → after: `L14743-L14744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14743-L14744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14743-L14744) · [Before (L14742-L14743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14742-L14743)

```diff
-   var ZU = Um(66845),
-     CU = Um(469);
+   var sQ = Qm(66604),
+     GQ = Qm(447);
```

#### 636. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14763` → after: `L14764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14764) · [Before (L14763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14763)

```diff
-     return (0, CU.I)(mm) ? zU.Forest : oU.has(mm.key) ? zU.Open : zU.Other
+     return (0, GQ.E)(mm) ? UQ.Forest : hQ.has(mm.key) ? UQ.Open : UQ.Other
```

#### 637. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14777` → after: `L14778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14778) · [Before (L14777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14777)

```diff
-           EB: Hm
+           Ig: xm
```

#### 638. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14780` → after: `L14781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14781) · [Before (L14780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14780)

```diff
-     return Um.sort(((mm, Hm) => mm.EB - Hm.EB))
+     return Qm.sort(((mm, xm) => mm.Ig - xm.Ig))
```

#### 639. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14794-L14795` → after: `L14794-L14799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14794-L14799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14794-L14799) · [Before (L14794-L14795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14794-L14795)

```diff
-   function gU() {
-     return rU ??= function() {
+   function pQ(mm) {
+     let xm = null;
+     return () => (xm ??= mm(), xm)
+   }
+   const lQ = pQ((() => EQ(fQ.searchRadius))),
+     MQ = pQ((() => {
```

#### 640. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14804` → after: `L14807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14807) · [Before (L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14804)

```diff
-             EB: Hm
+             Ig: xm
```

#### 641. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14809-L14810` → after: `L14812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14812) · [Before (L14809-L14810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14809-L14810)

```diff
-     }(), rU
-   }
+     }));
```

#### 642. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14882-L14884` → after: `L14884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14884) · [Before (L14882-L14884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14882-L14884)

```diff
-       } = nU, {
-         search: Am
-       } = gU(), Dm = [];
+       } = fQ, Om = lQ(), nm = [];
```

#### 643. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14909` → after: `L14909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14909) · [Before (L14909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14909)

```diff
-         mU: !1
+         eQ: !1
```

#### 644. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14913-L14914` → after: `L14913-L14914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14913-L14914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14913-L14914) · [Before (L14913-L14914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14913-L14914)

```diff
-         mU: km
-       } = am, Rm = null !== (Fm = null === Bm || void 0 === Bm ? void 0 : Bm.YH) && void 0 !== Fm ? Fm : null, {
+         eQ: bm
+       } = Fm, Vm = null !== (Km = null === gm || void 0 === gm ? void 0 : gm.KQ) && void 0 !== Km ? Km : null, {
```

#### 645. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14916` → after: `L14916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14916) · [Before (L14916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14916)

```diff
-       } = Um(66951), Im = function(mm, Hm, Um) {
+       } = Qm(66713), um = function(mm, xm, Qm) {
```

#### 646. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14918` → after: `L14918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14918) · [Before (L14918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14918)

```diff
-         for (const Bm of mm.wH) md(Bm, Um);
+         for (const gm of mm.cQ) xa(gm, Qm);
```

#### 647. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14921` → after: `L14921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14921) · [Before (L14921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14921)

```diff
-           wH: mm.wH,
+           cQ: mm.cQ,
```

#### 648. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14927` → after: `L14927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14927) · [Before (L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14927)

```diff
-           throw new Error(`Custom world-gen terrain "${dm.name}" is not in this generator's catalogue (${mm.length>0?mm.join(", "):"empty"})`)
+           throw new Error(`Custom world-gen terrain "${am.name}" is not in this generator's catalogue (${mm.length>0?mm.join(", "):"empty"})`)
```

#### 649. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14932` → after: `L14932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14932) · [Before (L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14932)

```diff
-               if (null !== mm.GH) throw new Error(`Custom world-gen terrain "${mm.name}" takes no options`);
+               if (null !== mm.vQ) throw new Error(`Custom world-gen terrain "${mm.name}" takes no options`);
```

#### 650. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14936-L14937` → after: `L14936-L14937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14936-L14937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14936-L14937) · [Before (L14936-L14937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14936-L14937)

```diff
-             if (null !== mm.GH) try {
-               Um = JSON.parse(mm.GH)
+             if (null !== mm.vQ) try {
+               Qm = JSON.parse(mm.vQ)
```

#### 651. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14939` → after: `L14939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14939) · [Before (L14939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14939)

```diff
-               throw new Error(`Custom world-gen terrain "${mm.name}" has invalid optionsJson: ${String(dm)}`, {
+               throw new Error(`Custom world-gen terrain "${mm.name}" has invalid optionsJson: ${String(am)}`, {
```

#### 652. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14946` → after: `L14946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14946) · [Before (L14946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14946)

```diff
-           wH: mm.wH,
+           cQ: mm.cQ,
```

#### 653. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14949` → after: `L14949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14949) · [Before (L14949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14949)

```diff
-       }(null !== (hm = null === Bm || void 0 === Bm ? void 0 : Bm.WH) && void 0 !== hm ? hm : null, Pm, Hm);
+       }(null !== (ym = null === gm || void 0 === gm ? void 0 : gm.nQ) && void 0 !== ym ? ym : null, Ym, xm);
```

#### 654. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14951` → after: `L14951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14951) · [Before (L14951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14951)

```diff
-       const Nm = null !== (bm = null === Bm || void 0 === Bm ? void 0 : Bm.layers) && void 0 !== bm ? bm : [];
+       const Pm = null !== (em = null === gm || void 0 === gm ? void 0 : gm.layers) && void 0 !== em ? em : [];
```

#### 655. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14954` → after: `L14954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14954) · [Before (L14954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14954)

```diff
-         const Um = [...mm].sort(((mm, Hm) => mm.kH - Hm.kH));
+         const Qm = [...mm].sort(((mm, xm) => mm.Ax - xm.Ax));
```

#### 656. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14956` → after: `L14956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14956) · [Before (L14956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14956)

```diff
-           if (Um[dm].kH < Um[dm - 1].RH) throw new Error(`Custom world-gen layers overlap: [${Um[dm-1].kH}, ${Um[dm-1].RH}) and [${Um[dm].kH}, ${Um[dm].RH})`)
+           if (Qm[am].Ax < Qm[am - 1].Zx) throw new Error(`Custom world-gen layers overlap: [${Qm[am-1].Ax}, ${Qm[am-1].Zx}) and [${Qm[am].Ax}, ${Qm[am].Zx})`)
```

#### 657. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14968` → after: `L14968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14968) · [Before (L14968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14968)

```diff
-         if (Um >= xm.kH && Um < xm.RH) return Am.getChunk(mm, Hm, Um - xm.lH, dm);
+         if (Qm >= Xm.Ax && Qm < Xm.Zx) return Om.getChunk(mm, xm, Qm - Xm.kx, am);
```

#### 658. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14989` → after: `L14989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14989) · [Before (L14989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14989)

```diff
-         const Hm = new Int16Array(CU.z * CU.z * 2);
+         const xm = new Int16Array(GQ.t * GQ.t * 2);
```

#### 659. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14991-L14992` → after: `L14991-L14992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14991-L14992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14991-L14992) · [Before (L14991-L14992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14991-L14992)

```diff
-         for (let dm = 0; dm < CU.z; dm++)
-           for (let xm = 0; xm < CU.z; xm++) {
+         for (let am = 0; am < GQ.t; am++)
+           for (let Xm = 0; Xm < GQ.t; Xm++) {
```

#### 660. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L14994` → after: `L14994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R14994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L14994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14994) · [Before (L14994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L14994)

```diff
-               lH: Am,
+               kx: Om,
```

#### 661. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15020-L15021` → after: `L15020-L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15020-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15020-L15021) · [Before (L15020-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15020-L15021)

```diff
-     if (mm.kH >= mm.RH) throw new Error(`Custom world-gen layer has minY (${mm.kH}) >= maxY (${mm.RH})`);
-     if (mm.kH % CU.z !== 0 || mm.RH % CU.z !== 0 || mm.lH % CU.z !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${CU.z}); got minY=${mm.kH}, maxY=${mm.RH}, groundY=${mm.lH}`);
+     if (mm.Ax >= mm.Zx) throw new Error(`Custom world-gen layer has minY (${mm.Ax}) >= maxY (${mm.Zx})`);
+     if (mm.Ax % GQ.t !== 0 || mm.Zx % GQ.t !== 0 || mm.kx % GQ.t !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${GQ.t}); got minY=${mm.Ax}, maxY=${mm.Zx}, groundY=${mm.kx}`);
```

#### 662. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15023-L15026` → after: `L15023-L15026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15023-L15026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15023-L15026) · [Before (L15023-L15026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15023-L15026)

```diff
-         if (void 0 === (0, CU.F)(mm.pH, Hm)) throw new Error(`Custom world-gen caves lavaPitBlock "${mm.pH}" not found in blockMetadata`);
-         if (mm.KH)
-           for (const Um of mm.KH) GU(Um, Hm)
-       }(mm.NH, Hm), 0 === mm.JH.length) throw new Error("Custom world-gen layer must have at least one biome");
+         if (void 0 === (0, GQ.B)(mm.Gx, xm)) throw new Error(`Custom world-gen caves lavaPitBlock "${mm.Gx}" not found in blockMetadata`);
+         if (mm.hx)
+           for (const Qm of mm.hx) CQ(Qm, xm)
+       }(mm.Sx, xm), 0 === mm.zx.length) throw new Error("Custom world-gen layer must have at least one biome");
```

#### 663. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15028` → after: `L15028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15028) · [Before (L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15028)

```diff
-     for (const dm of mm.JH) iU(dm, Hm), Um += dm.frequency;
+     for (const am of mm.zx) ma(am, xm), Qm += am.frequency;
```

#### 664. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15030` → after: `L15030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15030) · [Before (L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15030)

```diff
-     for (const dm of mm.gH) md(dm, Hm)
+     for (const am of mm.xQ) xa(am, xm)
```

#### 665. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15036-L15038` → after: `L15036-L15038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15036-L15038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15036-L15038) · [Before (L15036-L15038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15036-L15038)

```diff
-       qH: dm,
-       cH: xm,
-       vH: Am
+       Nx: am,
+       wx: Xm,
+       Ix: Om
```

#### 666. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15040-L15041` → after: `L15040-L15041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15040-L15041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15040-L15041) · [Before (L15040-L15041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15040-L15041)

```diff
-     if (void 0 === (0, CU.F)(Um, Hm)) throw new Error(`Custom world-gen cave decoration blockName "${Um}" not found in blockMetadata`);
-     if (!dm && !xm && !Am) throw new Error(`Custom world-gen cave decoration "${Um}" must allow at least one of floor/walls/ceiling anchoring`);
+     if (void 0 === (0, GQ.B)(Qm, xm)) throw new Error(`Custom world-gen cave decoration blockName "${Qm}" not found in blockMetadata`);
+     if (!am && !Xm && !Om) throw new Error(`Custom world-gen cave decoration "${Qm}" must allow at least one of floor/walls/ceiling anchoring`);
```

#### 667. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15044-L15045` → after: `L15044-L15045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15044-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15044-L15045) · [Before (L15044-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15044-L15045)

```diff
-     if (Am && wU(Um, "meta|rot1|top", Hm), YU(mm.XH, Um, "XH"), YU(mm.tH, Um, "tH"), !Number.isInteger(mm.jH) || mm.jH < 0) throw new Error(`Custom world-gen cave decoration "${Um}" minPlacements must be a non-negative integer, got ${mm.jH}`);
-     if (!(0, CU.L)(mm.ZH) && (YU(mm.ZH.nH, Um, "depthRamp.deepClusterChance"), mm.ZH.oH <= mm.ZH.zH)) throw new Error(`Custom world-gen cave decoration "${Um}" deepY must be strictly smaller than shallowY, but ${mm.ZH.oH} <= ${mm.ZH.zH} `)
+     if (Om && RQ(Qm, "meta|rot1|top", xm), HQ(mm.Ex, Qm, "Ex"), HQ(mm.Bx, Qm, "Bx"), !Number.isInteger(mm.lx) || mm.lx < 0) throw new Error(`Custom world-gen cave decoration "${Qm}" minPlacements must be a non-negative integer, got ${mm.lx}`);
+     if (!(0, GQ.F)(mm.Mx) && (HQ(mm.Mx.Wx, Qm, "depthRamp.deepClusterChance"), mm.Mx.jx <= mm.Mx.qx)) throw new Error(`Custom world-gen cave decoration "${Qm}" deepY must be strictly smaller than shallowY, but ${mm.Mx.jx} <= ${mm.Mx.qx} `)
```

#### 668. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15049-L15050` → after: `L15049-L15050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15049-L15050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15049-L15050) · [Before (L15049-L15050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15049-L15050)

```diff
-     const dm = `${mm}|${Hm}`;
-     if (void 0 === (0, CU.F)(dm, Um)) throw new Error(`Custom world-gen cave decoration "${mm}" is missing directional variant "${dm}" required for wall/ceiling anchoring`)
+     const am = `${mm}|${xm}`;
+     if (void 0 === (0, GQ.B)(am, Qm)) throw new Error(`Custom world-gen cave decoration "${mm}" is missing directional variant "${am}" required for wall/ceiling anchoring`)
```

#### 669. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15054` → after: `L15054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15054) · [Before (L15054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15054)

```diff
-     if (mm < 0 || mm > 1) throw new Error(`Custom world-gen cave decoration "${Hm}" ${Um} must be in [0, 1], got ${mm}`)
+     if (mm < 0 || mm > 1) throw new Error(`Custom world-gen cave decoration "${xm}" ${Qm} must be in [0, 1], got ${mm}`)
```

#### 670. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15059-L15064` → after: `L15059-L15064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15059-L15064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15059-L15064) · [Before (L15059-L15064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15059-L15064)

```diff
-     if (void 0 === (0, CU.F)(mm.TH, Hm)) throw new Error(`Custom world-gen biome topsoilBlock "${mm.TH}" not found in blockMetadata`);
-     if (void 0 === (0, CU.F)(mm.eH, Hm)) throw new Error(`Custom world-gen biome lowsoilBlock "${mm.eH}" not found in blockMetadata`);
-     if (0 === mm.SH.length) throw new Error("Custom world-gen biome must have at least one stoneType");
-     for (const Um of mm.SH) {
-       if (Um.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Um.frequency}`);
-       if (void 0 === (0, CU.F)(Um.blockName, Hm)) throw new Error(`Custom world-gen biome stoneType blockName "${Um.blockName}" not found in blockMetadata`)
+     if (void 0 === (0, GQ.B)(mm.Cx, xm)) throw new Error(`Custom world-gen biome topsoilBlock "${mm.Cx}" not found in blockMetadata`);
+     if (void 0 === (0, GQ.B)(mm.Rx, xm)) throw new Error(`Custom world-gen biome lowsoilBlock "${mm.Rx}" not found in blockMetadata`);
+     if (0 === mm.Hx.length) throw new Error("Custom world-gen biome must have at least one stoneType");
+     for (const Qm of mm.Hx) {
+       if (Qm.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Qm.frequency}`);
+       if (void 0 === (0, GQ.B)(Qm.blockName, xm)) throw new Error(`Custom world-gen biome stoneType blockName "${Qm.blockName}" not found in blockMetadata`)
```

#### 671. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15069` → after: `L15069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15069) · [Before (L15069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15069)

```diff
-     if (void 0 === (0, CU.F)(mm.blockName, Hm)) throw new Error(`Custom world-gen ore blockName "${mm.blockName}" not found in blockMetadata`);
+     if (void 0 === (0, GQ.B)(mm.blockName, xm)) throw new Error(`Custom world-gen ore blockName "${mm.blockName}" not found in blockMetadata`);
```

#### 672. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15071-L15073` → after: `L15071-L15073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15071-L15073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15071-L15073) · [Before (L15071-L15073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15071-L15073)

```diff
-     if (mm.EH <= 0) throw new Error(`Custom world-gen ore "${mm.blockName}" minDistBetweenDeposits must be > 0, got ${mm.EH}`);
-     if (mm.kH > mm.RH) throw new Error(`Custom world-gen ore "${mm.blockName}" minY (${mm.kH}) must be <= maxY (${mm.RH})`);
-     if (mm.VH < 0 || mm.VH > 1) throw new Error(`Custom world-gen ore "${mm.blockName}" spawnChance must be in [0, 1], got ${mm.VH}`)
+     if (mm.aQ <= 0) throw new Error(`Custom world-gen ore "${mm.blockName}" minDistBetweenDeposits must be > 0, got ${mm.aQ}`);
+     if (mm.Ax > mm.Zx) throw new Error(`Custom world-gen ore "${mm.blockName}" minY (${mm.Ax}) must be <= maxY (${mm.Zx})`);
+     if (mm.OQ < 0 || mm.OQ > 1) throw new Error(`Custom world-gen ore "${mm.blockName}" spawnChance must be in [0, 1], got ${mm.OQ}`)
```

#### 673. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15133` → after: `L15133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15133) · [Before (L15133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15133)

```diff
-     const Am = mm.Ra;
+     const Om = mm.Ze;
```

#### 674. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15141-L15144` → after: `L15141-L15144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15141-L15144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15141-L15144) · [Before (L15141-L15144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15141-L15144)

```diff
-           Hm.f(mm.JH.length);
-           for (const Um of mm.JH) "wasteland" in Um ? Hm.f(2) : "snow" in Um ? Hm.f(1, Um.snow, Um.stone, Um.grass, Um.rockyDirt, Um.dirt) : Hm.f(0, Um.topsoil, Um.lowsoil);
-           Hm.f(mm.NH.length);
-           for (const Um of mm.NH) "EB" in Um ? (Hm.bool(!0), Hm.EB(Um.EB), Hm.f(...Um.values)) : (Hm.bool(!1), Hm.f(Um.block));
+           xm.f(mm.zx.length);
+           for (const Qm of mm.zx) "wasteland" in Qm ? xm.f(2) : "snow" in Qm ? xm.f(1, Qm.snow, Qm.stone, Qm.grass, Qm.rockyDirt, Qm.dirt) : xm.f(0, Qm.topsoil, Qm.lowsoil);
+           xm.f(mm.Sx.length);
+           for (const Qm of mm.Sx) "Ig" in Qm ? (xm.bool(!0), xm.Ig(Qm.Ig), xm.f(...Qm.values)) : (xm.bool(!1), xm.f(Qm.block));
```

#### 675. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15164` → after: `L15164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15164) · [Before (L15164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15164)

```diff
-         return Pm((() => mm.aa(Um, dm)))
+         return Ym((() => mm.Je(Qm, am)))
```

#### 676. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15166-L15167` → after: `L15166-L15167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15166-L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15166-L15167) · [Before (L15166-L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15166-L15167)

```diff
-       addSchematic: (Hm, Um, dm, xm, Am) => Pm((() => mm.sa(Hm, Um, dm, xm, Am))),
-       addLook: (Hm, Um, dm) => Pm((() => mm.Ia(Hm, Um, dm))),
+       addSchematic: (xm, Qm, am, Xm, Om) => Ym((() => mm.Te(xm, Qm, am, Xm, Om))),
+       addLook: (xm, Qm, am) => Ym((() => mm.oe(xm, Qm, am))),
```

#### 677. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15171` → after: `L15171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15171) · [Before (L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15171)

```diff
-           return mm.la(Hm, Um, dm, Am.heightmap, Am.biomeIds, Am.stoneIds, Am.NH, Am.gH, Am.KH, Am.banks, Am.flora, Am.trees, Am.water, Am.lilyPads, Am.hasWater, null !== (Dm = Am.prefabs) && void 0 !== Dm ? Dm : Ud, null !== Am.prefabs, Am.minTerrainHeight, Am.maxTerrainHeight,  … [truncated]
+           return mm.ke(xm, Qm, am, Om.heightmap, Om.biomeIds, Om.stoneIds, Om.Sx, Om.xQ, Om.hx, Om.banks, Om.flora, Om.trees, Om.water, Om.lilyPads, Om.hasWater, null !== (nm = Om.prefabs) && void 0 !== nm ? nm : aa, null !== Om.prefabs, Om.minTerrainHeight, Om.maxTerrainHeight,  … [truncated]
```

#### 678. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15173` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15173) · [Before (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15173)

```diff
-         return 3 === Dm && Bm(Hm), Dm === ZU.p
+         return 3 === nm && gm(xm), nm === sQ.r
```

#### 679. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15179` → after: `L15179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15179) · [Before (L15179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15179)

```diff
-           Pm = Am(mm, Hm, dm, xm, null !== (Lm = null === Dm || void 0 === Dm ? void 0 : Dm.x) && void 0 !== Lm ? Lm : NaN, null !== (Fm = null === Dm || void 0 === Dm ? void 0 : Dm.z) && void 0 !== Fm ? Fm : NaN)
+           Ym = Om(mm, xm, am, Xm, null !== (cm = null === nm || void 0 === nm ? void 0 : nm.x) && void 0 !== cm ? cm : NaN, null !== (Km = null === nm || void 0 === nm ? void 0 : nm.z) && void 0 !== Km ? Km : NaN)
```

#### 680. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15185-L15186` → after: `L15185-L15186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15185-L15186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15185-L15186) · [Before (L15185-L15186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15185-L15186)

```diff
-       fillOut: () => Pm((() => (Dm ??= new xm(Uint16Array, mm.Na(), 32768), Dm.view()))),
-       fillChests: Hm => Pm((() => dm(Int32Array, mm.ka(), 4 * Hm)))
+       fillOut: () => Ym((() => (nm ??= new Xm(Uint16Array, mm.Se(), 32768), nm.view()))),
+       fillChests: xm => Ym((() => am(Int32Array, mm.Ae(), 4 * xm)))
```

#### 681. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15195` → after: `L15195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15195) · [Before (L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15195)

```diff
-       Dm = (mm, Hm) => 3 === mm ? dd(Um, `world-gen has no ${Hm}`) : mm;
+       nm = (mm, xm) => 3 === mm ? Xa(Qm, `world-gen has no ${xm}`) : mm;
```

#### 682. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15200` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15200) · [Before (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15200)

```diff
-           return 0 !== Lm.length && dm(Lm), mm.Fa(Hm, Um, xm, Bm, Pm, Lm.length, null !== (Am = null === Fm || void 0 === Fm ? void 0 : Fm.x) && void 0 !== Am ? Am : NaN, null !== (Dm = null === Fm || void 0 === Fm ? void 0 : Fm.z) && void 0 !== Dm ? Dm : NaN)
+           return 0 !== cm.length && am(cm), mm.ue(xm, Qm, Xm, gm, Ym, cm.length, null !== (Om = null === Km || void 0 === Km ? void 0 : Km.x) && void 0 !== Om ? Om : NaN, null !== (nm = null === Km || void 0 === Km ? void 0 : Km.z) && void 0 !== nm ? nm : NaN)
```

#### 683. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15202` → after: `L15202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15202) · [Before (L15202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15202)

```diff
-         return Dm(hm, `terrain ${Hm} or fill ${Um}`)
+         return nm(ym, `terrain ${xm} or fill ${Qm}`)
```

#### 684. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15204` → after: `L15204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15204) · [Before (L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15204)

```diff
-       chunkPrefabs: () => Am((() => xm(Float64Array, mm.ba(), mm.ha()).slice())),
+       chunkPrefabs: () => Om((() => Xm(Float64Array, mm.te(), mm.Pe()).slice())),
```

#### 685. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15206-L15207` → after: `L15206-L15207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15206-L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15206-L15207) · [Before (L15206-L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15206-L15207)

```diff
-         const Pm = Am((() => mm.La(Hm, Um, dm, xm, Bm)));
-         return Dm(Pm, `fill ${Hm}`)
+         const Ym = Om((() => mm.De(xm, Qm, am, Xm, gm)));
+         return nm(Ym, `fill ${xm}`)
```

#### 686. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15224` → after: `L15224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15224) · [Before (L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15224)

```diff
-             Bd(mm, Hm.numItems), mm.EB(Hm.EB), mm.f(Hm.items.length);
+             Ya(mm, xm.numItems), mm.Ig(xm.Ig), mm.f(xm.items.length);
```

#### 687. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15232` → after: `L15232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15232) · [Before (L15232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15232)

```diff
-         mm.EB(Hm.adjectives), mm.f(Hm.adjectiveNames.length);
+         mm.Ig(xm.adjectives), mm.f(xm.adjectiveNames.length);
```

#### 688. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15246` → after: `L15246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15246) · [Before (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15246)

```diff
-     } = Hm, Dm = mm.Xa, Bm = mm.Da;
+     } = xm, nm = mm.we, gm = mm.ee;
```

#### 689. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15249-L15251` → after: `L15249-L15251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15249-L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15249-L15251) · [Before (L15249-L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15249-L15251)

```diff
-         heights: new Am(Float64Array, mm.Pa(), 2048),
-         chunk: new Am(Int16Array, mm.Aa(), 32768),
-         column: new Am(Float64Array, mm.Ba(), 32)
+         heights: new Om(Float64Array, mm.Ve(), 2048),
+         chunk: new Om(Int16Array, mm.ye(), 32768),
+         column: new Om(Float64Array, mm.Fe(), 32)
```

#### 690. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15253` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15253) · [Before (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15253)

```diff
-       Fm = (mm, Hm) => 1 === mm || 0 !== mm && dd(Um, `world-gen caves has no generator ${Hm}`);
+       Km = (mm, xm) => 1 === mm || 0 !== mm && Xa(Qm, `world-gen caves has no generator ${xm}`);
```

#### 691. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15256-L15261` → after: `L15256-L15261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15256-L15261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15256-L15261) · [Before (L15256-L15261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15256-L15261)

```diff
-         fixed: new Am(Float64Array, mm.Ta(), 5 * ZU.v),
-         heightmap: new Am(Int16Array, mm.ea(), 4096),
-         biomeIds: new Am(Int16Array, mm.na(), 1024),
-         stoneIds: new Am(Int16Array, mm.Sa(), 1024),
-         NH: new Am(Int16Array, mm.oa(), 32768),
-         column: new Am(Float64Array, mm.ua(), 6)
+         fixed: new Om(Float64Array, mm.ze(), 5 * sQ.u),
+         heightmap: new Om(Int16Array, mm.Le(), 4096),
+         biomeIds: new Om(Int16Array, mm.le(), 1024),
+         stoneIds: new Om(Int16Array, mm.Ce(), 1024),
+         Sx: new Om(Int16Array, mm.Me(), 32768),
+         column: new Om(Float64Array, mm.qe(), 6)
```

#### 692. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15273-L15274` → after: `L15273-L15274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15273-L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15273-L15274) · [Before (L15273-L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15273-L15274)

```diff
-       lm = mm.Ja,
-       Im = mm.ra;
+       Dm = mm.je,
+       um = mm.Re;
```

#### 693. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15279-L15280` → after: `L15279-L15280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15279-L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15279-L15280) · [Before (L15279-L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15279-L15280)

```diff
-       Km = mm.ta,
-       Qm = null !== (dm = hd.get(Km)) && void 0 !== dm ? dm : {
+       Zm = mm.Ie,
+       km = null !== (am = ya.get(Zm)) && void 0 !== am ? am : {
```

#### 694. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15296` → after: `L15296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15296) · [Before (L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15296)

```diff
-         return Mm((() => mm.ca(xm, Am, Float64Array.from(Um), Float64Array.from(dm))))
+         return Am((() => mm.Ue(Xm, Om, Float64Array.from(Qm), Float64Array.from(am))))
```

#### 695. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15300` → after: `L15300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15300) · [Before (L15300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15300)

```diff
-         return Mm((() => mm.va(Bm, Pm, Float64Array.from(Um), Float64Array.from(dm), Float64Array.from(xm), Am, Dm)))
+         return Am((() => mm.Ne(gm, Ym, Float64Array.from(Qm), Float64Array.from(am), Float64Array.from(Xm), Om, nm)))
```

#### 696. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15314` → after: `L15314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15314) · [Before (L15314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15314)

```diff
-         return null !== (Dm = Mm((() => mm.ja(Bm, Um, dm, xm, Am)))) && void 0 !== Dm ? Dm : null
+         return null !== (nm = Am((() => mm.Ee(gm, Qm, am, Xm, Om)))) && void 0 !== nm ? nm : null
```

#### 697. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15329` → after: `L15329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15329) · [Before (L15329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15329)

```diff
-           hm = Mm((() => mm.Za(Pm, Um, dm, xm, Am, Dm, Fm)));
+           ym = Am((() => mm.Be(Ym, Qm, am, Xm, Om, nm, Km)));
```

#### 698. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15331` → after: `L15331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15331) · [Before (L15331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15331)

```diff
-         return null !== hm && void 0 !== hm ? hm : null
+         return null !== ym && void 0 !== ym ? ym : null
```

#### 699. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15335` → after: `L15335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15335) · [Before (L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15335)

```diff
-         return Mm((() => mm.da(Um)))
+         return Am((() => mm.ce(Qm)))
```

#### 700. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15338` → after: `L15338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15338) · [Before (L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15338)

```diff
-         const Am = Mm((() => (Lm().heights.view().set(xm), mm.xa(Hm, Um, dm))));
+         const Om = Am((() => (cm().heights.view().set(Xm), mm.Ke(xm, Qm, am))));
```

#### 701. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15353-L15354` → after: `L15353-L15354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15353-L15354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15353-L15354) · [Before (L15353-L15354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15353-L15354)

```diff
-           Hm.str(mm.seed), Hm.f(mm.JH.length);
-           for (const Am of mm.JH) {
+           xm.str(mm.seed), xm.f(mm.zx.length);
+           for (const Om of mm.zx) {
```

#### 702. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15371` → after: `L15371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15371) · [Before (L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15371)

```diff
-           Hm.f(mm.biomesTotalFrequency), Hm.points(mm.biomePoints), Hm.octaves(mm.biomeOffset), Hm.f(mm.biomeOffsetBound), Hm.octaves(mm.globalOffset), Hm.octaves(mm.perturb), Hm.bool(mm.IH);
+           xm.f(mm.biomesTotalFrequency), xm.points(mm.biomePoints), xm.octaves(mm.biomeOffset), xm.f(mm.biomeOffsetBound), xm.octaves(mm.globalOffset), xm.octaves(mm.perturb), xm.bool(mm.ox);
```

#### 703. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15389-L15390` → after: `L15389-L15390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15389-L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15389-L15390) · [Before (L15389-L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15389-L15390)

```diff
-           Hm.str(mm.seed), Hm.f(mm.gH.length);
-           for (const dm of mm.gH) Hm.f(dm.XP, dm.radius, dm.kH, dm.RH, dm.VH), Hm.jitter(dm.points);
+           xm.str(mm.seed), xm.f(mm.xQ.length);
+           for (const am of mm.xQ) xm.f(am.qY, am.radius, am.Ax, am.Zx, am.OQ), xm.jitter(am.points);
```

#### 704. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15392` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15392) · [Before (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15392)

```diff
-             KH: Um
+             hx: Qm
```

#### 705. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15397-L15398` → after: `L15397-L15398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15397-L15398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15397-L15398) · [Before (L15397-L15398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15397-L15398)

```diff
-             for (const mm of dm.anchors) Hm.f(...mm.offset, mm.XP), Hm.bool(mm.below);
-             Hm.f(dm.clusterBoxSize, dm.tH, dm.jH, dm.XH), Hm.bool(null !== dm.ramp), null !== dm.ramp && Hm.f(...dm.ramp)
+             for (const mm of am.anchors) xm.f(...mm.offset, mm.qY), xm.bool(mm.below);
+             xm.f(am.clusterBoxSize, am.Bx, am.lx, am.Ex), xm.bool(null !== am.ramp), null !== am.ramp && xm.f(...am.ramp)
```

#### 706. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15410` → after: `L15410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15410) · [Before (L15410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15410)

```diff
-               for (const Um of mm.flowers) Hm.f(Um.patchChance, Um.insidePatchSpawnChance, Um.patchRadius, Um.XP);
+               for (const Qm of mm.flowers) xm.f(Qm.patchChance, Qm.insidePatchSpawnChance, Qm.patchRadius, Qm.qY);
```

#### 707. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15414-L15415` → after: `L15414-L15415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15414-L15415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15414-L15415) · [Before (L15414-L15415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15414-L15415)

```diff
-           Hm.f(mm.JH.length);
-           for (const dm of mm.JH) {
+           xm.f(mm.zx.length);
+           for (const am of mm.zx) {
```

#### 708. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15425-L15427` → after: `L15425-L15427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15425-L15427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15425-L15427) · [Before (L15425-L15427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15425-L15427)

```diff
-           Hm.str(mm.seed), Hm.f(mm.prefabRadius, mm.zC.length);
-           for (const Um of mm.zC) Hm.f(Um.prefabType, Um.density), Hm.jitter(Um.points);
-           Hm.EB(mm.rotation), Hm.EB(mm.mirror), Hm.f(mm.rotationValues.length, ...mm.rotationValues), Hm.f(mm.mirrorValues.length);
+           xm.str(mm.seed), xm.f(mm.prefabRadius, mm.wG.length);
+           for (const Qm of mm.wG) xm.f(Qm.prefabType, Qm.density), xm.jitter(Qm.points);
+           xm.Ig(mm.rotation), xm.Ig(mm.mirror), xm.f(mm.rotationValues.length, ...mm.rotationValues), xm.f(mm.mirrorValues.length);
```

#### 709. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15436` → after: `L15436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15436) · [Before (L15436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15436)

```diff
-               for (const Um of mm) Hm.f(...Um.local), Hm.EB(Um.EB)
+               for (const Qm of mm) xm.f(...Qm.local), xm.Ig(Qm.Ig)
```

#### 710. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15439-L15441` → after: `L15439-L15441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15439-L15441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15439-L15441) · [Before (L15439-L15441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15439-L15441)

```diff
-           Hm.f(mm.JH.length);
-           for (const Um of mm.JH) {
-             for (const mm of Um.tables) Hm.bool(null !== mm), null !== mm && (Hm.f(mm.density), Hm.EB(mm.EB), Hm.f(mm.prefabs.length, ...mm.prefabs));
+           xm.f(mm.zx.length);
+           for (const Qm of mm.zx) {
+             for (const mm of Qm.tables) xm.bool(null !== mm), null !== mm && (xm.f(mm.density), xm.Ig(mm.Ig), xm.f(mm.prefabs.length, ...mm.prefabs));
```

#### 711. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15450) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15450)

```diff
-         return Mm((() => mm.Ca(Am, Dm, null !== Um && void 0 !== Um ? Um : 4294967295, Bm, Pm, Lm, Fm)))
+         return Am((() => mm.pe(Om, nm, null !== Qm && void 0 !== Qm ? Qm : 4294967295, gm, Ym, cm, Km)))
```

#### 712. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15456` → after: `L15456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15456) · [Before (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15456)

```diff
-             return am(Dm, xm), mm.za(Hm, Um, dm, xm.length, null !== (Bm = null === Am || void 0 === Am ? void 0 : Am.x) && void 0 !== Bm ? Bm : NaN, null !== (Pm = null === Am || void 0 === Am ? void 0 : Am.z) && void 0 !== Pm ? Pm : NaN)
+             return Fm(nm, Xm), mm.ie(xm, Qm, am, Xm.length, null !== (gm = null === Om || void 0 === Om ? void 0 : Om.x) && void 0 !== gm ? gm : NaN, null !== (Ym = null === Om || void 0 === Om ? void 0 : Om.z) && void 0 !== Ym ? Ym : NaN)
```

#### 713. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15462` → after: `L15462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15462) · [Before (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15462)

```diff
-           NH: 1 === Bm ? Dm.NH.view() : null
+           Sx: 1 === gm ? nm.Sx.view() : null
```

#### 714. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15470` → after: `L15470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15470) · [Before (L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15470)

```diff
-           Lm = Um.column, am(Um, Dm), Pm = lm(mm, Hm, dm, xm, Am, Dm.length, null !== (Fm = null === Bm || void 0 === Bm ? void 0 : Bm.x) && void 0 !== Fm ? Fm : NaN, null !== (hm = null === Bm || void 0 === Bm ? void 0 : Bm.z) && void 0 !== hm ? hm : NaN)
+           cm = Qm.column, Fm(Qm, nm), Ym = Dm(mm, xm, am, Xm, Om, nm.length, null !== (Km = null === gm || void 0 === gm ? void 0 : gm.x) && void 0 !== Km ? Km : NaN, null !== (ym = null === gm || void 0 === gm ? void 0 : gm.z) && void 0 !== ym ? ym : NaN)
```

#### 715. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15476` → after: `L15476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15476) · [Before (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15476)

```diff
-       terrainSurface: (Hm, Um, dm, Dm) => 1 !== ((mm, Hm) => 1 === mm || 0 === mm ? mm : km(Hm))(Mm((() => Im(Hm, Um, dm, Dm))), Hm) ? null : Mm((() => (Nm ??= new Am(Float64Array, mm.ga(), 15), function(mm, Hm, Um) {
+       terrainSurface: (xm, Qm, am, nm) => 1 !== ((mm, xm) => 1 === mm || 0 === mm ? mm : bm(xm))(Am((() => um(xm, Qm, am, nm))), xm) ? null : Am((() => (Pm ??= new Om(Float64Array, mm.He(), 15), function(mm, xm, Qm) {
```

#### 716. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15489` → after: `L15489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15489) · [Before (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15489)

```diff
-         if (Um & ZU.S) {
+         if (Qm & sQ.Q) {
```

#### 717. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15496` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15496) · [Before (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15496)

```diff
-             XP: Hm[mm + 3]
+             qY: xm[mm + 3]
```

#### 718. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15501-L15503` → after: `L15501-L15503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15501-L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15501-L15503) · [Before (L15501-L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15501-L15503)

```diff
-           gH: Um & ZU.T ? Im : null,
-           KH: Km,
-           surface: Um & ZU.U ? {
+           xQ: Qm & sQ.U ? um : null,
+           hx: Zm,
+           surface: Qm & sQ.Y ? {
```

#### 719. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15512-L15513` → after: `L15512-L15513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15512-L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15512-L15513) · [Before (L15512-L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15512-L15513)

```diff
-           prefabs: null !== tm && Xm & ZU.L ? tm.slice(0, qm) : null,
-           trees: null !== tm && Xm & ZU.O ? tm.slice(qm, qm + cm) : null
+           prefabs: null !== rm && Tm & sQ.J ? rm.slice(0, om) : null,
+           trees: null !== rm && Tm & sQ.N ? rm.slice(om, om + Sm) : null
```

#### 720. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15518` → after: `L15518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15518) · [Before (L15518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15518)

```diff
-         return Mm((() => mm.Ka(Um, dm)))
+         return Am((() => mm.Ge(Qm, am)))
```

#### 721. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15523-L15524` → after: `L15523-L15524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15523-L15524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15523-L15524) · [Before (L15523-L15524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15523-L15524)

```diff
-           if (Lm = mm.Qa(Hm, dm, Dm, Bm, Pm), 1 === Lm) {
-             sm ??= new Am(Float64Array, mm.qa(), 2);
+           if (cm = mm.fe(xm, am, nm, gm, Ym), 1 === cm) {
+             tm ??= new Om(Float64Array, mm.he(), 2);
```

#### 722. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15531` → after: `L15531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15531) · [Before (L15531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15531)

```diff
-         return 1 === Lm || 0 === Lm ? Fm : dd(Um, `world-gen loot has no generator ${Hm}`)
+         return 1 === cm || 0 === cm ? Km : Xa(Qm, `world-gen loot has no generator ${xm}`)
```

#### 723. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15560-L15563` → after: `L15560-L15563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15560-L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15560-L15563) · [Before (L15560-L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15560-L15563)

```diff
-       EH: 10,
-       kH: -98,
-       RH: -78,
-       VH: .4
+       aQ: 10,
+       Ax: -98,
+       Zx: -78,
+       OQ: .4
```

#### 724. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15568-L15571` → after: `L15568-L15571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15568-L15571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15568-L15571) · [Before (L15568-L15571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15568-L15571)

```diff
-       EH: 6,
-       kH: -40,
-       RH: 20,
-       VH: .6
+       aQ: 6,
+       Ax: -40,
+       Zx: 20,
+       OQ: .6
```

#### 725. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15575-L15578` → after: `L15575-L15578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15575-L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15575-L15578) · [Before (L15575-L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15575-L15578)

```diff
-       EH: 10,
-       kH: -75,
-       RH: -55,
-       VH: .4
+       aQ: 10,
+       Ax: -75,
+       Zx: -55,
+       OQ: .4
```

#### 726. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15582` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15582) · [Before (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15582)

```diff
-       GH: null
+       vQ: null
```

#### 727. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15585` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15585) · [Before (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15585)

```diff
-     [Id]: () => Um(66809).c
+     [Da]: () => Qm(66568).e
```

#### 728. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15609` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15609) · [Before (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15609)

```diff
-       if (!Zd.includes(Hm)) throw new Error(`Invalid port offset "${mm}". Must be one of: ${Zd.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+       if (!sa.includes(xm)) throw new Error(`Invalid port offset "${mm}". Must be one of: ${sa.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 729. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L15687` → after: `L15687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15687) · [Before (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L15687)

```diff
-     const Hm = Xd() ? zd : Jd;
+     const xm = Ta() ? Ua : Na;
```

#### 730. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16152` → after: `L16152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16152) · [Before (L16152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16152)

```diff
-     const mm = Promise.all([Um.e(102), Um.e(104), Um.e(103), Um.e(105), Um.e(101), Um.e(97)]).then((() => Um(68758))).then((mm => {
+     const mm = Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(97)]).then((() => Qm(68544))).then((mm => {
```

#### 731. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16202` → after: `L16202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16202) · [Before (L16202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16202)

```diff
-               reason: `its memory stats trapped (${String(Hm)})`,
+               reason: `its memory stats trapped (${String(xm)})`,
```

#### 732. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16210` → after: `L16210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16210) · [Before (L16210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16210)

```diff
-               if (mm !== km && mm === (null === (Um = bm) || void 0 === Um || null === (dm = Um.fill) || void 0 === dm ? void 0 : dm.fillOut())) Lm.Wa(Hm);
+               if (mm !== bm && mm === (null === (Qm = em) || void 0 === Qm || null === (am = Qm.fill) || void 0 === am ? void 0 : am.fillOut())) cm.aF(xm);
```

#### 733. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16212` → after: `L16212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16212) · [Before (L16212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16212)

```diff
-                 const Um = Lm.Va();
+                 const Qm = cm.QF();
```

#### 734. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16216` → after: `L16216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16216) · [Before (L16216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16216)

```diff
-                 return String.fromCharCode(...new Uint8Array(sU().buffer, mm.Oa(), 32))
+                 return String.fromCharCode(...new Uint8Array(PQ().buffer, mm.XF(), 32))
```

#### 735. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16229` → after: `L16229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16229) · [Before (L16229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16229)

```diff
-               Bm = hm.Bb, km = new Uint16Array(Bm * Bm * Bm),
+               gm = ym.vy, bm = new Uint16Array(gm * gm * gm),
```

#### 736. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16238` → after: `L16238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16238) · [Before (L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16238)

```diff
-                           reason: `the memory ceiling was not set (${String(dm)})`
+                           reason: `the memory ceiling was not set (${String(am)})`
```

#### 737. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16249` → after: `L16249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16249) · [Before (L16249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16249)

```diff
-                           reason: `world-gen noise did not start (${String(dm)})`
+                           reason: `world-gen noise did not start (${String(am)})`
```

#### 738. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16253` → after: `L16253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16253) · [Before (L16253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16253)

```diff
-                         Lm = new(cU().yb)
+                         cm = new(oQ().Cy)
```

#### 739. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16257` → after: `L16257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16257) · [Before (L16257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16257)

```diff
-                           reason: `GeneratedChunkEncoder did not start (${String(dm)})`
+                           reason: `GeneratedChunkEncoder did not start (${String(am)})`
```

#### 740. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16267` → after: `L16267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16267) · [Before (L16267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16267)

```diff
-                           reason: `${fd} (${String(Hm)})`
+                           reason: `${za} (${String(xm)})`
```

#### 741. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16272` → after: `L16272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16272) · [Before (L16272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16272)

```diff
-                       reason: `wasm did not start (${RU()})`
+                       reason: `wasm did not start (${bQ()})`
```

#### 742. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16276` → after: `L16276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16276) · [Before (L16276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16276)

```diff
-                     reason: `chunk size ${Bm} is not the encoder's 32`
+                     reason: `chunk size ${gm} is not the encoder's 32`
```

#### 743. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16289-L16290` → after: `L16289-L16290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16289-L16290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16289-L16290) · [Before (L16289-L16290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16289-L16290)

```diff
-                 am = (0, ZU.ib)(bm, (() => new OU(Bm, Hm.blockMetadata, Hm.itemMetadata, mm.BH, !1, mm.PH, mm.hH, dm, sm, {
-                   mU: mm.mU
+                 Fm = (0, sQ.nb)(em, (() => new zQ(gm, xm.blockMetadata, xm.itemMetadata, mm.bx, !1, mm.Vx, mm.ux, am, tm, {
+                   eQ: mm.eQ
```

#### 744. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16307` → after: `L16307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16307) · [Before (L16307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16307)

```diff
-                   trap: null !== (Pm = lm) && void 0 !== Pm ? Pm : Im(new Error("no encoder"))
+                   trap: null !== (Ym = Dm) && void 0 !== Ym ? Ym : um(new Error("no encoder"))
```

#### 745. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16315` → after: `L16315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16315) · [Before (L16315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16315)

```diff
-                   sm = void 0 !== (0, ZU.ib)(bm, (() => mm.getChunk(Fm()(km, [Bm, Bm, Bm]), Um, dm, xm)))
+                   tm = void 0 !== (0, sQ.nb)(em, (() => mm.getChunk(Km()(bm, [gm, gm, gm]), Qm, am, Xm)))
```

#### 746. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16322` → after: `L16322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16322) · [Before (L16322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16322)

```diff
-                     const Um = mm.fa(),
+                     const Qm = mm.OF(),
```

#### 747. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16324` → after: `L16324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16324) · [Before (L16324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16324)

```diff
-                       xm = Hm.byteLength >= dm ? Hm : new ArrayBuffer(dm),
+                       Xm = xm.byteLength >= am ? xm : new ArrayBuffer(am),
```

#### 748. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L16327` → after: `L16327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R16327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L16327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16327) · [Before (L16327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L16327)

```diff
-                     return Dm.set(new Uint8Array(Am, mm.Oa(), cd)), Dm.set(new Uint8Array(Am, mm.Ga(), Um), cd), {
+                     return nm.set(new Uint8Array(Om, mm.XF(), oa)), nm.set(new Uint8Array(Om, mm.nF(), Qm), oa), {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79)

#### 1. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4)

```diff
-   56205: (mm, Hm, Um) => {
+   55956: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L12)

```diff
-     const dm = new(Um(42378).d)(new URL(Um.p + Um.u(98), Um.b), {
+     const am = new(Qm(41985).b)(new URL(Qm.p + Qm.u(98), Qm.b), {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/yesNoDebug.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/yesNoDebug.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446)

#### 1. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L4)

```diff
-   8337: (mm, Hm, Um) => {
+   8332: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L8-L10)

```diff
-     var dm = Um(17),
-       xm = Um(8343),
-       Am = Um(2342);
+     var am = Qm(23),
+       Xm = Qm(8336),
+       Om = Qm(2338);
```

#### 3. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L29)

```diff
-       return Um ? `${Hm}.${Um}` : Hm
+       return Qm ? `${xm}.${Qm}` : xm
```

#### 4. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L45)

```diff
-         textEntry: (0, xm.i)(mm.target) || Rm(mm.target),
+         textEntry: (0, Xm.d)(mm.target) || Vm(mm.target),
```

#### 5. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L64)

```diff
-               Hm < Pm && (Hm += 1, mm.log(Hm === Pm ? `${Um} (last line this page)` : Um))
+               xm < Ym && (xm += 1, mm.log(xm === Ym ? `${Qm} (last line this page)` : Qm))
```

#### 6. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L68)

```diff
-               return Hm.count !== Um && (bm(`requests ${Um}->${Hm.count}`), Hm.count > Um && (xm = !1), 0 === Hm.count && (dm = mm.now()), Um = Hm.count), Hm
+               return xm.count !== Qm && (em(`requests ${Qm}->${xm.count}`), xm.count > Qm && (Xm = !1), 0 === xm.count && (am = mm.now()), Qm = xm.count), xm
```

#### 7. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L75)

```diff
-               return Hm > 0 && mm.push(`+${Hm} in a text field`), mm.length > 0 ? mm.join(",") : "none"
+               return xm > 0 && mm.push(`+${xm} in a text field`), mm.length > 0 ? mm.join(",") : "none"
```

#### 8. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L97)

```diff
-                 Nm = Hm.textEntry ? `${Hm.code} in a text field` : `${Hm.code} key=${Hm.key}`,
+                 Pm = xm.textEntry ? `${xm.code} in a text field` : `${xm.code} key=${xm.key}`,
```

#### 9. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L100)

```diff
-                 bm(`down ${Nm}${Hm.textEntry?"":` mods=${Fm(Hm)}`} held=${sm}${Hm.repeat?" repeat":""} trusted=${Hm.trusted?1:0} target=${Hm.target} active=${Im} locked=${Pm?1:0} focused=${lm?1:0} ${hm(Dm)} window=${dm.reachedWindow?1:0} prevented=${dm.prevented?1:0}`)
+                 em(`down ${Pm}${xm.textEntry?"":` mods=${Km(xm)}`} held=${tm}${xm.repeat?" repeat":""} trusted=${xm.trusted?1:0} target=${xm.target} active=${um} locked=${Ym?1:0} focused=${Dm?1:0} ${ym(nm)} window=${am.reachedWindow?1:0} prevented=${am.prevented?1:0}`)
```

#### 10. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L103)

```diff
-                 bm(`after ${Hm.code} reqs ${Dm.count}->${mm.count}${mm.count>0?" top="+(mm.topBusy?"busy":"ready"):""}`)
+                 em(`after ${xm.code} reqs ${nm.count}->${mm.count}${mm.count>0?" top="+(mm.topBusy?"busy":"ready"):""}`)
```

#### 11. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L110-L111) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L110-L111)

```diff
-                 xm = Um ? ` after=${Math.round(mm.now()-Um.at)}ms repeats=${Um.repeats}` : " (down unheard)";
-               bm(`up ${dm}${xm} mods=${Fm(Hm)} held=${Rm()}`)
+                 Xm = Qm ? ` after=${Math.round(mm.now()-Qm.at)}ms repeats=${Qm.repeats}` : " (down unheard)";
+               em(`up ${am}${Xm} mods=${Km(xm)} held=${Vm()}`)
```

#### 12. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L114)

```diff
-               km() && bm(`publish ${Hm} held=${Rm()} ${hm(mm.requests())}`)
+               bm() && em(`publish ${xm} held=${Vm()} ${ym(mm.requests())}`)
```

#### 13. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L117)

```diff
-               bm(`press on request held=${Rm()} ${hm(am())}`)
+               em(`press on request held=${Vm()} ${ym(Fm())}`)
```

#### 14. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L120-L122` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L120-L122) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L120-L122)

```diff
-               Am.size > 0 && km() && bm(`blur held=${Rm()}`), Am.clear()
-             },
-             Rb: () => {
+               Om.size > 0 && bm() && em(`blur held=${Vm()}`), Om.clear()
+             },
+             Py: () => {
```

#### 15. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L177)

```diff
-       for (const Am of ["XKeyPressed", "YKeyPressed"]) dm.l.subscribe(Am, (() => {
+       for (const Om of ["XKeyPressed", "YKeyPressed"]) am.k.subscribe(Om, (() => {
```

#### 16. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L181)

```diff
-         Um.Rb()
+         Qm.Py()
```

#### 17. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L185)

```diff
-   8343: (mm, Hm, Um) => {
+   8336: (mm, xm, Qm) => {
```

#### 18. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L187-L189` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L187-L189) · [Before (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L187-L189)

```diff
-       e: () => Bm,
-       i: () => Dm,
-       j: () => Lm
+       b: () => gm,
+       d: () => nm,
+       e: () => cm
```

#### 19. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L191-L192` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L191-L192) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L191-L192)

```diff
-     var dm = Um(4938),
-       xm = Um(4943);
+     var am = Qm(5031),
+       Xm = Qm(5038);
```

#### 20. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L203)

```diff
-           xm !== Hm && (Hm = xm, mm(dm.j.UiCapture, dm.z.Keyboard, 0, 0, xm ? dm.z.Keyboard : 0))
+           Xm !== xm && (xm = Xm, mm(am.i.UiCapture, am.t.Keyboard, 0, 0, Xm ? am.t.Keyboard : 0))
```

#### 21. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L227)

```diff
-       Pm.set(dm, (null !== (Um = Pm.get(dm)) && void 0 !== Um ? Um : 0) & ~mm | Hm & mm);
+       Ym.set(am, (null !== (Qm = Ym.get(am)) && void 0 !== Qm ? Qm : 0) & ~mm | xm & mm);
```

#### 22. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/yesNoDebug.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L230)

```diff
-       return (0, xm.r)(mm, Am & mm)
+       return (0, Xm.w)(mm, Om & mm)
```

## `bloxd.io` · `bundles/bloxd.io/main.css` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/main.css` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1)

#### 1. `bundles/bloxd.io/main.css` (Changed code · before: `L17276-L17278` → after: `L17298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17298) · [Before (L17276-L17278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17276-L17278)

```diff
-   align-items: stretch;
-   display: flex;
-   min-width: 0
+   position: relative
```

#### 2. `bundles/bloxd.io/main.css` (Changed code · before: `L17282` → after: `L17302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17302) · [Before (L17282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17282)

```diff
-   align-items: stretch;
+   align-items: flex-start;
```

#### 3. `bundles/bloxd.io/main.css` (Changed code · before: `L17284-L17285` → after: `L17304-L17306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17304-L17306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17304-L17306) · [Before (L17284-L17285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17284-L17285)

```diff
-   flex: 1 1 auto;
-   min-width: 0
+   isolation: isolate;
+   padding-inline-end: calc(max(1.6rem, 24px) + .8rem - (max(1.6rem, 24px) - 1.1rem)/2);
+   position: relative
```

#### 4. `bundles/bloxd.io/main.css` (Changed code · before: `L17291` → after: `L17311-L17313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17311-L17313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17311-L17313) · [Before (L17291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17291)

```diff
-   flex-direction: column;
+   height: max(1.6rem, 24px);
+   margin-top: calc((3.24rem - max(1.6rem, 24px))/2);
+   position: relative;
```

#### 5. `bundles/bloxd.io/main.css` (Changed code · before: `L17298` → after: `L17320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17320) · [Before (L17298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17298)

```diff
-   height: 3.24rem;
+   height: 100%;
```

#### 6. `bundles/bloxd.io/main.css` (Changed code · before: `L17302` → after: `L17324-L17325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17324-L17325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17324-L17325) · [Before (L17302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17302)

```diff
- .OwnProfilePreview .OwnProfilePreviewEdit {
+ .OwnProfilePreview .OwnProfilePreviewEdit,
+ .OwnProfilePreview .OwnProfilePreviewSettingsButton {
```

#### 7. `bundles/bloxd.io/main.css` (Changed code · before: `L17322` → after: `L17345-L17347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17345-L17347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17345-L17347) · [Before (L17322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17322)

```diff
-   .OwnProfilePreview .OwnProfilePreviewEdit:hover {
+ 
+   .OwnProfilePreview .OwnProfilePreviewEdit:hover,
+   .OwnProfilePreview .OwnProfilePreviewSettingsButton:hover {
```

#### 8. `bundles/bloxd.io/main.css` (Changed code · before: `L17324` → after: `L17349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17349) · [Before (L17324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17324)

```diff
-     color: #fff
+     color: var(--iconHover, #fff)
```

#### 9. `bundles/bloxd.io/main.css` (Changed code · before: `L17328` → after: `L17353-L17354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17353-L17354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17353-L17354) · [Before (L17328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17328)

```diff
- .OwnProfilePreview .OwnProfilePreviewEdit.pad-focused {
+ .OwnProfilePreview .OwnProfilePreviewEdit.pad-focused,
+ .OwnProfilePreview .OwnProfilePreviewSettingsButton.pad-focused {
```

#### 10. `bundles/bloxd.io/main.css` (Changed code · before: `L17330` → after: `L17356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17356) · [Before (L17330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17330)

```diff
-   color: #fff
+   color: var(--iconHover, #fff)
```

#### 11. `bundles/bloxd.io/main.css` (Changed code · before: `L17334` → after: `L17360-L17362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17360-L17362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17360-L17362) · [Before (L17334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17334)

```diff
-   .OwnProfilePreview .OwnProfilePreviewEdit:active {
+ 
+   .OwnProfilePreview .OwnProfilePreviewEdit:active,
+   .OwnProfilePreview .OwnProfilePreviewSettingsButton:active {
```

#### 12. `bundles/bloxd.io/main.css` (Changed code · before: `L17336` → after: `L17364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17364) · [Before (L17336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17336)

```diff
-     color: #fff
+     color: var(--iconHover, #fff)
```

#### 13. `bundles/bloxd.io/main.css` (Changed code · before: `L17340` → after: `L17368-L17369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17368-L17369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17368-L17369) · [Before (L17340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17340)

```diff
- .OwnProfilePreview .OwnProfilePreviewEdit[data-pressing] {
+ .OwnProfilePreview .OwnProfilePreviewEdit[data-pressing],
+ .OwnProfilePreview .OwnProfilePreviewSettingsButton[data-pressing] {
```

#### 14. `bundles/bloxd.io/main.css` (Changed code · before: `L17346-L17368` → after: `L17375-L17380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17375-L17380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17375-L17380) · [Before (L17346-L17368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17346-L17368)

```diff
- .OwnProfilePreview .OwnProfilePreviewSettingsButton {
-   align-items: center;
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   box-sizing: border-box;
-   color: inherit;
-   color: #adadad;
-   cursor: pointer;
-   display: flex;
-   flex: none;
-   font: inherit;
-   font-size: 1.1rem;
-   justify-content: flex-end;
-   letter-spacing: inherit;
-   line-height: inherit;
- ... (7 more removed lines; see GitHub link above)
+ .OwnProfilePreview .OwnProfilePreviewEdit:before,
+ .OwnProfilePreview .OwnProfilePreviewSettingsButton:before {
+   content: "";
+   inset-block: calc((3.24rem - max(1.6rem, 24px))/2*-1);
+   inset-inline: 0;
+   position: absolute
```

#### 15. `bundles/bloxd.io/main.css` (Changed code · before: `L17371-L17375` → after: `L17383-L17384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17383-L17384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17383-L17384) · [Before (L17371-L17375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17371-L17375)

```diff
- @media(hover:hover) {
-   .OwnProfilePreview .OwnProfilePreviewSettingsButton:hover {
-     background-color: rgba(57, 73, 128, .6);
-     color: #f6f6f6
-   }
+ .OwnProfilePreview .OwnProfilePreviewEdit {
+   margin-top: calc((3.24rem - max(1.6rem, 24px))/2)
```

#### 16. `bundles/bloxd.io/main.css` (Changed code · before: `L17378-L17380` → after: `L17387-L17388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17387-L17388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17387-L17388) · [Before (L17378-L17380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17378-L17380)

```diff
- .OwnProfilePreview .OwnProfilePreviewSettingsButton.pad-focused {
-   background-color: rgba(57, 73, 128, .6);
-   color: #f6f6f6
+ .OwnProfilePreview .OwnProfilePreviewEdit:before {
+   inset-inline-start: min(0px, 100% - 28px)
```

#### 17. `bundles/bloxd.io/main.css` (Changed code · before: `L17383-L17387` → after: `L17391-L17399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17391-L17399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17391-L17399) · [Before (L17383-L17387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17383-L17387)

```diff
- @media(hover:none) {
-   .OwnProfilePreview .OwnProfilePreviewSettingsButton:active {
-     background-color: rgba(57, 73, 128, .6);
-     color: #f6f6f6
-   }
+ .OwnProfilePreview .OwnProfilePreviewSettingsButton {
+   align-items: center;
+   display: flex;
+   height: max(1.6rem, 24px);
+   inset-block-start: calc((3.24rem - max(1.6rem, 24px))/2);
+   inset-inline-end: calc(.8rem - (max(1.6rem, 24px) - 1.1rem)/2);
+   justify-content: center;
+   position: absolute;
+   width: max(1.6rem, 24px)
```

#### 18. `bundles/bloxd.io/main.css` (Changed code · before: `L17390-L17393` → after: `L17402-L17403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17402-L17403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17402-L17403) · [Before (L17390-L17393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17390-L17393)

```diff
- .OwnProfilePreview .OwnProfilePreviewSettingsButton[data-pressing] {
-   background-color: #3c4b68;
-   color: #ffb914;
-   transition: none
+ .OwnProfilePreview .OwnProfilePreviewSettingsButton:before {
+   inset-inline-end: calc(-.8rem - (max(1.6rem, 24px) - 1.1rem)/2*-1)
```

#### 19. `bundles/bloxd.io/main.css` (Changed code · before: `L17403-L17404` → after: `L17413-L17421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17413-L17421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17413-L17421) · [Before (L17403-L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17403-L17404)

```diff
-   min-width: 0;
-   transition: background-color .2s
+   min-width: 0
+ }
+ 
+ .OwnProfilePreview .OwnProfilePreviewCard:before {
+   content: "";
+   inset: 0;
+   position: absolute;
+   transition: background-color .2s;
+   z-index: -1
```

#### 20. `bundles/bloxd.io/main.css` (Changed code · before: `L17408` → after: `L17425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17425) · [Before (L17408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17408)

```diff
-   .OwnProfilePreview .OwnProfilePreviewCard:hover {
+   .OwnProfilePreview .OwnProfilePreviewCard:hover:before {
```

#### 21. `bundles/bloxd.io/main.css` (Changed code · before: `L17413` → after: `L17430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17430) · [Before (L17413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17413)

```diff
- .OwnProfilePreview .OwnProfilePreviewCard.pad-focused {
+ .OwnProfilePreview .OwnProfilePreviewCard.pad-focused:before {
```

#### 22. `bundles/bloxd.io/main.css` (Changed code · before: `L17418` → after: `L17435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17435) · [Before (L17418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17418)

```diff
-   .OwnProfilePreview .OwnProfilePreviewCard:active {
+   .OwnProfilePreview .OwnProfilePreviewCard:active:before {
```

#### 23. `bundles/bloxd.io/main.css` (Changed code · before: `L17503-L17504` → after: `L17540-L17543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17540-L17543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17540-L17543) · [Before (L17503-L17504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17503-L17504)

```diff
-   justify-content: center;
-   padding: .4rem .6rem
+   justify-content: flex-start;
+   padding-block: .4rem;
+   padding-inline: .6rem 0;
+   width: 3.24rem
```

#### 24. `bundles/bloxd.io/main.css` (Changed code · before: `L17511` → after: `L17550-L17555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17550-L17555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17550-L17555) · [Before (L17511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17511)

```diff
-   padding: .4rem .6rem .4rem 0
+   padding-block: .4rem;
+   padding-inline: .42rem .6rem
+ }
+ 
+ .OwnProfilePreview.OwnProfilePreviewNoPen .OwnProfilePreviewLoginWarning {
+   margin-inline-end: calc(max(1.6rem, 24px)*-1 + -.8rem - (max(1.6rem, 24px) - 1.1rem)/2*-1)
```

#### 25. `bundles/bloxd.io/main.css` (Changed code · before: `L17624` → after: `L17666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17666) · [Before (L17624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17624)

```diff
-     position: relative
+     padding: 0
```

#### 26. `bundles/bloxd.io/main.css` (Changed code · before: `L17845` → after: `L17829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17829) · [Before (L17845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17845)

```diff
-     flex-direction: row;
+     display: flex;
```

#### 27. `bundles/bloxd.io/main.css` (Changed code · before: `L17927-L17928` → after: `L17912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R17912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L17912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L17912) · [Before (L17927-L17928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L17927-L17928)

```diff
-     justify-content: center;
-     padding: 0;
+     inset: auto;
```

#### 28. `bundles/bloxd.io/main.css` (Changed code · before: `L18043-L18044` → after: `L18026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R18026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L18026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L18026) · [Before (L18043-L18044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L18043-L18044)

```diff
-     inset-inline-end: calc(-1px - var(--boxEdgeWidth));
-     position: absolute
+     inset-inline-end: calc(-1px - var(--boxEdgeWidth))
```

#### 29. `bundles/bloxd.io/main.css` (Changed code · before: `L21398-L21402` → after: `L21380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1R21380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-316a0473a44b49d5a95b079fe9d97ec6f6da59b7edcad895ae0da7c34febb4b1) · [After (L21380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.css#L21380) · [Before (L21398-L21402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.css#L21398-L21402)

```diff
- .ForceRotatePromptEntering>* {
-   visibility: hidden
- }
- 
- .ForceRotatePromptOpaque {
+ .ForceRotatePromptEntering {
```

## `bloxd.io` · `bundles/bloxd.io/main.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/main.js` (2041 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1. `bundles/bloxd.io/main.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L1)

```diff
- /*! For license information please see sc9uua.main.5741bbec.js.LICENSE.txt */
+ /*! For license information please see f61kqq.main.249dffbe.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/main.js` (Changed code · before: `L3` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L3) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L3)

```diff
-     var mm = [, , , , , , , , (mm, Hm, Um) => {
+     var mm = [, , , , , , , , , , (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/main.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L6-L7)

```diff
-             C: () => am,
-             G: () => hm,
+             D: () => ym,
+             E: () => fm,
+             F: () => rm,
+             H: () => lm,
```

#### 4. `bundles/bloxd.io/main.js` (Changed code · before: `L9-L13` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L11-L14) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L9-L13)

```diff
-             L: () => tm,
-             P: () => gm,
-             T: () => BH,
-             V: () => Km,
-             W: () => bm,
+             M: () => Zm,
+             N: () => em,
+             R: () => Am,
+             U: () => hm,
```

#### 5. `bundles/bloxd.io/main.js` (Changed code · before: `L17-L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17-L18) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L17-L18)

```diff
-             b: () => km,
-             cb: () => um,
+             c: () => bm,
+             eb: () => tm,
```

#### 6. `bundles/bloxd.io/main.js` (Changed code · before: `L20-L21` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L20-L21)

```diff
-             fb: () => sm,
-             hb: () => pm,
+             gb: () => Jm,
```

#### 7. `bundles/bloxd.io/main.js` (Changed code · before: `L23-L24` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22-L23) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L23-L24)

```diff
-             j: () => Rm,
-             lb: () => Lm,
+             kb: () => cm,
+             l: () => Vm,
```

#### 8. `bundles/bloxd.io/main.js` (Changed code · before: `L28-L29` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L28) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L28-L29)

```diff
-             qb: () => dm,
-             r: () => Pm,
+             t: () => Ym,
```

#### 9. `bundles/bloxd.io/main.js` (Changed code · before: `L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30-L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31)

```diff
-             w: () => ym
+             x: () => Mm,
+             y: () => Xm
```

#### 10. `bundles/bloxd.io/main.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L146)

```diff
-             return void 0 !== Um && !0 === Bm(hm, Um, ["value"]) ? Um : void 0
+             return void 0 !== Qm && !0 === gm(ym, Qm, ["value"]) ? Qm : void 0
```

#### 11. `bundles/bloxd.io/main.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L179)

```diff
-           const AH = (mm, Hm) => om(mm, new RegExp(`^function ${Hm}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)),
+           const Ox = (mm, xm) => hm(mm, new RegExp(`^function ${xm}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)),
```

#### 12. `bundles/bloxd.io/main.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L195)

```diff
-         }, , , (mm, Hm, Um) => {
+         }, , , , (mm, xm, Qm) => {
```

#### 13. `bundles/bloxd.io/main.js` (Changed code · before: `L199-L201` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L199-L201) · [Before (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L199-L201)

```diff
-           var dm = Um(14),
-             xm = Um(1161),
-             Am = Um(1169);
+           var am = Qm(16),
+             Xm = Qm(1153),
+             Om = Qm(1158);
```

#### 14. `bundles/bloxd.io/main.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L223)

```diff
-             (dm.d.set({
+             (am.e.set({
```

#### 15. `bundles/bloxd.io/main.js` (Changed code · before: `L226-L227` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L226-L227) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L226-L227)

```diff
-           })), "VConsole" in window && (0, xm.e)(), (0, Am.c)()
-         }, , , (mm, Hm, Um) => {
+           })), "VConsole" in window && (0, Xm.b)(), (0, Om.c)()
+         }, , (mm, xm, Qm) => {
```

#### 16. `bundles/bloxd.io/main.js` (Changed code · before: `L232-L233` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L231-L233) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L232-L233)

```diff
-             j: () => JH,
-             l: () => eH
+             k: () => wx,
+             o: () => Nx,
+             s: () => Ex
```

#### 17. `bundles/bloxd.io/main.js` (Changed code · before: `L235-L240` → after: `L235-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L235-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L235-L240) · [Before (L235-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L235-L240)

```diff
-           var dm = Um(17),
-             xm = Um(483),
-             Am = Um(151),
-             Dm = Um(25),
-             Bm = Um(45),
-             Pm = Um(19),
+           var am = Qm(23),
+             Xm = Qm(454),
+             Om = Qm(135),
+             nm = Qm(32),
+             gm = Qm(47),
+             Ym = Qm(28),
```

#### 18. `bundles/bloxd.io/main.js` (Changed code · before: `L242-L252` → after: `L242-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L242-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L242-L250) · [Before (L242-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L242-L252)

```diff
-             Fm = Um(50),
-             hm = Um(65),
-             bm = Um(92),
-             am = Um(932),
-             km = Um(959),
-             Rm = Um(966),
-             lm = Um(975),
-             Im = Um(977),
-             Nm = Um(1005),
-             sm = Um(1016),
-             pm = Um(992),
+             Km = Qm(54),
+             ym = Qm(63),
+             em = Qm(89),
+             Fm = Qm(929),
+             bm = Qm(964),
+             Vm = Qm(978),
+             Dm = Qm(980),
+             um = Qm(989),
+             Pm = Qm(1012),
```

#### 19. `bundles/bloxd.io/main.js` (Changed code · before: `L254-L259` → after: `L252-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L252-L259) · [Before (L254-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L254-L259)

```diff
-             Km = Um(807),
-             Qm = Um(816),
-             qm = Um(1031),
-             cm = Um(1090),
-             Xm = Um(1093),
-             tm = Um(829),
+             Jm = Qm(1e3),
+             Am = Qm(1027),
+             Zm = Qm(774),
+             km = Qm(790),
+             om = Qm(1036),
+             Sm = Qm(1086),
+             Tm = Qm(1095),
+             rm = Qm(802),
```

#### 20. `bundles/bloxd.io/main.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L280) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L280)

```diff
-             nm = Um(1153);
+             fm = Qm(1147);
```

#### 21. `bundles/bloxd.io/main.js` (Changed code · before: `L288-L289` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L288-L289) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L288-L289)

```diff
-               cameraFOV: Cm.c,
-               cameraFOVPortrait: (0, nm.m)(),
+               cameraFOV: Gm.e,
+               cameraFOVPortrait: Gm.i,
```

#### 22. `bundles/bloxd.io/main.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L299)

```diff
-           var um, Tm, em, Sm, rm, gm, ym, Em, Vm, Wm, Om, fm, Gm, wm, Ym, im, mH, HH, UH, dH, xH, AH, DH, BH, PH, LH, FH, hH, bH, aH, kH, RH, lH, IH, NH, sH, pH, MH, KH, QH = Um(1156);
+           var wm, Im, Em, Bm, pm, lm, Mm, im, Wm, jm, qm, zm, Lm, Cm, Rm, Hm, mx, xx, Qx, ax, Xx, Ox, nx, gx, Yx, vx, cx, Kx, yx, ex, Fx, bx, Vx, Dx, ux, Px, tx, Jx, Ax, Zx = Qm(1151);
```

#### 23. `bundles/bloxd.io/main.js` (Changed code · before: `L303-L304` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L303-L304) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L303-L304)

```diff
-             if (qm.g) return "webgl_holdback";
-             if (qm.m && !(0, Im.B)() && !(0, Rm.c)() && !(0, km.e)()) return "win_old_chromium";
+             if (om.e) return "webgl_holdback";
+             if (om.m && !(0, um.A)() && !(0, Vm.b)() && !(0, bm.c)()) return "win_old_chromium";
```

#### 24. `bundles/bloxd.io/main.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L306)

```diff
-             return null !== mm ? mm : qm.h && !0 === Dm.f.getItem(Km.F) ? "intel_gen9" : (0, qm.c)(Dm.f.getItem(Km.C)) ? "gpu_class_webgl" : !0 === Dm.f.getItem(Km.O) ? "gpu_wasm_arm" : (0, Im.B)() ? "off_after_loss" : (0, Rm.c)() ? "few_wasm_memories" : (0, km.e)() ? "firefox_14 … [truncated]
+             return null !== mm ? mm : om.g && !0 === nm.f.getItem(Zm.V) ? "intel_gen9" : (0, om.c)(nm.f.getItem(Zm.U)) ? "gpu_class_webgl" : !0 === nm.f.getItem(Zm.Z) ? "gpu_wasm_arm" : (0, um.A)() ? "off_after_loss" : (0, Vm.b)() ? "few_wasm_memories" : (0, bm.c)() ? "firefox_14 … [truncated]
```

#### 25. `bundles/bloxd.io/main.js` (Changed code · before: `L310-L312` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L310-L312) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L310-L312)

```diff
-             const mm = (0, Qm.j)(),
-               Hm = Dm.f.getItem(Km.H);
-             return !0 === Hm || "failed" === mm && (0, Qm.u)() && !1 !== Hm ? (0, Qm.r)(mm) : null
+             const mm = (0, km.k)(),
+               xm = nm.f.getItem(Zm.W);
+             return !0 === xm || "failed" === mm && (0, km.r)() && !1 !== xm ? (0, km.o)(mm) : null
```

#### 26. `bundles/bloxd.io/main.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L315)

```diff
-           const tH = qm.l && null === XH;
+           const rx = om.i && null === Tx;
```

#### 27. `bundles/bloxd.io/main.js` (Changed code · before: `L331-L332` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L331-L332) · [Before (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L331-L332)

```diff
-             soundVolume: (0, Bm.c)(),
-             musicVolume: null !== (um = Dm.f.getItem("musicVol")) && void 0 !== um ? um : .5,
+             soundVolume: (0, gm.e)(),
+             musicVolume: null !== (wm = nm.f.getItem("musicVol")) && void 0 !== wm ? wm : .5,
```

#### 28. `bundles/bloxd.io/main.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L367)

```diff
-             enabledDebugFeatures: null !== (Tm = Dm.f.getItem("enabledDebugFeatures")) && void 0 !== Tm ? Tm : {},
+             enabledDebugFeatures: null !== (Im = nm.f.getItem("enabledDebugFeatures")) && void 0 !== Im ? Im : {},
```

#### 29. `bundles/bloxd.io/main.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L389)

```diff
-                 return null !== (mm = cm.b.find((mm => mm === Hm))) && void 0 !== mm ? mm : "toastAndTray"
+                 return null !== (mm = Sm.c.find((mm => mm === xm))) && void 0 !== mm ? mm : "toastAndTray"
```

#### 30. `bundles/bloxd.io/main.js` (Changed code · before: `L391-L392` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L391-L392) · [Before (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L391-L392)

```diff
-               touchscreenSensitivity: null !== (ym = Dm.f.getItem("touchscreenSensitivity")) && void 0 !== ym ? ym : 150,
-               mouseSensitivity: null !== (Em = Dm.f.getItem("mouseSensitivity")) && void 0 !== Em ? Em : 15,
+               touchscreenSensitivity: null !== (Mm = nm.f.getItem("touchscreenSensitivity")) && void 0 !== Mm ? Mm : 150,
+               mouseSensitivity: null !== (im = nm.f.getItem("mouseSensitivity")) && void 0 !== im ? im : 15,
```

#### 31. `bundles/bloxd.io/main.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L398)

```diff
-                 return null === mm || xm.Nb.includes(mm) ? mm : (console.warn("Dropping stored stats position", mm), Dm.f.removeItem("hudInfoPosition"), null)
+                 return null === mm || Xm.Pb.includes(mm) ? mm : (console.warn("Dropping stored stats position", mm), nm.f.removeItem("hudInfoPosition"), null)
```

#### 32. `bundles/bloxd.io/main.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L410)

```diff
-               fogChunkDistance: null !== (AH = Dm.f.getItem("fogChunkDistance")) && void 0 !== AH ? AH : 2,
+               fogChunkDistance: null !== (Ox = nm.f.getItem("fogChunkDistance")) && void 0 !== Ox ? Ox : 2,
```

#### 33. `bundles/bloxd.io/main.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L413) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L413)

```diff
-               ambientLightIntensity: null !== (PH = Dm.f.getItem("ambientLightIntensity")) && void 0 !== PH ? PH : .5,
+               ambientLightIntensity: null !== (Yx = nm.f.getItem("ambientLightIntensity")) && void 0 !== Yx ? Yx : .5,
```

#### 34. `bundles/bloxd.io/main.js` (Changed code · before: `L417-L418` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L417-L418) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L417-L418)

```diff
-               useWebGpu: "setting" !== (0, pm.o)() && (null !== (LH = Dm.f.getItem(xm.Uc)) && void 0 !== LH ? LH : tH),
-               pixelScale: null !== (FH = Dm.f.getItem("pixelScale")) && void 0 !== FH ? FH : (0, bm.getDeviceDefaultPixelScale)(),
+               useWebGpu: "setting" !== (0, Jm.p)() && (null !== (vx = nm.f.getItem(Xm.Uc)) && void 0 !== vx ? vx : rx),
+               pixelScale: null !== (cx = nm.f.getItem("pixelScale")) && void 0 !== cx ? cx : (0, em.getDeviceDefaultPixelScale)(),
```

#### 35. `bundles/bloxd.io/main.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L420) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L420)

```diff
-               uiSize: null !== (bH = Dm.f.getItem("uiSize")) && void 0 !== bH ? bH : 1,
+               uiSize: null !== (yx = nm.f.getItem("uiSize")) && void 0 !== yx ? yx : 1,
```

#### 36. `bundles/bloxd.io/main.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L426) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L426)

```diff
-               clipDurationSeconds: null !== (NH = Dm.f.getItem("clipDurationSeconds")) && void 0 !== NH ? NH : Xm.f,
+               clipDurationSeconds: null !== (ux = nm.f.getItem("clipDurationSeconds")) && void 0 !== ux ? ux : Tm.d,
```

#### 37. `bundles/bloxd.io/main.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L443)

```diff
-                     return [Um, null !== (Hm = Dm.f.getItem(Um)) && void 0 !== Hm ? Hm : dm]
+                     return [Qm, null !== (xm = nm.f.getItem(Qm)) && void 0 !== xm ? xm : am]
```

#### 38. `bundles/bloxd.io/main.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L445)

```diff
-                 return Hm.cameraFOVPortrait = (0, nm.l)(), xm.Yb.includes(Hm.joystickMode) || (console.warn("Dropping stored joystick mode", Hm.joystickMode), Dm.f.removeItem("joystickMode"), Hm.joystickMode = mm.joystickMode), Hm
+                 return xm.cameraFOVPortrait = (0, fm.g)(), Xm.Yb.includes(xm.joystickMode) || (console.warn("Dropping stored joystick mode", xm.joystickMode), nm.f.removeItem("joystickMode"), xm.joystickMode = mm.joystickMode), xm
```

#### 39. `bundles/bloxd.io/main.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L453)

```diff
-             const Um = null !== (Hm = Dm.f.getItem(lm.b)) && void 0 !== Hm ? Hm : (0, am.f)();
+             const Qm = null !== (xm = nm.f.getItem(Dm.c)) && void 0 !== xm ? xm : (0, Fm.j)();
```

#### 40. `bundles/bloxd.io/main.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L463) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L463)

```diff
-             return null !== Dm.f.getItem(lm.b)
+             return null !== nm.f.getItem(Dm.c)
```

#### 41. `bundles/bloxd.io/main.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L469)

```diff
-               for (const Hm in mm) dm.l.Oh(`appManagerUpdated|${Hm}`, mm[Hm])
+               for (const xm in mm) am.k.LK(`appManagerUpdated|${xm}`, mm[xm])
```

#### 42. `bundles/bloxd.io/main.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L483)

```diff
-               for (const xm in mm)(0, Am.Vc)(ZH[xm], mm[xm]) || (Hm[xm] = mm[xm], Um = !0);
+               for (const Xm in mm)(0, Om.Xc)(sx[Xm], mm[Xm]) || (xm[Xm] = mm[Xm], Qm = !0);
```

#### 43. `bundles/bloxd.io/main.js` (Changed code · before: `L490-L491` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L490-L491) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L490-L491)

```diff
-                 if (Dm.f.setItem("UseProfanityFilter", mm.useProfanityFilter), Dm.f.setItem("showChat", mm.showChat), Dm.f.setItem("showNewItemIndicator", mm.showNewItemIndicator), Dm.f.setItem("showFriendOnlineToasts", mm.showFriendOnlineToasts), Dm.f.setItem("friendRequestNotif … [truncated]
-                   if (mm.useWebGpu && (0, sm.e)(), jH = mm.useWebGpu === qm.l && mm.useWebGpu === (qm.l && null === cH()), jH) Dm.f.removeItem(xm.Uc), (0, Mm.b)();
+                 if (nm.f.setItem("UseProfanityFilter", mm.useProfanityFilter), nm.f.setItem("showChat", mm.showChat), nm.f.setItem("showNewItemIndicator", mm.showNewItemIndicator), nm.f.setItem("showFriendOnlineToasts", mm.showFriendOnlineToasts), nm.f.setItem("friendRequestNotif … [truncated]
+                   if (mm.useWebGpu && (0, tm.e)(), dx = mm.useWebGpu === om.i && mm.useWebGpu === (om.i && null === ox()), dx) nm.f.removeItem(Xm.Uc), (0, Am.b)();
```

#### 44. `bundles/bloxd.io/main.js` (Changed code · before: `L493` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L493) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L493)

```diff
-                     Dm.f.setItem(xm.Uc, mm.useWebGpu) || mm.useWebGpu || (0, sm.d)("setting"), (0, Mm.f)(mm.useWebGpu, this.webGpuSettingWriter, cH())
+                     nm.f.setItem(Xm.Uc, mm.useWebGpu) || mm.useWebGpu || (0, tm.b)("setting"), (0, Am.d)(mm.useWebGpu, this.webGpuSettingWriter, ox())
```

#### 45. `bundles/bloxd.io/main.js` (Changed code · before: `L497-L498` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L497) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L497-L498)

```diff
-                       dm = (0, nm.e)(),
-                       xm = (0, nm.n)();
+                       am = (0, fm.e)();
```

#### 46. `bundles/bloxd.io/main.js` (Changed code · before: `L500` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L499) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L500)

```diff
-                     (0, nm.p)(mm, Hm, dm, xm)
+                     (0, fm.k)(mm, xm, am)
```

#### 47. `bundles/bloxd.io/main.js` (Changed code · before: `L526` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L525) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L526)

```diff
-               return nH() ? ZH.clientEscMenuOptions.antiAliasing : null !== (Hm = (0, am.b)(mm)) && void 0 !== Hm ? Hm : (0, am.f)()
+               return fx() ? sx.clientEscMenuOptions.antiAliasing : null !== (xm = (0, Fm.e)(mm)) && void 0 !== xm ? xm : (0, Fm.j)()
```

#### 48. `bundles/bloxd.io/main.js` (Changed code · before: `L529` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L528) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L529)

```diff
-               (0, am.c)(mm);
+               (0, Fm.g)(mm);
```

#### 49. `bundles/bloxd.io/main.js` (Changed code · before: `L531` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L530) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L531)

```diff
-               if (nH() || (Um = null !== Hm && void 0 !== Hm ? Hm : (0, am.f)()), Um !== ZH.clientEscMenuOptions.antiAliasing) {
+               if (fx() || (Qm = null !== xm && void 0 !== xm ? xm : (0, Fm.j)()), Qm !== sx.clientEscMenuOptions.antiAliasing) {
```

#### 50. `bundles/bloxd.io/main.js` (Changed code · before: `L554` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L553) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L554)

```diff
-               let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Im.j)(),
+               let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, um.l)(),
```

#### 51. `bundles/bloxd.io/main.js` (Changed code · before: `L557-L558` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L556-L557) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L557-L558)

```diff
-               const dm = (0, Im.u)(mm, Hm, Um) || (0, sm.d)("loss");
-               return (0, Im.B)() && !0 === Dm.f.getItem(xm.Uc) && (Dm.f.removeItem(xm.Uc), (0, Mm.b)()), dm
+               const am = (0, um.u)(mm, xm, Qm) || (0, tm.b)("loss");
+               return (0, um.A)() && !0 === nm.f.getItem(Xm.Uc) && (nm.f.removeItem(Xm.Uc), (0, Am.b)()), am
```

#### 52. `bundles/bloxd.io/main.js` (Changed code · before: `L561` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L560) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L561)

```diff
-               (0, Nm.b)(mm) && (0, Im.B)() && jH && ZH.clientEscMenuOptions.useWebGpu && (XH = cH(), this.setEscMenuOptionsUnstored({
+               (0, Pm.e)(mm) && (0, um.A)() && dx && sx.clientEscMenuOptions.useWebGpu && (Tx = ox(), this.setEscMenuOptionsUnstored({
```

#### 53. `bundles/bloxd.io/main.js` (Changed code · before: `L566` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L565) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L566)

```diff
-               return (0, Im.K)() || null !== vH() || (0, Rm.c)() || (0, km.e)()
+               return (0, um.I)() || null !== Sx() || (0, Vm.b)() || (0, bm.c)()
```

#### 54. `bundles/bloxd.io/main.js` (Changed code · before: `L569` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L568) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L569)

```diff
-               return (0, Im.B)()
+               return (0, um.A)()
```

#### 55. `bundles/bloxd.io/main.js` (Changed code · before: `L572` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L571) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L572)

```diff
-               return jH ? XH : null
+               return dx ? Tx : null
```

#### 56. `bundles/bloxd.io/main.js` (Changed code · before: `L575` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L574) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L575)

```diff
-               !0 === Dm.f.getItem(Km.H) && (0, bm.hasUsableWebGpuAdapter)()
+               !0 === nm.f.getItem(Zm.W) && (0, em.hasUsableWebGpuAdapter)()
```

#### 57. `bundles/bloxd.io/main.js` (Changed code · before: `L619` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L618) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L619)

```diff
-         }, , , (mm, Hm, Um) => {
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 58. `bundles/bloxd.io/main.js` (Changed code · before: `L623-L625` → after: `L621-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L621-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L621-L624) · [Before (L623-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L623-L625)

```diff
-             h: () => Fm,
-             l: () => Lm,
-             p: () => hm
+             f: () => Om,
+             j: () => Km,
+             k: () => cm,
+             n: () => ym
```

#### 59. `bundles/bloxd.io/main.js` (Changed code · before: `L627` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L626) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L627)

```diff
-           var dm = Um(19),
+           var am = Qm(28),
```

#### 60. `bundles/bloxd.io/main.js` (Changed code · before: `L637` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L636) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L637)

```diff
-               super(...arguments), this.Zk = !1, this.Tk = [], this.Vk = {}
+               super(...arguments), this.mV = !1, this.QV = [], this.YV = {}
```

#### 61. `bundles/bloxd.io/main.js` (Changed code · before: `L641` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L640) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L641)

```diff
-               this.Zk || !Um ? this.emit(mm, Hm) : this.Tk.push({
+               this.mV || !Qm ? this.emit(mm, xm) : this.QV.push({
```

#### 62. `bundles/bloxd.io/main.js` (Changed code · before: `L648-L649` → after: `L647-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L647-L648) · [Before (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L648-L649)

```diff
-               const dm = this.Wk(mm, Hm);
-               return this.on(mm, dm), this.Vk[mm] = (null !== (Um = this.Vk[mm]) && void 0 !== Um ? Um : 0) + 1, {
+               const am = this.KV(mm, xm);
+               return this.on(mm, am), this.YV[mm] = (null !== (Qm = this.YV[mm]) && void 0 !== Qm ? Qm : 0) + 1, {
```

#### 63. `bundles/bloxd.io/main.js` (Changed code · before: `L658` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L657) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L658)

```diff
-               const Um = this.Wk(mm, Hm);
+               const Qm = this.KV(mm, xm);
```

#### 64. `bundles/bloxd.io/main.js` (Changed code · before: `L667-L668` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L666-L667) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L667-L668)

```diff
-                 Um = this.Vk[Hm];
-               Um > 1 ? this.Vk[Hm] = Um - 1 : 1 === Um && delete this.Vk[Hm]
+                 Qm = this.YV[xm];
+               Qm > 1 ? this.YV[xm] = Qm - 1 : 1 === Qm && delete this.YV[xm]
```

#### 65. `bundles/bloxd.io/main.js` (Changed code · before: `L680` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L679) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L680)

```diff
-               this.Zk = mm, mm && (this.Tk.forEach((mm => {
+               this.mV = mm, mm && (this.QV.forEach((mm => {
```

#### 66. `bundles/bloxd.io/main.js` (Changed code · before: `L685-L686` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L684-L685) · [Before (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L685-L686)

```diff
-                 this.Oh(Hm, Um)
-               })), this.Tk = [])
+                 this.LK(xm, Qm)
+               })), this.QV = [])
```

#### 67. `bundles/bloxd.io/main.js` (Changed code · before: `L689` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L688) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L689)

```diff
-               this.Tk = []
+               this.QV = []
```

#### 68. `bundles/bloxd.io/main.js` (Changed code · before: `L695` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L694) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L695)

```diff
-             Lm.bR(!0)
+             cm.bV(!0)
```

#### 69. `bundles/bloxd.io/main.js` (Changed code · before: `L704` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L703) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L704)

```diff
-         }, , mm => {
+         }, , , , , mm => {
```

#### 70. `bundles/bloxd.io/main.js` (Changed code · before: `L717` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L716) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L717)

```diff
-               Pm = Um ? Um + Hm : Hm;
+               Ym = Qm ? Qm + xm : xm;
```

#### 71. `bundles/bloxd.io/main.js` (Changed code · before: `L722` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L721) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L722)

```diff
-             0 === --mm._eventsCount ? mm._events = new dm : delete mm._events[Hm]
+             0 === --mm._eventsCount ? mm._events = new am : delete mm._events[xm]
```

#### 72. `bundles/bloxd.io/main.js` (Changed code · before: `L800` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L799) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L800)

```diff
-               Lm.length ? this._events[Am] = 1 === Lm.length ? Lm[0] : Lm : Dm(this, Am)
+               cm.length ? this._events[Om] = 1 === cm.length ? cm[0] : cm : nm(this, Om)
```

#### 73. `bundles/bloxd.io/main.js` (Changed code · before: `L803` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L802) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L803)

```diff
-           }, Bm.prototype.Tb = function(mm) {
+           }, gm.prototype.Wy = function(mm) {
```

#### 74. `bundles/bloxd.io/main.js` (Changed code · before: `L807` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L806) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L807)

```diff
-         }, , , , , , (mm, Hm, Um) => {
+         }, , , , (mm, xm, Qm) => {
```

#### 75. `bundles/bloxd.io/main.js` (Changed code · before: `L809` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L808) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L809)

```diff
-             d: () => sm,
+             b: () => tm,
```

#### 76. `bundles/bloxd.io/main.js` (Changed code · before: `L814-L815` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L814) · [Before (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L814-L815)

```diff
-             j: () => cm,
-             n: () => Nm
+             m: () => Pm
```
