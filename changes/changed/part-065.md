# Changed — Bundle Modifications Report (Part 065 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `65 / 144` (**337** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 064](part-064.md) · [Part 066 →](part-066.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (448 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 404. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L14884-L14887` → after: `L2335-L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2335-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2335-L2337) · [Before (L14884-L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L14884-L14887)

```diff
-     }
-     class SG {
-       static Zero() {
-         return new SG([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
+       static FromArrayToRef(FF, cF, IF) {
+         for (let KF = 0; KF < 16; KF++) IF._m[KF] = FF[KF + cF];
+         return IF.markAsUpdated(), IF
```

#### 405. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L14889-L14890` → after: `L2339-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2339-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2339-L2340) · [Before (L14889-L14890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L14889-L14890)

```diff
-       constructor(ss) {
-         this.values = ss
+       static FromFloat32ArrayToRefScaled(FF, cF, IF, KF) {
+         return KF._m[0] = FF[0 + cF] * IF, KF._m[1] = FF[1 + cF] * IF, KF._m[2] = FF[2 + cF] * IF, KF._m[3] = FF[3 + cF] * IF, KF._m[4] = FF[4 + cF] * IF, KF._m[5] = FF[5 + cF] * IF, KF._m[6] = FF[6 + cF] * IF, KF._m[7] = FF[7 + cF] * IF, KF._m[8] = FF[8 + cF] * IF, KF._m[9] = FF … [truncated]
```

#### 406. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L14892-L14893` → after: `L2342-L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2342-L2343) · [Before (L14892-L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L14892-L14893)

```diff
-       toString() {
-         return this.values.join(" ")
+       static get IdentityReadOnly() {
+         return zF._IdentityReadOnly
```

#### 407. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L14895-L14898` → after: `L2345-L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2345-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2345-L2347) · [Before (L14895-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L14895-L14898)

```diff
-     }
-     class bG {
-       constructor(ss) {
-         this.o = ss, this._f = new tB(ss)
+       static FromValuesToRef(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF) {
+         const JF = BF._m;
+         JF[0] = FF, JF[1] = cF, JF[2] = IF, JF[3] = KF, JF[4] = sF, JF[5] = AF, JF[6] = uF, JF[7] = iF, JF[8] = bF, JF[9] = oF, JF[10] = rF, JF[11] = GF, JF[12] = kF, JF[13] = QF, JF[14] = YF, JF[15] = zF, BF.markAsUpdated()
```

#### 408. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L14900-L14901` → after: `L2349-L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2349-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2349-L2352) · [Before (L14900-L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L14900-L14901)

```diff
-       toString(ss) {
-         return ss.values.map((ss => this._f.toString(ss))).join(" ")
+       static FromValues(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, BF) {
+         const JF = new zF,
+           SF = JF._m;
+         return SF[0] = FF, SF[1] = cF, SF[2] = IF, SF[3] = KF, SF[4] = sF, SF[5] = AF, SF[6] = uF, SF[7] = iF, SF[8] = bF, SF[9] = oF, SF[10] = rF, SF[11] = GF, SF[12] = kF, SF[13] = QF, SF[14] = YF, SF[15] = BF, JF.markAsUpdated(), JF
```

#### 409. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L14903-L15871` → after: `L2354-L2390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2354-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2354-L2390) · [Before (L14903-L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L14903-L15871)

```diff
-     }
-     let WG = (() => {
-         let ss, ds, xs, fs, Bs, Gs = [CB({
-             ns: YG,
-             name: "model"
-           })],
-           Ys = [],
-           Xs = [],
-           rs = [],
-           Es = [],
-           qs = [],
-           Ns = [],
-           Ks = [];
-         ds = class {
-           constructor() {
-             this.unit = (0, bs.l)(this, Xs, rG.millimeter), this.requiredextensions = ((0, bs.l)(this, rs), (0, bs.l)(this, Es, void 0)), this.recommendedextensions = ((0, bs.l)(this, qs), (0, bs.l)(this, Ns, void 0)), this.metadata = (0, bs.l)(this, Ks)
- ... (953 more removed lines; see GitHub link above)
+       static Compose(FF, cF, IF) {
+         const KF = new zF;
+         return zF.ComposeToRef(FF, cF, IF, KF), KF
+       }
+       static ComposeToRef(FF, cF, IF, KF) {
+         const sF = KF._m,
+           AF = cF._x,
+           uF = cF._y,
+           iF = cF._z,
+           bF = cF._w,
+           oF = AF + AF,
+           rF = uF + uF,
+           GF = iF + iF,
+           kF = AF * oF,
+           QF = AF * rF,
+           YF = AF * GF,
+ ... (21 more added lines; see GitHub link above)
```

#### 410. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15873-L15874` → after: `L2392-L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2392-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2392-L2394) · [Before (L15873-L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15873-L15874)

```diff
-       withName(ss) {
-         return this._object.name = ss, this
+       static RotationX(FF) {
+         const cF = new zF;
+         return zF.RotationXToRef(FF, cF), cF
```

#### 411. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15876-L15877` → after: `L2396-L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2396-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2396-L2398) · [Before (L15876-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15876-L15877)

```diff
-       withThumbnail(ss) {
-         return this._object.thumbnail = ss, this
+       static Invert(FF) {
+         const cF = new zF;
+         return FF.invertToRef(cF), cF
```

#### 412. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15879-L15881` → after: `L2400-L2403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2400-L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2400-L2403) · [Before (L15879-L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15879-L15881)

```diff
-       withProperty(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return this._object.pid = ss, this._object.id = ds, this
+       static RotationXToRef(FF, cF) {
+         const IF = Math.sin(FF),
+           KF = Math.cos(FF);
+         return zF.FromValuesToRef(1, 0, 0, 0, 0, KF, IF, 0, 0, -IF, KF, 0, 0, 0, 0, 1, cF), cF._updateIdentityStatus(1 === KF && 0 === IF), cF
```

#### 413. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15883-L15884` → after: `L2405-L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2405-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2405-L2407) · [Before (L15883-L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15883-L15884)

```diff
-       build() {
-         return this._object
+       static RotationY(FF) {
+         const cF = new zF;
+         return zF.RotationYToRef(FF, cF), cF
```

#### 414. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15886-L15887` → after: `L2409-L2412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2409-L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2409-L2412) · [Before (L15886-L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15886-L15887)

```diff
-       reset(ss, ds) {
-         this._object = new UG(ss, ds)
+       static RotationYToRef(FF, cF) {
+         const IF = Math.sin(FF),
+           KF = Math.cos(FF);
+         return zF.FromValuesToRef(KF, 0, -IF, 0, 0, 1, 0, 0, IF, 0, KF, 0, 0, 0, 0, 1, cF), cF._updateIdentityStatus(1 === KF && 0 === IF), cF
```

#### 415. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15889-L15892` → after: `L2414-L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2414-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2414-L2416) · [Before (L15889-L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15889-L15892)

```diff
-     }
-     class kG extends QG {
-       constructor(ss) {
-         super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EG.model), this._object.content = new zG
+       static RotationZ(FF) {
+         const cF = new zF;
+         return zF.RotationZToRef(FF, cF), cF
```

#### 416. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15894-L15895` → after: `L2418-L2421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2418-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2418-L2421) · [Before (L15894-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15894-L15895)

```diff
-       withComponent(ss, ds) {
-         return this._object.content.component.push(new aG(ss, ds)), this
+       static RotationZToRef(FF, cF) {
+         const IF = Math.sin(FF),
+           KF = Math.cos(FF);
+         return zF.FromValuesToRef(KF, IF, 0, 0, -IF, KF, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, cF), cF._updateIdentityStatus(1 === KF && 0 === IF), cF
```

#### 417. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15897-L15900` → after: `L2423-L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2423-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2423-L2425) · [Before (L15897-L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15897-L15900)

```diff
-     }
-     class PG extends QG {
-       constructor(ss) {
-         super(ss, EG.model)
+       static RotationAxis(FF, cF) {
+         const IF = new zF;
+         return zF.RotationAxisToRef(FF, cF, IF), IF
```

#### 418. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15902-L15903` → after: `L2427-L2433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2427-L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2427-L2433) · [Before (L15902-L15903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15902-L15903)

```diff
-       withPostProcessHandlers(ss, ds) {
-         return this._vh = ss, this._th = ds, this
+       static RotationAxisToRef(FF, cF, IF) {
+         const KF = Math.sin(-cF),
+           sF = Math.cos(-cF),
+           AF = 1 - sF;
+         FF = FF.normalizeToRef(BF.vY[0]);
+         const uF = IF._m;
+         return uF[0] = FF._x * FF._x * AF + sF, uF[1] = FF._x * FF._y * AF - FF._z * KF, uF[2] = FF._x * FF._z * AF + FF._y * KF, uF[3] = 0, uF[4] = FF._y * FF._x * AF + FF._z * KF, uF[5] = FF._y * FF._y * AF + sF, uF[6] = FF._y * FF._z * AF - FF._x * KF, uF[7] = 0, uF[8] = FF._z … [truncated]
```

#### 419. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15905-L15906` → after: `L2435-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2435-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2435-L2445) · [Before (L15905-L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15905-L15906)

```diff
-       withData(ss) {
-         return this._object.content = this._buildMesh(ss), this
+       static RotationAlignToRef(FF, cF, IF) {
+         let sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const AF = kF.Dot(cF, FF),
+           uF = IF._m;
+         if (AF < -1 + KF.b) uF[0] = -1, uF[1] = 0, uF[2] = 0, uF[3] = 0, uF[4] = 0, uF[5] = sF ? 1 : -1, uF[6] = 0, uF[7] = 0, uF[8] = 0, uF[9] = 0, uF[10] = sF ? -1 : 1, uF[11] = 0;
+         else {
+           const IF = kF.Cross(cF, FF),
+             KF = 1 / (1 + AF);
+           uF[0] = IF._x * IF._x * KF + AF, uF[1] = IF._y * IF._x * KF - IF._z, uF[2] = IF._z * IF._x * KF + IF._y, uF[3] = 0, uF[4] = IF._x * IF._y * KF + IF._z, uF[5] = IF._y * IF._y * KF + AF, uF[6] = IF._z * IF._y * KF - IF._x, uF[7] = 0, uF[8] = IF._x * IF._z * KF - IF._y, uF … [truncated]
+         }
+         return uF[12] = 0, uF[13] = 0, uF[14] = 0, uF[15] = 1, IF.markAsUpdated(), IF
```

#### 420. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15908-L15909` → after: `L2447-L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2447-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2447-L2449) · [Before (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15908-L15909)

```diff
-       withMaterial(ss, ds) {
-         return this._object.pid = ss, this._object.pindex = ds, this
+       static RotationYawPitchRoll(FF, cF, IF) {
+         const KF = new zF;
+         return zF.RotationYawPitchRollToRef(FF, cF, IF, KF), KF
```

#### 421. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15911-L15914` → after: `L2451-L2452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2451-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2451-L2452) · [Before (L15911-L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15911-L15914)

```diff
-       _buildMesh(ss) {
-         const ds = this._buildVertices(ss.positions),
-           xs = this._buildTriangle(ss.indices);
-         return new TG(ds, xs)
+       static RotationYawPitchRollToRef(FF, cF, IF, KF) {
+         return YF.RotationYawPitchRollToRef(FF, cF, IF, BF.Quaternion[0]), BF.Quaternion[0].toRotationMatrix(KF), KF
```

#### 422. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15916` → after: `L2454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2454) · [Before (L15916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15916)

```diff
-       _buildVertices(ss) {
+       static Scaling(FF, cF, IF) {
```

#### 423. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15918-L15926` → after: `L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2456) · [Before (L15918-L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15918-L15926)

```diff
-         if (ss)
-           for (let xs = 0; xs < ss.length;) {
-             const fs = ss[xs++],
-               Bs = ss[xs++],
-               Gs = ss[xs++];
-             let Ys = new ZG(fs, Bs, Gs);
-             this._vh && (Ys = this._vh(Ys)), ds.vertex.push(Ys)
-           }
-         return ds
+         return zF.ScalingToRef(FF, cF, IF, KF), KF
```

#### 424. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15928` → after: `L2458-L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2458-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2458-L2461) · [Before (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15928)

```diff
-       _buildTriangle(ss) {
+       static ScalingToRef(FF, cF, IF, KF) {
+         return zF.FromValuesToRef(FF, 0, 0, 0, 0, cF, 0, 0, 0, 0, IF, 0, 0, 0, 0, 1, KF), KF._updateIdentityStatus(1 === FF && 1 === cF && 1 === IF), KF
+       }
+       static Translation(FF, cF, IF) {
```

#### 425. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15930-L15938` → after: `L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2463) · [Before (L15930-L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15930-L15938)

```diff
-         if (ss)
-           for (let xs = 0; xs < ss.length;) {
-             const fs = ss[xs++],
-               Bs = ss[xs++],
-               Gs = ss[xs++];
-             let Ys = new AG(fs, Bs, Gs);
-             this._th && (Ys = this._th(Ys)), ds.triangle.push(Ys)
-           }
-         return ds
+         return zF.TranslationToRef(FF, cF, IF, KF), KF
```

#### 426. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15940-L15943` → after: `L2465-L2466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2465-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2465-L2466) · [Before (L15940-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15940-L15943)

```diff
-     }
-     class nG {
-       constructor(ss) {
-         this._m = new lG(ss)
+       static TranslationToRef(FF, cF, IF, KF) {
+         return zF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, FF, cF, IF, 1, KF), KF._updateIdentityStatus(0 === FF && 0 === cF && 0 === IF), KF
```

#### 427. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15945-L15948` → after: `L2468-L2470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2468-L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2468-L2470) · [Before (L15945-L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15945-L15948)

```diff
-       withColor(ss, ds) {
-         this._m.base = this._m.base ?? [];
-         let xs = this._m.base.find((ds => ds.name.toLowerCase() === ss.toLowerCase()));
-         return xs ? (xs.displaycolor = this._rgbaToHex(ds), this) : (xs = new oG(ss, this._rgbaToHex(ds)), this._m.base.push(xs), this)
+       static Lerp(FF, cF, IF) {
+         const KF = new zF;
+         return zF.LerpToRef(FF, cF, IF, KF), KF
```

#### 428. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15950-L15951` → after: `L2472-L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2472-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2472-L2477) · [Before (L15950-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15950-L15951)

```diff
-       build() {
-         return this._m
+       static LerpToRef(FF, cF, IF, KF) {
+         const sF = KF._m,
+           AF = FF.m,
+           uF = cF.m;
+         for (let iF = 0; iF < 16; iF++) sF[iF] = AF[iF] * (1 - IF) + uF[iF] * IF;
+         return KF.markAsUpdated(), KF
```

#### 429. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15953-L15961` → after: `L2479-L2533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2479-L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2479-L2533) · [Before (L15953-L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15953-L15961)

```diff
-       _rgbaToHex(ss) {
-         const ds = ss => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(ss, 1 / 2.2)))),
-           xs = ds(ss.r).toString(16).padStart(2, "0").toUpperCase(),
-           fs = ds(ss.g).toString(16).padStart(2, "0").toUpperCase(),
-           Bs = ds(ss.b).toString(16).padStart(2, "0").toUpperCase();
-         if ("number" === typeof ss.a) {
-           return `#${xs}${fs}${Bs}${Math.round(Math.min(255,Math.max(0,255*ss.a))).toString(16).padStart(2,"0").toUpperCase()}`
-         }
-         return `#${xs}${fs}${Bs}`
+       static DecomposeLerp(FF, cF, IF) {
+         const KF = new zF;
+         return zF.DecomposeLerpToRef(FF, cF, IF, KF), KF
+       }
+       static DecomposeLerpToRef(FF, cF, IF, KF) {
+         const sF = BF.vY[0],
+           AF = BF.Quaternion[0],
+           uF = BF.vY[1];
+         FF.decompose(sF, AF, uF);
+         const iF = BF.vY[2],
+           bF = BF.Quaternion[1],
+           oF = BF.vY[3];
+         cF.decompose(iF, bF, oF);
+         const rF = BF.vY[4];
+         kF.LerpToRef(sF, iF, IF, rF);
+         const GF = BF.Quaternion[2];
+ ... (39 more added lines; see GitHub link above)
```

#### 430. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15963-L15966` → after: `L2535-L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2535-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2535-L2543) · [Before (L15963-L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15963-L15966)

```diff
-     }
-     class MG {
-       constructor() {
-         this._model = new WG, this._objects = new Map
+       static LookDirectionLHToRef(FF, cF, IF) {
+         const KF = BF.vY[0];
+         KF.vy(FF), KF.scaleInPlace(-1);
+         const sF = BF.vY[1];
+         return kF.CrossToRef(cF, KF, sF), zF.FromValuesToRef(sF._x, sF._y, sF._z, 0, cF._x, cF._y, cF._z, 0, KF._x, KF._y, KF._z, 0, 0, 0, 0, 1, IF), IF
+       }
+       static LookDirectionRH(FF, cF) {
+         const IF = new zF;
+         return zF.LookDirectionRHToRef(FF, cF, IF), IF
```

#### 431. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15968-L15969` → after: `L2545-L2547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2545-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2545-L2547) · [Before (L15968-L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15968-L15969)

```diff
-       withMetaData(ss, ds, xs, fs) {
-         return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new cG(ss, ds, xs, fs)), this
+       static LookDirectionRHToRef(FF, cF, IF) {
+         const KF = BF.vY[2];
+         return kF.CrossToRef(cF, FF, KF), zF.FromValuesToRef(KF._x, KF._y, KF._z, 0, cF._x, cF._y, cF._z, 0, FF._x, FF._y, FF._z, 0, 0, 0, 0, 1, IF), IF
```

#### 432. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15971-L15972` → after: `L2549-L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2549-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2549-L2551) · [Before (L15971-L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15971-L15972)

```diff
-       withMaterial(ss) {
-         return ss instanceof nG && (ss = ss.build()), ss && (this._model.resources = this._model.resources ?? new vG, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(ss)), this
+       static OrthoLH(FF, cF, IF, KF, sF) {
+         const AF = new zF;
+         return zF.OrthoLHToRef(FF, cF, IF, KF, AF, sF), AF
```

#### 433. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15974-L15975` → after: `L2553-L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2553-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2553-L2558) · [Before (L15974-L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15974-L15975)

```diff
-       withMesh(ss) {
-         return ss instanceof PG && (ss = ss.build()), this._model.resources = this._model.resources ?? new vG, this._model.resources.object.push(ss), this
+       static OrthoLHToRef(FF, cF, IF, KF, sF, AF) {
+         const uF = 2 / FF,
+           iF = 2 / cF,
+           bF = 2 / (KF - IF),
+           oF = -(KF + IF) / (KF - IF);
+         return zF.FromValuesToRef(uF, 0, 0, 0, 0, iF, 0, 0, 0, 0, bF, 0, 0, 0, oF, 1, sF), AF && sF.multiplyToRef(SF, sF), sF._updateIdentityStatus(1 === uF && 1 === iF && 1 === bF && 0 === oF), sF
```

#### 434. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15977-L15978` → after: `L2560-L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2560-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2560-L2580) · [Before (L15977-L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15977-L15978)

```diff
-       withComponents(ss) {
-         return ss instanceof kG && (ss = ss.build()), this._model.resources = this._model.resources ?? new vG, this._model.resources.object.push(ss), this
+       static OrthoOffCenterLH(FF, cF, IF, KF, sF, AF, uF) {
+         const iF = new zF;
+         return zF.OrthoOffCenterLHToRef(FF, cF, IF, KF, sF, AF, iF, uF), iF
+       }
+       static OrthoOffCenterLHToRef(FF, cF, IF, KF, sF, AF, uF, iF) {
+         const bF = 2 / (cF - FF),
+           oF = 2 / (KF - IF),
+           rF = 2 / (AF - sF),
+           GF = -(AF + sF) / (AF - sF),
+           kF = (FF + cF) / (FF - cF),
+           QF = (KF + IF) / (IF - KF);
+         return zF.FromValuesToRef(bF, 0, 0, 0, 0, oF, 0, 0, 0, 0, rF, 0, kF, QF, GF, 1, uF), iF && uF.multiplyToRef(SF, uF), uF.markAsUpdated(), uF
+       }
+       static ObliqueOffCenterLHToRef(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
+         const GF = -uF * Math.cos(iF),
+           kF = -uF * Math.sin(iF);
+ ... (5 more added lines; see GitHub link above)
```

#### 435. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15980-L15981` → after: `L2582-L2583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2582-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2582-L2583) · [Before (L15980-L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15980-L15981)

```diff
-       withBuild(ss, ds, xs) {
-         return this._model.build = this._model.build ?? new mG, this._model.build.item?.push(new IG(ss, ds, xs)), this
+       static OrthoOffCenterRHToRef(FF, cF, IF, KF, sF, AF, uF, iF) {
+         return zF.OrthoOffCenterLHToRef(FF, cF, IF, KF, sF, AF, uF, iF), uF._m[10] *= -1, uF
```

#### 436. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15983-L15984` → after: `L2585-L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2585-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2585-L2588) · [Before (L15983-L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15983-L15984)

```diff
-       withUnit(ss) {
-         return this._model.unit = ss, this
+       static ObliqueOffCenterRHToRef(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
+         const GF = uF * Math.cos(iF),
+           kF = uF * Math.sin(iF);
+         return zF.TranslationToRef(0, 0, bF, BF.Matrix[1]), zF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, GF, kF, 1, 0, 0, 0, 0, 1, BF.Matrix[0]), BF.Matrix[1].multiplyToRef(BF.Matrix[0], BF.Matrix[0]), zF.TranslationToRef(0, 0, -bF, BF.Matrix[1]), BF.Matrix[0].multiplyToRef(BF.Matr … [truncated]
```

#### 437. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15986-L15987` → after: `L2590-L2604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2590-L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2590-L2604) · [Before (L15986-L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15986-L15987)

```diff
-       reset() {
-         return this._model = new WG, this._objects = new Map, this
+       static PerspectiveLH(FF, cF, IF, KF, sF) {
+         let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const uF = new zF,
+           iF = 2 * IF / FF,
+           bF = 2 * IF / cF,
+           oF = (KF + IF) / (KF - IF),
+           rF = -2 * KF * IF / (KF - IF),
+           GF = Math.tan(AF);
+         return zF.FromValuesToRef(iF, 0, 0, 0, 0, bF, 0, GF, 0, 0, oF, 1, 0, 0, rF, 0, uF), sF && uF.multiplyToRef(SF, uF), uF._updateIdentityStatus(!1), uF
+       }
+       static PerspectiveFovLH(FF, cF, IF, KF, sF) {
+         let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
+           uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         const iF = new zF;
+         return zF.PerspectiveFovLHToRef(FF, cF, IF, KF, iF, !0, sF, AF, uF), iF
```

#### 438. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15989-L15992` → after: `L2606-L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2606-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2606-L2635) · [Before (L15989-L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15989-L15992)

```diff
-       build() {
-         if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
-         if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
-         return this._model
+       static PerspectiveFovLHToRef(FF, cF, IF, KF, sF) {
+         let AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           uF = arguments.length > 6 ? arguments[6] : void 0,
+           iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
+           bF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
+         const oF = IF,
+           rF = KF,
+           GF = 1 / Math.tan(.5 * FF),
+           kF = AF ? GF / cF : GF,
+           QF = AF ? GF : GF * cF,
+           YF = bF && 0 === oF ? -1 : 0 !== rF ? (rF + oF) / (rF - oF) : 1,
+           BF = bF && 0 === oF ? 2 * rF : 0 !== rF ? -2 * rF * oF / (rF - oF) : -2 * oF,
+           JF = Math.tan(iF);
+         return zF.FromValuesToRef(kF, 0, 0, 0, 0, QF, 0, JF, 0, 0, YF, 1, 0, 0, BF, 0, sF), uF && sF.multiplyToRef(SF, sF), sF._updateIdentityStatus(!1), sF
+       }
+       static PerspectiveFovReverseLHToRef(FF, cF, IF, KF, sF) {
+ ... (14 more added lines; see GitHub link above)
```

#### 439. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L15994-L16017` → after: `L2637-L2683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2637-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2637-L2683) · [Before (L15994-L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L15994-L16017)

```diff
-     }
-     MG.KnownMetaSet = new Set(WG.KnownMeta.map((ss => ss.toLowerCase())));
-     class tG {
-       withContentType(ss) {
-         this._cts || (this._cts = new pG);
-         const ds = this._cts.items;
-         return ds.some((ds => ds.ext === ss.ext && ds.ct === ss.ct)) || ds.push(ss), this
-       }
-       withRelationship(ss) {
-         this._rs || (this._rs = new gG);
-         const ds = this._rs.items;
-         return ds.some((ds => ds.id === ss.id)) || ds.push(ss), this.withContentType(new uG("rels", KG.Relationships)), this
-       }
-       withModel(ss) {
-         return ss instanceof MG && (ss = ss.build()), this._m = ss, this.withContentType(new uG("model", KG.Model)), this
-       }
- ... (8 more removed lines; see GitHub link above)
+       static PerspectiveFovRHToRef(FF, cF, IF, KF, sF) {
+         let AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           uF = arguments.length > 6 ? arguments[6] : void 0,
+           iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
+           bF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
+         const oF = IF,
+           rF = KF,
+           GF = 1 / Math.tan(.5 * FF),
+           kF = AF ? GF / cF : GF,
+           QF = AF ? GF : GF * cF,
+           YF = bF && 0 === oF ? 1 : 0 !== rF ? -(rF + oF) / (rF - oF) : -1,
+           BF = bF && 0 === oF ? 2 * rF : 0 !== rF ? -2 * rF * oF / (rF - oF) : -2 * oF,
+           JF = Math.tan(iF);
+         return zF.FromValuesToRef(kF, 0, 0, 0, 0, QF, 0, JF, 0, 0, YF, -1, 0, 0, BF, 0, sF), uF && sF.multiplyToRef(SF, sF), sF._updateIdentityStatus(!1), sF
+       }
+       static PerspectiveFovReverseRHToRef(FF, cF, IF, KF, sF) {
+ ... (31 more added lines; see GitHub link above)
```

#### 440. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L16022-L16058` → after: `L2790-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2790-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2790-L2799) · [Before (L16022-L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L16022-L16058)

```diff
-         this._o = ss
-       }
-       get options() {
-         return this._o
-       }
-       async serializeAsync(ss) {
-         const ds = await this.ensureZipLibReadyAsync();
-         if (!ds) return;
-         const xs = ds.Zip,
-           fs = ds.ZipDeflate;
-         if (!xs || !fs) throw new Error("fflate Zip / ZipDeflate not available");
-         const Bs = function(ss, ds, xs) {
-           const Bs = new fs(ds, {
-             level: 6
-           });
-           ss.add(Bs);
- ... (21 more removed lines; see GitHub link above)
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           IF = arguments.length > 2 ? arguments[2] : void 0,
+           KF = arguments.length > 3 ? arguments[3] : void 0;
+         this.initialize(FF, cF, IF, KF)
+       }
+       initialize(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           IF = arguments.length > 2 ? arguments[2] : void 0,
+           KF = arguments.length > 3 ? arguments[3] : void 0;
+         return this.mask = FF, this.skipNextObservers = cF, this.target = IF, this.currentTarget = KF, this
```

#### 441. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L16062-L16072` → after: `L2803-L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2803-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2803-L2809) · [Before (L16062-L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L16062-L16072)

```diff
-       static async SerializeToMemoryAsync(ss) {
-         const ds = new Array;
-         let xs = 0;
-         for (var fs = arguments.length, Bs = new Array(fs > 1 ? fs - 1 : 0), Gs = 1; Gs < fs; Gs++) Bs[Gs - 1] = arguments[Gs];
-         if (await ss.serializeAsync((function(ss, fs, Bs) {
-             ds.push(fs), xs += fs.length
-           }), ...Bs), !xs) return;
-         const Ys = new Uint8Array(xs);
-         let Xs = 0;
-         for (const rs of ds) Ys.set(rs, Xs), Xs += rs.length;
-         return Ys
+       constructor(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         this.callback = FF, this.mask = cF, this.scope = IF, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
+       }
+       remove() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._remove && this._remove(FF)
```

#### 442. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L16078-L16087` → after: `L2813-L2820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2813-L2820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2813-L2820) · [Before (L16078-L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L16078-L16087)

```diff
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
-           xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._from = ss, this._to = ds, this._step = xs, this._i = ss
-       }
-       next() {
-         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
-         const ss = this._i;
-         return this._i += this._step, ss
+       static FromPromise(FF, cF) {
+         const IF = new uF;
+         return FF.then((FF => {
+           IF.notifyObservers(FF)
+         })).catch((FF => {
+           if (!cF) throw FF;
+           cF.notifyObservers(FF)
+         })), IF
```

#### 443. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L16089-L16090` → after: `L2822-L2823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2822-L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2822-L2823) · [Before (L16089-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L16089-L16090)

```diff
-       reset() {
-         return this._i = this._from, this
+       get observers() {
+         return this._observers
```

#### 444. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L16092-L16159` → after: `L2825-L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2825-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2825-L2836) · [Before (L16092-L16159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L16092-L16159)

```diff
-     }
-     class dY extends hG {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         super({
-           ...dY.DefaultOptions,
-           ...ss
-         })
-       }
-       toModel(ss) {
-         for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
-         xs = xs.filter((ss => ss instanceof Nx.e || ss instanceof ws.e));
-         const Bs = new jY,
-           Gs = ss,
-           Ys = new Map,
-           Xs = this.options.exportInstances ? [] : null;
- ... (52 more removed lines; see GitHub link above)
+       constructor(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.notifyIfTriggered = cF, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new sF(0), FF && (this._onObserverAdded = FF)
+       }
+       add(FF) {
+         let cF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           IF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if (!FF) return null;
+         const sF = new AF(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
+         sF.unregisterOnNextCall = IF, cF ? this._observers.unshift(sF) : this._observers.push(sF), this._onObserverAdded && this._onObserverAdded(sF), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(sF, this._lastNotifiedValue);
+         const uF = KF ? new WeakRef(this) : {
+           deref: () => this
```

#### 445. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L16161-L16177` → after: `L2838-L2855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2838-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2838-L2855) · [Before (L16161-L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L16161-L16177)

```diff
-         const Bs = ds.indexStart,
-           Gs = new Map,
-           Ys = [],
-           Xs = new Uint32Array(ds.indexCount);
-         for (let rs = 0; rs < ds.indexCount; rs++) {
-           const ss = xs[Bs + rs];
-           let ds = Gs.get(ss);
-           if (void 0 === ds) {
-             ds = Gs.size, Gs.set(ss, ds);
-             const xs = 3 * ss;
-             Ys.push(fs[xs], fs[xs + 1], fs[xs + 2])
-           }
-           Xs[rs] = ds
-         }
-         return {
-           positions: new Float32Array(Ys),
- ... (1 more removed lines; see GitHub link above)
+         return sF._remove = function() {
+           let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           const cF = uF.deref();
+           cF && (FF ? cF.remove(sF) : cF._remove(sF))
+         }, sF
+       }
+       addOnce(FF) {
+         return this.add(FF, void 0, void 0, void 0, !0)
+       }
+       remove(FF) {
+         if (!FF) return !1;
+         FF._remove = null;
+         return -1 !== this._observers.indexOf(FF) && (this._deferUnregister(FF), !0)
+       }
+       removeCallback(FF, cF) {
+         for (let IF = 0; IF < this._observers.length; IF++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 446. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L16180-L16185` → after: `L2859-L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2859-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2859-L2900) · [Before (L16180-L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L16180-L16185)

```diff
-       _groupBy(ss, ds) {
-         const xs = new Map;
-         for (const fs of ss) {
-           const ss = ds(fs),
-             Bs = xs.get(ss);
-           Bs ? Bs.push(fs) : xs.set(ss, [fs])
+       _deferUnregister(FF) {
+         FF._willBeUnregistered || (this._numObserversMarkedAsDeleted++, FF.unregisterOnNextCall = !1, FF._willBeUnregistered = !0, setTimeout((() => {
+           this._remove(FF)
+         }), 0))
+       }
+       _remove(FF) {
+         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!FF) return !1;
+         const IF = this._observers.indexOf(FF);
+         return -1 !== IF && (cF && this._numObserversMarkedAsDeleted--, this._observers.splice(IF, 1), !0)
+       }
+       makeObserverTopPriority(FF) {
+         this._remove(FF, !1), this._observers.unshift(FF)
+       }
+       makeObserverBottomPriority(FF) {
+         this._remove(FF, !1), this._observers.push(FF)
+ ... (26 more added lines; see GitHub link above)
```

#### 447. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L16187` → after: `L2902-L2905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2902-L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2902-L2905) · [Before (L16187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L16187)

```diff
-         return xs
+         this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
+       }
+       cleanLastNotifiedState() {
+         this._hasNotified = !1, this._lastNotifiedValue = void 0
```

#### 448. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L16189-L16191` → after: `L2907-L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2907-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/290.js#L2907-L2915) · [Before (L16189-L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/290.js#L16189-L16191)

```diff
-       _handleBabylonTo3mfMatrixTransformToRef(ss, ds) {
-         const xs = ss.multiplyToRef(dY._R_BJS_TO_3MF, as.d.Zero()).m;
-         return ds.values = [xs[0], xs[1], xs[2], xs[4], xs[5], xs[6], xs[8], xs[9], xs[10], xs[12], xs[13], xs[14]], ds
+       clone() {
+         const FF = new uF;
+         return FF._observers = this._observers.slice(0), FF
+       }
+       hasSpecificMask() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
+         for (const cF of this._observers)
+           if (cF.mask & FF || cF.mask === FF) return !0;
+         return !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (146 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L4)

```diff
-   40293: (ss, ds, xs) => {
+   40184: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L41-L44` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L7-L9) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L41-L44)

```diff
-       f: () => rs,
-       i: () => fs,
-       j: () => Gs,
-       k: () => Ys
+       e: () => kF,
+       h: () => zF,
+       j: () => QF
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L46` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L11-L14) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L46)

```diff
-     class fs {}
+     var KF = IF(40083),
+       sF = IF(40076),
+       AF = IF(40104),
+       uF = IF(40111);
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L49-L88` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L17) · [Before (L49-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L49-L88)

```diff
-       ss.updateFlag = fs._UpdateFlagSeed++
-     }
- 
-     function Gs(ss, ds, xs) {
-       let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       const Bs = ss.cGs(),
-         Gs = ds.cGs(),
-         Ys = Bs[0],
-         Xs = Bs[1],
-         rs = Bs[2],
-         Es = Bs[3],
-         qs = Bs[4],
-         Ns = Bs[5],
-         Ks = Bs[6],
-         ws = Bs[7],
-         Ls = Bs[8],
- ... (24 more removed lines; see GitHub link above)
+       return Math.pow(FF, sF.j)
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L91-L99` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L20-L21) · [Before (L91-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L91-L99)

```diff
-     function Ys(ss, ds, xs) {
-       let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       Gs(ss, ds, xs.cGs(), fs), Bs(xs)
-     }
- 
-     function Xs(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const fs = ss.cGs();
-       ds[xs] = fs[0], ds[xs + 1] = fs[1], ds[xs + 2] = fs[2], ds[xs + 3] = fs[3], ds[xs + 4] = fs[4], ds[xs + 5] = fs[5], ds[xs + 6] = fs[6], ds[xs + 7] = fs[7], ds[xs + 8] = fs[8], ds[xs + 9] = fs[9], ds[xs + 10] = fs[10], ds[xs + 11] = fs[11], ds[xs + 12] = fs[12], ds[xs + 13]  … [truncated]
+     function bF(FF) {
+       return FF <= .04045 ? .0773993808 * FF : Math.pow(.947867299 * (FF + .055), 2.4)
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L102-L104` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L24-L25) · [Before (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L102-L104)

```diff
-     function rs(ss, ds) {
-       const xs = Es(ss, ds.cGs());
-       return xs && Bs(ds), xs
+     function oF(FF) {
+       return Math.pow(FF, sF.f)
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L107-L162` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L28-L29) · [Before (L107-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L107-L162)

```diff
-     function Es(ss, ds) {
-       const xs = ss.cGs(),
-         fs = xs[0],
-         Bs = xs[1],
-         Gs = xs[2],
-         Ys = xs[3],
-         Xs = xs[4],
-         rs = xs[5],
-         Es = xs[6],
-         qs = xs[7],
-         Ns = xs[8],
-         Ks = xs[9],
-         ws = xs[10],
-         Ls = xs[11],
-         Vs = xs[12],
-         Fs = xs[13],
- ... (40 more removed lines; see GitHub link above)
+     function rF(FF) {
+       return FF <= .0031308 ? 12.92 * FF : 1.055 * Math.pow(FF, .41666) - .055
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L187-L188` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L34-L36) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L187-L188)

```diff
-           ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.x = ss, this.y = ds
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = FF, this.g = cF, this.b = IF
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L191` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L39) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L191)

```diff
-         return `{X: ${this.x} Y: ${this.y}}`
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L194` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L42) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L194)

```diff
-         return "Vector2"
+         return "Color3"
```

#### 11. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L197-L198` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L45-L46) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L197-L198)

```diff
-         let ss = qs(this.x);
-         return ss = 397 * ss ^ qs(this.y), ss
+         let FF = 255 * this.r | 0;
+         return FF = 397 * FF ^ 255 * this.g, FF = 397 * FF ^ 255 * this.b, FF
```

#### 12. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L202` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L50) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L202)

```diff
-         return ss[ds] = this.x, ss[ds + 1] = this.y, this
+         return FF[cF] = this.r, FF[cF + 1] = this.g, FF[cF + 2] = this.b, this
```

#### 13. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L208-L233` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L56-L58) · [Before (L208-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L208-L233)

```diff
-       cGs() {
-         return [this.x, this.y]
-       }
-       Xk(ss) {
-         return this.x = ss.x, this.y = ss.y, this
-       }
-       Bfs(ss, ds) {
-         return this.x = ss, this.y = ds, this
-       }
-       set(ss, ds) {
-         return this.Bfs(ss, ds)
-       }
-       vxs(ss) {
-         return this.Bfs(ss, ss)
-       }
-       add(ss) {
- ... (10 more removed lines; see GitHub link above)
+       toColor4() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         return new kF(this.r, this.g, this.b, FF)
```

#### 14. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L235-L236` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L60-L61) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L235-L236)

```diff
-       addVector3(ss) {
-         return new Ns(this.x + ss.x, this.y + ss.y)
+       fuF() {
+         return [this.r, this.g, this.b]
```

#### 15. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L238-L248` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L63-L64) · [Before (L238-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L238-L248)

```diff
-       subtract(ss) {
-         return new Ns(this.x - ss.x, this.y - ss.y)
-       }
-       subtractToRef(ss, ds) {
-         return ds.x = this.x - ss.x, ds.y = this.y - ss.y, ds
-       }
-       yrs(ss) {
-         return this.x -= ss.x, this.y -= ss.y, this
-       }
-       multiplyInPlace(ss) {
-         return this.x *= ss.x, this.y *= ss.y, this
+       toLuminance() {
+         return .3 * this.r + .59 * this.g + .11 * this.b
```

#### 16. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L251` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L67) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L251)

```diff
-         return new Ns(this.x * ss.x, this.y * ss.y)
+         return new GF(this.r * FF.r, this.g * FF.g, this.b * FF.b)
```

#### 17. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L254` → after: `L70-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L70-L73) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L254)

```diff
-         return ds.x = this.x * ss.x, ds.y = this.y * ss.y, ds
+         return cF.r = this.r * FF.r, cF.g = this.g * FF.g, cF.b = this.b * FF.b, cF
+       }
+       multiplyInPlace(FF) {
+         return this.r *= FF.r, this.g *= FF.g, this.b *= FF.b, this
```

#### 18. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L256-L257` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L75-L76) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L256-L257)

```diff
-       multiplyByFloats(ss, ds) {
-         return new Ns(this.x * ss, this.y * ds)
+       multiplyByFloats(FF, cF, IF) {
+         return new GF(this.r * FF, this.g * cF, this.b * IF)
```

#### 19. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L260` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L79) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L260)

```diff
-         return new Ns(this.x / ss.x, this.y / ss.y)
+         throw new ReferenceError("Can not divide a color")
```

#### 20. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L263` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L82) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L263)

```diff
-         return ds.x = this.x / ss.x, ds.y = this.y / ss.y, ds
+         throw new ReferenceError("Can not divide a color")
```

#### 21. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L266` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L85) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L266)

```diff
-         return this.x = this.x / ss.x, this.y = this.y / ss.y, this
+         throw new ReferenceError("Can not divide a color")
```

#### 22. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L269` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L88) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L269)

```diff
-         return this.minimizeInPlaceFromFloats(ss.x, ss.y)
+         return this.minimizeInPlaceFromFloats(FF.r, FF.g, FF.b)
```

#### 23. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L272` → after: `L91-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L91-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L91-L109) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L272)

```diff
-         return this.maximizeInPlaceFromFloats(ss.x, ss.y)
+         return this.maximizeInPlaceFromFloats(FF.r, FF.g, FF.b)
+       }
+       minimizeInPlaceFromFloats(FF, cF, IF) {
+         return this.r = Math.min(FF, this.r), this.g = Math.min(cF, this.g), this.b = Math.min(IF, this.b), this
+       }
+       maximizeInPlaceFromFloats(FF, cF, IF) {
+         return this.r = Math.max(FF, this.r), this.g = Math.max(cF, this.g), this.b = Math.max(IF, this.b), this
+       }
+       floorToRef(FF) {
+         throw new ReferenceError("Can not floor a color")
+       }
+       floor() {
+         throw new ReferenceError("Can not floor a color")
+       }
+       fractToRef(FF) {
+         throw new ReferenceError("Can not fract a color")
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L274-L275` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L111-L112) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L274-L275)

```diff
-       minimizeInPlaceFromFloats(ss, ds) {
-         return this.x = Math.min(ss, this.x), this.y = Math.min(ds, this.y), this
+       equals(FF) {
+         return FF && this.r === FF.r && this.g === FF.g && this.b === FF.b
```

#### 25. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L277-L278` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L114-L115) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L277-L278)

```diff
-       maximizeInPlaceFromFloats(ss, ds) {
-         return this.x = Math.max(ss, this.x), this.y = Math.max(ds, this.y), this
+       equalsFloats(FF, cF, IF) {
+         return this.goF(FF, cF, IF)
```

#### 26. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L280-L281` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L117-L118) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L280-L281)

```diff
-       subtractFromFloats(ss, ds) {
-         return new Ns(this.x - ss, this.y - ds)
+       goF(FF, cF, IF) {
+         return this.r === FF && this.g === cF && this.b === IF
```

#### 27. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L283-L284` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L120-L122) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L283-L284)

```diff
-       subtractFromFloatsToRef(ss, ds, xs) {
-         return xs.x = this.x - ss, xs.y = this.y - ds, xs
+       equalsWithEpsilon(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF.b;
+         return (0, AF.WithinEpsilon)(this.r, FF.r, cF) && (0, AF.WithinEpsilon)(this.g, FF.g, cF) && (0, AF.WithinEpsilon)(this.b, FF.b, cF)
```

#### 28. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L287` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L125) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L287)

```diff
-         return new Ns(-this.x, -this.y)
+         throw new ReferenceError("Can not negate a color")
```

#### 29. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L290` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L128) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L290)

```diff
-         return this.x *= -1, this.y *= -1, this
+         throw new ReferenceError("Can not negate a color")
```

#### 30. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L293-L296` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L131) · [Before (L293-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L293-L296)

```diff
-         return ss.x = -this.x, ss.y = -this.y, ss
-       }
-       scaleInPlace(ss) {
-         return this.x *= ss, this.y *= ss, this
+         throw new ReferenceError("Can not negate a color")
```

#### 31. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L299` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L134-L137) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L299)

```diff
-         return new Ns(this.x * ss, this.y * ss)
+         return new GF(this.r * FF, this.g * FF, this.b * FF)
+       }
+       scaleInPlace(FF) {
+         return this.r *= FF, this.g *= FF, this.b *= FF, this
```

#### 32. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L302` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L140) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L302)

```diff
-         return ds.x = this.x * ss, ds.y = this.y * ss, ds
+         return cF.r = this.r * FF, cF.g = this.g * FF, cF.b = this.b * FF, cF
```

#### 33. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L305-L312` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L143) · [Before (L305-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L305-L312)

```diff
-         return ds.x += this.x * ss, ds.y += this.y * ss, ds
-       }
-       equals(ss) {
-         return ss && this.x === ss.x && this.y === ss.y
-       }
-       equalsWithEpsilon(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fs.b;
-         return ss && (0, Xs.WithinEpsilon)(this.x, ss.x, ds) && (0, Xs.WithinEpsilon)(this.y, ss.y, ds)
+         return cF.r += this.r * FF, cF.g += this.g * FF, cF.b += this.b * FF, cF
```

#### 34. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L314-L315` → after: `L145-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L145-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L145-L149) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L314-L315)

```diff
-       uEs(ss, ds) {
-         return this.x === ss && this.y === ds
+       clampToRef() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           IF = arguments.length > 2 ? arguments[2] : void 0;
+         return IF.r = (0, AF.Clamp)(this.r, FF, cF), IF.g = (0, AF.Clamp)(this.g, FF, cF), IF.b = (0, AF.Clamp)(this.b, FF, cF), IF
```

#### 35. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L317-L318` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L151-L152) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L317-L318)

```diff
-       floor() {
-         return new Ns(Math.floor(this.x), Math.floor(this.y))
+       add(FF) {
+         return new GF(this.r + FF.r, this.g + FF.g, this.b + FF.b)
```

#### 36. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L320-L321` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L154-L155) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L320-L321)

```diff
-       floorToRef(ss) {
-         return ss.x = Math.floor(this.x), ss.y = Math.floor(this.y), ss
+       addInPlace(FF) {
+         return this.r += FF.r, this.g += FF.g, this.b += FF.b, this
```

#### 37. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L323-L324` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L157-L158) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L323-L324)

```diff
-       fract() {
-         return new Ns(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
+       addInPlaceFromFloats(FF, cF, IF) {
+         return this.r += FF, this.g += cF, this.b += IF, this
```

#### 38. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L326-L327` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L160-L161) · [Before (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L326-L327)

```diff
-       fractToRef(ss) {
-         return ss.x = this.x - Math.floor(this.x), ss.y = this.y - Math.floor(this.y), ss
+       addToRef(FF, cF) {
+         return cF.r = this.r + FF.r, cF.g = this.g + FF.g, cF.b = this.b + FF.b, cF
```

#### 39. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L329-L330` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L163-L164) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L329-L330)

```diff
-       rotate(ss) {
-         return this.rotateToRef(ss, new Ns)
+       subtract(FF) {
+         return new GF(this.r - FF.r, this.g - FF.g, this.b - FF.b)
```

#### 40. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L332-L335` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L166-L167) · [Before (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L332-L335)

```diff
-       rotateToRef(ss, ds) {
-         const xs = Math.cos(ss),
-           fs = Math.sin(ss);
-         return ds.x = xs * this.x - fs * this.y, ds.y = fs * this.x + xs * this.y, ds
+       subtractToRef(FF, cF) {
+         return cF.r = this.r - FF.r, cF.g = this.g - FF.g, cF.b = this.b - FF.b, cF
```

#### 41. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L337-L338` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L169-L170) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L337-L338)

```diff
-       length() {
-         return Math.sqrt(this.x * this.x + this.y * this.y)
+       VoF(FF) {
+         return this.r -= FF.r, this.g -= FF.g, this.b -= FF.b, this
```

#### 42. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L340-L341` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L172-L173) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L340-L341)

```diff
-       lengthSquared() {
-         return this.x * this.x + this.y * this.y
+       subtractFromFloats(FF, cF, IF) {
+         return new GF(this.r - FF, this.g - cF, this.b - IF)
```

#### 43. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L343-L344` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L175-L176) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L343-L344)

```diff
-       normalize() {
-         return this.normalizeFromLength(this.length())
+       subtractFromFloatsToRef(FF, cF, IF, KF) {
+         return KF.r = this.r - FF, KF.g = this.g - cF, KF.b = this.b - IF, KF
```

#### 44. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L346-L347` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L178-L179) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L346-L347)

```diff
-       normalizeFromLength(ss) {
-         return 0 === ss || 1 === ss ? this : this.scaleInPlace(1 / ss)
+       clone() {
+         return new GF(this.r, this.g, this.b)
```

#### 45. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L349-L351` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L181-L182) · [Before (L349-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L349-L351)

```diff
-       normalizeToNew() {
-         const ss = new Ns;
-         return this.normalizeToRef(ss), ss
+       vy(FF) {
+         return this.r = FF.r, this.g = FF.g, this.b = FF.b, this
```

#### 46. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L353-L355` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L184-L185) · [Before (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L353-L355)

```diff
-       normalizeToRef(ss) {
-         const ds = this.length();
-         return 0 === ds || 1 === ds ? (ss.x = this.x, ss.y = this.y, ss) : this.scaleToRef(1 / ds, ss)
+       gIF(FF, cF, IF) {
+         return this.r = FF, this.g = cF, this.b = IF, this
```

#### 47. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L357-L358` → after: `L187-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L187-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L187-L215) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L357-L358)

```diff
-       clone() {
-         return new Ns(this.x, this.y)
+       set(FF, cF, IF) {
+         return this.gIF(FF, cF, IF)
+       }
+       RIF(FF) {
+         return this.r = this.g = this.b = FF, this
+       }
+       toHexString() {
+         const FF = Math.round(255 * this.r),
+           cF = Math.round(255 * this.g),
+           IF = Math.round(255 * this.b);
+         return "#" + (0, AF.ToHex)(FF) + (0, AF.ToHex)(cF) + (0, AF.ToHex)(IF)
+       }
+       fromHexString(FF) {
+         return "#" !== FF.substring(0, 1) || 7 !== FF.length || (this.r = parseInt(FF.substring(1, 3), 16) / 255, this.g = parseInt(FF.substring(3, 5), 16) / 255, this.b = parseInt(FF.substring(5, 7), 16) / 255), this
+       }
+       toHSV() {
+ ... (13 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L360-L361` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L217-L220) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L360-L361)

```diff
-       dot(ss) {
-         return this.x * ss.x + this.y * ss.y
+       toLinearSpace() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const cF = new GF;
+         return this.toLinearSpaceToRef(cF, FF), cF
```

#### 49. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L363-L364` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L222-L223) · [Before (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L363-L364)

```diff
-       static Zero() {
-         return new Ns(0, 0)
+       toLinearSpaceToRef(FF) {
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = bF(this.r), FF.g = bF(this.g), FF.b = bF(this.b)) : (FF.r = iF(this.r), FF.g = iF(this.g), FF.b = iF(this.b)), this
```

#### 50. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L366-L367` → after: `L225-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L225-L228) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L366-L367)

```diff
-       static One() {
-         return new Ns(1, 1)
+       toGammaSpace() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const cF = new GF;
+         return this.toGammaSpaceToRef(cF, FF), cF
```

#### 51. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L369-L372` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L230-L231) · [Before (L369-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L369-L372)

```diff
-       static Random() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return new Ns((0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds))
+       toGammaSpaceToRef(FF) {
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = rF(this.r), FF.g = rF(this.g), FF.b = rF(this.b)) : (FF.r = oF(this.r), FF.g = oF(this.g), FF.b = oF(this.b)), this
```

#### 52. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L374-L377` → after: `L233-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L233-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L233-L246) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L374-L377)

```diff
-       static RandomToRef() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return (arguments.length > 2 ? arguments[2] : void 0).Bfs((0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds))
+       static HSVtoRGBToRef(FF, cF, IF, KF) {
+         const sF = IF * cF,
+           AF = FF / 60,
+           uF = sF * (1 - Math.abs(AF % 2 - 1));
+         let iF = 0,
+           bF = 0,
+           oF = 0;
+         AF >= 0 && AF <= 1 ? (iF = sF, bF = uF) : AF >= 1 && AF <= 2 ? (iF = uF, bF = sF) : AF >= 2 && AF <= 3 ? (bF = sF, oF = uF) : AF >= 3 && AF <= 4 ? (bF = uF, oF = sF) : AF >= 4 && AF <= 5 ? (iF = uF, oF = sF) : AF >= 5 && AF <= 6 && (iF = sF, oF = uF);
+         const rF = IF - sF;
+         return KF.r = iF + rF, KF.g = bF + rF, KF.b = oF + rF, KF
+       }
+       static FromHSV(FF, cF, IF) {
+         const KF = new GF(0, 0, 0);
+         return GF.HSVtoRGBToRef(FF, cF, IF, KF), KF
```

#### 53. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L379-L380` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L248-L249) · [Before (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L379-L380)

```diff
-       static get ZeroReadOnly() {
-         return Ns._ZeroReadOnly
+       static FromHexString(FF) {
+         return new GF(0, 0, 0).fromHexString(FF)
```

#### 54. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L384-L387` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L253) · [Before (L384-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L384-L387)

```diff
-         return new Ns(ss[ds], ss[ds + 1])
-       }
-       static FromArrayToRef(ss, ds, xs) {
-         return xs.x = ss[ds], xs.y = ss[ds + 1], xs
+         return new GF(FF[cF], FF[cF + 1], FF[cF + 2])
```

#### 55. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L389-L390` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L255-L258) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L389-L390)

```diff
-       static FromFloatsToRef(ss, ds, xs) {
-         return xs.Bfs(ss, ds), xs
+       static FromArrayToRef(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           IF = arguments.length > 2 ? arguments[2] : void 0;
+         IF.r = FF[cF], IF.g = FF[cF + 1], IF.b = FF[cF + 2]
```

#### 56. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L392-L397` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L260-L261) · [Before (L392-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L392-L397)

```diff
-       static CatmullRom(ss, ds, xs, fs, Bs) {
-         const Gs = Bs * Bs,
-           Ys = Bs * Gs,
-           Xs = .5 * (2 * ds.x + (-ss.x + xs.x) * Bs + (2 * ss.x - 5 * ds.x + 4 * xs.x - fs.x) * Gs + (-ss.x + 3 * ds.x - 3 * xs.x + fs.x) * Ys),
-           rs = .5 * (2 * ds.y + (-ss.y + xs.y) * Bs + (2 * ss.y - 5 * ds.y + 4 * xs.y - fs.y) * Gs + (-ss.y + 3 * ds.y - 3 * xs.y + fs.y) * Ys);
-         return new Ns(Xs, rs)
+       static FromInts(FF, cF, IF) {
+         return new GF(FF / 255, cF / 255, IF / 255)
```

#### 57. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L399-L400` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L263-L265) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L399-L400)

```diff
-       static ClampToRef(ss, ds, xs, fs) {
-         return fs.x = (0, Xs.Clamp)(ss.x, ds.x, xs.x), fs.y = (0, Xs.Clamp)(ss.y, ds.y, xs.y), fs
+       static Lerp(FF, cF, IF) {
+         const KF = new GF(0, 0, 0);
+         return GF.LerpToRef(FF, cF, IF, KF), KF
```

#### 58. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L402-L405` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L267-L268) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L402-L405)

```diff
-       static Clamp(ss, ds, xs) {
-         const fs = (0, Xs.Clamp)(ss.x, ds.x, xs.x),
-           Bs = (0, Xs.Clamp)(ss.y, ds.y, xs.y);
-         return new Ns(fs, Bs)
+       static LerpToRef(FF, cF, IF, KF) {
+         KF.r = FF.r + (cF.r - FF.r) * IF, KF.g = FF.g + (cF.g - FF.g) * IF, KF.b = FF.b + (cF.b - FF.b) * IF
```

#### 59. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L414-L416` → after: `L277-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L277-L280) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L414-L416)

```diff
-           Ks = ss.x * Xs + xs.x * rs + ds.x * Es + fs.x * qs,
-           ws = ss.y * Xs + xs.y * rs + ds.y * Es + fs.y * qs;
-         return new Ns(Ks, ws)
+           kF = FF.r * iF + IF.r * bF + cF.r * oF + KF.r * rF,
+           QF = FF.g * iF + IF.g * bF + cF.g * oF + KF.g * rF,
+           YF = FF.b * iF + IF.b * bF + cF.b * oF + KF.b * rF;
+         return new GF(kF, QF, YF)
```

#### 60. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L419` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L283-L284) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L419)

```diff
-         return this.Hermite1stDerivativeToRef(ss, ds, xs, fs, Bs, new Ns)
+         const AF = GF.Black();
+         return this.Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, AF), AF
```

#### 61. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L423-L432` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L288) · [Before (L423-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L423-L432)

```diff
-         return Gs.x = 6 * (Ys - Bs) * ss.x + (3 * Ys - 4 * Bs + 1) * ds.x + 6 * (-Ys + Bs) * xs.x + (3 * Ys - 2 * Bs) * fs.x, Gs.y = 6 * (Ys - Bs) * ss.y + (3 * Ys - 4 * Bs + 1) * ds.y + 6 * (-Ys + Bs) * xs.y + (3 * Ys - 2 * Bs) * fs.y, Gs
-       }
-       static Lerp(ss, ds, xs) {
-         return Ns.LerpToRef(ss, ds, xs, new Ns)
-       }
-       static LerpToRef(ss, ds, xs, fs) {
-         return fs.x = ss.x + (ds.x - ss.x) * xs, fs.y = ss.y + (ds.y - ss.y) * xs, fs
-       }
-       static Dot(ss, ds) {
-         return ss.x * ds.x + ss.y * ds.y
+         AF.r = 6 * (uF - sF) * FF.r + (3 * uF - 4 * sF + 1) * cF.r + 6 * (-uF + sF) * IF.r + (3 * uF - 2 * sF) * KF.r, AF.g = 6 * (uF - sF) * FF.g + (3 * uF - 4 * sF + 1) * cF.g + 6 * (-uF + sF) * IF.g + (3 * uF - 2 * sF) * KF.g, AF.b = 6 * (uF - sF) * FF.b + (3 * uF - 4 * sF + 1 … [truncated]
```

#### 62. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L434-L435` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L290-L291) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L434-L435)

```diff
-       static Normalize(ss) {
-         return Ns.NormalizeToRef(ss, new Ns)
+       static Red() {
+         return new GF(1, 0, 0)
```

#### 63. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L437-L438` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L293-L294) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L437-L438)

```diff
-       static NormalizeToRef(ss, ds) {
-         return ss.normalizeToRef(ds), ds
+       static Green() {
+         return new GF(0, 1, 0)
```

#### 64. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L440-L443` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L296-L297) · [Before (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L440-L443)

```diff
-       static Minimize(ss, ds) {
-         const xs = ss.x < ds.x ? ss.x : ds.x,
-           fs = ss.y < ds.y ? ss.y : ds.y;
-         return new Ns(xs, fs)
+       static Blue() {
+         return new GF(0, 0, 1)
```

#### 65. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L445-L448` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L299-L300) · [Before (L445-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L445-L448)

```diff
-       static Maximize(ss, ds) {
-         const xs = ss.x > ds.x ? ss.x : ds.x,
-           fs = ss.y > ds.y ? ss.y : ds.y;
-         return new Ns(xs, fs)
+       static Black() {
+         return new GF(0, 0, 0)
```

#### 66. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L450-L451` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L302-L303) · [Before (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L450-L451)

```diff
-       static Transform(ss, ds) {
-         return Ns.TransformToRef(ss, ds, new Ns)
+       static get BlackReadOnly() {
+         return GF._BlackReadOnly
```

#### 67. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L453-L457` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L305-L306) · [Before (L453-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L453-L457)

```diff
-       static TransformToRef(ss, ds, xs) {
-         const fs = ds.m,
-           Bs = ss.x * fs[0] + ss.y * fs[4] + fs[12],
-           Gs = ss.x * fs[1] + ss.y * fs[5] + fs[13];
-         return xs.x = Bs, xs.y = Gs, xs
+       static White() {
+         return new GF(1, 1, 1)
```

#### 68. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L459-L464` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L308-L309) · [Before (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L459-L464)

```diff
-       static PointInTriangle(ss, ds, xs, fs) {
-         const Bs = .5 * (-xs.y * fs.x + ds.y * (-xs.x + fs.x) + ds.x * (xs.y - fs.y) + xs.x * fs.y),
-           Gs = Bs < 0 ? -1 : 1,
-           Ys = (ds.y * fs.x - ds.x * fs.y + (fs.y - ds.y) * ss.x + (ds.x - fs.x) * ss.y) * Gs,
-           Xs = (ds.x * xs.y - ds.y * xs.x + (ds.y - xs.y) * ss.x + (xs.x - ds.x) * ss.y) * Gs;
-         return Ys > 0 && Xs > 0 && Ys + Xs < 2 * Bs * Gs
+       static Purple() {
+         return new GF(.5, 0, .5)
```

#### 69. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L466-L467` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L311-L312) · [Before (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L466-L467)

```diff
-       static Distance(ss, ds) {
-         return Math.sqrt(Ns.DistanceSquared(ss, ds))
+       static Magenta() {
+         return new GF(1, 0, 1)
```

#### 70. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L469-L472` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L314-L315) · [Before (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L469-L472)

```diff
-       static DistanceSquared(ss, ds) {
-         const xs = ss.x - ds.x,
-           fs = ss.y - ds.y;
-         return xs * xs + fs * fs
+       static Yellow() {
+         return new GF(1, 1, 0)
```

#### 71. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L474-L475` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L317-L318) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L474-L475)

```diff
-       static Center(ss, ds) {
-         return Ns.CenterToRef(ss, ds, new Ns)
+       static Gray() {
+         return new GF(.5, .5, .5)
```

#### 72. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L477-L478` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L320-L321) · [Before (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L477-L478)

```diff
-       static CenterToRef(ss, ds, xs) {
-         return xs.Bfs((ss.x + ds.x) / 2, (ss.y + ds.y) / 2)
+       static Teal() {
+         return new GF(0, 1, 1)
```

#### 73. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L480-L486` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L323-L324) · [Before (L480-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L480-L486)

```diff
-       static DistanceOfPointFromSegment(ss, ds, xs) {
-         const fs = Ns.DistanceSquared(ds, xs);
-         if (0 === fs) return Ns.Distance(ss, ds);
-         const Bs = xs.subtract(ds),
-           Gs = Math.max(0, Math.min(1, Ns.Dot(ss.subtract(ds), Bs) / fs)),
-           Ys = ds.add(Bs.multiplyByFloats(Gs, Gs));
-         return Ns.Distance(ss, Ys)
+       static Random() {
+         return new GF(Math.random(), Math.random(), Math.random())
```

#### 74. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L489` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L327) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L489)

```diff
-     Ns._V8PerformanceHack = new Ns(.5, .5), Ns._ZeroReadOnly = Ns.Zero();
+     GF._V8PerformanceHack = new GF(.5, .5, .5), GF._BlackReadOnly = GF.Black();
```

#### 75. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L512-L523` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L332-L334) · [Before (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L512-L523)

```diff
-           xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this._isDirty = !0, this._x = ss, this._y = ds, this._z = xs
-       }
-       toString() {
-         return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
-       }
-       getClassName() {
-         return "kK"
-       }
-       getHashCode() {
-         let ss = qs(this._x);
-         return ss = 397 * ss ^ qs(this._y), ss = 397 * ss ^ qs(this._z), ss
+           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         this.r = FF, this.g = cF, this.b = IF, this.a = KF
```

#### 76. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L525-L526` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L336-L337) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L525-L526)

```diff
-       cGs() {
-         return [this._x, this._y, this._z]
+       fuF() {
+         return [this.r, this.g, this.b, this.a]
```

#### 77. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L530` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L341) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L530)

```diff
-         return ss[ds] = this._x, ss[ds + 1] = this._y, ss[ds + 2] = this._z, this
+         return FF[cF] = this.r, FF[cF + 1] = this.g, FF[cF + 2] = this.b, FF[cF + 3] = this.a, this
```

#### 78. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L534-L540` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L345) · [Before (L534-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L534-L540)

```diff
-         return Ks.FromArrayToRef(ss, ds, this), this
-       }
-       toQuaternion() {
-         return Ls.RotationYawPitchRoll(this._y, this._x, this._z)
-       }
-       addInPlace(ss) {
-         return this._x += ss._x, this._y += ss._y, this._z += ss._z, this._isDirty = !0, this
+         return this.r = FF[cF], this.g = FF[cF + 1], this.b = FF[cF + 2], this.a = FF[cF + 3], this
```

#### 79. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L542-L543` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L347-L348) · [Before (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L542-L543)

```diff
-       addInPlaceFromFloats(ss, ds, xs) {
-         return this._x += ss, this._y += ds, this._z += xs, this._isDirty = !0, this
+       equals(FF) {
+         return FF && this.r === FF.r && this.g === FF.g && this.b === FF.b && this.a === FF.a
```

#### 80. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L546` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L351) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L546)

```diff
-         return new Ks(this._x + ss._x, this._y + ss._y, this._z + ss._z)
+         return new kF(this.r + FF.r, this.g + FF.g, this.b + FF.b, this.a + FF.a)
```

#### 81. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L549` → after: `L354-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L354-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L354-L357) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L549)

```diff
-         return ds._x = this._x + ss._x, ds._y = this._y + ss._y, ds._z = this._z + ss._z, ds._isDirty = !0, ds
+         return cF.r = this.r + FF.r, cF.g = this.g + FF.g, cF.b = this.b + FF.b, cF.a = this.a + FF.a, cF
+       }
+       addInPlace(FF) {
+         return this.r += FF.r, this.g += FF.g, this.b += FF.b, this.a += FF.a, this
```

#### 82. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L551-L552` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L359-L360) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L551-L552)

```diff
-       yrs(ss) {
-         return this._x -= ss._x, this._y -= ss._y, this._z -= ss._z, this._isDirty = !0, this
+       addInPlaceFromFloats(FF, cF, IF, KF) {
+         return this.r += FF, this.g += cF, this.b += IF, this.a += KF, this
```

#### 83. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L555` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L363) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L555)

```diff
-         return new Ks(this._x - ss._x, this._y - ss._y, this._z - ss._z)
+         return new kF(this.r - FF.r, this.g - FF.g, this.b - FF.b, this.a - FF.a)
```

#### 84. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L558-L561` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L366) · [Before (L558-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L558-L561)

```diff
-         return this.subtractFromFloatsToRef(ss._x, ss._y, ss._z, ds)
-       }
-       subtractFromFloats(ss, ds, xs) {
-         return new Ks(this._x - ss, this._y - ds, this._z - xs)
+         return cF.r = this.r - FF.r, cF.g = this.g - FF.g, cF.b = this.b - FF.b, cF.a = this.a - FF.a, cF
```

#### 85. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L563-L564` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L368-L369) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L563-L564)

```diff
-       subtractFromFloatsToRef(ss, ds, xs, fs) {
-         return fs._x = this._x - ss, fs._y = this._y - ds, fs._z = this._z - xs, fs._isDirty = !0, fs
+       VoF(FF) {
+         return this.r -= FF.r, this.g -= FF.g, this.b -= FF.b, this.a -= FF.a, this
```

#### 86. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L566-L567` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L371-L372) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L566-L567)

```diff
-       EL() {
-         return new Ks(-this._x, -this._y, -this._z)
+       subtractFromFloats(FF, cF, IF, KF) {
+         return new kF(this.r - FF, this.g - cF, this.b - IF, this.a - KF)
```

#### 87. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L569-L570` → after: `L374-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L374-L375) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L569-L570)

```diff
-       negateInPlace() {
-         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
+       subtractFromFloatsToRef(FF, cF, IF, KF, sF) {
+         return sF.r = this.r - FF, sF.g = this.g - cF, sF.b = this.b - IF, sF.a = this.a - KF, sF
```

#### 88. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L572-L573` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L377-L378) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L572-L573)

```diff
-       negateToRef(ss) {
-         return ss._x = -1 * this._x, ss._y = -1 * this._y, ss._z = -1 * this._z, ss._isDirty = !0, ss
+       scale(FF) {
+         return new kF(this.r * FF, this.g * FF, this.b * FF, this.a * FF)
```

#### 89. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L576-L579` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L381) · [Before (L576-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L576-L579)

```diff
-         return this._x *= ss, this._y *= ss, this._z *= ss, this._isDirty = !0, this
-       }
-       scale(ss) {
-         return new Ks(this._x * ss, this._y * ss, this._z * ss)
+         return this.r *= FF, this.g *= FF, this.b *= FF, this.a *= FF, this
```

#### 90. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L582-L611` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L384) · [Before (L582-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L582-L611)

```diff
-         return ds._x = this._x * ss, ds._y = this._y * ss, ds._z = this._z * ss, ds._isDirty = !0, ds
-       }
-       getNormalToRef(ss) {
-         const ds = this.length();
-         let xs = Math.acos(this._y / ds);
-         const fs = Math.atan2(this._z, this._x);
-         xs > Math.PI / 2 ? xs -= Math.PI / 2 : xs += Math.PI / 2;
-         const Bs = ds * Math.sin(xs) * Math.cos(fs),
-           Gs = ds * Math.cos(xs),
-           Ys = ds * Math.sin(xs) * Math.sin(fs);
-         return ss.set(Bs, Gs, Ys), ss
-       }
-       applyRotationQuaternionToRef(ss, ds) {
-         const xs = this._x,
-           fs = this._y,
-           Bs = this._z,
- ... (14 more removed lines; see GitHub link above)
+         return cF.r = this.r * FF, cF.g = this.g * FF, cF.b = this.b * FF, cF.a = this.a * FF, cF
```

#### 91. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L614-L641` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L387) · [Before (L614-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L614-L641)

```diff
-         return ds._x += this._x * ss, ds._y += this._y * ss, ds._z += this._z * ss, ds._isDirty = !0, ds
-       }
-       projectOnPlane(ss, ds) {
-         return this.projectOnPlaneToRef(ss, ds, new Ks)
-       }
-       projectOnPlaneToRef(ss, ds, xs) {
-         const fs = ss.normal,
-           Bs = ss.d,
-           Gs = Fs.kK[0];
-         this.subtractToRef(ds, Gs), Gs.normalize();
-         const Ys = Ks.Dot(Gs, fs);
-         if (Math.abs(Ys) < 1e-10) xs.vxs(1 / 0);
-         else {
-           const ss = -(Ks.Dot(ds, fs) + Bs) / Ys,
-             Xs = Gs.scaleInPlace(ss);
-           ds.addToRef(Xs, xs)
- ... (12 more removed lines; see GitHub link above)
+         return cF.r += this.r * FF, cF.g += this.g * FF, cF.b += this.b * FF, cF.a += this.a * FF, cF
```

#### 92. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L643-L644` → after: `L389-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L389-L393) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L643-L644)

```diff
-       multiplyInPlace(ss) {
-         return this._x *= ss._x, this._y *= ss._y, this._z *= ss._z, this._isDirty = !0, this
+       clampToRef() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           IF = arguments.length > 2 ? arguments[2] : void 0;
+         return IF.r = (0, AF.Clamp)(this.r, FF, cF), IF.g = (0, AF.Clamp)(this.g, FF, cF), IF.b = (0, AF.Clamp)(this.b, FF, cF), IF.a = (0, AF.Clamp)(this.a, FF, cF), IF
```

#### 93. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L647` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L396) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L647)

```diff
-         return this.multiplyByFloats(ss._x, ss._y, ss._z)
+         return new kF(this.r * FF.r, this.g * FF.g, this.b * FF.b, this.a * FF.a)
```

#### 94. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L650` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L399) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L650)

```diff
-         return ds._x = this._x * ss._x, ds._y = this._y * ss._y, ds._z = this._z * ss._z, ds._isDirty = !0, ds
+         return cF.r = this.r * FF.r, cF.g = this.g * FF.g, cF.b = this.b * FF.b, cF.a = this.a * FF.a, cF
```

#### 95. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L652-L653` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L401-L405) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L652-L653)

```diff
-       multiplyByFloats(ss, ds, xs) {
-         return new Ks(this._x * ss, this._y * ds, this._z * xs)
+       multiplyInPlace(FF) {
+         return this.r *= FF.r, this.g *= FF.g, this.b *= FF.b, this.a *= FF.a, this
+       }
+       multiplyByFloats(FF, cF, IF, KF) {
+         return new kF(this.r * FF, this.g * cF, this.b * IF, this.a * KF)
```

#### 96. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L656` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L408) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L656)

```diff
-         return new Ks(this._x / ss._x, this._y / ss._y, this._z / ss._z)
+         throw new ReferenceError("Can not divide a color")
```

#### 97. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L659` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L411) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L659)

```diff
-         return ds._x = this._x / ss._x, ds._y = this._y / ss._y, ds._z = this._z / ss._z, ds._isDirty = !0, ds
+         throw new ReferenceError("Can not divide a color")
```

#### 98. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L662` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L414) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L662)

```diff
-         return this._x = this._x / ss._x, this._y = this._y / ss._y, this._z = this._z / ss._z, this._isDirty = !0, this
+         throw new ReferenceError("Can not divide a color")
```

#### 99. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L665` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L417) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L665)

```diff
-         return this.minimizeInPlaceFromFloats(ss._x, ss._y, ss._z)
+         return this.r = Math.min(this.r, FF.r), this.g = Math.min(this.g, FF.g), this.b = Math.min(this.b, FF.b), this.a = Math.min(this.a, FF.a), this
```

#### 100. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L668` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L420) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L668)

```diff
-         return this.maximizeInPlaceFromFloats(ss._x, ss._y, ss._z)
+         return this.r = Math.max(this.r, FF.r), this.g = Math.max(this.g, FF.g), this.b = Math.max(this.b, FF.b), this.a = Math.max(this.a, FF.a), this
```

#### 101. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L670-L681` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L422-L423) · [Before (L670-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L670-L681)

```diff
-       minimizeInPlaceFromFloats(ss, ds, xs) {
-         return ss < this._x && (this.x = ss), ds < this._y && (this.y = ds), xs < this._z && (this.z = xs), this
-       }
-       maximizeInPlaceFromFloats(ss, ds, xs) {
-         return ss > this._x && (this.x = ss), ds > this._y && (this.y = ds), xs > this._z && (this.z = xs), this
-       }
-       isNonUniformWithinEpsilon(ss) {
-         const ds = Math.abs(this._x),
-           xs = Math.abs(this._y);
-         if (!(0, Xs.WithinEpsilon)(ds, xs, ss)) return !0;
-         const fs = Math.abs(this._z);
-         return !(0, Xs.WithinEpsilon)(ds, fs, ss) || !(0, Xs.WithinEpsilon)(xs, fs, ss)
+       minimizeInPlaceFromFloats(FF, cF, IF, KF) {
+         return this.r = Math.min(FF, this.r), this.g = Math.min(cF, this.g), this.b = Math.min(IF, this.b), this.a = Math.min(KF, this.a), this
```

#### 102. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L683-L686` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L425-L426) · [Before (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L683-L686)

```diff
-       get isNonUniform() {
-         const ss = Math.abs(this._x);
-         if (ss !== Math.abs(this._y)) return !0;
-         return ss !== Math.abs(this._z)
+       maximizeInPlaceFromFloats(FF, cF, IF, KF) {
+         return this.r = Math.max(FF, this.r), this.g = Math.max(cF, this.g), this.b = Math.max(IF, this.b), this.a = Math.max(KF, this.a), this
```

#### 103. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L689` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L429) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L689)

```diff
-         return ss._x = Math.floor(this._x), ss._y = Math.floor(this._y), ss._z = Math.floor(this._z), ss._isDirty = !0, ss
+         throw new ReferenceError("Can not floor a color")
```

#### 104. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L692` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L432) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L692)

```diff
-         return new Ks(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
+         throw new ReferenceError("Can not floor a color")
```

#### 105. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L695` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L435) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L695)

```diff
-         return ss._x = this._x - Math.floor(this._x), ss._y = this._y - Math.floor(this._y), ss._z = this._z - Math.floor(this._z), ss._isDirty = !0, ss
+         throw new ReferenceError("Can not fract a color")
```

#### 106. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L698-L704` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L438) · [Before (L698-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L698-L704)

```diff
-         return new Ks(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
-       }
-       length() {
-         return Math.sqrt(this.lengthSquared())
-       }
-       lengthSquared() {
-         return this._x * this._x + this._y * this._y + this._z * this._z
+         throw new ReferenceError("Can not fract a color")
```

#### 107. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L706-L710` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L440-L441) · [Before (L706-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L706-L710)

```diff
-       get hasAZeroComponent() {
-         return this._x * this._y * this._z === 0
-       }
-       normalize() {
-         return this.normalizeFromLength(this.length())
+       nY() {
+         throw new ReferenceError("Can not negate a color")
```

#### 108. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L712-L715` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L443-L444) · [Before (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L712-L715)

```diff
-       reorderInPlace(ss) {
-         if ("xyz" === (ss = ss.toLowerCase())) return this;
-         const ds = Fs.kK[0].Xk(this);
-         return this.x = ds[ss[0]], this.y = ds[ss[1]], this.z = ds[ss[2]], this
+       negateInPlace() {
+         throw new ReferenceError("Can not negate a color")
```

#### 109. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L717-L718` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L446-L447) · [Before (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L717-L718)

```diff
-       rotateByQuaternionToRef(ss, ds) {
-         return ss.toRotationMatrix(Fs.Matrix[0]), Ks.TransformCoordinatesToRef(this, Fs.Matrix[0], ds), ds
+       negateToRef(FF) {
+         throw new ReferenceError("Can not negate a color")
```

#### 110. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L720-L721` → after: `L449-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L449-L451) · [Before (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L720-L721)

```diff
-       rotateByQuaternionAroundPointToRef(ss, ds, xs) {
-         return this.subtractToRef(ds, Fs.kK[0]), Fs.kK[0].rotateByQuaternionToRef(ss, Fs.kK[0]), ds.addToRef(Fs.kK[0], xs), xs
+       equalsWithEpsilon(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF.b;
+         return (0, AF.WithinEpsilon)(this.r, FF.r, cF) && (0, AF.WithinEpsilon)(this.g, FF.g, cF) && (0, AF.WithinEpsilon)(this.b, FF.b, cF) && (0, AF.WithinEpsilon)(this.a, FF.a, cF)
```

#### 111. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L723-L724` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L453-L454) · [Before (L723-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L723-L724)

```diff
-       cross(ss) {
-         return Ks.CrossToRef(this, ss, new Ks)
+       goF(FF, cF, IF, KF) {
+         return this.r === FF && this.g === cF && this.b === IF && this.a === KF
```

#### 112. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L726-L727` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L456-L457) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L726-L727)

```diff
-       normalizeFromLength(ss) {
-         return 0 === ss || 1 === ss ? this : this.scaleInPlace(1 / ss)
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
```

#### 113. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L729-L730` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L459-L460) · [Before (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L729-L730)

```diff
-       normalizeToNew() {
-         return this.normalizeToRef(new Ks)
+       getClassName() {
+         return "Color4"
```

#### 114. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L732-L734` → after: `L462-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L462-L464) · [Before (L732-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L732-L734)

```diff
-       normalizeToRef(ss) {
-         const ds = this.length();
-         return 0 === ds || 1 === ds ? (ss._x = this._x, ss._y = this._y, ss._z = this._z, ss._isDirty = !0, ss) : this.scaleToRef(1 / ds, ss)
+       getHashCode() {
+         let FF = 255 * this.r | 0;
+         return FF = 397 * FF ^ 255 * this.g, FF = 397 * FF ^ 255 * this.b, FF = 397 * FF ^ 255 * this.a, FF
```

#### 115. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L737` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L467) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L737)

```diff
-         return new Ks(this._x, this._y, this._z)
+         return (new kF).vy(this)
```

#### 116. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L740-L847` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L470) · [Before (L740-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L740-L847)

```diff
-         return this.Bfs(ss._x, ss._y, ss._z)
-       }
-       Bfs(ss, ds, xs) {
-         return this._x = ss, this._y = ds, this._z = xs, this._isDirty = !0, this
-       }
-       set(ss, ds, xs) {
-         return this.Bfs(ss, ds, xs)
-       }
-       vxs(ss) {
-         return this._x = this._y = this._z = ss, this._isDirty = !0, this
-       }
-       static GetClipFactor(ss, ds, xs, fs) {
-         const Bs = Ks.Dot(ss, xs);
-         return (Bs - fs) / (Bs - Ks.Dot(ds, xs))
-       }
-       static GetAngleBetweenVectors(ss, ds, xs) {
- ... (92 more removed lines; see GitHub link above)
+         return this.r = FF.r, this.g = FF.g, this.b = FF.b, this.a = FF.a, this
```

#### 117. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L849-L850` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L472-L473) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L849-L850)

```diff
-       static get LeftHandedBackwardReadOnly() {
-         return Ks._LeftHandedBackwardReadOnly
+       gIF(FF, cF, IF, KF) {
+         return this.r = FF, this.g = cF, this.b = IF, this.a = KF, this
```

#### 118. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L852-L884` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L475-L476) · [Before (L852-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L852-L884)

```diff
-       static get RightHandedBackwardReadOnly() {
-         return Ks._RightHandedBackwardReadOnly
-       }
-       static get ZeroReadOnly() {
-         return Ks._ZeroReadOnly
-       }
-       static get OneReadOnly() {
-         return Ks._OneReadOnly
-       }
-       static Down() {
-         return new Ks(0, -1, 0)
-       }
-       static Forward() {
-         return new Ks(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
-       }
-       static Backward() {
- ... (17 more removed lines; see GitHub link above)
+       set(FF, cF, IF, KF) {
+         return this.gIF(FF, cF, IF, KF)
```

#### 119. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L886-L888` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L478-L479) · [Before (L886-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L886-L888)

```diff
-       static TransformCoordinates(ss, ds) {
-         const xs = Ks.Zero();
-         return Ks.TransformCoordinatesToRef(ss, ds, xs), xs
+       RIF(FF) {
+         return this.r = this.g = this.b = this.a = FF, this
```

#### 120. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L890-L891` → after: `L481-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L481-L488) · [Before (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L890-L891)

```diff
-       static TransformCoordinatesToRef(ss, ds, xs) {
-         return Ks.TransformCoordinatesFromFloatsToRef(ss._x, ss._y, ss._z, ds, xs), xs
+       toHexString() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const cF = Math.round(255 * this.r),
+           IF = Math.round(255 * this.g),
+           KF = Math.round(255 * this.b);
+         if (FF) return "#" + (0, AF.ToHex)(cF) + (0, AF.ToHex)(IF) + (0, AF.ToHex)(KF);
+         const sF = Math.round(255 * this.a);
+         return "#" + (0, AF.ToHex)(cF) + (0, AF.ToHex)(IF) + (0, AF.ToHex)(KF) + (0, AF.ToHex)(sF)
```

#### 121. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L893-L899` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L490-L491) · [Before (L893-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L893-L899)

```diff
-       static TransformCoordinatesFromFloatsToRef(ss, ds, xs, fs, Bs) {
-         const Gs = fs.m,
-           Ys = ss * Gs[0] + ds * Gs[4] + xs * Gs[8] + Gs[12],
-           Xs = ss * Gs[1] + ds * Gs[5] + xs * Gs[9] + Gs[13],
-           rs = ss * Gs[2] + ds * Gs[6] + xs * Gs[10] + Gs[14],
-           Es = 1 / (ss * Gs[3] + ds * Gs[7] + xs * Gs[11] + Gs[15]);
-         return Bs._x = Ys * Es, Bs._y = Xs * Es, Bs._z = rs * Es, Bs._isDirty = !0, Bs
+       fromHexString(FF) {
+         return "#" !== FF.substring(0, 1) || 9 !== FF.length && 7 !== FF.length || (this.r = parseInt(FF.substring(1, 3), 16) / 255, this.g = parseInt(FF.substring(3, 5), 16) / 255, this.b = parseInt(FF.substring(5, 7), 16) / 255, 9 === FF.length && (this.a = parseInt(FF.substrin … [truncated]
```

#### 122. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L901-L903` → after: `L493-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L493-L496) · [Before (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L901-L903)

```diff
-       static TransformNormal(ss, ds) {
-         const xs = Ks.Zero();
-         return Ks.TransformNormalToRef(ss, ds, xs), xs
+       toLinearSpace() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const cF = new kF;
+         return this.toLinearSpaceToRef(cF, FF), cF
```

#### 123. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L905-L906` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L498-L499) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L905-L906)

```diff
-       static TransformNormalToRef(ss, ds, xs) {
-         return this.TransformNormalFromFloatsToRef(ss._x, ss._y, ss._z, ds, xs), xs
+       toLinearSpaceToRef(FF) {
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = bF(this.r), FF.g = bF(this.g), FF.b = bF(this.b)) : (FF.r = iF(this.r), FF.g = iF(this.g), FF.b = iF(this.b)), FF.a = this.a, this
```

#### 124. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L908-L910` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L501-L504) · [Before (L908-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L908-L910)

```diff
-       static TransformNormalFromFloatsToRef(ss, ds, xs, fs, Bs) {
-         const Gs = fs.m;
-         return Bs._x = ss * Gs[0] + ds * Gs[4] + xs * Gs[8], Bs._y = ss * Gs[1] + ds * Gs[5] + xs * Gs[9], Bs._z = ss * Gs[2] + ds * Gs[6] + xs * Gs[10], Bs._isDirty = !0, Bs
+       toGammaSpace() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const cF = new kF;
+         return this.toGammaSpaceToRef(cF, FF), cF
```

#### 125. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L912-L918` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L506-L507) · [Before (L912-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L912-L918)

```diff
-       static CatmullRom(ss, ds, xs, fs, Bs) {
-         const Gs = Bs * Bs,
-           Ys = Bs * Gs,
-           Xs = .5 * (2 * ds._x + (-ss._x + xs._x) * Bs + (2 * ss._x - 5 * ds._x + 4 * xs._x - fs._x) * Gs + (-ss._x + 3 * ds._x - 3 * xs._x + fs._x) * Ys),
-           rs = .5 * (2 * ds._y + (-ss._y + xs._y) * Bs + (2 * ss._y - 5 * ds._y + 4 * xs._y - fs._y) * Gs + (-ss._y + 3 * ds._y - 3 * xs._y + fs._y) * Ys),
-           Es = .5 * (2 * ds._z + (-ss._z + xs._z) * Bs + (2 * ss._z - 5 * ds._z + 4 * xs._z - fs._z) * Gs + (-ss._z + 3 * ds._z - 3 * xs._z + fs._z) * Ys);
-         return new Ks(Xs, rs, Es)
+       toGammaSpaceToRef(FF) {
+         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = rF(this.r), FF.g = rF(this.g), FF.b = rF(this.b)) : (FF.r = oF(this.r), FF.g = oF(this.g), FF.b = oF(this.b)), FF.a = this.a, this
```

#### 126. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L920-L922` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L509-L510) · [Before (L920-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L920-L922)

```diff
-       static Clamp(ss, ds, xs) {
-         const fs = new Ks;
-         return Ks.ClampToRef(ss, ds, xs, fs), fs
+       static FromHexString(FF) {
+         return "#" !== FF.substring(0, 1) || 9 !== FF.length && 7 !== FF.length ? new kF(0, 0, 0, 0) : new kF(0, 0, 0, 1).fromHexString(FF)
```

#### 127. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L924-L930` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L512-L513) · [Before (L924-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L924-L930)

```diff
-       static ClampToRef(ss, ds, xs, fs) {
-         let Bs = ss._x;
-         Bs = Bs > xs._x ? xs._x : Bs, Bs = Bs < ds._x ? ds._x : Bs;
-         let Gs = ss._y;
-         Gs = Gs > xs._y ? xs._y : Gs, Gs = Gs < ds._y ? ds._y : Gs;
-         let Ys = ss._z;
-         return Ys = Ys > xs._z ? xs._z : Ys, Ys = Ys < ds._z ? ds._z : Ys, fs.Bfs(Bs, Gs, Ys), fs
+       static Lerp(FF, cF, IF) {
+         return kF.LerpToRef(FF, cF, IF, new kF)
```

#### 128. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L932-L933` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L515-L516) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L932-L933)

```diff
-       static CheckExtends(ss, ds, xs) {
-         ds.minimizeInPlace(ss), xs.maximizeInPlace(ss)
+       static LerpToRef(FF, cF, IF, KF) {
+         return KF.r = FF.r + (cF.r - FF.r) * IF, KF.g = FF.g + (cF.g - FF.g) * IF, KF.b = FF.b + (cF.b - FF.b) * IF, KF.a = FF.a + (cF.a - FF.a) * IF, KF
```

#### 129. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L942-L945` → after: `L525-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L525-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L525-L529) · [Before (L942-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L942-L945)

```diff
-           Ns = ss._x * Xs + xs._x * rs + ds._x * Es + fs._x * qs,
-           ws = ss._y * Xs + xs._y * rs + ds._y * Es + fs._y * qs,
-           Ls = ss._z * Xs + xs._z * rs + ds._z * Es + fs._z * qs;
-         return new Ks(Ns, ws, Ls)
+           GF = FF.r * iF + IF.r * bF + cF.r * oF + KF.r * rF,
+           QF = FF.g * iF + IF.g * bF + cF.g * oF + KF.g * rF,
+           YF = FF.b * iF + IF.b * bF + cF.b * oF + KF.b * rF,
+           zF = FF.a * iF + IF.a * bF + cF.a * oF + KF.a * rF;
+         return new kF(GF, QF, YF, zF)
```

#### 130. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L953` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L537) · [Before (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L953)

```diff
-         return Gs._x = 6 * (Ys - Bs) * ss._x + (3 * Ys - 4 * Bs + 1) * ds._x + 6 * (-Ys + Bs) * xs._x + (3 * Ys - 2 * Bs) * fs._x, Gs._y = 6 * (Ys - Bs) * ss._y + (3 * Ys - 4 * Bs + 1) * ds._y + 6 * (-Ys + Bs) * xs._y + (3 * Ys - 2 * Bs) * fs._y, Gs._z = 6 * (Ys - Bs) * ss._z + ( … [truncated]
+         AF.r = 6 * (uF - sF) * FF.r + (3 * uF - 4 * sF + 1) * cF.r + 6 * (-uF + sF) * IF.r + (3 * uF - 2 * sF) * KF.r, AF.g = 6 * (uF - sF) * FF.g + (3 * uF - 4 * sF + 1) * cF.g + 6 * (-uF + sF) * IF.g + (3 * uF - 2 * sF) * KF.g, AF.b = 6 * (uF - sF) * FF.b + (3 * uF - 4 * sF + 1 … [truncated]
```

#### 131. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L955-L2328` → after: `L539-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L539-L541) · [Before (L955-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L955-L2328)

```diff
-       static Lerp(ss, ds, xs) {
-         const fs = new Ks(0, 0, 0);
-         return Ks.LerpToRef(ss, ds, xs, fs), fs
-       }
-       static LerpToRef(ss, ds, xs, fs) {
-         return fs._x = ss._x + (ds._x - ss._x) * xs, fs._y = ss._y + (ds._y - ss._y) * xs, fs._z = ss._z + (ds._z - ss._z) * xs, fs._isDirty = !0, fs
-       }
-       static Dot(ss, ds) {
-         return ss._x * ds._x + ss._y * ds._y + ss._z * ds._z
-       }
-       dot(ss) {
-         return this._x * ss._x + this._y * ss._y + this._z * ss._z
-       }
-       static Cross(ss, ds) {
-         const xs = new Ks;
-         return Ks.CrossToRef(ss, ds, xs), xs
- ... (1358 more removed lines; see GitHub link above)
+       static FromColor3(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return new kF(FF.r, FF.g, FF.b, cF)
```

#### 132. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2332-L2407` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L545) · [Before (L2332-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2332-L2407)

```diff
-         const xs = new Vs;
-         return Vs.FromArrayToRef(ss, ds, xs), xs
-       }
-       static FromArrayToRef(ss, ds, xs) {
-         for (let fs = 0; fs < 16; fs++) xs._m[fs] = ss[fs + ds];
-         return xs.markAsUpdated(), xs
-       }
-       static FromFloat32ArrayToRefScaled(ss, ds, xs, fs) {
-         return fs._m[0] = ss[0 + ds] * xs, fs._m[1] = ss[1 + ds] * xs, fs._m[2] = ss[2 + ds] * xs, fs._m[3] = ss[3 + ds] * xs, fs._m[4] = ss[4 + ds] * xs, fs._m[5] = ss[5 + ds] * xs, fs._m[6] = ss[6 + ds] * xs, fs._m[7] = ss[7 + ds] * xs, fs._m[8] = ss[8 + ds] * xs, fs._m[9] = ss … [truncated]
-       }
-       static get IdentityReadOnly() {
-         return Vs._IdentityReadOnly
-       }
-       static FromValuesToRef(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs) {
-         const is = Fs._m;
-         is[0] = ss, is[1] = ds, is[2] = xs, is[3] = fs, is[4] = Bs, is[5] = Gs, is[6] = Ys, is[7] = Xs, is[8] = rs, is[9] = Es, is[10] = qs, is[11] = Ns, is[12] = Ks, is[13] = ws, is[14] = Ls, is[15] = Vs, Fs.markAsUpdated()
- ... (60 more removed lines; see GitHub link above)
+         return new kF(FF[cF], FF[cF + 1], FF[cF + 2], FF[cF + 3])
```

#### 133. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2409-L2416` → after: `L547-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L547-L550) · [Before (L2409-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2409-L2416)

```diff
-       static RotationYToRef(ss, ds) {
-         const xs = Math.sin(ss),
-           fs = Math.cos(ss);
-         return Vs.FromValuesToRef(fs, 0, -xs, 0, 0, 1, 0, 0, xs, 0, fs, 0, 0, 0, 0, 1, ds), ds._updateIdentityStatus(1 === fs && 0 === xs), ds
-       }
-       static RotationZ(ss) {
-         const ds = new Vs;
-         return Vs.RotationZToRef(ss, ds), ds
+       static FromArrayToRef(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           IF = arguments.length > 2 ? arguments[2] : void 0;
+         IF.r = FF[cF], IF.g = FF[cF + 1], IF.b = FF[cF + 2], IF.a = FF[cF + 3]
```

#### 134. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2418-L2421` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L552-L553) · [Before (L2418-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2418-L2421)

```diff
-       static RotationZToRef(ss, ds) {
-         const xs = Math.sin(ss),
-           fs = Math.cos(ss);
-         return Vs.FromValuesToRef(fs, xs, 0, 0, -xs, fs, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, ds), ds._updateIdentityStatus(1 === fs && 0 === xs), ds
+       static FromInts(FF, cF, IF, KF) {
+         return new kF(FF / 255, cF / 255, IF / 255, KF / 255)
```

#### 135. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2423-L2443` → after: `L555-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L555-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L555-L562) · [Before (L2423-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2423-L2443)

```diff
-       static RotationAxis(ss, ds) {
-         const xs = new Vs;
-         return Vs.RotationAxisToRef(ss, ds, xs), xs
-       }
-       static RotationAxisToRef(ss, ds, xs) {
-         const fs = Math.sin(-ds),
-           Bs = Math.cos(-ds),
-           Gs = 1 - Bs;
-         ss = ss.normalizeToRef(Fs.kK[0]);
-         const Ys = xs._m;
-         return Ys[0] = ss._x * ss._x * Gs + Bs, Ys[1] = ss._x * ss._y * Gs - ss._z * fs, Ys[2] = ss._x * ss._z * Gs + ss._y * fs, Ys[3] = 0, Ys[4] = ss._y * ss._x * Gs + ss._z * fs, Ys[5] = ss._y * ss._y * Gs + Bs, Ys[6] = ss._y * ss._z * Gs - ss._x * fs, Ys[7] = 0, Ys[8] = ss._z … [truncated]
-       }
-       static RotationAlignToRef(ss, ds, xs) {
-         let Bs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const Gs = Ks.Dot(ds, ss),
-           Ys = xs._m;
- ... (5 more removed lines; see GitHub link above)
+       static CheckColors4(FF, cF) {
+         if (FF.length === 3 * cF) {
+           const cF = [];
+           for (let IF = 0; IF < FF.length; IF += 3) {
+             const KF = IF / 3 * 4;
+             cF[KF] = FF[IF], cF[KF + 1] = FF[IF + 1], cF[KF + 2] = FF[IF + 2], cF[KF + 3] = 1
+           }
+           return cF
```

#### 136. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2445-L2733` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L564) · [Before (L2445-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2445-L2733)

```diff
-         return Ys[12] = 0, Ys[13] = 0, Ys[14] = 0, Ys[15] = 1, xs.markAsUpdated(), xs
-       }
-       static RotationYawPitchRoll(ss, ds, xs) {
-         const fs = new Vs;
-         return Vs.RotationYawPitchRollToRef(ss, ds, xs, fs), fs
-       }
-       static RotationYawPitchRollToRef(ss, ds, xs, fs) {
-         return Ls.RotationYawPitchRollToRef(ss, ds, xs, Fs.Quaternion[0]), Fs.Quaternion[0].toRotationMatrix(fs), fs
-       }
-       static Scaling(ss, ds, xs) {
-         const fs = new Vs;
-         return Vs.ScalingToRef(ss, ds, xs, fs), fs
-       }
-       static ScalingToRef(ss, ds, xs, fs) {
-         return Vs.FromValuesToRef(ss, 0, 0, 0, 0, ds, 0, 0, 0, 0, xs, 0, 0, 0, 0, 1, fs), fs._updateIdentityStatus(1 === ss && 1 === ds && 1 === xs), fs
-       }
- ... (273 more removed lines; see GitHub link above)
+         return FF
```

#### 137. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2736-L2738` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L567) · [Before (L2736-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2736-L2738)

```diff
-     Vs._IdentityReadOnly = Vs.Identity();
-     class Fs {}
-     Fs.kK = (0, Bs.f)(11, Ks.Zero), Fs.Matrix = (0, Bs.f)(2, Vs.Identity), Fs.Quaternion = (0, Bs.f)(3, Ls.Zero);
+     kF._V8PerformanceHack = new kF(.5, .5, .5, .5);
```

#### 138. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2740-L2741` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L569) · [Before (L2740-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2740-L2741)

```diff
-     is.Vector2 = (0, Bs.f)(3, Ns.Zero), is.kK = (0, Bs.f)(13, Ks.Zero), is.Vector4 = (0, Bs.f)(3, ws.Zero), is.Quaternion = (0, Bs.f)(3, Ls.Zero), is.Matrix = (0, Bs.f)(8, Vs.Identity);
-     const Os = Vs.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
+     QF.Color3 = (0, KF.b)(3, GF.Black), QF.Color4 = (0, KF.b)(3, (() => new kF(0, 0, 0, 0)));
```

#### 139. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2766-L2780` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L587) · [Before (L2766-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2766-L2780)

```diff
-       }), Object.defineProperties(Ls.prototype, {
-         dimension: {
-           value: [4]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(Vs.prototype, {
-         dimension: {
-           value: [4, 4]
-         },
-         rank: {
-           value: 2
-         }
-       }), (0, Es.e)("BABYLON.Vector2", Ns), (0, Es.e)("BABYLON.Vector3", Ks), (0, Es.e)("BABYLON.Vector4", ws), (0, Es.e)("BABYLON.Matrix", Vs))
+       }), (0, uF.i)("BABYLON.Color3", GF), (0, uF.i)("BABYLON.Color4", kF))
```

#### 140. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2783` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L590) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2783)

```diff
-   40298: (ss, ds, xs) => {
+   40076: (FF, cF, IF) => {
```

#### 141. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2785` → after: `L592-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L592-L594) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2785)

```diff
-       c: () => Ys
+       b: () => AF,
+       f: () => KF,
+       j: () => sF
```

#### 142. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2787-L2800` → after: `L596-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L596-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L596-L603) · [Before (L2787-L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2787-L2800)

```diff
-     const fs = "undefined" !== typeof WeakRef;
-     class Bs {
-       constructor(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           xs = arguments.length > 2 ? arguments[2] : void 0,
-           fs = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(ss, ds, xs, fs)
-       }
-       initialize(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           xs = arguments.length > 2 ? arguments[2] : void 0,
-           fs = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = ss, this.skipNextObservers = ds, this.target = xs, this.currentTarget = fs, this
-       }
+     const KF = 1 / 2.2,
+       sF = 2.2;
+     Math.sqrt(5);
+     let AF = .001
+   },
+   40104: (FF, cF, IF) => {
+     function KF(FF) {
+       return parseInt(FF.toString().replace(/\W/g, ""))
```

#### 143. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2802-L2810` → after: `L605-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L605-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L605-L608) · [Before (L2802-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2802-L2810)

```diff
-     class Gs {
-       constructor(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = ss, this.mask = ds, this.scope = xs, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
-       }
-       remove() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(ss)
-       }
+ 
+     function sF(FF, cF) {
+       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(FF - cF) <= IF
```

#### 144. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2812-L2836` → after: `L610-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L610-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L610-L774) · [Before (L2812-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2812-L2836)

```diff
-     class Ys {
-       static FromPromise(ss, ds) {
-         const xs = new Ys;
-         return ss.then((ss => {
-           xs.notifyObservers(ss)
-         })).catch((ss => {
-           if (!ds) throw ss;
-           ds.notifyObservers(ss)
-         })), xs
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = ds, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Bs(0), ss && (this._onObserverAdded = ss)
- ... (9 more removed lines; see GitHub link above)
+ 
+     function AF(FF, cF, IF) {
+       let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return FF < cF - KF || FF > IF + KF
+     }
+ 
+     function uF(FF, cF) {
+       return FF === cF ? FF : Math.random() * (cF - FF) + FF
+     }
+ 
+     function iF(FF, cF, IF) {
+       return FF + (cF - FF) * IF
+     }
+ 
+     function bF(FF, cF, IF) {
+       let KF = BF(cF - FF, 360);
+ ... (149 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2838-L2900` → after: `L776-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L776-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L776-L780) · [Before (L2838-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2838-L2900)

```diff
-         return Bs._remove = function() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           const ds = Ys.deref();
-           ds && (ss ? ds.remove(Bs) : ds._remove(Bs))
-         }, Bs
-       }
-       addOnce(ss) {
-         return this.add(ss, void 0, void 0, void 0, !0)
-       }
-       remove(ss) {
-         if (!ss) return !1;
-         ss._remove = null;
-         return -1 !== this._observers.indexOf(ss) && (this._deferUnregister(ss), !0)
-       }
-       removeCallback(ss, ds) {
-         for (let xs = 0; xs < this._observers.length; xs++) {
- ... (47 more removed lines; see GitHub link above)
+         return KF.next = sF, sF.previous = KF, FF[cF] = sF, () => {
+           const IF = sF.previous;
+           if (!IF) return;
+           const KF = sF.next;
+           KF ? (IF.next = KF, KF.previous = IF) : (IF.next = void 0, FF[cF] = IF), sF.next = void 0, sF.previous = void 0
```

#### 146. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L2902-L2915` → after: `L782-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/291.js#L782-L784) · [Before (L2902-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/291.js#L2902-L2915)

```diff
-         this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
-       }
-       cleanLastNotifiedState() {
-         this._hasNotified = !1, this._lastNotifiedValue = void 0
-       }
-       clone() {
-         const ss = new Ys;
-         return ss._observers = this._observers.slice(0), ss
-       }
-       hasSpecificMask() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
-         for (const ds of this._observers)
-           if (ds.mask & ss || ds.mask === ss) return !0;
-         return !1
+       }(FF, IF, cF)));
+       return () => {
+         for (const FF of IF) FF?.()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L147` → after: `L4-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/292.js#L4-L103) · [Before (L4-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/292.js#L4-L147)

```diff
-   40390: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ns,
-       d: () => Ks,
-       g: () => Vs,
-       k: () => ws
-     });
-     var fs = xs(40280),
-       Bs = xs(40277),
-       Gs = xs(40301),
-       Ys = xs(40317);
- 
-     function Xs(ss) {
-       return Math.pow(ss, Bs.e)
-     }
- 
- ... (128 more removed lines; see GitHub link above)
+   40093: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => sF
+     });
+     var KF = IF(40097);
+     class sF {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     sF.Instances = [], sF.OnEnginesDisposedObservable = new KF.c, sF._LastCreatedScene = null, sF.UseFallbackTexture = !0, sF.FallbackTexture = ""
+   },
+   41713: (FF, cF, IF) => {
+ ... (84 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L149` → after: `L105-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L105-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/292.js#L105-L188) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/292.js#L149)

```diff
-         return xs.r = (0, Gs.Clamp)(this.r, ss, ds), xs.g = (0, Gs.Clamp)(this.g, ss, ds), xs.b = (0, Gs.Clamp)(this.b, ss, ds), xs
+         const sF = Array.isArray(cF) ? cF[0] : cF;
+         if (void 0 !== IF && !KF._CheckLimit(sF, IF)) return;
+         const AF = KF._FormatMessage(sF),
+           uF = this._Levels[FF],
+           iF = Array.isArray(cF) ? cF.slice(1) : [];
+         uF.logFunc && uF.logFunc("BJS - " + AF, ...iF);
+         const bF = `<div style='color:${uF.color}'>${AF}</div><br>`;
+         KF._AddLogEntry(bF), KF._GenerateLimitMessage(sF, FF)
+       }
+       static get LogCache() {
+         return KF._LogCache
+       }
+       static ClearLogCache() {
+         KF._LogCache = "", KF._LogLimitOutputs = {}, KF.errorsCount = 0
+       }
+       static set LogLevels(FF) {
+ ... (68 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L152-L176` → after: `L191-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L191-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/292.js#L191-L266) · [Before (L152-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/292.js#L152-L176)

```diff
-         return new Ns(this.r + ss.r, this.g + ss.g, this.b + ss.b)
-       }
-       addInPlace(ss) {
-         return this.r += ss.r, this.g += ss.g, this.b += ss.b, this
-       }
-       addInPlaceFromFloats(ss, ds, xs) {
-         return this.r += ss, this.g += ds, this.b += xs, this
-       }
-       addToRef(ss, ds) {
-         return ds.r = this.r + ss.r, ds.g = this.g + ss.g, ds.b = this.b + ss.b, ds
-       }
-       subtract(ss) {
-         return new Ns(this.r - ss.r, this.g - ss.g, this.b - ss.b)
-       }
-       subtractToRef(ss, ds) {
-         return ds.r = this.r - ss.r, ds.g = this.g - ss.g, ds.b = this.b - ss.b, ds
- ... (9 more removed lines; see GitHub link above)
+         let cF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           IF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if (!FF) return null;
+         const sF = new AF(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
+         sF.unregisterOnNextCall = IF, cF ? this._observers.unshift(sF) : this._observers.push(sF), this._onObserverAdded && this._onObserverAdded(sF), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(sF, this._lastNotifiedValue);
+         const uF = KF ? new WeakRef(this) : {
+           deref: () => this
+         };
+         return sF._remove = function() {
+           let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           const cF = uF.deref();
+           cF && (FF ? cF.remove(sF) : cF._remove(sF))
+         }, sF
+       }
+       addOnce(FF) {
+         return this.add(FF, void 0, void 0, void 0, !0)
+ ... (60 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L220-L722` → after: `L270-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L270-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/292.js#L270-L280) · [Before (L220-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/292.js#L220-L722)

```diff
-         return this.toLinearSpaceToRef(ds, ss), ds
-       }
-       toLinearSpaceToRef(ss) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = rs(this.r), ss.g = rs(this.g), ss.b = rs(this.b)) : (ss.r = Xs(this.r), ss.g = Xs(this.g), ss.b = Xs(this.b)), this
-       }
-       toGammaSpace() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const ds = new Ns;
-         return this.toGammaSpaceToRef(ds, ss), ds
-       }
-       toGammaSpaceToRef(ss) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = qs(this.r), ss.g = qs(this.g), ss.b = qs(this.b)) : (ss.r = Es(this.r), ss.g = Es(this.g), ss.b = Es(this.b)), this
-       }
-       static HSVtoRGBToRef(ss, ds, xs, fs) {
-         const Bs = xs * ds,
-           Gs = ss / 60,
- ... (487 more removed lines; see GitHub link above)
+         return FF._observers = this._observers.slice(0), FF
+       }
+       hasSpecificMask() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
+         for (const cF of this._observers)
+           if (cF.mask & FF || cF.mask === FF) return !0;
+         return !1
+       }
+     }
+   },
+   67016: (FF, cF, IF) => {
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L724-L762` → after: `L282-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L282-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/292.js#L282-L292) · [Before (L724-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/292.js#L724-L762)

```diff
-       Clamp: () => Ks,
-       DeltaAngle: () => ps,
-       Denormalize: () => Os,
-       ExtractAsInt: () => fs,
-       Hermite: () => qs,
-       Hermite1stDerivative: () => Ns,
-       HighestCommonFactor: () => Ws,
-       ILog2: () => Vs,
-       InverseLerp: () => Es,
-       Lerp: () => Xs,
-       LerpAngle: () => rs,
-       MoveTowards: () => es,
-       MoveTowardsAngle: () => Rs,
-       Normalize: () => is,
-       NormalizeRadians: () => ws,
-       OutsideRange: () => Gs,
- ... (23 more removed lines; see GitHub link above)
+       AsyncLoop: () => KF.e,
+       RegisterTools: () => KF.i,
+       Tools: () => KF.l,
+       className: () => KF.n
+     });
+     var KF = IF(43558);
+     (0, KF.i)()
+   },
+   40111: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => AF,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/293.js#L4)

```diff
-   40293: (ss, ds, xs) => {
+   40135: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/293.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/293.js#L6)

```diff
-       c: () => Bs
+       d: () => iF,
+       g: () => uF,
+       i: () => sF
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L8` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/293.js#L10-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/293.js#L8)

```diff
-     var fs = xs(40298);
+     const KF = 1024,
+       sF = 16,
+       AF = 36e4;
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L10-L17` → after: `L14-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L14-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/293.js#L14-L70) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/293.js#L10-L17)

```diff
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     Bs.Instances = [], Bs.OnEnginesDisposedObservable = new fs.c, Bs._LastCreatedScene = null, Bs.UseFallbackTexture = !0, Bs.FallbackTexture = ""
+       constructor(FF) {
+         this.boneCount = FF, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * FF), this.position = new Float64Array(3 * FF), this.scale = new Float64Array(3 * FF).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let FF = 0; FF < this.boneCount; FF++)
+           if (0 !== this.touched[FF])
+             for (let cF = 3 * FF; cF < 3 * FF + 3; cF++) {
+               const FF = this.rotation[cF],
+                 IF = this.position[cF],
+                 uF = this.scale[cF];
+               FF >= -36e4 && FF <= AF || (this.rotation[cF] = bF(FF, AF)), IF >= -1024 && IF <= KF || (this.position[cF] = bF(IF, KF)), uF >= -sF && uF <= sF || (this.scale[cF] = bF(uF, sF, 1))
+             }
+       }
+       reset() {
+         for (let FF = 0; FF < this.boneCount; FF++)
+           if (0 !== this.touched[FF]) {
+ ... (41 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L19` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/293.js#L72) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/293.js#L19)

```diff
-   42002: (ss, ds, xs) => {
+   40133: (FF, cF, IF) => {
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L21-L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/293.js#L74) · [Before (L21-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/293.js#L21-L74)

```diff
-       b: () => Gs
-     });
-     var fs = xs(42004);
-     const Bs = (ss, ds, xs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : xs && "object" === typeof ss ? {
-       ...ss
-     } : null : ss.clone(ds) : null;
-     class Gs {
-       static DeepCopy(ss, ds, xs, Gs) {
-         let Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Xs = function(ss) {
-           const ds = [];
-           do {
-             const xs = Object.getOwnPropertyNames(ss);
-             for (const ss of xs) - 1 === ds.indexOf(ss) && ds.push(ss)
-           } while (ss = Object.getPrototypeOf(ss));
-           return ds
- ... (38 more removed lines; see GitHub link above)
+       b: () => bF,
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L78-L126` → after: `L92-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L92-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/293.js#L92-L141) · [Before (L78-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/293.js#L78-L126)

```diff
-       static _CheckLimit(ss, ds) {
-         let xs = fs._LogLimitOutputs[ss];
-         return xs ? xs.current++ : (xs = {
-           limit: ds,
-           current: 1
-         }, fs._LogLimitOutputs[ss] = xs), xs.current <= xs.limit
-       }
-       static _GenerateLimitMessage(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const xs = fs._LogLimitOutputs[ss];
-         if (!xs || !fs.MessageLimitReached) return;
-         const Bs = this._Levels[ds];
-         xs.current === xs.limit && fs[Bs.name](fs.MessageLimitReached.replace(/%LIMIT%/g, "" + xs.limit).replace(/%TYPE%/g, Bs.name ?? ""))
-       }
-       static _AddLogEntry(ss) {
-         fs._LogCache = ss + fs._LogCache, fs.OnNewCacheEntry && fs.OnNewCacheEntry(ss)
- ... (33 more removed lines; see GitHub link above)
+       createAnimationScript(FF) {
+         const {
+           iF: cF,
+           loop: IF,
+           oF: KF
+         } = FF;
+         return {
+           iF: Math.round(cF),
+           bF: this.createLoopMode(null !== IF && void 0 !== IF && IF),
+           oF: this.createNodeSkeletonAnimationScript(null !== KF && void 0 !== KF ? KF : null)
+         }
+       }
+       createLoopMode(FF) {
+         switch (FF) {
+           case !1:
+             return KF.l.NoLoop;
+ ... (34 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L128-L148` → after: `L143-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L143-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/293.js#L143-L180) · [Before (L128-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/293.js#L128-L148)

```diff
-       }
-     }
-     fs.NoneLogLevel = 0, fs.MessageLogLevel = 1, fs.WarningLogLevel = 2, fs.ErrorLogLevel = 4, fs.AllLogLevel = 7, fs.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fs._LogCache = "", fs._LogLimitOutputs = {}, fs._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], fs.errorsCount = 0, fs.Log = fs._LogEnabled.bind(fs, fs.MessageLogLevel), fs.Warn = fs._LogEnabled.bind(fs, fs.WarningLogLevel), fs.Error = fs._LogEnabled.bind(fs, fs.ErrorLogLevel)
-   },
- ... (5 more removed lines; see GitHub link above)
+         }
+         const AF = [];
+         for (let oF = 0; oF < sF.length; oF++) {
+           var uF, iF, bF;
+           const FF = sF[oF],
+             cF = null !== (uF = sF[oF - 1]) && void 0 !== uF ? uF : FF,
+             KF = null !== (iF = sF[oF + 1]) && void 0 !== iF ? iF : FF,
+             rF = null !== (bF = sF[oF + 2]) && void 0 !== bF ? bF : KF;
+           AF.push({
+             ...FF,
+             ...IF(cF.post, cF.timeFraction, FF.post, FF.timeFraction, KF.pre, KF.timeFraction, rF.pre, rF.timeFraction)
+           })
+         }
+         return AF
+       }
+       createAnimationFrameWithoutPrecomputes(FF, cF, IF) {
+ ... (22 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L151-L278` → after: `L183-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L183-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/293.js#L183-L370) · [Before (L151-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/293.js#L151-L278)

```diff
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           xs = arguments.length > 2 ? arguments[2] : void 0,
-           fs = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(ss, ds, xs, fs)
-       }
-       initialize(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           xs = arguments.length > 2 ? arguments[2] : void 0,
-           fs = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = ss, this.skipNextObservers = ds, this.target = xs, this.currentTarget = fs, this
-       }
-     }
-     class Gs {
-       constructor(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = ss, this.mask = ds, this.scope = xs, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
- ... (112 more removed lines; see GitHub link above)
+         this.animationSchema = FF
+       }
+       createAnimationScript() {
+         const {
+           animation_length: FF,
+           loop: cF,
+           bones: IF
+         } = this.animationSchema;
+         return {
+           iF: Math.round(1e3 * FF),
+           bF: this.createLoopMode(null !== cF && void 0 !== cF && cF),
+           oF: this.createNodeSkeletonAnimationScript(null !== IF && void 0 !== IF ? IF : null)
+         }
+       }
+       createLoopMode(FF) {
+         switch (FF) {
+ ... (172 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L280-L290` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/293.js#L372) · [Before (L280-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/293.js#L280-L290)

```diff
-   67169: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       AsyncLoop: () => fs.b,
-       RegisterTools: () => fs.e,
-       Tools: () => fs.f,
-       className: () => fs.j
-     });
-     var fs = xs(43823);
-     (0, fs.e)()
-   },
-   40317: (ss, ds, xs) => {
+   40123: (FF, cF, IF) => {
```

#### 11. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L293` → after: `L375-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/293.js#L375-L377) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/293.js#L293)

```diff
-       e: () => Bs
+       e: () => AF,
+       h: () => KF,
+       l: () => sF
```

#### 12. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L295-L303` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/293.js#L379-L390) · [Before (L295-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/293.js#L295-L303)

```diff
-     const fs = {};
- 
-     function Bs(ss, ds) {
-       fs[ss] = ds
-     }
- 
-     function Gs(ss) {
-       return fs[ss]
-     }
+     let KF = function(FF) {
+         return FF[FF.Linear = 0] = "Linear", FF[FF.CatmullRomSpline = 1] = "CatmullRomSpline", FF
+       }({}),
+       sF = function(FF) {
+         return FF[FF.NoLoop = 0] = "NoLoop", FF[FF.LoopOnLastFrame = 1] = "LoopOnLastFrame", FF[FF.HoldOnLastFrame = 2] = "HoldOnLastFrame", FF
+       }({}),
+       AF = function(FF) {
+         return FF[FF.Movement = 0] = "Movement", FF[FF.Action = 1] = "Action", FF[FF.Emote = 2] = "Emote", FF[FF.Custom = 3] = "Custom", FF
+       }({}),
+       uF = function(FF) {
+         return FF[FF.Start = 0] = "Start", FF[FF.Stop = 1] = "Stop", FF
+       }({})
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/294.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/294.js#L4)

```diff
-   40342: (ss, ds, xs) => {
+   40175: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/294.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/294.js#L6-L8)

```diff
-       e: () => Xs,
-       f: () => Ys,
-       h: () => Bs
+       Color3: () => KF.d,
+       c: () => KF.e
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L10-L390` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/294.js#L9-L10) · [Before (L10-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/294.js#L10-L390)

```diff
-     const fs = 1024,
-       Bs = 16,
-       Gs = 36e4;
-     class Ys {
-       constructor(ss) {
-         this.boneCount = ss, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ss), this.position = new Float64Array(3 * ss), this.scale = new Float64Array(3 * ss).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let ss = 0; ss < this.boneCount; ss++)
-           if (0 !== this.touched[ss])
-             for (let ds = 3 * ss; ds < 3 * ss + 3; ds++) {
-               const ss = this.rotation[ds],
-                 xs = this.position[ds],
-                 Ys = this.scale[ds];
-               ss >= -36e4 && ss <= Gs || (this.rotation[ds] = rs(ss, Gs)), xs >= -1024 && xs <= fs || (this.position[ds] = rs(xs, fs)), Ys >= -Bs && Ys <= Bs || (this.scale[ds] = rs(Ys, Bs, 1))
-             }
- ... (365 more removed lines; see GitHub link above)
+     var KF = IF(40184);
+     (0, KF.h)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/295.js#L4-L40) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/295.js#L4)

```diff
-   40387: (ss, ds, xs) => {
+   67043: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       DEVTOOLS_SHADERS: () => AF,
+       registerDevtoolsShader: () => uF
+     });
+     var KF = IF(43316),
+       sF = IF(40205);
+     const AF = {
+       devtoolsNormal: function(FF) {
+         return {
+           vertex: `\n\t\t\t${(0,sF.h)(FF,"position","vec3")}\n\t\t\t${(0,sF.h)(FF,"normal","vec3")}\n\t\t\t${(0,sF.Bb)(FF,"worldViewProjection","mat4")}\n\t\t\t${(0,sF.Bb)(FF,"world","mat4")}\n\t\t\t${(0,sF.Eb)(FF,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sF.Hb)(FF,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,sF.Eb)(FF,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sF.R)(FF,`\n\t\t\t\t\n\t\t\t\t${(0,sF.G)(FF,"vec3","normalColor",`abs(${(0,sF.S)(FF,"vNormal")})`)}\n\t\t\t\t${(0,sF.P)(FF)} = ${(0,sF.r)(FF,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(FF) {
+         return {
+ ... (21 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L6-L7` → after: `L42-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/295.js#L42-L78) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/295.js#L6-L7)

```diff
-       Color3: () => fs.c,
-       b: () => fs.d
+       $: () => PF,
+       B: () => QF,
+       Bb: () => JF,
+       D: () => GF,
+       Db: () => xF,
+       Eb: () => BF,
+       G: () => rF,
+       Hb: () => VF,
+       Ib: () => DF,
+       K: () => MF,
+       L: () => qF,
+       Lb: () => LF,
+       O: () => AF,
+       P: () => dF,
+       Q: () => TF,
+       R: () => tF,
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L10` → after: `L80-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L80-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/295.js#L80-L280) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/295.js#L9-L10)

```diff
-     var fs = xs(40390);
-     (0, fs.g)()
+     const KF = {
+       GLSL: 0,
+       WGSL: 1
+     };
+ 
+     function sF(FF) {
+       return FF === KF.WGSL
+     }
+ 
+     function AF(FF, cF, IF) {
+       return sF(FF) ? IF : cF
+     }
+     const uF = new Map([
+       ["int", "i32"],
+       ["float", "f32"],
+       ["vec2", "vec2f"],
+ ... (185 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/296.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/296.js#L4-L7)

```diff
-   67195: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       DEVTOOLS_SHADERS: () => Gs,
-       registerDevtoolsShader: () => Ys
+   44424: (FF, cF, IF) => {
+     IF.d(cF, {
+       noaDevTools: () => GF
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L9-L15` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/296.js#L8-L37) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/296.js#L9-L15)

```diff
-     var fs = xs(43583),
-       Bs = xs(40406);
-     const Gs = {
-       devtoolsNormal: function(ss) {
-         return {
-           vertex: `\n\t\t\t${(0,Bs.f)(ss,"position","vec3")}\n\t\t\t${(0,Bs.f)(ss,"normal","vec3")}\n\t\t\t${(0,Bs.tb)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,Bs.tb)(ss,"world","mat4")}\n\t\t\t${(0,Bs.Bb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Bs.Cb)(ss,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,Bs.Bb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Bs.Q)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,Bs.C)(ss,"vec3","normalColor",`abs(${(0,Bs.R)(ss,"vNormal")})`)}\n\t\t\t\t${(0,Bs.M)(ss)} = ${(0,Bs.o)(ss,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+     var KF = IF(40450),
+       sF = IF(40434),
+       AF = IF(2707),
+       uF = IF(2029),
+       iF = IF(44229);
+ 
+     function bF(FF) {
+       const {
+         UG: cF
+       } = FF, IF = cF.engine, KF = {
+         width: IF.getRenderWidth(),
+         height: IF.getRenderHeight()
+       };
+       return {
+         canvas: IF.getRenderingCanvas(),
+         maxTextureSize: IF.getCaps().maxTextureSize,
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L17-L21` → after: `L39-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L39-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/296.js#L39-L227) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/296.js#L17-L21)

```diff
-       },
-       devtoolsWhite: function(ss) {
-         return {
-           vertex: `\n\t\t\t${(0,Bs.f)(ss,"position","vec3")}\n\t\t\t${(0,Bs.tb)(ss,"worldViewProjection","mat4")}\n\n\t\t\t${(0,Bs.Cb)(ss,`\n\t\t\t\t${(0,Bs.k)(ss)} = ${(0,Bs.xb)(ss,"worldViewProjection")} * ${(0,Bs.o)(ss,"vec4",(0,Bs.Gb)(ss,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,Bs.Q)(ss,`\n\t\t\t\t${(0,Bs.M)(ss)} = ${(0,Bs.o)(ss,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+       }
+     }
+     var oF = IF(36289);
+ 
+     function rF(FF, cF) {
+       let {
+         width: oF,
+         height: rF,
+         colouring: GF
+       } = cF;
+       const kF = "normals" === GF,
+         QF = "depth" === GF;
+       return new Promise((cF => {
+         try {
+           const YF = (0, AF.h)();
+           if (YF.UG.tz) return "screenshot" !== FF || null !== GF ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void cF()) : void(0, iF.g)(bF(YF), oF, rF).finally(cF);
+ ... (173 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L23-L27` → after: `L229-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L229-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/296.js#L229-L299) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/296.js#L23-L27)

```diff
-       },
-       devtoolsDepth: function(ss) {
-         return {
-           vertex: `\n\t\t\t${(0,Bs.f)(ss,"position","vec3")}\n\t\t\t${(0,Bs.tb)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,Bs.tb)(ss,"world","mat4")}\n\t\t\t${(0,Bs.tb)(ss,"cameraPosition","vec3")}\n\t\t\t${(0,Bs.Bb)(ss,"vDepth","float","mediump")}\n\n\t\t\t${(0,Bs.Cb)(ss,`\n\ … [truncated]
-           fragment: `\n\t\t\t${(0,Bs.Bb)(ss,"vDepth","float","mediump")}\n\t\t\t${(0,Bs.tb)(ss,"maxDepth","float")}\n\t\t\t${(0,Bs.tb)(ss,"minDepth","float")}\n\n\t\t\t${(0,Bs.Q)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,Bs.C)(ss,"float","normalizedDepth",`clamp((${(0,Bs.R)(ss,"vDepth")} - ${ … [truncated]
+       }))
+     }
+     const GF = new class {
+       constructor() {
+         this.tools = oF.ALL_DEV_TOOLS
+       }
+       downloadScene(FF, cF) {
+         return rF(FF, cF)
+       }
+       async setAmbientLightIntensity(FF) {
+         const {
+           Color3: cF
+         } = await Promise.all([IF.e(291), IF.e(294)]).then((() => IF(40175)));
+         (0, AF.h)().UG.vN().ambientColor = cF.FromArray([FF, FF, FF])
+       }
+       capturePhoto(FF, cF, IF) {
+ ... (55 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L29-L30` → after: `L301-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L301-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/296.js#L301-L361) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/296.js#L29-L30)

```diff
-       }
-     };
+         QF = FF.onFrameDrawn((() => {
+           if (kF--, kF > 0) return;
+           const {
+             canvas: cF
+           } = FF, IF = {
+             width: cF.width,
+             height: cF.height
+           };
+           try {
+             "toBlob" in cF ? cF.toBlob((FF => {
+               FF ? KF({
+                 blob: FF,
+                 ...IF
+               }) : rF(new Error("The canvas gave no image"))
+             }), bF, oF) : cF.convertToBlob({
+               type: bF,
+ ... (45 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L33-L37` → after: `L364-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L364-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/296.js#L364-L437) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/296.js#L33-L37)

```diff
-       const {
-         vertex: xs,
-         fragment: Bs
-       } = Gs[ss](ds), Ys = fs.d.GetShadersStore(ds);
-       Ys[`${ss}VertexShader`] = xs, Ys[`${ss}FragmentShader`] = Bs
+       const IF = FF;
+       IF._noaFaceGroups = null !== cF && void 0 !== cF ? cF : null, IF._noaFaceEpoch = -1, IF._noaFaceMask = -1, IF._noaFaceCount = -1, IF._noaFaceMaterial = null;
+       const KF = FF.dL;
+       KF && 1 === KF.length && (KF[0].indexStart = 0, KF[0].indexCount = FF.getTotalIndices())
+     }
+ 
+     function iF(FF, cF) {
+       if (cF) {
+         AF++;
+         for (const cF of FF) {
+           const FF = cF._noaFaceGroups;
+           FF && uF(cF, FF)
+         }
+       } else AF = Math.max(0, AF - 1)
+     }
+ 
+ ... (58 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L40` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/296.js#L440) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/296.js#L40)

```diff
-   40406: (ss, ds, xs) => {
+   40434: (FF, cF, IF) => {
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L269-L280` → after: `L445-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L445-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/296.js#L445-L604) · [Before (L269-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/296.js#L269-L280)

```diff
-     class fs {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.ShadersRepository : fs.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.ShadersStore : fs.ShadersStoreWGSL
-       }
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fs.IncludesShadersStore : fs.IncludesShadersStoreWGSL
-       }
-     }
-     fs.ShadersRepository = "src/Shaders/", fs.ShadersStore = {}, fs.IncludesShadersStore = {}, fs.ShadersRepositoryWGSL = "src/ShadersWGSL/", fs.ShadersStoreWGSL = {}, fs.IncludesShadersStoreWGSL = {}
+     const KF = new WeakSet;
+     let sF = 0;
+     const AF = new Set;
+ 
+     function uF(FF, cF) {
+       FF._data = cF
+     }
+ 
+     function iF(FF) {
+       var cF, IF;
+       (null !== (cF = null === (IF = FF.getBuffer()) || void 0 === IF ? void 0 : IF.capacity) && void 0 !== cF ? cF : 0) > 0 && (KF.add(FF), 0 === sF ? uF(FF, null) : AF.add(FF))
+     }
+ 
+     function bF(FF) {
+       sF++;
+       for (const IF of function(FF) {
+ ... (144 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [297];
+ export const ids = [297, 298];
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L4)

```diff
-   44785: (ss, ds, xs) => {
+   43708: (FF, cF, IF) => {
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L6)

```diff
-       noaDevTools: () => Ns
+       e: () => rF,
+       g: () => kF
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L8-L36` → after: `L9-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L9-L25) · [Before (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L8-L36)

```diff
-     var fs = xs(40656),
-       Bs = xs(40635),
-       Gs = xs(2807),
-       Ys = xs(2102),
-       Xs = xs(44585);
- 
-     function rs(ss) {
-       const {
-         CE: ds
-       } = ss, xs = ds.engine, fs = {
-         width: xs.getRenderWidth(),
-         height: xs.getRenderHeight()
-       };
-       return {
-         canvas: xs.getRenderingCanvas(),
-         maxTextureSize: xs.getCaps().maxTextureSize,
- ... (13 more removed lines; see GitHub link above)
+     var KF = IF(43459),
+       sF = IF(43467),
+       AF = IF(40071),
+       uF = IF(40184),
+       iF = IF(43715),
+       bF = IF(43675),
+       oF = IF(40111);
+     let rF = (() => {
+         var FF;
+         let cF, IF, bF = iF.c,
+           oF = [],
+           rF = [],
+           GF = [],
+           kF = [];
+         return FF = class extends bF {
+           constructor(FF, cF, IF, sF) {
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L38-L72` → after: `L27-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L27-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L27-L92) · [Before (L38-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L38-L72)

```diff
-         }
-       }
-     }
-     var Es = xs(36508);
- 
-     function qs(ss, ds) {
-       let {
-         width: Es,
-         height: qs,
-         colouring: Ns
-       } = ds;
-       const Ks = "normals" === Ns,
-         ws = "depth" === Ns;
-       return new Promise((ds => {
-         try {
-           const Ls = (0, Gs.e)();
- ... (19 more removed lines; see GitHub link above)
+           _buildUniformLayout() {
+             this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniform … [truncated]
+           }
+           getClassName() {
+             return "HemisphericLight"
+           }
+           setDirectionToTarget(FF) {
+             return this.direction = AF.o.Normalize(FF.subtract(AF.o.Zero())), this.direction
+           }
+           getShadowGenerator() {
+             return null
+           }
+           transferToEffect(FF, cF) {
+             const IF = AF.o.Normalize(this.direction);
+             return this._uniformBuffer.updateFloat4("vLightData", IF.x, IF.y, IF.z, 0, cF), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), cF), this
+           }
+ ... (50 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L74-L229` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L94-L95) · [Before (L74-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L74-L229)

```diff
-             function Rs() {
-               var ss;
-               gs && (gs = !1, (0, fs.i)(Fs.meshes, !1)), null === (ss = es) || void 0 === ss || ss(), es = null, us.forEach((ss => {
-                 const ds = ps.get(ss);
-                 ds && (ss.material = ds)
-               }))
-             }
-             if (Ks) {
-               const ss = [],
-                 ds = [];
-               us.forEach((xs => {
-                 const fs = xs.name.toLowerCase(),
-                   Bs = xs.A_().boundingBox.center,
-                   Gs = Fs.activeCamera.position.subtract(Bs).length();
-                 fs.includes("sky") || fs.includes("background") || fs.includes("environment") || Gs > 1e3 ? ds.push(xs) : ss.push(xs)
-               })), Ns("devtoolsNormal", Ls);
- ... (140 more removed lines; see GitHub link above)
+     function kF() {
+       GF || (GF = !0, bF.c.AddNodeConstructor("Light_Type_3", ((FF, cF) => () => new rF(FF, AF.o.Zero(), cF))), (0, oF.i)("BABYLON.HemisphericLight", rF))
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L231-L233` → after: `L97-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L97-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L97-L123) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L231-L233)

```diff
-     const Ns = new class {
-       constructor() {
-         this.tools = Es.ALL_DEV_TOOLS
+   },
+   40754: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => sF
+     });
+     var KF = IF(40762);
+     class sF {
+       static GetPlanes(FF) {
+         const cF = [];
+         for (let IF = 0; IF < 6; IF++) cF.push(new KF.d(0, 0, 0, 0));
+         return sF.GetPlanesToRef(FF, cF), cF
+       }
+       static GetNearPlaneToRef(FF, cF) {
+         const IF = FF.m;
+         cF.normal.x = IF[3] + IF[2], cF.normal.y = IF[7] + IF[6], cF.normal.z = IF[11] + IF[10], cF.d = IF[15] + IF[14], cF.normalize()
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L235-L236` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L125-L127) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L235-L236)

```diff
-       downloadScene(ss, ds) {
-         return qs(ss, ds)
+       static GetTopPlaneToRef(FF, cF) {
+         const IF = FF.m;
+         cF.normal.x = IF[3] - IF[1], cF.normal.y = IF[7] - IF[5], cF.normal.z = IF[11] - IF[9], cF.d = IF[15] - IF[13], cF.normalize()
```

#### 9. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L238-L242` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L129-L131) · [Before (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L238-L242)

```diff
-       async setAmbientLightIntensity(ss) {
-         const {
-           Color3: ds
-         } = await Promise.all([xs.e(292), xs.e(295)]).then((() => xs(40387)));
-         (0, Gs.e)().CE.x_().ambientColor = ds.FromArray([ss, ss, ss])
+       static GetBottomPlaneToRef(FF, cF) {
+         const IF = FF.m;
+         cF.normal.x = IF[3] + IF[1], cF.normal.y = IF[7] + IF[5], cF.normal.z = IF[11] + IF[9], cF.d = IF[15] + IF[13], cF.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L244-L247` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L133-L134) · [Before (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L244-L247)

```diff
-       capturePhoto(ss, ds, xs) {
-         return function(ss, ds, xs, fs) {
-           return (0, Xs.b)(rs(ss), ds, xs, fs)
-         }((0, Gs.e)(), ss, ds, xs)
+       static GetPlanesToRef(FF, cF) {
+         sF.GetNearPlaneToRef(FF, cF[0]), sF.GetFarPlaneToRef(FF, cF[1]), sF.GetLeftPlaneToRef(FF, cF[2]), sF.GetRightPlaneToRef(FF, cF[3]), sF.GetTopPlaneToRef(FF, cF[4]), sF.GetBottomPlaneToRef(FF, cF[5])
```

#### 11. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L249-L250` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L136-L139) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L249-L250)

```diff
-       snapshotNextFrame() {
-         return (0, Xs.i)(rs((0, Gs.e)()))
+       static IsPointInFrustum(FF, cF) {
+         for (let IF = 0; IF < 6; IF++)
+           if (cF[IF].dotCoordinate(FF) < 0) return !1;
+         return !0
```

#### 12. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L254` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L143) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L254)

```diff
-   44585: (ss, ds, xs) => {
+   40762: (FF, cF, IF) => {
```

#### 13. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L256-L258` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L145) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L256-L258)

```diff
-       b: () => Xs,
-       e: () => Es,
-       i: () => rs
+       d: () => sF
```

#### 14. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L260-L279` → after: `L147-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L147-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L147-L282) · [Before (L260-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L260-L279)

```diff
-     var fs = xs(2116);
-     const Bs = 33177600,
-       Gs = 3e4;
-     let Ys = !1;
- 
-     function Xs(ss, ds, xs) {
-       let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const {
-         scale: Xs = 1,
-         type: rs = "image/png",
-         quality: Es
-       } = fs;
-       return ss.UE() ? Ys ? Promise.reject(new Error("A screenshot is already being taken")) : (Ys = !0, new Promise(((fs, qs) => {
-         let Ns, Ks = 2,
-           ws = null;
-         const Ls = () => {
- ... (4 more removed lines; see GitHub link above)
+     var KF = IF(40071);
+     class sF {
+       constructor(FF, cF, IF, sF) {
+         this.normal = new KF.o(FF, cF, IF), this.d = sF
+       }
+       fuF() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new sF(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let FF = this.normal.getHashCode();
+ ... (120 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L281` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L284) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L281)

```diff
-             console.error("A screenshot couldn't size the canvas back", xs)
+             KF.e.Warn(bF.message)
```

#### 16. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L301-L330` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L287) · [Before (L301-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L301-L330)

```diff
-         ws = ss.onFrameDrawn((() => {
-           if (Ks--, Ks > 0) return;
-           const {
-             canvas: ds
-           } = ss, xs = {
-             width: ds.width,
-             height: ds.height
-           };
-           try {
-             "toBlob" in ds ? ds.toBlob((ss => {
-               ss ? fs({
-                 blob: ss,
-                 ...xs
-               }) : qs(new Error("The canvas gave no image"))
-             }), rs, Es) : ds.convertToBlob({
-               type: rs,
- ... (14 more removed lines; see GitHub link above)
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L332-L342` → after: `L289-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L289-L295) · [Before (L332-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L332-L342)

```diff
- 
-     function rs(ss) {
-       return ss.UE() ? new Promise(((ds, xs) => {
-         let fs;
-         const Bs = ss.onFrameDrawn((() => {
-           Bs(), clearTimeout(fs), createImageBitmap(ss.canvas).then(ds, xs)
-         }));
-         fs = setTimeout((() => {
-           Bs(), xs(new Error("No frame was drawn to take"))
-         }), Gs)
-       })) : Promise.reject(new Error("No game is drawing"))
+   },
+   40896: (FF, cF, IF) => {
+     function KF() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
+         const cF = 16 * Math.random() | 0;
+         return ("x" === FF ? cF : 3 & cF | 8).toString(16)
+       }))
```

#### 18. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L344-L349` → after: `L297-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L297-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L297-L355) · [Before (L344-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L344-L349)

```diff
-     async function Es(ss, ds, xs) {
-       try {
-         const Bs = await Xs(ss, ds, xs);
-         (0, fs.d)(Bs.blob, `bloxd-screenshot-${Bs.width}x${Bs.height}-${Date.now()}.png`)
-       } catch (Bs) {
-         console.error("Error taking screenshot:", Bs)
+     IF.d(cF, {
+       c: () => KF
+     })
+   },
+   41720: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => KF
+     });
+     class KF {
+       static _CheckLimit(FF, cF) {
+         let IF = KF._LogLimitOutputs[FF];
+         return IF ? IF.current++ : (IF = {
+           limit: cF,
+           current: 1
+         }, KF._LogLimitOutputs[FF] = IF), IF.current <= IF.limit
+       }
+ ... (43 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L353-L357` → after: `L372-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L372-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L372-L381) · [Before (L353-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L353-L357)

```diff
-   40656: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Es,
-       i: () => Xs,
-       k: () => Ys
+   67020: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       CreateScreenshot: () => XF,
+       CreateScreenshotAsync: () => yF,
+       CreateScreenshotForFrameGraphAsync: () => UF,
+       CreateScreenshotUsingRenderTarget: () => HF,
+       CreateScreenshotUsingRenderTargetAsync: () => OF,
+       CreateScreenshotWithResizeAsync: () => lF,
+       RegisterScreenshotTools: () => ZF,
+       ScreenshotTools: () => mF
```

#### 20. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L359-L367` → after: `L383-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L383-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L383-L417) · [Before (L359-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L359-L367)

```diff
-     var fs = xs(40649),
-       Bs = xs(40665);
-     let Gs = 0;
- 
-     function Ys(ss, ds) {
-       const xs = ss;
-       xs._noaFaceGroups = null !== ds && void 0 !== ds ? ds : null, xs._noaFaceEpoch = -1, xs._noaFaceMask = -1, xs._noaFaceCount = -1, xs._noaFaceMaterial = null;
-       const fs = ss.KU;
-       fs && 1 === fs.length && (fs[0].indexStart = 0, fs[0].indexCount = ss.getTotalIndices())
+     var KF = IF(43929),
+       sF = IF(56646),
+       AF = IF(56626),
+       uF = IF(43481),
+       iF = IF(56629),
+       bF = IF(40093),
+       oF = IF(40071);
+     class rF extends iF.h {
+       static _GetDefines(FF) {
+         if (!FF) return null;
+         return FF.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
+       }
+       _gatherImports(FF, cF) {
+         FF ? (this._webGPUReady = !0, cF.push(Promise.all([IF.e(727).then((() => IF(67291))), IF.e(728).then((() => IF(67296)))]))) : cF.push(Promise.all([IF.e(729).then((() => IF(67298))), IF.e(730).then((() => IF(67301)))]))
+       }
+       constructor(FF) {
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L369-L377` → after: `L419-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L419-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L419-L449) · [Before (L369-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L369-L377)

```diff
- 
-     function Xs(ss, ds) {
-       if (ds) {
-         Gs++;
-         for (const ds of ss) {
-           const ss = ds._noaFaceGroups;
-           ss && Ys(ds, ss)
-         }
-       } else Gs = Math.max(0, Gs - 1)
+     rF.VertexUrl = "fxaa", rF.FragmentUrl = "fxaa", rF.Uniforms = ["texelSize"];
+     class GF extends AF.c {
+       getClassName() {
+         return "FxaaPostProcess"
+       }
+       constructor(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           sF = arguments.length > 3 ? arguments[3] : void 0,
+           AF = arguments.length > 4 ? arguments[4] : void 0,
+           uF = arguments.length > 5 ? arguments[5] : void 0,
+           iF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         const bF = {
+           uniforms: rF.Uniforms,
+           size: "number" === typeof cF ? cF : void 0,
+           camera: IF,
+           samplingMode: sF || KF.e.BILINEAR_SAMPLINGMODE,
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L379-L386` → after: `L451-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L451-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L451-L549) · [Before (L379-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L379-L386)

```diff
- 
-     function rs(ss, ds, xs) {
-       let Bs = -1,
-         Gs = 0;
-       for (let Ys = 0; Ys < fs.g; Ys++) {
-         const xs = ss[Ys],
-           Xs = ss[Ys + 1];
-         Xs > xs && ds & 1 << fs.e[Ys] && (Bs < 0 && (Bs = xs), Gs = Xs)
+     var kF = IF(41720),
+       QF = IF(43558),
+       YF = IF(56655),
+       zF = IF(56637),
+       BF = IF(43358);
+     const JF = 0;
+     class SF {
+       constructor(FF, cF, IF) {
+         this.name = FF, this._parentTask = cF, this._context = IF, this.disabled = !1
+       }
+       setInitializeFunc(FF) {
+         this._initFunc = FF
+       }
+       setExecuteFunc(FF) {
+         this._executeFunc = FF
+       }
+ ... (83 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L392-L432` → after: `L585-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L585-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L585-L628) · [Before (L392-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L392-L432)

```diff
-         this.SE = ss, this.engine = ds, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
-       }
-       apply(ss, ds) {
-         if (!ds) return;
-         const xs = ds.getProjectionMatrix().m,
-           Ys = 0 === Gs && 0 === xs[15],
-           Xs = ds.globalPosition,
-           {
-             engine: Es
-           } = this,
-           qs = Ys ? (0, Bs.e)(xs, Es.getRenderWidth(), Es.getRenderHeight()) : 0;
-         Xs.x === this.eyeX && Xs.y === this.eyeY && Xs.z === this.eyeZ && qs === this.focalPx && Ys === this.culling || (this.epoch++, this.eyeX = Xs.x, this.eyeY = Xs.y, this.eyeZ = Xs.z, this.focalPx = qs, this.culling = Ys);
-         const {
-           epoch: Ns,
-           range: Ks
-         } = this, ws = this.SE / 2, Ls = ws * Math.sqrt(3), Vs = ss.data, Fs = ss.length;
- ... (25 more removed lines; see GitHub link above)
+         this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new RF.c, this.onBeforeTaskExecute = new RF.c, this.onAfterTaskExecute = new RF.c, this.name = FF, this._frameGraph = cF, this._reset()
+       }
+       _reset() {
+         for (const FF of this._passes) FF._dispose();
+         for (const FF of this._passesDisabled) FF._dispose();
+         this._passes.length = 0, this._passesDisabled.length = 0
+       }
+       _addPass(FF, cF) {
+         cF ? this._passesDisabled.push(FF) : this._passes.push(FF)
+       }
+       _checkTask() {
+         let FF, cF = null,
+           IF = null;
+         for (const iF of this._passes) {
+           const KF = iF._isValid();
+           if (KF) throw new Error(`Pass "${iF.name}" is not valid. ${KF}`);
+ ... (28 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L434` → after: `L630-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L630-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L630-L640) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L434)

```diff
-           ds && 0 === ss._noaFaceCount || (Vs[is++] = ss)
+           if (IF !== uF && null !== uF) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
+           if (FF !== KF && null !== KF) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
+         }
+       }
+       _execute() {
+         const FF = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
+         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
+         try {
+           for (const cF of FF) cF._execute()
+         } finally {
+           this._frameGraph.engine._debugPopGroup?.()
```

#### 25. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L436` → after: `L642-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L642-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L642-L658) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L436)

```diff
-         ss.length = is
+         this.onAfterTaskExecute.notifyObservers(this)
+       }
+       _initializePasses() {
+         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
+         try {
+           for (const FF of this._passes) FF._initialize();
+           for (const FF of this._passesDisabled) FF._initialize()
+         } finally {
+           this._frameGraph.engine._debugPopGroup?.()
+         }
+       }
+       _checkSameRenderTarget(FF, cF) {
+         if (null === FF || null === cF) return FF === cF;
+         if (FF.length !== cF.length) return !1;
+         for (let IF = 0; IF < FF.length; IF++)
+           if (FF[IF] !== cF[IF]) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L439-L450` → after: `L661-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L661-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L661-L707) · [Before (L439-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L439-L450)

```diff
-   },
-   40635: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => rs,
-       f: () => Xs
-     });
-     const fs = new WeakSet;
-     let Bs = 0;
-     const Gs = new Set;
- 
-     function Ys(ss, ds) {
-       ss._data = ds
+     class fF extends pF {
+       get alphaMode() {
+         return this.postProcess.alphaMode
+       }
+       set alphaMode(FF) {
+         this.postProcess.alphaMode = FF
+       }
+       get drawWrapper() {
+         return this._postProcessDrawWrapper
+       }
+       constructor(FF, cF, IF) {
+         super(FF, cF), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = IF, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       }
+       isReady() {
+         return this.postProcess.isReady()
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L452-L455` → after: `L709-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L709-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L709-L722) · [Before (L452-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L452-L455)

```diff
- 
-     function Xs(ss) {
-       var ds, xs;
-       (null !== (ds = null === (xs = ss.getBuffer()) || void 0 === xs ? void 0 : xs.capacity) && void 0 !== ds ? ds : 0) > 0 && (fs.add(ss), 0 === Bs ? Ys(ss, null) : Gs.add(ss))
+     class MF extends fF {
+       constructor(FF, cF, IF) {
+         super(FF, cF, IF || new rF(FF, cF.engine))
+       }
+       getClassName() {
+         return "FrameGraphFXAATask"
+       }
+       record() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           cF = arguments.length > 1 ? arguments[1] : void 0,
+           IF = arguments.length > 2 ? arguments[2] : void 0;
+         const KF = super.record(FF, cF, IF);
+         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, KF
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L457-L468` → after: `L724-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L724-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L724-L797) · [Before (L457-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L457-L468)

```diff
- 
-     function rs(ss) {
-       Bs++;
-       for (const xs of function(ss) {
-           const ds = new Set;
-           for (const Bs of ss) {
-             const ss = Bs.geometry;
-             for (const Bs of Object.values(null !== (xs = null === ss || void 0 === ss ? void 0 : ss.getVertexBuffers()) && void 0 !== xs ? xs : {})) {
-               var xs;
-               const ss = Bs.getWrapperBuffer();
-               fs.has(ss) && ds.add(ss)
-             }
+     var eF = IF(56650);
+     class DF extends fF {
+       constructor(FF, cF, IF) {
+         super(FF, cF, IF || new eF.e(FF, cF.engine))
+       }
+       getClassName() {
+         return "FrameGraphPassTask"
+       }
+     }
+     var LF = IF(43549),
+       CF = IF(43623),
+       xF = IF(43589),
+       aF = IF(43708),
+       qF = IF(40184);
+     class PF {
+       getRenderCamera(FF) {
+ ... (58 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L470-L476` → after: `L799-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L799-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L799-L812) · [Before (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L470-L476)

```diff
-           return ds
-         }(ss)) xs.getData() || Es(xs), Gs.add(xs);
-       let ds = !0;
-       return () => {
-         if (ds && (ds = !1, Bs--, 0 === Bs)) {
-           for (const ss of Gs) Ys(ss, null);
-           Gs.clear()
+         })), this._originalPointerObserver && FF.onPrePointerObservable.makeObserverTopPriority(this._originalPointerObserver)), this.utilityLayerScene.autoClear = !1, IF || (this._afterRenderObserver = this.originalScene.onAfterRenderCameraObservable.add((FF => {
+           this.shouldRender && FF == this.getRenderCamera() && this.render()
+         }))), this._sceneDisposeObserver = this.originalScene.Iw.add((() => {
+           this.dispose()
+         })), this._updateCamera()
+       }
+       _notifyObservers(FF, cF, IF) {
+         FF.skipOnPointerObservable || (this.utilityLayerScene.onPointerObservable.notifyObservers(new CF.i(FF.type, FF.event, cF), FF.type), this._lastPointerEvents[IF.pointerId] = !0)
+       }
+       render() {
+         if (this._updateCamera(), this.utilityLayerScene.activeCamera) {
+           const FF = this.utilityLayerScene.activeCamera.vN(),
+             cF = this.utilityLayerScene.activeCamera;
+           cF._scene = this.utilityLayerScene, cF.leftCamera && (cF.leftCamera._scene = this.utilityLayerScene), cF.rightCamera && (cF.rightCamera._scene = this.utilityLayerScene), this.utilityLayerScene.render(!1), cF._scene = FF, cF.leftCamera && (cF.leftCamera._scene = FF), cF. … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L481-L486` → after: `L847-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L847-L886) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L481-L486)

```diff
-     function Es(ss) {
-       const ds = ss.getBuffer();
-       if (!ds || !(ds.capacity > 0)) return;
-       const xs = ss._engine,
-         fs = new Uint8Array(ds.capacity);
-       xs.bindArrayBuffer(ds), xs._gl.getBufferSubData(xs._gl.ARRAY_BUFFER, 0, fs), xs._resetVertexBufferBinding(), Ys(ss, fs)
+     function XF(FF, cF, IF, KF) {
+       let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
+         AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         uF = arguments.length > 6 ? arguments[6] : void 0,
+         iF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         bF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
+       const {
+         height: oF,
+         width: rF
+       } = hF(FF, cF, IF);
+       if (!oF || !rF) return void kF.e.Error("Invalid 'size' parameter !");
+       const GF = cF.vN();
+       let YF = GF.activeCamera !== cF;
+       if (GF.frameGraph) {
+         const FF = TF.FindMainObjectRenderer(GF.frameGraph);
+         FF && (YF = FF.camera !== cF)
+ ... (24 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L488-L513` → after: `L888-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L888-L898) · [Before (L488-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L488-L513)

```diff
-   },
-   40649: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Ys,
-       g: () => Gs,
-       j: () => rs,
-       k: () => fs,
-       o: () => Xs,
-       p: () => Bs,
-       s: () => Es
-     });
-     const fs = 6,
-       Bs = [0, 2, 4, 1, 3, 5, 0, 2],
-       Gs = 6,
-       Ys = [1, 0, 3, 2, 5, 4];
-     for (let qs = Gs; qs < Bs.length; qs++)
- ... (10 more removed lines; see GitHub link above)
+     async function yF(FF, cF, IF) {
+       let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         sF = arguments.length > 4 ? arguments[4] : void 0,
+         AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         iF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       return await new Promise(((bF, oF) => {
+         XF(FF, cF, IF, (FF => {
+           "undefined" !== typeof FF ? bF(FF) : oF(new Error("Data is undefined"))
+         }), KF, iF, sF, AF, uF)
+       }))
```

#### 32. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L515-L531` → after: `L900-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L900-L911) · [Before (L515-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L515-L531)

```diff
-   },
-   40665: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Xs,
-       h: () => rs,
-       k: () => qs,
-       o: () => Es,
-       q: () => Ls
-     });
-     var fs = xs(40649);
-     const Bs = 1 / 16,
-       Gs = 1 / 64,
-       Ys = 2048;
-     fs.k;
- 
-     function Xs(ss, ds, xs) {
- ... (1 more removed lines; see GitHub link above)
+     async function lF(FF, cF, IF, KF) {
+       let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
+         AF = arguments.length > 5 ? arguments[5] : void 0,
+         uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       return await new Promise((iF => {
+         XF(FF, cF, {
+           width: IF,
+           height: KF
+         }, (() => {
+           iF()
+         }), sF, !0, AF, uF)
+       }))
```

#### 33. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L534-L535` → after: `L914-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L914-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L914-L986) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L534-L535)

```diff
-     function rs(ss, ds) {
-       return Bs + Gs * ss * ss / ds
+     function HF(FF, cF, AF, uF) {
+       let iF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
+         bF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
+         oF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         rF = arguments.length > 7 ? arguments[7] : void 0,
+         QF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         JF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         SF = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
+         VF = arguments.length > 11 ? arguments[11] : void 0,
+         tF = arguments.length > 12 ? arguments[12] : void 0,
+         RF = arguments.length > 13 ? arguments[13] : void 0,
+         pF = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
+         fF = arguments.length > 15 ? arguments[15] : void 0;
+       const MF = cF.vN();
+       if (MF.frameGraph) return void UF(MF.frameGraph, cF, AF, iF, bF, oF, rF, VF, RF, !uF).then((FF => {
+         uF && uF(FF)
+ ... (57 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L537-L540` → after: `L988-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L988-L1003) · [Before (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L537-L540)

```diff
- 
-     function Es(ss, ds, xs, Bs, Gs) {
-       const Ys = fs.o;
-       return qs(ss[Ys], ss[Ys + 1], ss[Ys + 2], ss[Ys + 3], ss[Ys + 4], ss[Ys + 5], ds, xs, Bs, Gs)
+     async function OF(FF, cF, IF) {
+       let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         uF = arguments.length > 6 ? arguments[6] : void 0,
+         iF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         bF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         oF = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
+         rF = arguments.length > 10 ? arguments[10] : void 0,
+         GF = arguments.length > 11 ? arguments[11] : void 0,
+         kF = arguments.length > 12 ? arguments[12] : void 0;
+       return await new Promise(((QF, YF) => {
+         HF(FF, cF, IF, (FF => {
+           "undefined" !== typeof FF ? QF(FF) : YF(new Error("Data is undefined"))
+         }), KF, sF, AF, uF, iF, bF, oF, rF, GF, kF)
+       }))
```

#### 35. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L542-L544` → after: `L1005-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L1005-L1092) · [Before (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L542-L544)

```diff
- 
-     function qs(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
-       return (Ys <= ss - Es ? 0 : 1) | (Ys >= ds + Es ? 0 : 2) | (Xs <= xs - Es ? 0 : 4) | (Xs >= fs + Es ? 0 : 8) | (rs <= Bs - Es ? 0 : 16) | (rs >= Gs + Es ? 0 : 32)
+     async function UF(FF, cF, IF) {
+       let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         uF = arguments.length > 6 ? arguments[6] : void 0,
+         iF = arguments.length > 7 ? arguments[7] : void 0,
+         bF = arguments.length > 8 ? arguments[8] : void 0,
+         oF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         rF = arguments.length > 10 ? arguments[10] : void 0;
+       const GF = FF.engine,
+         kF = FF.textureManager,
+         {
+           height: QF,
+           width: zF,
+           finalWidth: BF,
+           finalHeight: SF
+ ... (72 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L564-L566` → after: `L1095-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1095-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L1095-L1109) · [Before (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L564-L566)

```diff
-     function ws(ss, ds) {
-       const xs = fs.j[ds];
-       return ss[xs + 1] - ss[xs]
+     function hF(FF, cF, IF) {
+       let KF = 0,
+         sF = 0,
+         AF = 0,
+         uF = 0;
+       if ("object" === typeof IF) {
+         const iF = IF.precision ? Math.abs(IF.precision) : 1;
+         IF.width && IF.height ? (KF = IF.height * iF, sF = IF.width * iF) : IF.width && !IF.height ? (sF = IF.width * iF, KF = Math.round(sF / FF.getAspectRatio(cF))) : IF.height && !IF.width ? (KF = IF.height * iF, sF = Math.round(KF * FF.getAspectRatio(cF))) : (sF = Math.round( … [truncated]
+       } else isNaN(IF) || (KF = IF, sF = IF, AF = IF, uF = IF);
+       return sF && (sF = Math.floor(sF)), KF && (KF = Math.floor(KF)), AF && (AF = Math.floor(AF)), uF && (uF = Math.floor(uF)), {
+         height: 0 | KF,
+         width: 0 | sF,
+         finalWidth: 0 | AF,
+         finalHeight: 0 | uF
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L569-L603` → after: `L1121-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/297.js#L1121-L1124) · [Before (L569-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/297.js#L569-L603)

```diff
-     function Ls(ss, ds, xs) {
-       let Bs = 0;
-       for (let Ys = 0; Ys < fs.k; Ys++) ws(ss, Ys) > 0 && (Bs |= 1 << Ys);
-       if (0 === (ds &= Bs)) return 0;
-       if (ds === Bs) return xs[0] = 0, xs[1] = ss[fs.g], 1;
-       let Gs = null,
-         Xs = 1 / 0;
-       for (const Es of function(ss) {
-           let ds = Ks[ss];
-           if (ds) return ds;
-           const xs = new Map,
-             fs = (ss, ds) => {
-               const fs = 4 * ss + ds.length / 2;
-               xs.has(fs) || xs.set(fs, {
-                 Pj: ss,
-                 windows: ds
- ... (19 more removed lines; see GitHub link above)
+     function ZF() {
+       if (nF) return;
+       nF = !0;
+       QF.l.CreateScreenshot = XF, QF.l.CreateScreenshotAsync = yF, QF.l.CreateScreenshotUsingRenderTarget = HF, QF.l.CreateScreenshotUsingRenderTargetAsync = OF
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L2)

```diff
- export const ids = [298, 299];
+ export const ids = [298];
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L98` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L4) · [Before (L4-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L4-L98)

```diff
-   43970: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => qs,
-       c: () => Ks
-     });
-     var fs = xs(43720),
-       Bs = xs(43723),
-       Gs = xs(40273),
-       Ys = xs(40390),
-       Xs = xs(43974),
-       rs = xs(43930),
-       Es = xs(40317);
-     let qs = (() => {
-         var ss;
-         let ds, xs, rs = Xs.e,
-           Es = [],
- ... (79 more removed lines; see GitHub link above)
+   40754: (FF, cF, IF) => {
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L102` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L8) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L102)

```diff
-     var fs = xs(40997);
+     var KF = IF(40762);
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L106` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L12) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L106)

```diff
-         for (let xs = 0; xs < 6; xs++) ds.push(new fs.b(0, 0, 0, 0));
+         for (let IF = 0; IF < 6; IF++) cF.push(new KF.d(0, 0, 0, 0));
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L143` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L49) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L143)

```diff
-   40997: (ss, ds, xs) => {
+   40762: (FF, cF, IF) => {
```

#### 6. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L145` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L51) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L145)

```diff
-       b: () => Bs
+       d: () => sF
```

#### 7. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L147` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L53) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L147)

```diff
-     var fs = xs(40273);
+     var KF = IF(40071);
```

#### 8. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L152` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L58) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L152)

```diff
-       cGs() {
+       fuF() {
```

#### 9. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L199` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L105) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L199)

```diff
-         return ws = 0 !== Ks ? 1 / Ks : 0, this.normal.x = Es * ws, this.normal.y = qs * ws, this.normal.z = Ns * ws, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
+         return QF = 0 !== kF ? 1 / kF : 0, this.normal.x = oF * QF, this.normal.y = rF * QF, this.normal.z = GF * QF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
```

#### 10. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L219` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L125) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L219)

```diff
-         return xs.normal.Xk(ds), xs.normal.normalize(), xs.d = -ss.dot(xs.normal), xs
+         return IF.normal.vy(cF), IF.normal.normalize(), IF.d = -FF.dot(IF.normal), IF
```

#### 11. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L226-L245` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L132) · [Before (L226-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L226-L245)

```diff
-     Bs._TmpMatrix = fs.d.Identity()
-   },
-   41336: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => fs
-     });
-     class fs {
-       constructor(ss, ds, xs, fs) {
-         this.x = ss, this.y = ds, this.width = xs, this.height = fs
-       }
-       toGlobal(ss, ds) {
-         return new fs(this.x * ss, this.y * ds, this.width * ss, this.height * ds)
-       }
-       toGlobalToRef(ss, ds, xs) {
-         return xs.x = this.x * ss, xs.y = this.y * ds, xs.width = this.width * ss, xs.height = this.height * ds, this
-       }
- ... (4 more removed lines; see GitHub link above)
+     sF._TmpMatrix = KF.e.Identity()
```

#### 12. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L247` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L134) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L247)

```diff
-   42002: (ss, ds, xs) => {
+   41713: (FF, cF, IF) => {
```

#### 13. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L249` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L136) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L249)

```diff
-       b: () => Gs
+       d: () => AF
```

#### 14. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L251` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L138) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L251)

```diff
-     var fs = xs(42004);
+     var KF = IF(41720);
```

#### 15. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L284` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L171) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L284)

```diff
-             fs.d.Warn(rs.message)
+             KF.e.Warn(bF.message)
```

#### 16. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L290` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L177) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L290)

```diff
-   41150: (ss, ds, xs) => {
+   40896: (FF, cF, IF) => {
```

#### 17. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L294` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L181) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L294)

```diff
-         return ("x" === ss ? ds : 3 & ds | 8).toString(16)
+         return ("x" === FF ? cF : 3 & cF | 8).toString(16)
```

#### 18. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L298` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L185) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L298)

```diff
-       d: () => fs
+       c: () => KF
```

#### 19. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L301` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L188) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L301)

```diff
-   42004: (ss, ds, xs) => {
+   41720: (FF, cF, IF) => {
```

#### 20. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L303` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L190) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L303)

```diff
-       d: () => fs
+       e: () => KF
```

#### 21. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L324` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L211) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L324)

```diff
-         const ds = ss => ss < 10 ? "0" + ss : "" + ss,
+         const cF = FF => FF < 10 ? "0" + FF : "" + FF,
```

#### 22. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L339` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/298.js#L226) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/298.js#L339)

```diff
-         const rs = `<div style='color:${Ys.color}'>${Gs}</div><br>`;
+         const bF = `<div style='color:${uF.color}'>${AF}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L2)

```diff
- export const ids = [299];
+ export const ids = [298, 299];
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L4-L16) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   40990: (ss, ds, xs) => {
+   67028: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       RegisterShaderMaterial: () => KF.b,
+       ShaderMaterial: () => KF.o,
+       ShaderMaterialCreateFromSnippetAsync: () => KF.e,
+       ShaderMaterialParse: () => KF.l,
+       ShaderMaterialParseFromFileAsync: () => KF.g,
+       ShaderMaterialParseFromSnippetAsync: () => KF.i
+     });
+     var KF = IF(43926);
+     (0, KF.b)()
+   },
+   40754: (FF, cF, IF) => {
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L20) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L8)

```diff
-     var fs = xs(40997);
+     var KF = IF(40762);
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L24) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L12)

```diff
-         for (let xs = 0; xs < 6; xs++) ds.push(new fs.b(0, 0, 0, 0));
+         for (let IF = 0; IF < 6; IF++) cF.push(new KF.d(0, 0, 0, 0));
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L49-L53` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L61-L65) · [Before (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L49-L53)

```diff
-   40997: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Bs
-     });
-     var fs = xs(40273);
+   40762: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => sF
+     });
+     var KF = IF(40071);
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L58` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L70) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L58)

```diff
-       cGs() {
+       fuF() {
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L105` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L117) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L105)

```diff
-         return ws = 0 !== Ks ? 1 / Ks : 0, this.normal.x = Es * ws, this.normal.y = qs * ws, this.normal.z = Ns * ws, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
+         return QF = 0 !== kF ? 1 / kF : 0, this.normal.x = oF * QF, this.normal.y = rF * QF, this.normal.z = GF * QF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L125` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L137) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L125)

```diff
-         return xs.normal.Xk(ds), xs.normal.normalize(), xs.d = -ss.dot(xs.normal), xs
+         return IF.normal.vy(cF), IF.normal.normalize(), IF.d = -FF.dot(IF.normal), IF
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L132-L138` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L144-L150) · [Before (L132-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L132-L138)

```diff
-     Bs._TmpMatrix = fs.d.Identity()
-   },
-   42002: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Gs
-     });
-     var fs = xs(42004);
+     sF._TmpMatrix = KF.e.Identity()
+   },
+   41713: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => AF
+     });
+     var KF = IF(41720);
```

#### 10. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L171` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L183) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L171)

```diff
-             fs.d.Warn(rs.message)
+             KF.e.Warn(bF.message)
```

#### 11. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L177` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L189) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L177)

```diff
-   41150: (ss, ds, xs) => {
+   40896: (FF, cF, IF) => {
```

#### 12. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L181` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L193) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L181)

```diff
-         return ("x" === ss ? ds : 3 & ds | 8).toString(16)
+         return ("x" === FF ? cF : 3 & cF | 8).toString(16)
```

#### 13. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L185` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L197) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L185)

```diff
-       d: () => fs
+       c: () => KF
```

#### 14. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L188-L190` → after: `L200-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L200-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L200-L202) · [Before (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L188-L190)

```diff
-   42004: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => fs
+   41720: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => KF
```

#### 15. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L211` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L223) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L211)

```diff
-         const ds = ss => ss < 10 ? "0" + ss : "" + ss,
+         const cF = FF => FF < 10 ? "0" + FF : "" + FF,
```

#### 16. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L226` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/299.js#L238) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/299.js#L226)

```diff
-         const rs = `<div style='color:${Ys.color}'>${Gs}</div><br>`;
+         const bF = `<div style='color:${uF.color}'>${AF}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L2)

```diff
- export const ids = [299, 300];
+ export const ids = [300];
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4-L11` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L4-L12) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L4-L11)

```diff
-   67184: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       RegisterShaderMaterial: () => fs.d,
-       ShaderMaterial: () => fs.q,
-       ShaderMaterialCreateFromSnippetAsync: () => fs.h,
-       ShaderMaterialParse: () => fs.m,
-       ShaderMaterialParseFromFileAsync: () => fs.k,
-       ShaderMaterialParseFromSnippetAsync: () => fs.l
+   41536: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => bF,
+       d: () => uF,
+       g: () => iF,
+       j: () => oF,
+       k: () => GF,
+       m: () => kF,
+       n: () => rF
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L13-L14` → after: `L14-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L14-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L14-L101) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L13-L14)

```diff
-     var fs = xs(44219);
-     (0, fs.d)()
+     const KF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       sF = [0, 1, 2, 0, 2, 3],
+       AF = [4, 5];
+ 
+     function uF(FF, cF, IF, KF, sF) {
+       for (let uF = 0; uF < 6; uF++) AF.includes(uF) === sF && QF(FF, cF, IF, KF, uF)
+     }
+ 
+     function iF(FF, cF, IF, KF) {
+       for (let sF = 0; sF < 6; sF++) QF(FF, cF, IF, KF, sF)
+     }
+ 
+     function bF(FF, cF, IF, KF, sF) {
+       for (let AF = 0; AF < 3; AF++) {
+         const [uF, bF] = [(AF + 1) % 3, (AF + 2) % 3];
+         for (const oF of [-1, 1])
+ ... (72 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L16-L18` → after: `L103-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L103-L105) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L16-L18)

```diff
-   40990: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Bs
+   41495: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       default: () => OJ
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L20` → after: `L107-L15402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L107-L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L107-L15402) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L20)

```diff
-     var fs = xs(40997);
+     var KF = IF(83);
+     const sF = [{
+         nameKey: "tierBurner",
+         cost: [],
+         islandRadius: 11.5,
+         machineAllowance: 16,
+         beltAllowance: 64,
+         newDeposits: [],
+         unlocks: [],
+         reward: null
+       }, {
+         nameKey: "tierCurrent",
+         cost: [{
+           item: "Iron Bar",
+           amount: 40
+         }, {
+ ... (15280 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L22` → after: `L15404-L15422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R15404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L15404-L15422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L15404-L15422) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L22)

```diff
-       static GetPlanes(ss) {
+       constructor(FF) {
+         this.store = FF, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new kB
+       }
+       onAfterRender(FF) {
+         this.store.version() !== this.builtVersion && this.rebuild(FF);
+         const cF = performance.now();
+         for (const IF of this.beams) {
+           const KF = 1 + .35 * Math.sin(cF / 700 * Math.PI * 2 + IF.phase);
+           FF.setGameMesh(IF.mesh, {
+             scale: [IF.alongX ? 1 : KF, KF, IF.alongX ? KF : 1]
+           })
+         }
+         this.glow.onAfterRender(FF)
+       }
+       dispose(FF) {
+         this.clear(FF), this.glow.dispose(), this.builtVersion = -1
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L24-L25` → after: `L15424-L15455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R15424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L15424-L15455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L15424-L15455) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L24-L25)

```diff
-         for (let xs = 0; xs < 6; xs++) ds.push(new fs.b(0, 0, 0, 0));
-         return Bs.GetPlanesToRef(ss, ds), ds
+         for (const {
+             entry: IF
+           }
+           of this.store.colliders()) IF.on && IF.live.some(Boolean) && (this.addBeams(FF, IF), cF.push(IF)), IF.blockers.length > 0 && this.addMarkers(FF, IF);
+         this.glow.setSources(cF)
+       }
+       addBeams(FF, cF) {
+         const [IF, KF, sF] = cF.focus, AF = Db - .25, uF = (.25 + Db) / 2;
+         for (let iF = 0; iF < 4; iF++) {
+           if (!cF.live[iF]) continue;
+           const [bF, , oF] = AK[iF], rF = 0 !== bF, GF = {
+             positions: [],
+             indices: []
+           };
+           bB(GF, 0, 0, 0, rF ? AF : .2, .2, rF ? .2 : AF);
+           const kF = [IF + .5 + bF * uF, KF + .5, sF + .5 + oF * uF],
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L27-L29` → after: `L15457-L15459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L15457-L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L15457-L15459) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L27-L29)

```diff
-       static GetNearPlaneToRef(ss, ds) {
-         const xs = ss.m;
-         ds.normal.x = xs[3] + xs[2], ds.normal.y = xs[7] + xs[6], ds.normal.z = xs[11] + xs[10], ds.d = xs[15] + xs[14], ds.normalize()
+       clear(FF) {
+         for (const cF of this.meshes) FF.disposeGameMesh(cF);
+         this.meshes = [], this.beams = []
```

#### 9. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L31-L33` → after: `L15461-L15506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R15461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L15461-L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L15461-L15506) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L31-L33)

```diff
-       static GetFarPlaneToRef(ss, ds) {
-         const xs = ss.m;
-         ds.normal.x = xs[3] - xs[2], ds.normal.y = xs[7] - xs[6], ds.normal.z = xs[11] - xs[10], ds.d = xs[15] - xs[14], ds.normalize()
+     }
+     const JB = [.56, .83, 1],
+       SB = [1, .73, .08],
+       VB = [1, .25, .25],
+       tB = [.85, .85, .85],
+       RB = [.3, .45, .6];
+ 
+     function pB(FF, cF, IF, KF) {
+       let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
+         AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
+       const uF = sF / 2,
+         iF = sF + AF;
+       for (const bF of [-uF, uF])
+         for (const sF of [-uF, uF]) bB(FF, cF, IF + bF, KF + sF, iF, AF, AF), bB(FF, cF + bF, IF, KF + sF, AF, iF, AF), bB(FF, cF + bF, IF + sF, KF, AF, AF, iF)
+     }
+ 
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L35-L37` → after: `L15508-L15519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R15508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L15508-L15519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L15508-L15519) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L35-L37)

```diff
-       static GetLeftPlaneToRef(ss, ds) {
-         const xs = ss.m;
-         ds.normal.x = xs[3] + xs[0], ds.normal.y = xs[7] + xs[4], ds.normal.z = xs[11] + xs[8], ds.d = xs[15] + xs[12], ds.normalize()
+       onAfterRender(FF, cF, IF) {
+         var KF;
+         const sF = null === (KF = FF.nsF(cF)) || void 0 === KF ? void 0 : KF.name;
+         if (sF !== WI && sF !== gI) return void("" !== this.shownKey && this.show(FF, "", []));
+         const AF = performance.now();
+         if (AF - this.lastCheckMs >= 200 && (this.lastCheckMs = AF, sF === WI ? this.check(FF, IF) : this.preview(FF, IF)), this.pulses.length > 0) {
+           const cF = 1 + .12 * Math.sin(AF / 1e3 * 1.25 * Math.PI * 2),
+             IF = [cF, cF, cF];
+           for (const KF of this.pulses) FF.setGameMesh(KF, {
+             scale: IF
+           })
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L39-L41` → after: `L15521-L15522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R15521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L15521-L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L15521-L15522) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L39-L41)

```diff
-       static GetRightPlaneToRef(ss, ds) {
-         const xs = ss.m;
-         ds.normal.x = xs[3] - xs[0], ds.normal.y = xs[7] - xs[4], ds.normal.z = xs[11] - xs[8], ds.d = xs[15] - xs[12], ds.normalize()
+       dispose(FF) {
+         this.clear(FF), this.shownKey = ""
```

#### 12. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L43-L45` → after: `L15524-L15534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R15524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L15524-L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L15524-L15534) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L43-L45)

```diff
-       static GetTopPlaneToRef(ss, ds) {
-         const xs = ss.m;
-         ds.normal.x = xs[3] - xs[1], ds.normal.y = xs[7] - xs[5], ds.normal.z = xs[11] - xs[9], ds.d = xs[15] - xs[13], ds.normalize()
+       check(FF, cF) {
+         const IF = fB(FF),
+           KF = [];
+         for (const {
+             entry: AF
+           }
+           of this.store.colliders()) {
+           AF.focus.every(((FF, IF) => Math.abs(FF + .5 - cF[IF]) <= EI.GHOST_REACH)) && KF.push(eb(AF, IF))
+         }
+         const sF = MB(KF);
+         sF !== this.shownKey && this.show(FF, sF, KF)
```

#### 13. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L47-L49` → after: `L15536-L15562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R15536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L15536-L15562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L15536-L15562) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L47-L49)

```diff
-       static GetBottomPlaneToRef(ss, ds) {
-         const xs = ss.m;
-         ds.normal.x = xs[3] + xs[1], ds.normal.y = xs[7] + xs[5], ds.normal.z = xs[11] + xs[9], ds.d = xs[15] + xs[13], ds.normalize()
+       preview(FF, cF) {
+         const IF = FF.getTargetedBlock(),
+           KF = IF ? [IF.CB[0], IF.CB[1], IF.CB[2]] : null,
+           sF = null !== KF && KF.every(((FF, IF) => Math.abs(FF + .5 - cF[IF]) <= 8)),
+           AF = this.store.site(),
+           uF = sF && AF ? function(FF, cF, IF) {
+             const KF = sK(FF);
+             if (!KF.every(cF)) return null;
+             const sF = oK(FF, IF);
+             return {
+               column: KF,
+               spots: eb({
+                 focus: KF[1],
+                 lasers: [!1, !1, !1, !1],
+                 open: sF,
+                 live: [!1, !1, !1, !1],
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L51-L52` → after: `L15564-L15585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R15564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L15564-L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L15564-L15585) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L51-L52)

```diff
-       static GetPlanesToRef(ss, ds) {
-         Bs.GetNearPlaneToRef(ss, ds[0]), Bs.GetFarPlaneToRef(ss, ds[1]), Bs.GetLeftPlaneToRef(ss, ds[2]), Bs.GetRightPlaneToRef(ss, ds[3]), Bs.GetTopPlaneToRef(ss, ds[4]), Bs.GetBottomPlaneToRef(ss, ds[5])
+       show(FF, cF, IF) {
+         let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
+           sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+         this.clear(FF), this.shownKey = cF, KF.length > 0 && this.meshes.push(eB(FF, KF, oB(sF ? tB : VB)));
+         for (const {
+             free: AF,
+             blocked: uF,
+             gaps: iF,
+             supports: bF
+           }
+           of IF) {
+           for (const [cF, IF, KF] of AF) {
+             const sF = {
+               positions: [],
+               indices: []
+             };
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L54-L57` → after: `L15587-L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R15587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L15587-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L15587-L15589) · [Before (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L54-L57)

```diff
-       static IsPointInFrustum(ss, ds) {
-         for (let xs = 0; xs < 6; xs++)
-           if (ds[xs].dotCoordinate(ss) < 0) return !1;
-         return !0
+       clear(FF) {
+         for (const cF of this.meshes) FF.disposeGameMesh(cF);
+         this.meshes = [], this.pulses = []
```

#### 16. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L67-L68` → after: `L15593-L15979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R15593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L15593-L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L15593-L15979) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L67-L68)

```diff
-       constructor(ss, ds, xs, Bs) {
-         this.normal = new fs.o(ss, ds, xs), this.d = Bs
+       constructor() {
+         this.stored = new Map, this.nu = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
+       }
+       apply(FF) {
+         if (!FF.baf2TermOpen) return !1;
+         FF.baf2TermReset && (this.stored.clear(), this.pending = []);
+         for (const [cF, IF] of FF.baf2TermItems) IF > 0 ? this.stored.set(cF, IF) : this.stored.delete(cF);
+         if (FF.baf2TermHeld && (this.nu = new Map(FF.baf2TermHeld)), this.pending = this.pending.filter((cF => cF.seq > FF.baf2TermAcked)), this.silos = FF.baf2TermSilos, this.readOnly = FF.baf2TermReadOnly, this.pocket = !0 === FF.baf2TermPocket, FF.baf2TermReset) this.resort();
+         else {
+           const FF = new Set(this.order);
+           for (const cF of this.stored.keys()) FF.has(cF) || this.order.push(cF)
+         }
+         return this.changed(), !0
+       }
+       resort() {
+         this.order = [...this.stored.keys()].sort(((FF, cF) => this.amount(cF) - this.amount(FF) || FF.localeCompare(cF))), this.changed()
+ ... (371 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L70-L71` → after: `L15981-L16009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R15981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L15981-L16009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L15981-L16009) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L70-L71)

```diff
-       cGs() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       rowsOf(FF, cF) {
+         if (null === cF) return yB;
+         const IF = `${FF}|${cF}`;
+         let KF = this.rowsByKey.get(IF);
+         if (void 0 === KF) {
+           const sF = function(FF, cF) {
+             var IF;
+             if (!(FF in fc)) return [];
+             const KF = null !== (IF = Mc[FF]) && void 0 !== IF ? IF : [],
+               sF = new Map;
+             for (const uF of fA(FF, cF))
+               if ((KF.includes(uF) || pA(uF.output) && tA(uF.output) > Kc(FF)) && tA(uF.output) <= cF) {
+                 var AF;
+                 const FF = null !== (AF = sF.get(uF.output)) && void 0 !== AF ? AF : [];
+                 FF.push(uF.input), sF.set(uF.output, FF)
+               } return eA([...sF], (FF => {
+ ... (13 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L73-L74` → after: `L16011-L16030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R16011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L16011-L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L16011-L16030) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L73-L74)

```diff
-       clone() {
-         return new Bs(this.normal.x, this.normal.y, this.normal.z, this.d)
+       resolve(FF, cF) {
+         const {
+           rootId: IF,
+           rootName: KF
+         } = FF.getMetaInfo(cF), sF = (0, sI.h)(KF) ? cF : IF;
+         let AF = this.byRootId.get(sF);
+         const uF = iF();
+         if (void 0 === AF || AF.nuclear !== uF) {
+           var bF;
+           const IF = function(FF) {
+             return fK(xB, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF)
+           }(KF, FF.blockIdToBlockName(cF));
+           AF = {
+             info: IF,
+             rootName: KF,
+             live: null !== IF && !0 === (null === (bF = this.live) || void 0 === bF ? void 0 : bF.handles(KF)),
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L76-L77` → after: `L16032-L16157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R16032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L16032-L16157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L16032-L16157) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L76-L77)

```diff
-       getClassName() {
-         return "Plane"
+     }
+     const mB = 500;
+     const nB = (0, KF.memo)((function(FF) {
+         var cF, IF;
+         let {
+           store: sF
+         } = FF;
+         const {
+           t: AF
+         } = (0, Gs.F)(), [uF, iF] = (0, KF.useState)((() => sF.get()));
+         (0, KF.useEffect)((() => (iF(sF.get()), sF.subscribe((() => {
+           iF(sF.get())
+         })))), [sF]);
+         const {
+           openInGameMenuName: bF,
+           openEverythingMenuName: oF,
+ ... (110 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L79-L81` → after: `L16159-L16166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R16159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L16159-L16166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L16159-L16166) · [Before (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L79-L81)

```diff
-       getHashCode() {
-         let ss = this.normal.getHashCode();
-         return ss = 397 * ss ^ this.d, ss
+       index(FF) {
+         this.indexed = !0;
+         for (const cF of Jc)
+           for (const IF of NB(cF)) {
+             const cF = FF.blockNameToBlockId(IF, !0),
+               KF = gB(IF);
+             null !== cF && KF.length > 0 && (this.offsetsList.push(KF), this.offsetsIndexById[cF] = this.offsetsList.length)
+           }
```

#### 21. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L83-L84` → after: `L16168-L16176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R16168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L16168-L16176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L16168-L16176) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L83-L84)

```diff
-       normalize() {
-         const ss = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+       onAfterRender(FF, cF) {
+         this.indexed || this.index(FF);
+         const IF = performance.now();
+         if (IF - this.lastCheckMs < 100) return;
+         this.lastCheckMs = IF, this.checks++;
+         const KF = nQ.g.qG,
+           [sF, AF, uF] = wB(cF, KF);
+         let iF = !1;
+         const bF = [];
```

#### 22. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L86-L153` → after: `L16178-L16324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R16178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L16178-L16324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L16178-L16324) · [Before (L86-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L86-L153)

```diff
-         return 0 !== ss && (ds = 1 / ss), this.normal.x *= ds, this.normal.y *= ds, this.normal.z *= ds, this.d *= ds, this
-       }
-       transform(ss) {
-         const ds = Bs._TmpMatrix;
-         ss.invertToRef(ds);
-         const xs = ds.m,
-           fs = this.normal.x,
-           Gs = this.normal.y,
-           Ys = this.normal.z,
-           Xs = this.d,
-           rs = fs * xs[0] + Gs * xs[1] + Ys * xs[2] + Xs * xs[3],
-           Es = fs * xs[4] + Gs * xs[5] + Ys * xs[6] + Xs * xs[7],
-           qs = fs * xs[8] + Gs * xs[9] + Ys * xs[10] + Xs * xs[11],
-           Ns = fs * xs[12] + Gs * xs[13] + Ys * xs[14] + Xs * xs[15];
-         return new Bs(rs, Es, qs, Ns)
-       }
- ... (52 more removed lines; see GitHub link above)
+         for (let rF = sF - 2; rF <= sF + 2; rF++)
+           for (let cF = AF - 1; cF <= AF + 1; cF++)
+             for (let sF = uF - 2; sF <= uF + 2; sF++) {
+               const AF = oF++,
+                 uF = EB(rF, cF, sF),
+                 GF = FF.getChunkVersion(rF, cF, sF);
+               let kF = this.chunks.get(uF);
+               null !== GF ? (kF || (kF = {
+                 checkedVersion: -1,
+                 scannedVersion: -1,
+                 scannedAt: -1 / 0,
+                 machines: [],
+                 cellChunks: [],
+                 seenAt: 0
+               }, this.chunks.set(uF, kF)), kF.seenAt = this.checks, kF.checkedVersion !== GF && (kF.checkedVersion = GF, iF = !0), kF.scannedVersion !== GF && IF - kF.scannedAt >= 500 && bF.push({
+                 slot: AF,
+ ... (131 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L155-L162` → after: `L16326-L16967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R16326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L16326-L16967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L16326-L16967) · [Before (L155-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L155-L162)

```diff
-       static DeepCopy(ss, ds, xs, Gs) {
-         let Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Xs = function(ss) {
-           const ds = [];
-           do {
-             const xs = Object.getOwnPropertyNames(ss);
-             for (const ss of xs) - 1 === ds.indexOf(ss) && ds.push(ss)
-           } while (ss = Object.getPrototypeOf(ss));
+       constructor() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sJ;
+         this.style = FF, this.particles = null, this.points = new Float32Array(800), this.budget = KJ, this.lastMs = 0
+       }
+       static blade() {
+         return new iJ(AJ)
+       }
+       vB(FF, cF) {
+         const IF = Math.min(cF.arcStruck, cF.arcPoints.length);
+         this.draw(FF, [cF.arcFrom, ...cF.arcPoints], cF.arcPoints.slice(0, IF))
+       }
+       onBlade(FF, cF) {
+         const [IF, KF, sF] = cF.bladeCentre, [AF, uF] = cF.bladeFacing, iF = IF - 1.5 * AF, bF = sF - 1.5 * uF, oF = Math.atan2(uF, AF), rF = [];
+         for (let GF = 0; GF <= 8; GF++) {
+           const FF = oF - uJ / 2 + uJ * GF / 8;
+           rF.push([iF + 2.5 * Math.cos(FF), KF, bF + 2.5 * Math.sin(FF)])
+ ... (626 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L164-L183` → after: `L16969-L16996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R16969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L16969-L16996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L16969-L16996) · [Before (L164-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L164-L183)

```diff
-         }(ss);
-         for (const Es of Xs) {
-           if ("_" === Es[0] && (!Gs || -1 === Gs.indexOf(Es))) continue;
-           if (Es.endsWith("Observable")) continue;
-           if (xs && -1 !== xs.indexOf(Es)) continue;
-           const Xs = ss[Es],
-             qs = typeof Xs;
-           if ("function" !== qs) try {
-             if ("object" === qs)
-               if (Xs instanceof Uint8Array) ds[Es] = Uint8Array.from(Xs);
-               else if (Xs instanceof Array) {
-               if (ds[Es] = [], Xs.length > 0)
-                 if ("object" == typeof Xs[0])
-                   for (let ss = 0; ss < Xs.length; ss++) {
-                     const xs = Bs(Xs[ss], ds, Ys); - 1 === ds[Es].indexOf(xs) && ds[Es].push(xs)
-                   } else ds[Es] = Xs.slice(0)
- ... (4 more removed lines; see GitHub link above)
+         }(BF, AF, FF),
+         fF = new Ms(SF),
+         MF = new RQ((() => ss.c.get("loadingOverlayVisible"))),
+         eF = new Kr(JF, fF, MF),
+         DF = new DQ,
+         CF = new TJ(MF),
+         xF = new dJ((FF => {
+           MF.show(FF, FF.baf2ToastMs)
+         })),
+         PF = new XQ(GF),
+         TF = new AB(PF),
+         dF = new uu,
+         XF = new LB,
+         yF = new au,
+         lF = new mQ({
+           read: () => !1 !== XJ.g.getItem(lJ),
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L189-L194` → after: `L17518-L17569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R17518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L17518-L17569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L17518-L17569) · [Before (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L189-L194)

```diff
-   41150: (ss, ds, xs) => {
-     function fs() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
-         const ds = 16 * Math.random() | 0;
-         return ("x" === ss ? ds : 3 & ds | 8).toString(16)
-       }))
+   41505: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => uF,
+       e: () => iF
+     });
+     var KF = IF(450),
+       sF = IF(36473),
+       AF = IF(5076);
+ 
+     function uF(FF) {
+       const cF = (0, AF.e)(FF);
+       return (0, KF.jc)(FF, void 0 === cF ? void 0 : (0, sF.displayNameOf)(cF))
+     }
+ 
+     function iF(FF, cF) {
+       return FF(uF(cF))
+ ... (36 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L197` → after: `L17572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R17572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L17572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L17572) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L197)

```diff
-       d: () => fs
+       c: () => KF
```

#### 27. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L200` → after: `L17575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R17575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L17575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L17575) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L200)

```diff
-   42004: (ss, ds, xs) => {
+   41520: (FF, cF, IF) => {
```

#### 28. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L202` → after: `L17577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R17577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L17577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L17577) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L202)

```diff
-       d: () => fs
+       b: () => iF
```

#### 29. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L204-L255` → after: `L17579-L17641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R17579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L17579-L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/300.js#L17579-L17641) · [Before (L204-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/300.js#L204-L255)

```diff
-     class fs {
-       static _CheckLimit(ss, ds) {
-         let xs = fs._LogLimitOutputs[ss];
-         return xs ? xs.current++ : (xs = {
-           limit: ds,
-           current: 1
-         }, fs._LogLimitOutputs[ss] = xs), xs.current <= xs.limit
-       }
-       static _GenerateLimitMessage(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const xs = fs._LogLimitOutputs[ss];
-         if (!xs || !fs.MessageLimitReached) return;
-         const Bs = this._Levels[ds];
-         xs.current === xs.limit && fs[Bs.name](fs.MessageLimitReached.replace(/%LIMIT%/g, "" + xs.limit).replace(/%TYPE%/g, Bs.name ?? ""))
-       }
-       static _AddLogEntry(ss) {
- ... (36 more removed lines; see GitHub link above)
+     var KF = IF(41517);
+     const sF = 5,
+       AF = [0, 0, 0],
+       uF = {
+         x: 0,
+         y: 0,
+         distSq: 0
+       };
+ 
+     function iF(FF, cF, IF, iF, bF, oF) {
+       let [rF, GF, kF] = iF;
+       const QF = (rF + .5 - IF[0]) ** 2 + (GF - IF[1]) ** 2 + (kF + .5 - IF[2]) ** 2;
+       let YF = null;
+       QF <= oF ** 2 && (AF[0] = rF + .5, AF[1] = GF + bF, AF[2] = kF + .5, YF = cF.projectWorldPosToViewport(AF));
+       const zF = null !== YF && YF.x > -sF && YF.x < 100 + sF && YF.y > -sF && YF.y < 100 + sF;
+       return (0, KF.e)(FF, !zF), zF ? (uF.x = YF.x, uF.y = YF.y, uF.distSq = QF, uF) : null
+ ... (47 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L15783` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/301.js#L4-L17) · [Before (L4-L15783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/301.js#L4-L15783)

```diff
-   41798: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => rs,
-       e: () => Ys,
-       h: () => Xs,
-       l: () => Es,
-       n: () => Ns,
-       o: () => Ks,
-       q: () => qs
-     });
-     const fs = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       Bs = [0, 1, 2, 0, 2, 3],
-       Gs = [4, 5];
- 
-     function Ys(ss, ds, xs, fs, Bs) {
-       for (let Ys = 0; Ys < 6; Ys++) Gs.includes(Ys) === Bs && ws(ss, ds, xs, fs, Ys)
- ... (15764 more removed lines; see GitHub link above)
+   55917: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       PostMatchWinners: () => YF
+     });
+     var KF = IF(83),
+       sF = IF(1294),
+       AF = IF.n(sF),
+       uF = IF(36535),
+       iF = IF(55926),
+       bF = IF(55928),
+       oF = IF(2361),
+       rF = IF(39665),
+       GF = IF(39673),
+       kF = IF(1490);
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L15786-L16052` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/301.js#L20) · [Before (L15786-L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/301.js#L15786-L16052)

```diff
-       return ss.endsWith(" Ore")
-     }
-     const ZL = {
-         mode: null,
-         detail: null,
-         next: null,
-         nextState: null
-       },
-       CL = [],
-       AL = {
-         info: null,
-         visible: !1,
-         tool: null,
-         live: null,
-         wrench: ZL,
-         plan: null,
- ... (251 more removed lines; see GitHub link above)
+       return uF.i.openMobLineup(FF)
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L16960` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/301.js#L25) · [Before (L16960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/301.js#L16960)

```diff
-         localPlayerId: Gs
+         view: sF
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L16962-L16981` → after: `L27-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L27-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/301.js#L27-L45) · [Before (L16962-L16981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/301.js#L16962-L16981)

```diff
-       const Ys = new tB,
-         Xs = new Tq,
-         Es = new lq,
-         qs = new zq(Es),
-         Ns = (ss, ds) => {
-           ds ? qs.observe(ss) : qs.unobserve(ss)
-         },
-         Ks = new Aq,
-         ws = new mq(Ns),
-         Ls = ss => ws.covers(ss),
-         Vs = new XN;
-       let Fs;
-       const is = new FB(((ss, ds) => {
-           Fs.sendMessageToServer(ss, ds)
-         })),
-         Os = () => {
- ... (4 more removed lines; see GitHub link above)
+       const uF = (0, oF.h)("players"),
+         YF = (0, KF.useRef)(null),
+         zF = sF.winners.slice(0, (0, rF.i)(sF)),
+         BF = sF.winners.length - zF.length,
+         JF = (0, KF.useMemo)((() => zF.map((FF => ({
+           cosmetics: (0, rF.b)(FF, uF.byId),
+           size: 1.15,
+           pD: null,
+           animation: iF.d
+         })))), [sF.MG]),
+         SF = (0, KF.useMemo)((() => ({
+           figures: JF,
+           shown: JF.map((() => !0))
+         })), [JF]);
+       return (0, bF.d)(YF, QF, SF), (0, kF.jsxs)("div", {
+         className: "PostMatchWinners",
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L16983-L17035` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/301.js#L47-L51) · [Before (L16983-L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/301.js#L16983-L17035)

```diff
-         gs = ss => function(ss, ds, xs) {
-           const fs = {};
-           for (const Bs of xs) {
-             let xs = zV.get(Bs);
-             void 0 === xs && (xs = ss.getItemStat(ds, Bs, "displayName"), zV.set(Bs, xs)), fs[Bs] = xs
-           }
-           return fs
-         }(Fs, Gs, ss),
-         Rs = new Wf(Os),
-         Ss = new ON((() => Yf.c.get("loadingOverlayVisible"))),
-         bs = new xr(is, Rs, Ss),
-         Ws = new RN,
-         Hs = new TV(Ss),
-         vs = new yV((ss => {
-           Ss.show(ss, ss.baf2ToastMs)
-         })),
- ... (37 more removed lines; see GitHub link above)
+         children: [(0, kF.jsx)("div", {
+           className: "PostMatchWinnersStage",
+           children: (0, kF.jsx)("div", {
+             className: "PostMatchWinnersFigures MobPreview",
+             ref: YF
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L17037-L17173` → after: `L53-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/301.js#L53-L57) · [Before (L17037-L17173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/301.js#L17037-L17173)

```diff
-         };
-       ms.onSizeNotTaken(ns), ks.onSizeNotTaken(ns);
-       const Ms = new oK,
-         ts = new pw(as),
-         sj = new gw,
-         jj = new Zw(sj),
-         dj = new Pw,
-         fj = new BL,
-         Jj = new LL(fj),
-         Bj = new SL(fj),
-         Xj = fj.lookSource(),
-         rj = new oL({
-           handles: ss => Xj.handles(ss) || ss === Qs,
-           line: (ss, ds) => ss === Qs ? function(ss, ds, xs) {
-             var fs;
-             const Bs = Ds(null === (fs = ds.at(xs)) || void 0 === fs ? void 0 : fs.item);
- ... (121 more removed lines; see GitHub link above)
+         }), (0, kF.jsx)("div", {
+           className: "PostMatchWinnersNames",
+           children: zF.map((FF => (0, kF.jsxs)("div", {
+             className: AF()("PostMatchWinnersName", {
+               IsLocal: FF.isLocal
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L17175-L17537` → after: `L59-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L59-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/301.js#L59-L71) · [Before (L17175-L17537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/301.js#L17175-L17537)

```diff
-             onClose: () => {
-               Wj(null)
-             }
-           })), bj.push((0, Bf.x)({
-             id: "baf2Quests",
-             labelKey: "buildAFactory2Game:questBookTitle",
-             icon: {
-               kind: "item",
-               name: "Book"
-             },
-             className: "Baf2QuestsButton",
-             onClick: () => {
-               Wj({
-                 kind: "quests"
-               }), (0, Gf.D)()
-             }
- ... (347 more removed lines; see GitHub link above)
+             children: [(0, kF.jsx)("span", {
+               className: "PostMatchWinnersNameText SmallTextBold",
+               children: FF.name
+             }), (0, kF.jsx)(GF.e, {
+               row: FF
+             })]
+           }, FF.index)))
+         }), BF > 0 && (0, kF.jsxs)("div", {
+           className: "PostMatchWinnersMore SmallTextBold",
+           children: ["+", BF]
+         })]
+       })
+     }))
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L17539` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/301.js#L73) · [Before (L17539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/301.js#L17539)

```diff
-   41754: (ss, ds, xs) => {
+   55928: (FF, cF, IF) => {
```

#### 9. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L17541-L17542` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/301.js#L75) · [Before (L17541-L17542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/301.js#L17541-L17542)

```diff
-       d: () => Ys,
-       h: () => Xs
+       d: () => AF
```

#### 10. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L17544-L17551` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/301.js#L77-L78) · [Before (L17544-L17551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/301.js#L17544-L17551)

```diff
-     var fs = xs(456),
-       Bs = xs(36692),
-       Gs = xs(5161);
- 
-     function Ys(ss) {
-       const ds = (0, Gs.b)(ss);
-       return (0, fs.vc)(ss, void 0 === ds ? void 0 : (0, Bs.displayNameOf)(ds))
-     }
+     var KF = IF(83),
+       sF = IF(4390);
```

#### 11. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L17559-L17615` → after: `L81-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L81-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/301.js#L81-L95) · [Before (L17559-L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/301.js#L17559-L17615)

```diff
-       const fs = new Set,
-         Bs = new ResizeObserver(xs),
-         Gs = () => {
-           const ds = new Set(document.querySelectorAll(ss));
-           let Gs = !1;
-           for (const ss of fs) ds.has(ss) || (Bs.unobserve(ss), fs.delete(ss), Gs = !0);
-           for (const ss of ds) fs.has(ss) || (Bs.observe(ss), Ys.observe(ss, {
-             attributes: !0,
-             attributeFilter: ["class", "style"]
-           }), fs.add(ss));
-           Gs && xs()
-         },
-         Ys = new MutationObserver((ds => {
-           ds.some((ss => "attributes" === ss.type)) && xs(), ds.some((ds => function(ss, ds, xs) {
-             if ("childList" !== ss.type) return !1;
-             for (const fs of ss.addedNodes)
- ... (41 more removed lines; see GitHub link above)
+       const AF = (0, KF.useRef)(null),
+         {
+           width: uF,
+           height: iF
+         } = (0, sF.b)(FF);
+       (0, KF.useEffect)((() => {
+         const IF = cF(FF.current);
+         return AF.current = IF, () => {
+           IF.close(), AF.current = null
+         }
+       }), [FF, cF]), (0, KF.useEffect)((() => {
+         uF <= 0 || iF <= 0 || AF.current.resize(uF, iF)
+       }), [uF, iF]), (0, KF.useEffect)((() => {
+         AF.current.show(IF)
+       }), [IF])
```
